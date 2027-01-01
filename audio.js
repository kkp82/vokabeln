// Recorded pronunciation. The recordings sit in a few larger files (audio/<hash>.bin, MP3s back to
// back); audio/index.json says which file and bytes belong to a text. All files are saved on the device
// in a cache of their own, which app updates leave alone, so the voice also works offline.
(function () {
  "use strict";
  const CACHE = "audio-vokabeln", DIR = "audio/", WAIT = 4000;
  let index = null, ctx = null, stale = false, source = null, turn = 0, saved = 0;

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

  // iOS cuts off the sound output when the app goes to the background, the screen locks or a call comes in.
  // Afterwards the AudioContext can stay "interrupted" or claim to be "running" and still be silent
  // (WebKit bugs 263627, 276016, 281955), so it is replaced instead of resumed.
  const drop = () => { stale = true; };
  // iOS treats Web Audio like a ringtone: silent mode mutes it (WebKit bug 237322). "playback" is heard anyway.
  // It pauses music and podcasts of other apps, so it only holds while the sound output is in use.
  const session = (type) => { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* not supported */ } };
  // Stops and gives the sound output back.
  function release() {
    stop();
    if (ctx) { ctx.close().catch(() => {}); ctx = null; }
    session("auto");
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) release(); });
  window.addEventListener("pagehide", release);

  // Gets the sound output ready. Call it inside a tap: iOS only lets the sound start from there.
  function wake() {
    if (ctx && (stale || ctx.state === "closed" || ctx.state === "interrupted")) { ctx.close().catch(() => {}); ctx = null; }
    session("playback");
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); stale = false; }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
    return ctx;
  }

  // Waits until test() is true, at most ms milliseconds.
  async function until(test, ms) {
    for (const end = Date.now() + ms; !test(); ) {
      if (Date.now() > end) return false;
      await new Promise((r) => setTimeout(r, 40));
    }
    return true;
  }

  // Plays the recording of a text; calls fallback() if that does not work. Call it inside a tap (see wake).
  function play(text, fallback) {
    stop();
    const mine = turn;
    let over = false;
    const fail = () => { if (over) return; over = true; clearTimeout(timer); if (mine === turn) { stop(); fallback(); } };
    const timer = setTimeout(fail, WAIT);
    const gone = () => over || mine !== turn;
    (async () => {
      wake();
      const [f, from, length] = index.clips[text];
      const bytes = await (await file(index.files[f])).slice(from, from + length).arrayBuffer();
      // Two tries: if the clock of the output stands still, nothing can be heard, so start again with a new one.
      for (let i = 0; i < 2 && !gone(); i++) {
        const out = wake();
        if (await until(() => gone() || out.state === "running", 800) && !gone()) {
          const sound = await out.decodeAudioData(bytes.slice(0));
          if (gone()) break;
          const node = source = out.createBufferSource(), t0 = out.currentTime;
          node.buffer = sound; node.connect(out.destination);
          node.start(t0 < 0.3 ? t0 + 0.15 : 0); // a new output swallows the beginning of short words
          if (await until(() => gone() || out.currentTime > t0, 800)) { over = true; break; }
          try { node.stop(); } catch { /* never started */ }
        }
        if (!gone() && out === ctx) drop();
      }
      if (over || mine !== turn) { clearTimeout(timer); return; }
      fail();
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

  window.Recordings = { has, play, stop, wake, release, saveAll, progress: () => index && { saved, total: index.files.length } };
})();
