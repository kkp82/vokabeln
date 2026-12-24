// Recorded pronunciation. The recordings sit in a few larger files (audio/<hash>.bin, MP3s back to
// back); audio/index.json says which file and bytes belong to a text. All files are saved on the device
// in a cache of their own, which app updates leave alone, so the voice also works offline.
(function () {
  "use strict";
  const CACHE = "audio-learn-german", DIR = "audio/", WAIT = 4000;
  let index = null, ctx = null, source = null, turn = 0, saved = 0;

  const ready = (async () => {
    try { index = await (await fetch(DIR + "index.json")).json(); } catch { /* the device voice takes over */ }
  })();

  const openCache = async () => { try { return await caches.open(CACHE); } catch { return null; } };
  const pending = new Map();
  // One file as a blob: from the device if saved, otherwise loaded and saved.
  function file(name) {
    if (!pending.has(name)) {
      pending.set(name, (async () => {
        const url = DIR + name, cache = await openCache();
        const hit = cache && await cache.match(url);
        if (hit) return hit.blob();
        const r = await fetch(url);
        if (!r.ok) throw new Error("HTTP " + r.status);
        if (cache) { try { await cache.put(url, r.clone()); } catch { /* storage full: play it anyway */ } }
        return r.blob();
      })().finally(() => pending.delete(name)));
    }
    return pending.get(name);
  }

  function stop() {
    turn++;
    if (source) { try { source.stop(); } catch { /* already over */ } source = null; }
  }

  const has = (text) => !!index && Object.prototype.hasOwnProperty.call(index.clips, text);

  // Plays the recording of a text; calls fallback() if that does not work. Call it inside a tap: iOS only
  // lets the sound start (or resume after the app was in the background) from there.
  function play(text, fallback) {
    stop();
    const mine = turn;
    let over = false;
    const fail = () => { if (over) return; over = true; clearTimeout(timer); if (mine === turn) { stop(); fallback(); } };
    const timer = setTimeout(fail, WAIT);
    (async () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!ctx || ctx.state === "closed") ctx = new AC();
      const running = ctx.state === "running" ? null : ctx.resume();
      const [f, from, length] = index.clips[text];
      const bytes = await (await file(index.files[f])).slice(from, from + length).arrayBuffer();
      const sound = await ctx.decodeAudioData(bytes);
      await running;
      if (over || mine !== turn) { clearTimeout(timer); return; }
      over = true; clearTimeout(timer);
      source = ctx.createBufferSource();
      source.buffer = sound; source.connect(ctx.destination); source.start();
    })().catch(fail);
  }

  // Saves all recordings on the device, one file after the other, and removes outdated ones.
  async function saveAll() {
    await ready;
    const cache = index && await openCache();
    if (!cache) return;
    const wanted = new Set(index.files.map((n) => new URL(DIR + n, location.href).href));
    const there = new Set();
    for (const req of await cache.keys()) { if (wanted.has(req.url)) there.add(req.url); else await cache.delete(req); }
    saved = there.size;
    for (const n of index.files) {
      const url = new URL(DIR + n, location.href).href;
      if (there.has(url)) continue;
      try { await file(n); if (await cache.match(url)) saved++; } catch { return; } // offline: goes on at the next start
    }
  }

  window.Recordings = { has, play, stop, saveAll, progress: () => index && { saved, total: index.files.length } };
})();
