/* 本地数据存储（localStorage）：作答记录、错题本、设置 */
const Store = (function () {
  const KEY = 'deepdive_v1';
  const SESSION_KEY = 'deepdive_session_v1';
  const LEGACY_KEY = 'wix1003_selftest_v1';
  const LEGACY_SESSION = 'wix1003_session_v1';
  const DEFAULTS = () => ({
    attempts: [],
    wrong: {},          // qid -> {n, last, ok, mastered}
    seen: {},           // qid -> {n, ok}
    custom: [],         // 用户导入的题目
    reports: [],        // 用户标记“题目有问题”的记录
    knownTerms: [],     // 已掌握的术语
    stars: [],          // 收藏的题目
    settings: { shuffleOptions: true, autoNext: true, questionLang: 'zh', memoryPer: 2, memoryDone: [] }
  });

  let data;
  try {
    let raw = localStorage.getItem(KEY);
    if (raw === null) {
      const old = localStorage.getItem(LEGACY_KEY);
      if (old !== null) { raw = old; localStorage.setItem(KEY, old); }
    }
    data = raw ? JSON.parse(raw) : DEFAULTS();
  } catch (e) { data = DEFAULTS(); }
  if (!data.attempts) data.attempts = [];
  if (!data.wrong) data.wrong = {};
  if (!Array.isArray(data.custom)) data.custom = [];
  if (!Array.isArray(data.reports)) data.reports = [];
  if (!Array.isArray(data.knownTerms)) data.knownTerms = [];
  if (!Array.isArray(data.stars)) data.stars = [];
  if (!data.seen) data.seen = {};
  if (!data.settings) data.settings = DEFAULTS().settings;

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* 空间不足时忽略 */ }
  }

  return {
    get all() { return data; },
    get attempts() { return data.attempts; },
    get wrong() { return data.wrong; },
    get seen() { return data.seen; },
    get custom() { return data.custom; },
    get reports() { return data.reports; },
    get knownTerms() { return data.knownTerms; },
    get stars() { return data.stars; },
    get settings() { return data.settings; },
    save,

    addAttempt(rec) {
      data.attempts.unshift(rec);
      if (data.attempts.length > 300) data.attempts.length = 300;
      save();
    },
    deleteAttempt(id) {
      data.attempts = data.attempts.filter(a => a.id !== id);
      save();
    },
    clearAttempts() { data.attempts = []; save(); },

    recordAnswer(qid, correct) {
      const s = data.seen[qid] || { n: 0, ok: 0 };
      s.n++; if (correct) s.ok++;
      s.last = Date.now();
      data.seen[qid] = s;
      if (!correct) {
        const w = data.wrong[qid] || { n: 0, last: 0, ok: 0, mastered: false };
        w.n++; w.last = Date.now(); w.mastered = false;
        data.wrong[qid] = w;
      } else if (data.wrong[qid]) {
        const w = data.wrong[qid];
        w.ok = (w.ok || 0) + 1;
        if (w.ok >= 2) w.mastered = true;
      }
      save();
    },
    setMastered(qid, v) {
      if (!data.wrong[qid]) data.wrong[qid] = { n: 1, last: Date.now(), ok: 0, mastered: !!v };
      data.wrong[qid].mastered = !!v;
      save();
    },
    removeWrong(qid) { delete data.wrong[qid]; save(); },

    saveSession(s) {
      try {
        if (!s) localStorage.removeItem(SESSION_KEY);
        else localStorage.setItem(SESSION_KEY, JSON.stringify(s));
      } catch (e) {}
    },
    loadSession() {
      try {
        let raw = localStorage.getItem(SESSION_KEY);
        if (raw === null) raw = localStorage.getItem(LEGACY_SESSION);
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    },

    setSetting(k, v) { data.settings[k] = v; save(); },

    addCustom(list) { data.custom = (data.custom || []).concat(list); save(); },
    toggleStar(qid) {
      if (data.stars.includes(qid)) data.stars = data.stars.filter(x => x !== qid);
      else data.stars.push(qid);
      save();
    },
    addKnownTerm(term) {
      if (!data.knownTerms.includes(term)) data.knownTerms.push(term);
      save();
    },
    removeKnownTerm(term) {
      data.knownTerms = data.knownTerms.filter(x => x !== term);
      save();
    },
    clearKnownTerms() { data.knownTerms = []; save(); },
    addReport(qid) {
      if (!data.reports.some(r => r.qid === qid)) data.reports.push({ qid, ts: Date.now() });
      save();
    },
    clearReports() { data.reports = []; save(); },
    clearCustom() { data.custom = []; save(); },

    exportJSON() {
      return JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data }, null, 2);
    },
    importJSON(text) {
      const obj = JSON.parse(text);
      if (!obj || !obj.data || !Array.isArray(obj.data.attempts)) throw new Error('格式不正确');
      data = Object.assign(DEFAULTS(), obj.data);
      save();
    },
    resetAll() { data = DEFAULTS(); save(); }
  };
})();
