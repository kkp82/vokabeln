// Online backup in a private GitHub repository. No DOM here. app.js passes in the state to save and shows the
// result; this file talks to GitHub and decides whether the online copy may be replaced.
// One file per language ("es-de.json"). Every upload is a commit, so older states stay available online.
(function (root) {
  const API = "https://api.github.com", TIMEOUT = 30000, RECHECK = 86400000;
  // Learned or own words may drop by this many (words reset or deleted by hand) without asking.
  const TOLERANCE = 10;

  const answersIn = (log) => Object.values(log || {}).reduce((sum, d) => sum + (d.n || 0), 0);
  const summary = (d) => ({
    at: d.at || 0, learned: d.cards.filter((c) => (c.step ?? -1) >= 0 && !c.hidden).length,
    own: d.cards.filter((c) => c.src === "user").length, answers: answersIn(d.log),
  });
  // "upload": the online copy may be replaced. "ask": it holds something this device does not have (or was
  // not written by it), so only the person decides. "nothing": there is nothing to save yet.
  // The number of answers in the log never goes down by studying, so a smaller one means a lost or older state.
  function decide(local, remote, sameOrigin) {
    if (!remote) return local.learned || local.answers ? "upload" : "nothing";
    if (!sameOrigin || !local.learned) return "ask";
    if (local.answers < remote.answers || local.learned < remote.learned - TOLERANCE || local.own < remote.own - TOLERANCE) return "ask";
    return "upload";
  }

  const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  // The id git gives a file with this content. Known before the upload, and compared with the answer after it.
  async function blobSha(bytes) {
    const head = new TextEncoder().encode(`blob ${bytes.length}\0`), all = new Uint8Array(head.length + bytes.length);
    all.set(head); all.set(bytes, head.length);
    return hex(await crypto.subtle.digest("SHA-1", all));
  }
  function base64(bytes) {
    let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }
  class CloudError extends Error { constructor(code) { super(code); this.code = code; } }

  // hooks: read() / write(config) keep { repo, token, langs } on this device; lang() is the current language;
  // payload() returns the state to save; changed(state) is called when there is something new to show.
  function create(hooks) {
    let state = { code: "" }, running = null, runLang = "";
    const set = (s) => { state = { ...s, lang: runLang }; hooks.changed(); return state; };
    const fileOf = (lang) => lang + ".json";

    async function call(cfg, path, { method = "GET", body, raw, missing } = {}) {
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), TIMEOUT);
      try {
        let r;
        try {
          r = await fetch(`${API}/repos/${cfg.repo}${path}`, {
            method, signal: stop.signal, cache: "no-store", body: body && JSON.stringify(body),
            headers: { Authorization: "Bearer " + cfg.token, Accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json", ...(body ? { "Content-Type": "application/json" } : {}) },
          });
          if (r.ok) return await (raw ? r.text() : r.json());
        } catch { throw new CloudError("offline"); }
        if (missing && (r.status === 404 || r.status === 409)) return null;
        if (r.status === 401) throw new CloudError("key");
        if (r.status === 429 || (r.status === 403 && (r.headers.get("x-ratelimit-remaining") === "0" || r.headers.get("retry-after")))) throw new CloudError("later");
        if (r.status === 403) throw new CloudError("rights");
        if (r.status === 404) throw new CloudError("repo");
        if (r.status === 409 || r.status === 422) throw new CloudError("conflict");
        throw new CloudError("later");
      } finally { clearTimeout(timer); }
    }
    function parse(text, lang) {
      let d; try { d = JSON.parse(text); } catch { /* below */ }
      if (!d || d.app !== "vocab" || d.lang !== lang || !Array.isArray(d.cards)) throw new CloudError("broken");
      return d;
    }
    async function remoteSha(cfg, lang) {
      const repo = await call(cfg, "");
      if (repo.private !== true) throw new CloudError("public"); // never put progress where everybody can read it
      const files = await call(cfg, "/contents", { missing: true }); // null: the repository is still empty
      const f = (files || []).find((x) => x.name === fileOf(lang));
      return f ? f.sha : null;
    }
    const download = async (cfg, lang, sha) => parse(await call(cfg, "/git/blobs/" + sha, { raw: true }), lang);
    function remember(cfg, lang, entry) {
      const now = hooks.read();
      if (!now || now.token !== cfg.token || now.repo !== cfg.repo) return; // disconnected meanwhile
      cfg.langs = { ...cfg.langs, [lang]: entry }; hooks.write(cfg);
    }

    async function run(cfg, force, again) {
      const lang = runLang, known = (cfg.langs || {})[lang] || {};
      const data = hooks.payload(), hash = await blobSha(new TextEncoder().encode(JSON.stringify(data)));
      if (!force && state.code === "ok" && known.hash === hash && Date.now() - known.checked < RECHECK) return state;
      const sha = await remoteSha(cfg, lang);
      // The last upload may have arrived although its answer did not (app closed, connection lost).
      const mine = !!sha && (sha === known.sha || sha === known.pending);
      const local = summary(data), remote = sha && (sha === known.sha && known.sum ? known.sum : summary(await download(cfg, lang, sha)));
      if (mine && sha === known.sha && known.hash === hash) { remember(cfg, lang, { ...known, checked: Date.now() }); return set({ code: "ok", ...known.sum }); }
      // force names the online state the person saw when deciding to replace it; anything newer is asked about again.
      const what = force && force === sha ? "upload" : decide(local, remote, mine);
      if (what === "nothing") return set({ code: "empty" });
      if (what === "ask") return set({ code: "ask", sha, local, remote });
      const at = Date.now(), bytes = new TextEncoder().encode(JSON.stringify({ ...data, at })), next = await blobSha(bytes);
      remember(cfg, lang, { ...known, pending: next });
      let done;
      try {
        done = await call(cfg, "/contents/" + fileOf(lang), { method: "PUT", body: { message: `${lang}: ${local.learned} learned, ${local.answers} answers`, content: base64(bytes), ...(sha ? { sha } : {}) } });
      } catch (e) {
        if (e.code === "conflict" && !again) return run(cfg, force, true); // changed in between: look again
        throw e;
      }
      if (!done.content || done.content.sha !== next) throw new CloudError("later");
      const sum = { ...local, at };
      remember(cfg, lang, { sha: next, hash, sum, checked: at });
      return set({ code: "ok", ...sum });
    }
    async function sync(force) {
      while (running) { const r = await running; if (!force && r.lang === hooks.lang()) return r; }
      const cfg = hooks.read(); runLang = hooks.lang();
      if (!cfg) return set({ code: "" });
      running = run(cfg, force).catch((e) => {
        if (!e.code) console.error(e);
        const known = (cfg.langs || {})[runLang] || {};
        return set({ code: "error", why: e.code || "later", last: (known.sum || {}).at || 0 });
      });
      try { return await running; } finally { running = null; }
    }
    // Loads an online state: the newest one, or the one from a commit in versions().
    async function fetchState(commit) {
      const cfg = hooks.read(), lang = hooks.lang();
      if (commit) return parse(await call(cfg, `/contents/${fileOf(lang)}?ref=${commit}`, { raw: true }), lang);
      const sha = await remoteSha(cfg, lang);
      if (!sha) throw new CloudError("broken");
      return { ...(await download(cfg, lang, sha)), sha };
    }
    // Call after the state from fetchState() was taken over here: from now on this device continues it.
    function adopted(data) {
      const cfg = hooks.read(), { sha, ...rest } = data;
      remember(cfg, hooks.lang(), { sha, sum: summary(rest) });
    }
    // The last state of each day, newest first.
    async function versions() {
      const cfg = hooks.read(), list = (await call(cfg, `/commits?path=${fileOf(hooks.lang())}&per_page=100`, { missing: true })) || [], days = new Map();
      for (const c of list) {
        const at = Date.parse(c.commit.committer.date), day = new Date(at).toDateString(), m = /(\d+) learned/.exec(c.commit.message);
        if (!days.has(day)) days.set(day, { commit: c.sha, at, learned: m ? +m[1] : 0 });
      }
      return [...days.values()].slice(0, 14);
    }
    return {
      sync, fetchState, adopted, versions, summary,
      get state() { return state.lang === hooks.lang() ? state : { code: "" }; }, get on() { return !!hooks.read(); },
      connect(repo, token) { hooks.write({ repo, token, langs: {} }); state = { code: "" }; return sync(); },
      disconnect() { hooks.write(null); set({ code: "" }); },
    };
  }

  const api = { create, decide, summary, blobSha };
  if (typeof module !== "undefined") module.exports = api;
  else root.CLOUD = api;
})(typeof window !== "undefined" ? window : globalThis);
