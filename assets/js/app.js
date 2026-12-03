/* 深度检索 · DeepDive · 应用逻辑（无框架，纯前端） */
(function () {
  'use strict';

  const app = document.getElementById('app');
  const BUILTIN = Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK.slice() : [];
  const CUSTOM = (Array.isArray(Store.custom) ? Store.custom : []).slice();
  const BANK = BUILTIN.concat(CUSTOM);
  const BY_ID = new Map(BANK.map(q => [q.id, q]));
  const TERMS = Array.isArray(window.TERMS) ? window.TERMS.slice() : [];
  const TERM_BY = new Map(TERMS.map(x => [x.t, x]));

  const LECTURE_META = {
    L12: '第 1–2 讲 · 导论与基本结构',
    L3: '第 3 讲 · 输入/输出单元',
    L4: '第 4 讲 · 数字编码与表示',
    L5: '第 5 讲 · 布尔代数',
    L6: '第 6 讲 · 函数化简（一）',
    L7: '第 7 讲 · 函数化简（二）与逻辑门',
    L8: '第 8 讲 · 组合逻辑电路',
    L9: '第 9–10 讲 · 触发器与锁存器'
  };
  const LECTURE_META_EN = {
    L12: 'Lectures 1–2 · Introduction & Basic Structure',
    L3: 'Lecture 3 · Input/Output Units',
    L4: 'Lecture 4 · Number Code and Representation',
    L5: 'Lecture 5 · Boolean Algebra',
    L6: 'Lecture 6 · Function Simplification I',
    L7: 'Lecture 7 · Function Simplification II & Logic Gates',
    L8: 'Lecture 8 · Combinational Circuits',
    L9: 'Lectures 9–10 · Flip-Flops and Latches'
  };
  const LECTURE_ORDER = ['L12', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9'];
  const LECTURES = (() => {
    const ids = [];
    BANK.forEach(q => { if (q.lecture && ids.indexOf(q.lecture) < 0) ids.push(q.lecture); });
    ids.sort((x, y) => {
      const ix = LECTURE_ORDER.indexOf(x), iy = LECTURE_ORDER.indexOf(y);
      return (ix < 0 ? 99 : ix) - (iy < 0 ? 99 : iy) || String(x).localeCompare(String(y));
    });
    return ids.map(id => ({ id, name: LECTURE_META[id] || id }));
  })();
  const TYPE_NAME = { mcq: '单选', tf: '判断', fill: '填空' };
  const DIFF_NAME = { 1: '基础', 2: '进阶', 3: '挑战' };

  /* ---------- 工具 ---------- */
  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pad = n => String(n).padStart(2, '0');
  const fmtDate = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const fmtDur = s => `${Math.floor(s / 60)}:${pad(s % 60)}`;
  const ago = ts => {
    const s = Math.max(0, Math.round((Date.now() - ts) / 1000));
    if (s < 60) return s + ' 秒前';
    if (s < 3600) return Math.round(s / 60) + ' 分钟前';
    if (s < 86400) return Math.round(s / 3600) + ' 小时前';
    return Math.round(s / 86400) + ' 天前';
  };
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const norm = s => String(s || '').toLowerCase()
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, c => '0123456789'[SUB.indexOf(c)])
    .replace(/[\u0304\u0305]/g, "'")
    .replace(/[’‘′`´]/g, "'")
    .replace(/¬\s*([a-z])/g, "$1'")
    .replace(/[\s\u3000]/g, '')
    .replace(/[，,。.;；:：、（）()【】\[\]"“”]/g, '')
    .replace(/[·*]/g, '')
    .replace(/×/g, 'x').replace(/÷/g, '/').replace(/[−－]/g, '-');
  const lang = () => (Store.settings && Store.settings.questionLang === 'en') ? 'en' : 'zh';
  const lectureName = id => {
    const en = lang() === 'en';
    return (en ? (LECTURE_META_EN[id] || LECTURE_META[id]) : (LECTURE_META[id] || LECTURE_META_EN[id])) || id;
  };
  const typeName = t => TYPE_NAME[t] || t;
  const stemOf = q => (lang() === 'en' && q.stem_en) ? q.stem_en : q.stem;
  const optsOf = q => {
    const zh = Array.isArray(q.options) ? q.options : [];
    return (lang() === 'en' && Array.isArray(q.options_en) && q.options_en.length === zh.length) ? q.options_en : zh;
  };
  const expOf = q => (lang() === 'en' && q.explain_en) ? q.explain_en : q.explain;
  const ansOf = q => {
    const a1 = Array.isArray(q.answers) ? q.answers : [];
    const a2 = Array.isArray(q.answers_en) ? q.answers_en : [];
    return a1.concat(a2);
  };
  const GRADE = pct => {
    const en = lang() === 'en';
    const L = (zh, e) => en ? e : zh;
    return pct >= 90 ? { g: 'A', label: L('优', 'Excellent') }
      : pct >= 80 ? { g: 'B', label: L('良', 'Good') }
        : pct >= 70 ? { g: 'C', label: L('中', 'Fair') }
          : pct >= 60 ? { g: 'D', label: L('及格', 'Pass') }
            : { g: 'F', label: L('不及格', 'Fail') };
  };

  function checkQuestion(q) {
    if (!q || typeof q !== 'object') return '不是对象';
    if (!q.id || typeof q.id !== 'string') return '缺少 id';
    if (!stemOf(q) || String(stemOf(q)).trim().length < 6) return '题干过短';
    if (!['mcq', 'tf', 'fill'].includes(q.type)) return 'type 必须是 mcq/tf/fill';
    if (!q.lecture || !/^[A-Za-z0-9_-]{1,12}$/.test(q.lecture)) return 'lecture 必须是 1–12 位的字母/数字（如 L4、M1）';
    if (q.type === 'fill') {
      if (!Array.isArray(ansOf(q)) || !ansOf(q).length) return '填空题缺 answers';
    } else {
      if (!Array.isArray(optsOf(q)) || optsOf(q).length < 2) return '选项不足';
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= optsOf(q).length) return 'answer 越界';
    }
    if (!expOf(q)) return '缺 explain';
    return '';
  }

  function dueQuestions(limit) {
    const now = Date.now();
    const wrongDue = Object.entries(Store.wrong).filter(([, w]) => !w.mastered).map(([id]) => id);
    const seenDue = Object.entries(Store.seen)
      .filter(([id, s]) => {
        if (wrongDue.includes(id) || !BY_ID.has(id)) return false;
        const weak = s.n > 0 && (s.ok / s.n) < 0.8;
        const stale = !s.last || (now - s.last) > 8 * 3600 * 1000;
        return weak && stale;
      })
      .sort((a, b) => (a[1].ok / a[1].n) - (b[1].ok / b[1].n))
      .map(([id]) => id);
    return [...new Set([...wrongDue, ...seenDue])].slice(0, limit || 20);
  }

  function validateBank() {
    const issues = [], ids = new Set();
    BANK.forEach(q => {
      if (!q.id) { issues.push('存在缺 id 的题'); return; }
      if (ids.has(q.id)) issues.push(q.id + '：id 重复');
      ids.add(q.id);
      if (!stemOf(q) || stemOf(q).length < 6) issues.push(q.id + '：题干过短');
      if (!expOf(q)) issues.push(q.id + '：缺解析');
      if (q.type === 'fill') {
        if (!Array.isArray(ansOf(q)) || !ansOf(q).length) issues.push(q.id + '：填空题缺答案');
      } else {
        if (!Array.isArray(optsOf(q)) || optsOf(q).length < 2) issues.push(q.id + '：选项不足');
        else if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < optsOf(q).length)) issues.push(q.id + '：答案下标越界');
        if (Array.isArray(optsOf(q)) && new Set(optsOf(q)).size !== optsOf(q).length) issues.push(q.id + '：选项重复');
      }
    });
    return issues;
  }

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._timer); t._timer = setTimeout(() => t.classList.remove('show'), 1800);
  }
  function confirmBox(msg) { return window.confirm(msg); }

  /* ---------- 会话 ---------- */
  let session = null;
  let timerHandle = null;
  const historyFilter = { lec: '', mode: '' };
  const wrongFilter = { lec: '' };
  const cards = { order: [], i: 0, flip: false, mode: 'en2zh' };
  const topicFilter = { lec: '', q: '' };

  function newSession(opts) {
    const { lectures, types, difficulty, count, mode, minutes, qids, balanced, avoidRecent } = opts;
    const lecs = lectures || [], typs = types || [];
    let pool = BANK.filter(q => !q.examOnly &&
      (lecs.length === 0 || lecs.includes(q.lecture)) &&
      (typs.length === 0 || typs.includes(q.type)) &&
      (!difficulty || difficulty === 'mixed' || Number(q.difficulty) === Number(difficulty))
    );
    if (Array.isArray(qids) && qids.length) pool = qids.map(id => BY_ID.get(id)).filter(Boolean);
    pool = pool.filter(q => q && (Array.isArray(optsOf(q)) || q.type === 'fill'));

    const want = Math.min(count || pool.length, pool.length);
    if (avoidRecent && !(qids && qids.length)) {
      const recent = new Set();
      (Store.attempts || []).slice(0, 3).forEach(a => (a.items || []).forEach(it => recent.add(it.qid)));
      const fresh = pool.filter(q => !recent.has(q.id));
      if (fresh.length >= want) pool = fresh;
    }

    if (!(qids && qids.length)) shuffle(pool);
    let picked;
    if (balanced && lecs.length > 1 && !(qids && qids.length) && want >= lecs.length) {
      const per = Math.floor(want / lecs.length);
      picked = [];
      lecs.forEach(l => {
        const bucket = shuffle(pool.filter(q => q.lecture === l));
        picked.push(...bucket.slice(0, per));
      });
      const rest = shuffle(pool.filter(q => !picked.includes(q)));
      while (picked.length < want && rest.length) picked.push(rest.pop());
      shuffle(picked);
    } else {
      picked = pool.slice(0, want);
    }
    const items = picked.map(q => ({ qid: q.id }));
    return {
      id: 's' + Date.now().toString(36),
      mode: mode === 'practice' ? 'practice' : 'exam',
      lectures: lectures || [], types: types || [],
      items, answers: {}, marks: {}, revealed: {}, orders: {}, recorded: {}, paper: opts.paper || '',
      i: 0, startedAt: Date.now(), paused: false, pauseRemain: 0,
      limitSec: minutes > 0 ? Math.round(minutes * 60) : 0,
      deadline: minutes > 0 ? Date.now() + Math.round(minutes * 60) * 1000 : 0,
      submitted: false
    };
  }

  function saveSession() { Store.saveSession(session); }

  function optionOrder(q) {
    const n = optsOf(q).length;
    const order = Array.from({ length: n }, (_, i) => i);
    if (Store.settings.shuffleOptions) shuffle(order);
    return order;
  }

  function getOrder(s, qid) {
    if (!s.orders) s.orders = {};
    if (!s.orders[qid]) s.orders[qid] = optionOrder(BY_ID.get(qid));
    return s.orders[qid];
  }

  function isCorrect(q, ans) {
    if (ans == null) return false;
    if (q.type === 'fill') {
      const list = ansOf(q);
      const u = norm(ans);
      return list.some(a => norm(a) === u);
    }
    return Number(ans) === Number(q.answer);
  }

  function answerText(q, ans) {
    if (ans == null || ans === '') return '（未作答）';
    if (q.type === 'fill') return String(ans);
    return optsOf(q)[ans];
  }

  function gradeSession(s) {
    let correct = 0;
    const items = s.items.map(it => {
      const q = BY_ID.get(it.qid);
      const chosen = s.answers[it.qid];
      const ok = q ? isCorrect(q, chosen) : false;
      if (ok) correct++;
      return { qid: it.qid, chosen: chosen == null ? null : chosen, correct: ok };
    });
    return { correct, total: s.items.length, items };
  }

  function finishSession(auto) {
    if (!session || session.submitted) return;
    const g = gradeSession(session);
    const rec = {
      id: session.id, ts: Date.now(), mode: session.mode,
      lectures: session.lectures, types: session.types, paper: session.paper || '',
      count: g.total, correct: g.correct, limitSec: session.limitSec || 0,
      durationSec: Math.round((Date.now() - session.startedAt) / 1000),
      auto: !!auto, items: g.items
    };
    g.items.forEach(it => { if (!session.recorded || !session.recorded[it.qid]) Store.recordAnswer(it.qid, it.correct); });
    Store.addAttempt(rec);
    session.submitted = true;
    Store.saveSession(null);
    stopTimer();
    session = null;
    location.hash = '#/result/' + rec.id;
    toast(auto ? '时间到，已自动交卷' : '已交卷');
  }

  function redoRecord(rec) {
    if (!rec || !Array.isArray(rec.items) || !rec.items.length) return;
    const qids = rec.items.map(x => x.qid).filter(id => BY_ID.has(id));
    if (!qids.length) { toast('这套题已经不在题库里了'); return; }
    const minutes = rec.limitSec ? Math.round(rec.limitSec / 60) : 0;
    const s = newSession({ lectures: [], types: [], difficulty: 'mixed', count: qids.length, mode: rec.mode, minutes, qids });
    if (!s.items.length) return;
    session = s; saveSession();
    location.hash = '#/quiz';
    toast('已按原题重开一套');
  }

  function stopTimer() { if (timerHandle) { clearInterval(timerHandle); timerHandle = null; } }

  function startTimer() {
    stopTimer();
    if (!session || !session.deadline) return;
    timerHandle = setInterval(() => {
      if (!session) { stopTimer(); return; }
      if (session.paused) return;
      const left = Math.max(0, Math.round((session.deadline - Date.now()) / 1000));
      const el = document.getElementById('timer');
      if (el) {
        el.textContent = fmtDur(left);
        el.classList.toggle('warn', left <= 60);
      }
      if (left <= 0) { stopTimer(); finishSession(true); }
    }, 500);
  }

  /* ---------- 视图：首页 ---------- */
  function viewHome() {
    const a = Store.attempts;
    const totalQ = BANK.length;
    const answered = a.reduce((s, x) => s + x.count, 0);
    const correct = a.reduce((s, x) => s + x.correct, 0);
    const acc = answered ? Math.round(correct / answered * 100) : 0;
    const wrongN = Object.values(Store.wrong).filter(w => !w.mastered).length;
    const due = dueQuestions(20);
    const examDate = Store.settings.examDate || '';
    let examChip = '', target = 0;
    if (examDate) {
      const days = Math.ceil((new Date(examDate + 'T00:00:00') - new Date()) / 86400000);
      if (days >= 0) { examChip = '距考试 ' + days + ' 天'; target = Math.max(10, Math.min(60, Math.ceil(BANK.length / Math.max(1, days)))); }
      else examChip = '考试已过';
    }
    const termsKnown = (Store.knownTerms || []).length;
    const saved = Store.loadSession();
    const resume = saved && !saved.submitted && saved.items && saved.items.length
      ? `<div class="card" style="border-color:var(--line-strong)">
           <div class="flex"><b>有一次未完成的作答</b>
           <span class="muted small">${saved.items.length} 题 · ${saved.mode === 'practice' ? '练习' : '考试'}模式</span>
           <span class="spacer"></span>
           <button class="btn primary sm" id="resumeBtn">继续作答</button>
           <button class="btn ghost sm" id="dropBtn">放弃</button></div>
         </div>` : '';

    app.innerHTML = `
      <section class="hero">
        <div class="hero-visual" aria-hidden="true"><span></span><span></span><span></span></div>
        <span class="eyebrow">DeepDive · 知识自测</span>
        <h1>潜入知识底层，<br><em>检索你的掌握程度</em></h1>
        <p class="lede">题库共 <b>${totalQ}</b> 题，覆盖 8 份课件（第 1–10 讲）。随机组卷、按讲练习、错题重练、历史记录与统计，都在这里。</p>
        <div class="cta">
          <a class="btn primary" href="#/setup">开始随机组卷</a>
          <a class="btn" href="#/setup?mode=practice">按讲练习</a>
          <a class="btn ghost" href="#/wrong">错题本 ${wrongN ? `<span class="chip bad">${wrongN}</span>` : ''}</a>
        </div>
        ${a.length ? `<p class="muted small" style="margin:16px 0 0">上次：${a[0].count ? Math.round(a[0].correct / a[0].count * 100) : 0}%（等级 ${GRADE(a[0].count ? Math.round(a[0].correct / a[0].count * 100) : 0).g}）· ${ago(a[0].ts)}</p>` : ''}
        ${examChip ? `<p class="muted small" style="margin:10px 0 0"><span class="chip warn">${examChip}</span>${target ? `　今天建议做 <b>${target}</b> 题` : ''}</p>` : ''}
      </section>

      ${resume}

      <div class="kpis">
        <div class="kpi accent"><b>${a.length}</b><span>作答次数</span></div>
        <div class="kpi"><b>${answered}</b><span>累计答题</span></div>
        <div class="kpi"><b>${acc}%</b><span>总正确率</span></div>
        <div class="kpi"><b>${wrongN}</b><span>待消灭错题</span></div>
      </div>

      ${due.length ? `<div class="card" style="border-color:var(--line-strong)">
        <div class="flex">
          <span class="chip">今日复习</span><b>${due.length} 题待巩固</b>
          <span class="spacer"></span>
          <button class="btn primary sm" id="reviewBtn">开始复习</button>
        </div>
        <p class="muted small" style="margin:8px 0 0">按「错题优先 + 久未练习且正确率偏低」挑选，最多 20 题；做错的会继续留在队列里。</p>
      </div>` : ''}

      <div class="grid g2">
        <div class="mode" data-go="#/setup">
          <div class="ico">🎲</div><h3>随机组卷</h3>
          <p class="muted small">自选讲次、题型、难度与题量，限时考试，交卷后统一看解析。</p>
        </div>
        <div class="mode" data-go="#/setup?mode=practice">
          <div class="ico">📚</div><h3>按讲练习</h3>
          <p class="muted small">边做边看答案与解析，适合刚复习完一讲时巩固。</p>
        </div>
        <div class="mode" data-go="#/wrong">
          <div class="ico">🔁</div><h3>错题重练</h3>
          <p class="muted small">只做做错过的题；连续答对两次自动标记为已掌握。</p>
        </div>
        <div class="mode" data-go="#/stats">
          <div class="ico">📈</div><h3>统计与趋势</h3>
          <p class="muted small">看每讲正确率、题型正确率与最近 10 次成绩走势。</p>
        </div>
        <div class="mode" data-go="#/exams">
          <div class="ico">📝</div><h3>考试</h3>
          <p class="muted small">期中真题、往年期末真题与期末模拟卷，按原卷限时作答。</p>
        </div>
        <div class="mode" data-go="#/memory">
          <div class="ico">📖</div><h3>按章背诵</h3>
          <p class="muted small">中英简洁版按讲分章，自己定每次记几章，进度可勾选。</p>
        </div>
        <div class="mode" data-go="#/cards">
          <div class="ico">🃏</div><h3>术语卡</h3>
          <p class="muted small">英中双向翻卡，覆盖 ${TERMS.length} 个术语；已掌握 ${termsKnown} 个。</p>
        </div>
      </div>

      <div class="card" style="margin-top:16px">
        <h2>题库分布</h2>
        <div class="list">
          ${LECTURES.map(l => {
            const n = BANK.filter(q => q.lecture === l.id).length;
            return `<div class="item"><div class="l"><b>${esc(lectureName(l.id))}</b><span>${n} 题</span></div>
              <button class="btn sm" data-quick="${l.id}">练这一讲</button></div>`;
          }).join('')}
        </div>
      </div>`;

    app.querySelectorAll('[data-go]').forEach(el => el.onclick = () => { location.hash = el.dataset.go; });
    app.querySelectorAll('[data-quick]').forEach(el => el.onclick = () => {
      location.hash = '#/setup?lecture=' + el.dataset.quick + '&mode=practice&count=15';
    });
    const rb = document.getElementById('reviewBtn');
    if (rb) rb.onclick = () => {
      const s2 = newSession({ lectures: [], types: [], difficulty: 'mixed', count: 20, mode: 'practice', minutes: 0, qids: due });
      if (!s2.items.length) return;
      session = s2; saveSession(); location.hash = '#/quiz';
    };
    const r = document.getElementById('resumeBtn');
    if (r) r.onclick = () => { session = saved; location.hash = '#/quiz'; };
    const d = document.getElementById('dropBtn');
    if (d) d.onclick = () => { Store.saveSession(null); viewHome(); };
  }

  /* ---------- 视图：组卷设置 ---------- */
  function parseQuery() {
    const q = {}; const s = location.hash.split('?')[1] || '';
    s.split('&').filter(Boolean).forEach(kv => { const [k, v] = kv.split('='); q[decodeURIComponent(k)] = decodeURIComponent(v || ''); });
    return q;
  }

  function viewSetup() {
    const q = parseQuery();
    const mode = q.mode === 'practice' ? 'practice' : 'exam';
    const presetLecture = q.lecture || '';
    const presetCount = Number(q.count) || 20;
    const avail = id => BANK.filter(x => x.lecture === id).length;

    app.innerHTML = `
      <div class="flex" style="margin-bottom:12px">
        <a class="btn ghost sm" href="#/">← 返回</a>
        <h1 style="margin:0">${mode === 'practice' ? '按讲练习' : '随机组卷'}</h1>
      </div>
      <div class="card">
        <h2>选择讲次</h2>
        <p class="muted small">不选＝全部讲次。可多选。</p>
        <div class="grid g2">
          ${LECTURES.map(l => `
            <label class="row"><input type="checkbox" class="lec" value="${l.id}" ${presetLecture === l.id ? 'checked' : ''}>
              <span>${esc(lectureName(l.id))} <span class="muted tiny">（${avail(l.id)} 题）</span></span></label>`).join('')}
        </div>
        <div class="flex" style="margin-top:8px">
          <button class="btn sm" id="allLec">全选</button>
          <button class="btn sm" id="noneLec">清空</button>
        </div>
      </div>

      <div class="card">
        <h2>题型与难度</h2>
        <div class="grid g2">
          <div>
            <h3>题型</h3>
            <label class="row"><input type="checkbox" class="typ" value="mcq" checked> 单选</label>
            <label class="row"><input type="checkbox" class="typ" value="tf" checked> 判断</label>
            <label class="row"><input type="checkbox" class="typ" value="fill" checked> 填空</label>
          </div>
          <div>
            <h3>难度</h3>
            <div class="seg" id="diffSeg">
              <button data-d="mixed" class="on">混合</button>
              <button data-d="1">基础</button>
              <button data-d="2">进阶</button>
              <button data-d="3">挑战</button>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>题量与时间</h2>
        <div class="grid g2">
          <div>
            <h3>题量</h3>
            <div class="seg" id="countSeg">
              ${[10, 20, 30, 50, 0].map(n => `<button data-n="${n}" class="${n === presetCount ? 'on' : ''}">${n === 0 ? '全部' : n + ' 题'}</button>`).join('')}
            </div>
          </div>
          <div>
            <h3>时间限制</h3>
            <div class="seg" id="timeSeg">
              ${[0, 10, 20, 30, 45].map(m => `<button data-m="${m}" class="${(mode === 'practice' ? m === 0 : m === 20) ? 'on' : ''}">${m === 0 ? '不限时' : m + ' 分钟'}</button>`).join('')}
            </div>
          </div>
        </div>
        <label class="row" style="margin-top:8px"><input type="checkbox" id="shuffleOpt" ${Store.settings.shuffleOptions ? 'checked' : ''}> 打乱选项顺序</label>
        <label class="row"><input type="checkbox" id="balancedOpt" ${mode === 'exam' ? 'checked' : ''}> 按讲平均分配（选了多讲时，每讲出题数尽量相同）</label>
        <label class="row"><input type="checkbox" id="avoidOpt" checked> 避开最近 3 次做过的题（题池足够时生效）</label>
        <p class="tiny muted" style="margin:2px 0 0 12px">题目语言：点右上角 <b>EN / 中</b> 切换（题库为中英双语）。</p>
        <p class="tiny muted" style="margin:2px 0 0 12px">想再刷最近做过的题：取消勾选，或到「历史记录」点「重做」按原题重开一套。</p>
      </div>

      <div class="card flex">
        <span class="muted small" id="hint"></span>
        ${Store.attempts.length ? `<button class="btn ghost sm" id="redoLast">重做最近一次（${Store.attempts[0].count} 题）</button>` : ''}
        <span class="spacer"></span>
        <button class="btn primary" id="startBtn">开始${mode === 'practice' ? '练习' : '考试'}</button>
      </div>`;

    let diff = 'mixed', count = presetCount, minutes = mode === 'practice' ? 0 : 20;
    app.querySelectorAll('#diffSeg button').forEach(b => b.onclick = () => {
      diff = b.dataset.d; app.querySelectorAll('#diffSeg button').forEach(x => x.classList.toggle('on', x === b));
    });
    app.querySelectorAll('#countSeg button').forEach(b => b.onclick = () => {
      count = Number(b.dataset.n); app.querySelectorAll('#countSeg button').forEach(x => x.classList.toggle('on', x === b)); hint();
    });
    app.querySelectorAll('#timeSeg button').forEach(b => b.onclick = () => {
      minutes = Number(b.dataset.m); app.querySelectorAll('#timeSeg button').forEach(x => x.classList.toggle('on', x === b));
    });
    document.getElementById('allLec').onclick = () => app.querySelectorAll('.lec').forEach(x => x.checked = true);
    document.getElementById('noneLec').onclick = () => app.querySelectorAll('.lec').forEach(x => x.checked = false);
    document.getElementById('shuffleOpt').onchange = e => Store.setSetting('shuffleOptions', e.target.checked);

    function hint() {
      const lecs = [...app.querySelectorAll('.lec:checked')].map(x => x.value);
      const n = BANK.filter(q => (lecs.length === 0 || lecs.includes(q.lecture))).length;
      document.getElementById('hint').textContent = `当前范围可选 ${n} 题` + (count ? `，将抽取 ${Math.min(count, n)} 题` : '');
    }
    app.querySelectorAll('.lec').forEach(x => x.onchange = hint);
    hint();

    const rl = document.getElementById('redoLast');
    if (rl) rl.onclick = () => redoRecord(Store.attempts[0]);
    document.getElementById('startBtn').onclick = () => {
      const lecs = [...app.querySelectorAll('.lec:checked')].map(x => x.value);
      const typs = [...app.querySelectorAll('.typ:checked')].map(x => x.value);
      if (!typs.length) { toast('至少选一种题型'); return; }
      const s = newSession({
        lectures: lecs, types: typs, difficulty: diff, count: count || 9999, mode, minutes,
        balanced: document.getElementById('balancedOpt').checked,
        avoidRecent: document.getElementById('avoidOpt').checked
      });
      if (!s.items.length) { toast('该范围没有题目，换个条件试试'); return; }
      session = s; saveSession();
      location.hash = '#/quiz';
    };
  }

  /* ---------- 视图：答题 ---------- */
  function viewQuiz() {
    if (!session) {
      const s = Store.loadSession();
      if (!s || s.submitted) { location.hash = '#/'; return; }
      session = s;
    }
    if (session.submitted) { location.hash = '#/'; return; }
    if (!session.items || !session.items.length) { session = null; Store.saveSession(null); location.hash = '#/'; return; }

    const total = session.items.length;
    if (session.i >= total) session.i = total - 1;
    const it = session.items[session.i];
    const q = BY_ID.get(it.qid);
    if (!q) { session.i++; if (session.i < total) return viewQuiz(); return; }

    const order = q.type === 'fill' ? null : getOrder(session, it.qid);
    const chosen = session.answers[it.qid];
    const revealed = !!session.revealed[it.qid];
    const answeredN = session.items.filter(x => session.answers[x.qid] != null && session.answers[x.qid] !== '').length;

    const optsHtml = q.type === 'fill'
      ? `<input class="fill" id="fillInput" placeholder="输入答案后按 Enter 或点“确认作答”" value="${chosen ? esc(chosen) : ''}" autocomplete="off">
         <p class="tiny muted" style="margin-top:6px">大小写、空格、标点不影响判定；可写中文或英文术语。</p>`
      : `<div class="opts">${order.map((orig, pos) => {
          let cls = 'opt';
          if (revealed) {
            if (orig === q.answer) cls += ' right';
            else if (chosen === orig) cls += ' wrong';
          } else if (chosen === orig) cls += ' sel';
          return `<button class="${cls}" data-opt="${orig}">
            <span class="k">${String.fromCharCode(65 + pos)}</span><span>${esc(optsOf(q)[orig])}</span></button>`;
        }).join('')}</div>`;

    const explain = revealed ? `
      <div class="explain">
        <div><b>${isCorrect(q, chosen) ? '✓ 答对了' : '✗ 答错了'}</b>
        <span class="muted small">　正确答案：${esc(q.type === 'fill' ? (ansOf(q) || []).join(' / ') : optsOf(q)[q.answer])}</span></div>
        <p style="margin:8px 0 0">${esc(expOf(q) || '')}</p>
        <p class="tiny muted" style="margin:6px 0 0">来源：${esc(q.ref || '')}${q.topic ? ' · ' + esc(q.topic) : ''}</p>
      </div>` : '';

    app.innerHTML = `
      <div class="quiz-top">
      <div class="flex" style="margin-bottom:8px">
        <span class="chip">${session.mode === 'practice' ? '练习模式' : '考试模式'}</span>
        <span class="chip">${typeName(q.type)}</span>
        <span class="chip">${DIFF_NAME[q.difficulty] || '进阶'}</span>
        <span class="spacer"></span>
        ${session.limitSec ? `<button class="btn sm ghost" id="pauseBtn">暂停</button><span class="timer" id="timer">${fmtDur(Math.max(0, Math.round(((session.paused ? session.pauseRemain : session.deadline - Date.now())) / 1000)))}</span>` : ''}
        <span class="muted small">已答 ${answeredN}/${total}</span>
      </div>
      <div class="progress"><i style="width:${Math.round(answeredN / total * 100)}%"></i></div>
      </div>
      ${session.paused ? `<div class="pause-mask"><div class="pause-box">
        <div class="pause-num">${fmtDur(Math.round(session.pauseRemain / 1000))}</div>
        <p class="muted">已暂停 · 计时已锁定</p>
        <button class="btn primary" id="resumeBtn">继续作答</button>
      </div></div>` : ''}

      <div class="card">
        <div class="qhead">
          <b>第 ${session.i + 1} / ${total} 题</b>
          <span class="muted small">${esc(lectureName(q.lecture))}</span>
          <span class="spacer"></span>
          <button class="btn sm ${session.marks[it.qid] ? 'primary' : ''}" id="flagBtn">${session.marks[it.qid] ? '已标记' : '标记'}</button>
          <button class="btn sm" id="starBtn">${(Store.stars || []).includes(it.qid) ? '★ 已收藏' : '☆ 收藏'}</button>
          <button class="btn sm ghost" id="reportBtn" title="这题有问题？点一下记录下来">报错</button>
        </div>
        <div class="qstem">${esc(stemOf(q))}</div>
        ${optsHtml}
        ${explain}
        <div class="toolbar" style="margin-top:16px">
          <button class="btn" id="prevBtn" ${session.i === 0 ? 'disabled' : ''}>上一题</button>
          <button class="btn" id="nextBtn" ${session.i === total - 1 ? 'disabled' : ''}>下一题</button>
          <span class="spacer"></span>
          ${session.mode === 'practice' && !revealed ? `<button class="btn primary" id="checkBtn">确认作答</button>` : ''}
          ${session.mode === 'practice' && revealed ? `<button class="btn primary" id="next2Btn">${session.i === total - 1 ? '查看结果' : '下一题'}</button>` : ''}
          ${session.mode === 'exam' ? `<button class="btn primary" id="submitBtn">交卷</button>` : ''}
        </div>
        <p class="tiny muted" style="margin-top:8px">快捷键：<span class="kbd">A–D</span>/<span class="kbd">1–4</span> 选项 · <span class="kbd">Enter</span> 下一题 · <span class="kbd">F</span> 标记</p>
      </div>

      <div class="card">
        <div class="flex" style="margin-bottom:8px"><b>答题卡</b><span class="spacer"></span>
          <span class="muted tiny">浅蓝＝已答，黄框＝标记</span></div>
        <div class="navq" id="navq">
          ${session.items.map((x, idx) => {
            const cls = [session.answers[x.qid] != null && session.answers[x.qid] !== '' ? 'done' : '',
              session.marks[x.qid] ? 'flag' : '', idx === session.i ? 'cur' : ''].join(' ').trim();
            return `<button class="${cls}" data-i="${idx}">${idx + 1}</button>`;
          }).join('')}
        </div>
      </div>`;

    // 选项点击
    app.querySelectorAll('[data-opt]').forEach(btn => btn.onclick = () => {
      if (revealed) return;
      session.answers[it.qid] = Number(btn.dataset.opt);
      saveSession();
      if (session.mode === 'practice') { /* 练习模式需点确认 */ }
      viewQuiz();
    });
    // 填空输入
    const fi = document.getElementById('fillInput');
    if (fi) {
      fi.oninput = () => { session.answers[it.qid] = fi.value; saveSession(); };
      fi.onkeydown = e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (session.mode === 'practice' && !revealed) document.getElementById('checkBtn')?.click();
          else document.getElementById('nextBtn')?.click();
        }
      };
      if (session.mode === 'practice' && revealed) fi.disabled = true;
    }
    document.getElementById('prevBtn').onclick = () => { session.i--; saveSession(); viewQuiz(); };
    document.getElementById('nextBtn').onclick = () => { session.i++; saveSession(); viewQuiz(); };
    document.getElementById('next2Btn') && (document.getElementById('next2Btn').onclick = () => {
      if (session.i === session.items.length - 1) finishSession(false);
      else { session.i++; saveSession(); viewQuiz(); }
    });
    const check = document.getElementById('checkBtn');
    if (check) check.onclick = () => {
      const ans = session.answers[it.qid];
      if (ans == null || ans === '') { toast('先作答再确认'); return; }
      session.revealed[it.qid] = true;
      session.recorded[it.qid] = true;
      Store.recordAnswer(it.qid, isCorrect(q, ans));
      saveSession(); viewQuiz();
    };
    document.getElementById('flagBtn').onclick = () => {
      session.marks[it.qid] = !session.marks[it.qid]; saveSession(); viewQuiz();
    };
    document.getElementById('starBtn').onclick = () => {
      Store.toggleStar(it.qid); viewQuiz();
    };
    const pb = document.getElementById('pauseBtn');
    if (pb) pb.onclick = () => {
      session.pauseRemain = Math.max(0, session.deadline - Date.now());
      session.paused = true;
      saveSession(); stopTimer(); viewQuiz();
    };
    const rb2 = document.getElementById('resumeBtn');
    if (rb2) rb2.onclick = () => {
      session.paused = false;
      session.deadline = Date.now() + session.pauseRemain;
      saveSession(); viewQuiz();
    };
    document.getElementById('reportBtn').onclick = () => {
      Store.addReport(it.qid);
      toast('已记录为“题目有问题”');
    };
    const sb = document.getElementById('submitBtn');
    if (sb) sb.onclick = () => {
      const un = session.items
        .map((x, idx) => ({ x, idx }))
        .filter(o => session.answers[o.x.qid] == null || session.answers[o.x.qid] === '');
      const list = un.slice(0, 10).map(o => o.idx + 1).join('、') + (un.length > 10 ? ' …' : '');
      if (confirmBox(un.length ? `还有 ${un.length} 题未作答（第 ${list} 题），确定交卷吗？` : '确定交卷吗？')) finishSession(false);
    };
    document.querySelectorAll('#navq button').forEach(b => b.onclick = () => {
      session.i = Number(b.dataset.i); saveSession(); viewQuiz();
    });

    // 键盘
    document.onkeydown = e => {
      if (session.paused) return;
      if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      if (['1', '2', '3', '4'].includes(k) && q.type !== 'fill') {
        const pos = Number(k) - 1; if (pos < order.length) { session.answers[it.qid] = order[pos]; saveSession(); viewQuiz(); }
      } else if (['a', 'b', 'c', 'd'].includes(k) && q.type !== 'fill') {
        const pos = k.charCodeAt(0) - 97; if (pos < order.length) { session.answers[it.qid] = order[pos]; saveSession(); viewQuiz(); }
      } else if (k === 'enter') {
        const n2 = document.getElementById('next2Btn');
        if (session.mode === 'practice' && !revealed) document.getElementById('checkBtn')?.click();
        else if (n2) n2.click();
        else document.getElementById('nextBtn')?.click();
      } else if (k === 'f') {
        document.getElementById('flagBtn')?.click();
      }
    };
    if (session.limitSec && !session.paused) startTimer();
  }

  /* ---------- 视图：结果 ---------- */
  function renderReviewItems(rec) {
    return rec.items.map((it, idx) => {
      const q = BY_ID.get(it.qid);
      if (!q) return '';
      const chosenText = answerText(q, it.chosen);
      const rightText = q.type === 'fill' ? (ansOf(q) || []).join(' / ') : optsOf(q)[q.answer];
      return `<div class="review ${it.correct ? 'ok' : 'bad'}">
        <div class="flex"><b>${idx + 1}.</b> <span class="chip">${typeName(q.type)}</span>
          <span class="muted tiny">${esc(lectureName(q.lecture))} · ${esc(q.ref || '')}</span>
          <span class="spacer"></span>
          <span class="chip ${it.correct ? 'ok' : 'bad'}">${it.correct ? '正确' : '错误'}</span></div>
        <div style="margin:6px 0 8px">${esc(stemOf(q))}</div>
        <div class="small">你的答案：<b class="${it.correct ? '' : 'muted'}">${esc(chosenText)}</b>
          ${it.correct ? '' : `　正确答案：<b>${esc(rightText)}</b>`}</div>
        ${q.type !== 'fill' && Array.isArray(optsOf(q)) ? `<div class="small muted" style="margin-top:4px">选项：${optsOf(q).map((o, i) => `${String.fromCharCode(65 + i)}. ${esc(o)}`).join('　')}</div>` : ''}
        <div class="explain" style="margin-top:8px"><b>解析</b>：${esc(expOf(q) || '')}</div>
      </div>`;
    }).join('');
  }

  function viewResult(id) {
    const rec = Store.attempts.find(a => a.id === id);
    if (!rec) { app.innerHTML = `<div class="empty">找不到这次作答记录。<a href="#/history">返回历史</a></div>`; return; }
    if (rec.mode === 'paper') {
      const p = PAPERS.find(x => x.id === rec.paper);
      const pct = rec.count ? Math.round(rec.correct / rec.count * 100) : 0;
      app.innerHTML = `<div class="card center">
        <p class="muted small">${fmtDate(rec.ts)} · 用时 ${fmtDur(rec.durationSec)}</p>
        <h2>${esc(p ? (lang() === 'en' ? (p.title_en || p.title) : p.title) : '试卷作答')}</h2>
        <div style="font-size:46px;font-weight:800">${pct}%</div>
        <p class="muted">自评 ${rec.correct} / ${rec.count} 分</p>
        <div class="flex" style="justify-content:center"><a class="btn primary" href="#/paper/${rec.paper}">查看/重做试卷</a>
        <a class="btn ghost" href="#/history">历史记录</a></div>
      </div>`;
      return;
    }
    const pct = rec.count ? Math.round(rec.correct / rec.count * 100) : 0;
    const byLec = {};
    rec.items.forEach(it => {
      const q = BY_ID.get(it.qid); if (!q) return;
      byLec[q.lecture] = byLec[q.lecture] || { n: 0, ok: 0 };
      byLec[q.lecture].n++; if (it.correct) byLec[q.lecture].ok++;
    });
    const wrongItems = rec.items.filter(x => !x.correct);
    const gr = GRADE(pct);
    const avgSec = rec.count ? Math.round(rec.durationSec / rec.count) : 0;
    const weak = Object.keys(byLec)
      .map(k => ({ k, n: byLec[k].n, ok: byLec[k].ok, p: Math.round(byLec[k].ok / byLec[k].n * 100) }))
      .filter(x => x.n >= 2 && x.p < 75)
      .sort((a, b) => a.p - b.p)
      .slice(0, 3);
    const weakNames = weak.map(w => lectureName(w.k)).join('、');
    const advice = pct >= 90 ? '整体掌握扎实，属于可以上考场的状态；把这次错的题过一遍、保持节奏即可。'
      : pct >= 80 ? '基础与主要考点已经稳住。' + (weak.length ? '薄弱集中在' + weakNames + '，建议按讲重练后再做一套混合卷。' : '再把错题重做一遍，追求稳定。')
      : pct >= 60 ? '概念有印象，但细节还不稳。先看错题解析，再针对薄弱讲次做 10–15 题的练习。'
      : '建议先回到手册对应页逐条过一遍，再用 10 题小卷建立信心，不要直接刷整卷。';

    app.innerHTML = `
      <div class="card">
        <div class="result-head">
          <div class="ring">
            <svg viewBox="0 0 128 128" aria-hidden="true">
              <defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" style="stop-color:var(--accent)"></stop>
                <stop offset="1" style="stop-color:var(--accent-2)"></stop>
              </linearGradient></defs>
              <circle class="track" cx="64" cy="64" r="54"></circle>
              <circle class="value" cx="64" cy="64" r="54" stroke-dasharray="339.3" stroke-dashoffset="${(339.3 * (1 - pct / 100)).toFixed(1)}"></circle>
            </svg>
            <div class="num">${pct}<small>%</small></div>
          </div>
          <div style="flex:1;min-width:230px">
            <p class="muted small">${rec.mode === 'practice' ? '练习' : '考试'} · ${fmtDate(rec.ts)} · 用时 ${fmtDur(rec.durationSec)}${rec.paper ? ' · ' + esc(paperTitle(rec.paper)) : ''}</p>
            <div class="flex" style="margin:8px 0 2px">
              <span class="chip ${gr.g === 'F' ? 'bad' : (gr.g === 'C' || gr.g === 'D') ? 'warn' : 'ok'}">${lang() === 'en' ? 'Grade' : '等级'} ${gr.g} · ${gr.label}</span>
              <span class="chip">正确率 ${pct}%</span>
              <span class="chip">平均每题 ${avgSec} 秒</span>
            </div>
            <h2 style="font-size:24px;margin:6px 0 4px">${pct >= 90 ? '深潜成功，状态极佳' : pct >= 75 ? '下潜顺利，继续加压' : pct >= 60 ? '触底了，再潜一层' : '需要重新下潜'}</h2>
            <p class="muted">答对 ${rec.correct} / ${rec.count} 题${rec.auto ? '（自动交卷）' : ''}</p>
            <div class="flex" style="margin-top:12px">
              <a class="btn primary" href="#/setup">再来一套</a>
              <button class="btn" id="redoSet">重做本套</button>
              ${wrongItems.length ? `<button class="btn" id="redoWrong">重练错题（${wrongItems.length}）</button>` : ''}
              <a class="btn ghost" href="#/history">历史记录</a>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>反馈报告</h2>
        <p>${advice}</p>
        ${weak.length ? `<p class="muted small">薄弱讲次：${weak.map(w => lectureName(w.k) + '（' + w.p + '%）').join('、')}</p>` : ''}
        <div class="flex" style="margin-top:12px">
          <button class="btn sm" id="copyReport">复制文字报告</button>
          <button class="btn sm" id="printReport">打印 / 存为 PDF</button>
          ${weak.length ? `<button class="btn sm" id="practiceWeak">练最弱的一讲</button>` : ''}
        </div>
      </div>

      <div class="card">
        <h2>分讲表现</h2>
        <div class="list">
          ${Object.keys(byLec).sort().map(k => {
            const v = byLec[k]; const p = Math.round(v.ok / v.n * 100);
            return `<div class="item"><div class="l" style="flex:1"><b>${esc(lectureName(k))}</b>
              <div class="bar" style="margin-top:6px"><i style="width:${p}%"></i></div></div>
              <span class="chip ${p >= 80 ? 'ok' : p >= 60 ? 'warn' : 'bad'}">${v.ok}/${v.n}</span></div>`;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <div class="flex" style="margin-bottom:8px"><h2 style="margin:0">逐题解析（${rec.count} 题）</h2>
          <span class="spacer"></span>
          <button class="btn sm" id="onlyWrong">只看错题（${wrongItems.length}）</button></div>
        <div id="reviewWrap">${renderReviewItems(rec)}</div>
      </div>`;

    const ow = document.getElementById('onlyWrong');
    if (ow) ow.onclick = () => {
      const wrap = document.getElementById('reviewWrap');
      wrap.classList.toggle('only-wrong');
      const on = wrap.classList.contains('only-wrong');
      ow.textContent = on ? '显示全部（' + rec.count + '）' : '只看错题（' + wrongItems.length + '）';
    };
    const copyBtn = document.getElementById('copyReport');
    if (copyBtn) copyBtn.onclick = () => {
      const lines = [];
      lines.push('DeepDive 反馈报告');
      lines.push('时间：' + fmtDate(rec.ts));
      lines.push('模式：' + (rec.mode === 'practice' ? '练习' : '考试') + '　范围：' + (rec.lectures && rec.lectures.length ? rec.lectures.join(' / ') : '全部'));
      lines.push(`得分：${rec.correct}/${rec.count}（${pct}%）　等级：${gr.g}（${gr.label}）　用时：${fmtDur(rec.durationSec)}　平均每题：${avgSec} 秒`);
      if (weak.length) lines.push('薄弱讲次：' + weak.map(w => lectureName(w.k) + '（' + w.p + '%）').join('、'));
      if (wrongItems.length) {
        lines.push('');
        lines.push('错题：');
        wrongItems.forEach((it, i) => {
          const q = BY_ID.get(it.qid); if (!q) return;
          const mine = it.chosen == null ? '（未作答）' : (q.type === 'fill' ? it.chosen : optsOf(q)[it.chosen]);
          const right = q.type === 'fill' ? (ansOf(q) || []).join(' / ') : optsOf(q)[q.answer];
          lines.push(`${i + 1}. [${lectureName(q.lecture)} ${q.ref || ''}] ${stemOf(q)}`);
          lines.push('   你的答案：' + mine);
          lines.push('   正确答案：' + right);
        });
      } else {
        lines.push('');
        lines.push('全部答对，无需复习错题。');
      }
      const text = lines.join('\n');
      const done = () => toast('报告已复制到剪贴板');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
      } else fallbackCopy(text, done);
    };
    function fallbackCopy(text, done) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('复制失败，请手动选择文本'); }
      document.body.removeChild(ta);
    }
    const pr = document.getElementById('printReport');
    if (pr) pr.onclick = () => window.print();
    const pw = document.getElementById('practiceWeak');
    if (pw) pw.onclick = () => {
      const s2 = newSession({ lectures: [weak[0].k], types: [], difficulty: 'mixed', count: 15, mode: 'practice', minutes: 0 });
      if (!s2.items.length) return;
      session = s2; saveSession(); location.hash = '#/quiz';
    };
    const rs = document.getElementById('redoSet');
    if (rs) rs.onclick = () => redoRecord(rec);
    const rw = document.getElementById('redoWrong');
    if (rw) rw.onclick = () => {
      const s = newSession({ lectures: [], types: [], difficulty: 'mixed', count: 9999, mode: 'practice', minutes: 0, qids: wrongItems.map(x => x.qid) });
      if (!s.items.length) return;
      session = s; saveSession(); location.hash = '#/quiz';
    };
  }

  /* ---------- 视图：历史 ---------- */
  function viewHistory() {
    const a = Store.attempts;
    const list = a.filter(r => {
      const okLec = !historyFilter.lec || ((r.lectures || []).includes(historyFilter.lec));
      const okMode = !historyFilter.mode || r.mode === historyFilter.mode;
      return okLec && okMode;
    });
    app.innerHTML = `
      <div class="flex" style="margin-bottom:12px"><h1 style="margin:0">历史记录</h1><span class="spacer"></span>
        <a class="btn ghost sm" href="#/">返回首页</a></div>

      <div class="card"><div class="flex">
        <select id="fLec" class="fill" style="max-width:250px">
          <option value="">全部讲次</option>
          ${LECTURES.map(l => `<option value="${l.id}" ${historyFilter.lec === l.id ? 'selected' : ''}>${esc(lectureName(l.id))}</option>`).join('')}
        </select>
        <select id="fMode" class="fill" style="max-width:150px">
          <option value="">全部模式</option>
          <option value="exam" ${historyFilter.mode === 'exam' ? 'selected' : ''}>考试</option>
          <option value="practice" ${historyFilter.mode === 'practice' ? 'selected' : ''}>练习</option>
        </select>
        <span class="spacer"></span>
        <span class="muted small">${list.length} / ${a.length} 条</span>
      </div></div>

      ${a.length ? (list.length ? `<div class="card"><table class="tb">
        <thead><tr><th>时间</th><th>模式</th><th>范围</th><th>得分</th><th>等级</th><th>用时</th><th></th></tr></thead>
        <tbody>${list.map(r => {
          const pct = r.count ? Math.round(r.correct / r.count * 100) : 0;
          const g = GRADE(pct);
          const scope = r.paper ? paperTitle(r.paper) : (r.lectures && r.lectures.length ? r.lectures.join(' / ') : '全部');
          return `<tr>
            <td>${fmtDate(r.ts)}</td>
            <td>${r.mode === 'practice' ? '练习' : (r.mode === 'paper' ? '试卷' : '考试')}</td>
            <td class="small">${esc(scope)}</td>
            <td><b style="color:${pct >= 80 ? 'var(--ok)' : pct >= 60 ? 'var(--warn)' : 'var(--bad)'}">${r.correct}/${r.count}</b> <span class="muted small">(${pct}%)</span></td>
            <td><span class="chip ${g.g === 'F' ? 'bad' : (g.g === 'C' || g.g === 'D') ? 'warn' : 'ok'}">${g.g}</span></td>
            <td class="small">${fmtDur(r.durationSec)}</td>
            <td class="right"><a class="btn sm" href="#/result/${r.id}">查看</a>
              <button class="btn sm" data-redo="${r.id}">重做</button>
              <button class="btn sm danger" data-del="${r.id}">删除</button></td></tr>`;
        }).join('')}</tbody></table></div>`
        : `<div class="empty">没有符合筛选条件的记录。</div>`)
      : `<div class="empty">还没有作答记录。去 <a href="#/setup">随机组卷</a> 做一套吧。</div>`}
      ${a.length ? `<div class="flex"><button class="btn ghost sm" id="clearHis">清空历史</button></div>` : ''}`;

    const fLec = document.getElementById('fLec');
    if (fLec) fLec.onchange = () => { historyFilter.lec = fLec.value; viewHistory(); };
    const fMode = document.getElementById('fMode');
    if (fMode) fMode.onchange = () => { historyFilter.mode = fMode.value; viewHistory(); };

    app.querySelectorAll('[data-redo]').forEach(b => b.onclick = () => {
      const rec = Store.attempts.find(x => x.id === b.dataset.redo);
      redoRecord(rec);
    });
    app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      if (!confirmBox('删除这条记录？')) return;
      Store.deleteAttempt(b.dataset.del); viewHistory();
    });
    const ch = document.getElementById('clearHis');
    if (ch) ch.onclick = () => { if (confirmBox('清空全部历史记录？错题本不受影响。')) { Store.clearAttempts(); viewHistory(); } };
  }

  /* ---------- 视图：错题本 ---------- */
  function viewWrong() {
    const entriesAll = Object.entries(Store.wrong)
      .map(([qid, w]) => ({ q: BY_ID.get(qid), w }))
      .filter(x => x.q)
      .sort((a, b) => (a.q.lecture === b.q.lecture ? b.w.n - a.w.n : a.q.lecture.localeCompare(b.q.lecture)));
    const entries = entriesAll.filter(x => !wrongFilter.lec || x.q.lecture === wrongFilter.lec);
    const active = entries.filter(x => !x.w.mastered);
    const mastered = entries.filter(x => x.w.mastered);

    const topicMap = {};
    entriesAll.forEach(({ q, w }) => {
      const k = (q.topic || '未分类').trim() || '未分类';
      topicMap[k] = topicMap[k] || { n: 0, wrong: 0, qids: [] };
      topicMap[k].n++; topicMap[k].wrong += w.n; topicMap[k].qids.push(q.id);
    });
    const topicGroups = Object.entries(topicMap).sort((a, b) => b[1].wrong - a[1].wrong);

    const renderRow = ({ q, w }) => `<div class="item">
        <div class="l" style="flex:1">
          <b style="font-weight:600">${esc(stemOf(q)).slice(0, 90)}${stemOf(q).length > 90 ? '…' : ''}</b>
          <span>${esc(lectureName(q.lecture))} · ${esc(q.ref || '')} · 错过 ${w.n} 次${w.mastered ? ' · 已掌握' : ''}</span>
        </div>
        <div class="flex">
          ${w.mastered ? `<button class="btn sm" data-unmaster="${q.id}">取消掌握</button>`
            : `<button class="btn sm" data-master="${q.id}">标记掌握</button>`}
          <button class="btn sm" data-view="${q.id}">看解析</button>
        </div></div>`;

    app.innerHTML = `
      <div class="flex" style="margin-bottom:12px"><h1 style="margin:0">错题本</h1><span class="spacer"></span>
        <a class="btn ghost sm" href="#/">返回首页</a></div>
      <div class="grid g3" style="margin-bottom:14px">
        <div class="stat"><b>${entriesAll.filter(x => !x.w.mastered).length}</b><span>待消灭</span></div>
        <div class="stat"><b>${entriesAll.filter(x => x.w.mastered).length}</b><span>已掌握</span></div>
        <div class="stat"><b>${entriesAll.length}</b><span>累计错题</span></div>
      </div>
      <div class="card"><div class="flex">
        <select id="wLec" class="fill" style="max-width:250px">
          <option value="">全部讲次</option>
          ${LECTURES.map(l => `<option value="${l.id}" ${wrongFilter.lec === l.id ? 'selected' : ''}>${esc(lectureName(l.id))}</option>`).join('')}
        </select>
        <span class="spacer"></span>
        <span class="muted small">当前显示 ${entries.length} / ${entriesAll.length} 题</span>
      </div></div>
      ${(!entries.length && entriesAll.length) ? `<div class="empty">该讲次还没有错题。切换到“全部讲次”看看。</div>` : ''}
      ${active.length ? `<div class="card"><div class="flex" style="margin-bottom:10px">
          <b>待消灭（${active.length}）</b><span class="spacer"></span>
          <button class="btn primary sm" id="practiceWrong">重练这 ${active.length} 题</button></div>
          <div class="list">${active.map(renderRow).join('')}</div></div>`
        : `<div class="empty">没有待消灭的错题。${mastered.length ? '已掌握的题在下面。' : '继续加油！'}</div>`}
      ${mastered.length ? `<div class="card"><b>已掌握（${mastered.length}）</b><div class="list">${mastered.map(renderRow).join('')}</div></div>` : ''}
      ${(Store.stars || []).length ? `<div class="card"><h2>收藏的题（${(Store.stars || []).length}）</h2>
        <div class="list">${(Store.stars || []).map(id => BY_ID.get(id)).filter(Boolean).map(q => `<div class="item">
          <div class="l" style="flex:1"><b>${esc(stemOf(q)).slice(0, 80)}${stemOf(q).length > 80 ? '…' : ''}</b>
          <span>${esc(lectureName(q.lecture))} · ${esc(q.ref || '')}</span></div>
          <div class="flex"><button class="btn sm" data-star-view="${q.id}">看解析</button>
          <button class="btn sm ghost" data-star-del="${q.id}">取消收藏</button></div></div>`).join('')}</div>
      </div>` : ''}
      ${topicGroups.length ? `<div class="card"><h2>按知识点聚合</h2>
        <div class="list">${topicGroups.slice(0, 12).map(([k, v], gi) => `<div class="item">
          <div class="l" style="flex:1"><b>${esc(k)}</b><span>${v.n} 题 · 累计错 ${v.wrong} 次</span></div>
          <button class="btn sm" data-tg="${gi}">练这一组</button></div>`).join('')}</div>
      </div>` : ''}`;

    const wLec = document.getElementById('wLec');
    if (wLec) wLec.onchange = () => { wrongFilter.lec = wLec.value; viewWrong(); };
    const pw = document.getElementById('practiceWrong');
    if (pw) pw.onclick = () => {
      const s = newSession({ lectures: [], types: [], difficulty: 'mixed', count: 9999, mode: 'practice', minutes: 0, qids: active.map(x => x.q.id) });
      if (!s.items.length) return;
      session = s; saveSession(); location.hash = '#/quiz';
    };
    app.querySelectorAll('[data-master]').forEach(b => b.onclick = () => { Store.setMastered(b.dataset.master, true); viewWrong(); });
    app.querySelectorAll('[data-unmaster]').forEach(b => b.onclick = () => { Store.setMastered(b.dataset.unmaster, false); viewWrong(); });
    app.querySelectorAll('[data-star-view]').forEach(b => b.onclick = () => {
      const s = newSession({ lectures: [], types: [], difficulty: 'mixed', count: 1, mode: 'practice', minutes: 0, qids: [b.dataset.starView] });
      session = s; saveSession(); location.hash = '#/quiz';
    });
    app.querySelectorAll('[data-star-del]').forEach(b => b.onclick = () => {
      Store.toggleStar(b.dataset.starDel); viewWrong();
    });
    app.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => {
      const g = topicGroups[Number(b.dataset.tg)];
      if (!g) return;
      const s = newSession({ lectures: [], types: [], difficulty: 'mixed', count: 9999, mode: 'practice', minutes: 0, qids: g[1].qids });
      if (!s.items.length) return;
      session = s; saveSession(); location.hash = '#/quiz';
    });
    app.querySelectorAll('[data-view]').forEach(b => b.onclick = () => {
      const q = BY_ID.get(b.dataset.view);
      const s = newSession({ lectures: [], types: [], difficulty: 'mixed', count: 9999, mode: 'practice', minutes: 0, qids: [q.id] });
      session = s; saveSession(); location.hash = '#/quiz';
    });
  }

  /* ---------- 视图：统计 ---------- */
  function viewStats() {
    const a = Store.attempts;
    const answered = a.reduce((s, x) => s + x.count, 0);
    const correct = a.reduce((s, x) => s + x.correct, 0);
    const acc = answered ? Math.round(correct / answered * 100) : 0;
    const seenN = Object.keys(Store.seen).length;

    const byLec = {};
    a.forEach(r => r.items.forEach(it => {
      const q = BY_ID.get(it.qid); if (!q) return;
      byLec[q.lecture] = byLec[q.lecture] || { n: 0, ok: 0 };
      byLec[q.lecture].n++; if (it.correct) byLec[q.lecture].ok++;
    }));
    const byType = {};
    a.forEach(r => r.items.forEach(it => {
      const q = BY_ID.get(it.qid); if (!q) return;
      byType[q.type] = byType[q.type] || { n: 0, ok: 0 };
      byType[q.type].n++; if (it.correct) byType[q.type].ok++;
    }));

    const last = a.slice(0, 10).reverse();
    const spark = last.length ? sparkline(last.map(r => r.count ? r.correct / r.count : 0)) : '';
    const pctOf = r => r.count ? Math.round(r.correct / r.count * 100) : 0;
    const avgPct = a.length ? Math.round(a.reduce((s, r) => s + pctOf(r), 0) / a.length) : 0;
    const bestPct = a.length ? Math.max(...a.map(pctOf)) : 0;
    const worstPct = a.length ? Math.min(...a.map(pctOf)) : 0;
    const totalSec = a.reduce((s, r) => s + (r.durationSec || 0), 0);
    const avgSecPerQ = answered ? Math.round(totalSec / answered) : 0;
    const lecRows = LECTURES.map(l => ({ l, n: (byLec[l.id] || {}).n || 0, ok: (byLec[l.id] || {}).ok || 0 }))
      .sort((x, y) => (x.n ? x.ok / x.n : 2) - (y.n ? y.ok / y.n : 2));
    const wrongTop = Object.entries(Store.wrong)
      .map(([qid, w]) => ({ q: BY_ID.get(qid), w })).filter(x => x.q)
      .sort((x, y) => y.w.n - x.w.n).slice(0, 5);
    const byDiff = {};
    a.forEach(r => r.items.forEach(it => {
      const q = BY_ID.get(it.qid); if (!q) return;
      const d = q.difficulty || 2;
      byDiff[d] = byDiff[d] || { n: 0, ok: 0 };
      byDiff[d].n++; if (it.correct) byDiff[d].ok++;
    }));
    const daySet = new Set(a.map(r => new Date(r.ts).toDateString()));
    let streak = 0;
    const cursor = new Date();
    if (!daySet.has(cursor.toDateString())) cursor.setDate(cursor.getDate() - 1);
    while (daySet.has(cursor.toDateString())) { streak++; cursor.setDate(cursor.getDate() - 1); }
    const issues = validateBank();
    const cnt = { mcq: 0, tf: 0, fill: 0 };
    BANK.forEach(q => { cnt[q.type] = (cnt[q.type] || 0) + 1; });

    app.innerHTML = `
      <div class="flex" style="margin-bottom:12px"><h1 style="margin:0">统计</h1><span class="spacer"></span>
        <a class="btn ghost sm" href="#/">返回首页</a></div>
      <div class="grid g4" style="margin-bottom:10px">
        <div class="stat"><b>${a.length}</b><span>作答次数</span></div>
        <div class="stat"><b>${avgPct}%</b><span>平均得分</span></div>
        <div class="stat"><b>${bestPct}%</b><span>最好成绩</span></div>
        <div class="stat"><b>${avgSecPerQ}s</b><span>平均每题</span></div>
      </div>
      <p class="muted small" style="margin:0 0 14px">累计答题 ${answered} 道 · 已覆盖 ${seenN}/${BANK.length} 题 · 总正确率 ${acc}% · 最低 ${worstPct}%</p>

      <div class="card"><div class="flex" style="margin-bottom:8px"><h2 style="margin:0">最近 10 次得分走势</h2>
        <span class="spacer"></span><span class="chip">连续学习 ${streak} 天</span></div>
        ${last.length ? spark : '<div class="empty">还没有数据</div>'}</div>

      <div class="card"><h2>讲次掌握度（弱项在前）</h2>
        <div class="list">${lecRows.map((r, idx) => {
          const p = r.n ? Math.round(r.ok / r.n * 100) : 0;
          const tag = (idx === 0 && r.n >= 3 && p < 75) ? '<span class="chip bad">最弱</span>' : '';
          return `<div class="item"><div class="l" style="flex:1"><b>${esc(lectureName(r.l.id))} ${tag}</b>
            <div class="bar" style="margin-top:6px"><i style="width:${p}%"></i></div></div>
            <span class="muted small">${r.n ? r.ok + '/' + r.n + '（' + p + '%）' : '未练'}</span>
            <button class="btn sm" data-prac="${r.l.id}">练</button></div>`;
        }).join('')}</div></div>

      <div class="card"><h2>难度正确率</h2>
        <div class="list">${[1, 2, 3].map(d => {
          const v = byDiff[d] || { n: 0, ok: 0 };
          const p = v.n ? Math.round(v.ok / v.n * 100) : 0;
          return `<div class="item"><div class="l" style="flex:1"><b>${DIFF_NAME[d]}</b>
            <div class="bar" style="margin-top:6px"><i style="width:${p}%"></i></div></div>
            <span class="muted small">${v.n ? v.ok + '/' + v.n + '（' + p + '%）' : '未练'}</span></div>`;
        }).join('')}</div></div>

      <div class="card"><h2>分题型正确率</h2>
        <div class="list">${['mcq', 'tf', 'fill'].map(t => {
          const v = byType[t] || { n: 0, ok: 0 };
          const p = v.n ? Math.round(v.ok / v.n * 100) : 0;
          return `<div class="item"><div class="l" style="flex:1"><b>${TYPE_NAME[t]}</b>
            <div class="bar" style="margin-top:6px"><i style="width:${p}%"></i></div></div>
            <span class="muted small">${v.n ? v.ok + '/' + v.n + '（' + p + '%）' : '未练'}</span></div>`;
        }).join('')}</div></div>

      <div class="card"><h2>最常做错的题</h2>
        ${wrongTop.length ? `<div class="list">${wrongTop.map(({ q, w }) => `<div class="item">
            <div class="l" style="flex:1"><b>${esc(stemOf(q)).slice(0, 80)}${stemOf(q).length > 80 ? '…' : ''}</b>
            <span>${esc(lectureName(q.lecture))} · ${esc(q.ref || '')} · 错过 ${w.n} 次${w.mastered ? ' · 已掌握' : ''}</span></div>
            <button class="btn sm" data-look="${q.id}">看解析</button></div>`).join('')}</div>`
          : '<div class="empty">还没有错题记录。</div>'}
      </div>

      <div class="card"><h2>题库体检</h2>
        <p class="muted small">共 ${BANK.length} 题：单选 ${cnt.mcq} · 判断 ${cnt.tf} · 填空 ${cnt.fill}${CUSTOM.length ? '（其中自定义 ' + CUSTOM.length + ' 题）' : ''}；每题均有解析与来源页码。</p>
        ${issues.length
          ? `<p class="small">发现 ${issues.length} 处结构异常：${issues.slice(0, 6).map(esc).join('；')}</p>`
          : '<p class="small" style="color:var(--ok)">结构检查通过：id 唯一、选项齐全、答案下标合法、解析完整。</p>'}
      </div>

      <div class="card"><h2>考试倒计时</h2>
        <p class="muted small">设置考试日期后，首页会显示剩余天数，并按天数给出每天建议题量。</p>
        <div class="flex">
          <input type="date" id="examDate" class="fill" style="max-width:220px" value="${Store.settings.examDate || ''}">
          <button class="btn sm" id="saveExam">保存</button>
          ${Store.settings.examDate ? `<button class="btn ghost sm" id="clearExam">清除</button>` : ''}
          <span class="muted small">${Store.settings.examDate ? (() => { const d = Math.ceil((new Date(Store.settings.examDate + 'T00:00:00') - new Date()) / 86400000); return d >= 0 ? '还有 ' + d + ' 天' : '日期已过'; })() : '尚未设置'}</span>
        </div>
      </div>

      <div class="card"><h2>术语卡</h2>
        <p class="muted small">已掌握 ${(Store.knownTerms || []).length} / ${TERMS.length} 个术语（${TERMS.length ? Math.round((Store.knownTerms || []).length / TERMS.length * 100) : 0}%）。</p>
        <div class="bar" style="margin:8px 0 12px"><i style="width:${TERMS.length ? Math.round((Store.knownTerms || []).length / TERMS.length * 100) : 0}%"></i></div>
        <a class="btn sm" href="#/cards">去背术语</a>
      </div>

      <div class="card"><h2>数据管理</h2>
        <p class="muted small">所有数据只保存在当前浏览器。换电脑或清缓存前，建议先导出备份。</p>
        <div class="flex">
          <button class="btn" id="exportBtn">导出数据（JSON）</button>
          ${(Store.reports || []).length ? `<button class="btn" id="exportReports">导出问题题单（${(Store.reports || []).length}）</button>` : ''}
          <label class="btn" style="cursor:pointer">导入数据<input type="file" id="importFile" accept="application/json" style="display:none"></label>
          <button class="btn danger" id="resetBtn">清空全部数据</button>
          <button class="btn" id="hardRefresh">检查更新 / 清除缓存</button>
        </div>
        <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
        <p class="muted small">题目包：导入一个 JSON 数组即可扩充题库（会校验 id、题型、选项、答案与解析）。</p>
        <div class="flex">
          <label class="btn" style="cursor:pointer">导入题目包<input type="file" id="importBank" accept="application/json" style="display:none"></label>
          ${CUSTOM.length ? `<button class="btn" id="exportBank">导出我的题目包（${CUSTOM.length} 题）</button>
          <button class="btn danger" id="clearBank">清空自定义题</button>` : ''}
        </div></div>`;

    app.querySelectorAll('[data-prac]').forEach(b => b.onclick = () => {
      const s2 = newSession({ lectures: [b.dataset.prac], types: [], difficulty: 'mixed', count: 15, mode: 'practice', minutes: 0 });
      if (!s2.items.length) return;
      session = s2; saveSession(); location.hash = '#/quiz';
    });
    app.querySelectorAll('[data-look]').forEach(b => b.onclick = () => {
      const s2 = newSession({ lectures: [], types: [], difficulty: 'mixed', count: 1, mode: 'practice', minutes: 0, qids: [b.dataset.look] });
      session = s2; saveSession(); location.hash = '#/quiz';
    });
    const se = document.getElementById('saveExam');
    if (se) se.onclick = () => {
      const v = document.getElementById('examDate').value;
      Store.setSetting('examDate', v);
      toast(v ? '已保存考试日期' : '已清除考试日期');
      viewStats();
    };
    const ce = document.getElementById('clearExam');
    if (ce) ce.onclick = () => { Store.setSetting('examDate', ''); viewStats(); };
    const er = document.getElementById('exportReports');
    if (er) er.onclick = () => {
      const rows = Store.reports.map(r => {
        const q = BY_ID.get(r.qid) || {};
        return { id: r.qid, ts: new Date(r.ts).toISOString(), stem: stemOf(q) || '', lecture: q.lecture || '', ref: q.ref || '' };
      });
      const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'deepdive-reported-questions.json';
      a.click(); URL.revokeObjectURL(a.href);
    };
    document.getElementById('exportBtn').onclick = () => {
      const blob = new Blob([Store.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `deepdive-${new Date().toISOString().slice(0, 10)}.json`;
      a.click(); URL.revokeObjectURL(a.href);
    };
    document.getElementById('importFile').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try { Store.importJSON(r.result); toast('导入成功'); viewStats(); }
        catch (err) { toast('导入失败：' + err.message); }
      };
      r.readAsText(f);
    };
    const ib = document.getElementById('importBank');
    if (ib) ib.onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const arr = JSON.parse(rd.result);
          if (!Array.isArray(arr)) throw new Error('需要 JSON 数组');
          const errs = [], okList = [];
          arr.forEach((q, i) => {
            const err = checkQuestion(q);
            if (err) { errs.push(`第 ${i + 1} 题：${err}`); return; }
            if (BY_ID.has(q.id)) { errs.push(`第 ${i + 1} 题：id ${q.id} 已存在`); return; }
            okList.push(q);
          });
          if (okList.length) {
            Store.addCustom(okList);
            toast(`已导入 ${okList.length} 题${errs.length ? '，跳过 ' + errs.length + ' 题' : ''}`);
            if (errs.length) console.warn('题目包问题：', errs);
            setTimeout(() => location.reload(), 800);
          } else {
            toast('没有可导入的题：' + (errs[0] || '格式不对'));
          }
        } catch (err) { toast('导入失败：' + err.message); }
      };
      rd.readAsText(f);
    };
    const eb = document.getElementById('exportBank');
    if (eb) eb.onclick = () => {
      const blob = new Blob([JSON.stringify(CUSTOM, null, 1)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'deepdive-custom-questions.json';
      a.click(); URL.revokeObjectURL(a.href);
    };
    const cb = document.getElementById('clearBank');
    if (cb) cb.onclick = () => {
      if (confirmBox('清空全部自定义题？（内置题库不受影响）')) { Store.clearCustom(); location.reload(); }
    };
    const hr = document.getElementById('hardRefresh');
    if (hr) hr.onclick = () => {
      const done = () => { location.reload(); };
      try {
        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.getRegistrations().then(rs => Promise.all(rs.map(r => r.unregister()))).catch(() => {});
        }
        if ('caches' in window) {
          caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).then(done).catch(done);
        } else done();
      } catch (e) { done(); }
    };
    document.getElementById('resetBtn').onclick = () => {
      if (confirmBox('确定清空全部历史、错题与统计吗？此操作不可恢复。')) { Store.resetAll(); toast('已清空'); viewHome(); }
    };
  }

  function sparkline(values) {
    const W = 900, H = 120, P = 18;
    const n = values.length;
    const xs = i => P + (n === 1 ? (W - 2 * P) / 2 : i * (W - 2 * P) / (n - 1));
    const ys = v => H - P - v * (H - 2 * P);
    const pts = values.map((v, i) => `${xs(i).toFixed(1)},${ys(v).toFixed(1)}`).join(' ');
    const dots = values.map((v, i) => `<circle cx="${xs(i).toFixed(1)}" cy="${ys(v).toFixed(1)}" r="3.5" style="fill:var(--accent)"></circle>`).join('');
    const grid = [0, 0.5, 1].map(v => `<line x1="${P}" x2="${W - P}" y1="${ys(v)}" y2="${ys(v)}" style="stroke:var(--line)"></line>`).join('');
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
      ${grid}<polyline points="${pts}" fill="none" style="stroke:var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></polyline>${dots}</svg>`;
  }

  /* ---------- 视图：考试（结构化试卷） ---------- */
  const PAPERS = Array.isArray(window.PAPERS) ? window.PAPERS : [];
  let paperTimer = null;

  function paperTitle(id) {
    const p = PAPERS.find(x => x.id === id);
    return p ? (lang() === 'en' ? (p.title_en || p.title) : p.title) : '';
  }
  function paperBest(id) {
    const rs = Store.attempts.filter(r => r.paper === id);
    if (!rs.length) return null;
    return Math.max(...rs.map(r => r.count ? Math.round(r.correct / r.count * 100) : 0));
  }
  function paperState(id) {
    const key = 'deepdive_paper_' + id;
    let st = null;
    try { st = JSON.parse(localStorage.getItem(key)); } catch (e) {}
    const p = PAPERS.find(x => x.id === id);
    if (!st) st = { answers: {}, marks: {}, submitted: false, startedAt: Date.now(), deadline: Date.now() + (p ? p.minutes : 120) * 60000 };
    return st;
  }
  function savePaperState(id, st) {
    try { localStorage.setItem('deepdive_paper_' + id, JSON.stringify(st)); } catch (e) {}
  }
  function stopPaperTimer() { if (paperTimer) { clearInterval(paperTimer); paperTimer = null; } }

  function viewExams() {
    const real = PAPERS.filter(p => p.kind === '真题');
    const mock = PAPERS.filter(p => p.kind !== '真题');
    const card = p => {
      const best = paperBest(p.id);
      return `<div class="card paper-card" style="margin:0">
        <div class="flex" style="margin-bottom:8px">
          <span class="muted small">${p.questions.length} 大题 · ${p.total} 分 · ${p.minutes} 分钟</span>
          <span class="spacer"></span>
          ${best == null ? '' : `<span class="chip ok">最佳 ${best}%</span>`}
        </div>
        <h2 style="margin:4px 0 6px">${esc(lang() === 'en' ? (p.title_en || p.title) : p.title)}</h2>
        <div class="flex" style="margin-top:10px">
          <button class="btn primary sm" data-start="${p.id}">开始作答</button>
          ${best != null ? `<a class="btn sm" href="#/history">查看记录</a>` : ''}
        </div>
      </div>`;
    };
    app.innerHTML = `
      <div class="flex" style="margin-bottom:12px"><h1 style="margin:0">考试</h1>
        <span class="chip">${PAPERS.length} 套</span><span class="spacer"></span>
        <a class="btn ghost sm" href="#/">返回首页</a></div>

      <h2 class="section-title">真题 <span class="muted small">${real.length} 套</span></h2>
      <div class="grid g2">${real.map(card).join('')}</div>

      <h2 class="section-title" style="margin-top:22px">模拟卷 <span class="muted small">${mock.length} 套</span></h2>
      <div class="grid g2">${mock.map(card).join('')}</div>

      <div class="card" style="margin-top:18px">
        <h2>说明</h2>
        <p class="muted small">按原卷题型与分值作答（简答/计算/画图），交卷后对照标准答案自评打分；考试题不进入随机组卷。</p>
      </div>`;
    app.querySelectorAll('[data-start]').forEach(b => b.onclick = () => { location.hash = '#/paper/' + b.dataset.start; });
  }

  function viewPaper(id) {
    const p = PAPERS.find(x => x.id === id);
    if (!p) { app.innerHTML = '<div class="empty">找不到这套卷。<a href="#/exams">返回考试</a></div>'; return; }
    const st = paperState(id);
    const en = lang() === 'en';
    const tx = (zh, e) => en ? (e || zh) : zh;
    const keyOf = (q, pt) => q.n + (pt.label || '');
    const score = p.questions.reduce((s, q) => s + q.parts.reduce((t, pt) => t + (st.marks[keyOf(q, pt)] ? Number(pt.marks || 0) : 0), 0), 0);
    const left = Math.max(0, Math.round((st.deadline - Date.now()) / 1000));

    app.innerHTML = `
      <div class="flex" style="margin-bottom:10px">
        <a class="btn ghost sm" href="#/exams">← 返回</a>
        <h1 style="margin:0;font-size:22px">${esc(lang() === 'en' ? (p.title_en || p.title) : p.title)}</h1>
        <span class="chip">${p.total} 分</span>
        <span class="spacer"></span>
        ${st.submitted ? '<span class="chip ok">已交卷</span>' : `<span class="timer" id="ptimer">${fmtDur(left)}</span>`}
      </div>
      ${st.submitted ? `<div class="card"><b>自评得分：${score} / ${p.total}</b>　<span class="muted small">勾选每个小题的“已得分”，系统按分值累计。</span></div>` : ''}
      ${p.questions.map(q => `<div class="card paper-q">
        <div class="flex" style="margin-bottom:6px"><b style="font-size:16px">Q${q.n}</b><span class="chip">${q.marks} 分</span></div>
        ${q.stem ? `<div class="qstem" style="font-size:16px">${esc(tx(q.stem, q.stem_en)).replace(/\n/g, '<br>')}</div>` : ''}
        ${q.parts.map(pt => {
          const k = keyOf(q, pt);
          return `<div class="paper-part">
            <div class="flex"><b>${pt.label ? '(' + pt.label + ')' : ''}</b><span class="muted small">${pt.marks} 分</span></div>
            ${pt.q ? `<div class="small" style="margin:4px 0">${esc(tx(pt.q, pt.q_en)).replace(/\n/g, '<br>')}</div>` : ''}
            ${st.submitted
              ? `<div class="explain"><b>标准答案</b><div style="margin-top:4px">${esc(tx(pt.answer, pt.answer_en)).replace(/\n/g, '<br>')}</div></div>
                 <button class="btn sm ${st.marks[k] ? 'primary' : ''}" data-mark="${k}" style="margin-top:8px">${st.marks[k] ? '✓ 已得分' : '标记得分'}</button>`
              : `<textarea class="fill paper-input" data-ans="${k}" rows="3" placeholder="在这里作答…">${esc(st.answers[k] || '')}</textarea>`}
          </div>`;
        }).join('')}
      </div>`).join('')}
      ${st.submitted
        ? `<div class="flex" style="margin-top:6px"><button class="btn primary" id="savePaperScore">保存成绩到历史</button>
             <button class="btn" id="resetPaper">重新作答</button><span class="spacer"></span>
             <span class="muted small">当前自评：${score} / ${p.total}</span></div>`
        : `<div class="flex" style="margin-top:6px"><button class="btn primary" id="submitPaper">交卷并查看答案</button>
             <span class="spacer"></span><span class="muted small">答案会自动保存，可随时离开再回来。</span></div>`}`;

    app.querySelectorAll('[data-ans]').forEach(t => t.oninput = () => {
      st.answers[t.dataset.ans] = t.value;
      savePaperState(id, st);
    });
    app.querySelectorAll('[data-mark]').forEach(b => b.onclick = () => {
      const k = b.dataset.mark;
      st.marks[k] = !st.marks[k];
      savePaperState(id, st);
      viewPaper(id);
    });
    const submit = document.getElementById('submitPaper');
    if (submit) submit.onclick = () => {
      if (!confirmBox('交卷并查看标准答案？')) return;
      st.submitted = true; savePaperState(id, st); stopPaperTimer(); viewPaper(id);
    };
    const saveScore = document.getElementById('savePaperScore');
    if (saveScore) saveScore.onclick = () => {
      const rec = {
        id: 'p' + Date.now().toString(36), paper: id, mode: 'paper', ts: Date.now(),
        lectures: [], types: [], count: p.total, correct: score,
        durationSec: Math.round((Date.now() - st.startedAt) / 1000), items: []
      };
      Store.addAttempt(rec);
      toast('成绩已保存');
      location.hash = '#/history';
    };
    const reset = document.getElementById('resetPaper');
    if (reset) reset.onclick = () => {
      if (!confirmBox('清除本卷作答与自评，重新开始？')) return;
      try { localStorage.removeItem('deepdive_paper_' + id); } catch (e) {}
      viewPaper(id);
    };

    stopPaperTimer();
    if (!st.submitted) {
      paperTimer = setInterval(() => {
        if (location.hash.indexOf('#/paper/' + id) < 0) { stopPaperTimer(); return; }
        const remain = Math.max(0, Math.round((st.deadline - Date.now()) / 1000));
        const el = document.getElementById('ptimer');
        if (el) { el.textContent = fmtDur(remain); el.classList.toggle('warn', remain <= 60); }
        if (remain <= 0) {
          stopPaperTimer();
          const s2 = paperState(id);
          if (!s2.submitted) { s2.submitted = true; savePaperState(id, s2); viewPaper(id); toast('时间到，已自动交卷'); }
        }
      }, 500);
    }
  }

  /* ---------- 视图：按章背诵 ---------- */
  const MEM = Array.isArray(window.MEMORY) ? window.MEMORY : [];
  const memState = { session: -1, mode: 'both' };

  const memDone = () => new Set(Store.settings.memoryDone || []);
  const memPer = () => Math.max(1, Math.min(4, Number(Store.settings.memoryPer) || 2));
  function memSessions() {
    const per = memPer(), out = [];
    for (let i = 0; i < MEM.length; i += per) out.push(MEM.slice(i, i + per).map(x => x.id));
    return out;
  }
  function memCurrent() {
    if (memState.session >= 0) return memState.session;
    const done = memDone(), ss = memSessions();
    const idx = ss.findIndex(s => s.some(id => !done.has(id)));
    return idx < 0 ? Math.max(0, ss.length - 1) : idx;
  }
  function memToggle(id) {
    const done = memDone();
    if (done.has(id)) done.delete(id); else done.add(id);
    Store.setSetting('memoryDone', [...done]);
  }
  function memTable(tb) {
    return `<div class="mem-table-wrap"><table class="tb mem-table">${tb.rows.map((row, ri) => `<tr>${row.map(c => {
      const parts = String(c).split('<br>');
      const tag = ri === 0 ? 'th' : 'td';
      return `<${tag}>${parts.map(p => `<div>${esc(p)}</div>`).join('')}</${tag}>`;
    }).join('')}</tr>`).join('')}</table></div>`;
  }
  function viewMemory() {
    if (!MEM.length) { app.innerHTML = '<div class="empty">背诵内容没有加载（data/memory.js）。</div>'; return; }
    const done = memDone(), ss = memSessions(), cur = memCurrent();
    const pct = Math.round(done.size / MEM.length * 100);
    const session = ss[cur] || [];
    const byId = {}; MEM.forEach(x => { byId[x.id] = x; });
    const mode = memState.mode;
    const showEn = mode !== 'zh';
    const showZh = mode !== 'en';

    app.innerHTML = `
      <div class="flex" style="margin-bottom:12px"><h1 style="margin:0">按章背诵</h1>
        <span class="chip">已记完 ${done.size}/${MEM.length} 章</span>
        <span class="spacer"></span>
        <a class="btn ghost sm" href="#/">返回首页</a></div>

      <div class="card">
        <div class="progress" style="margin-bottom:14px"><i style="width:${pct}%"></i></div>
        <div class="flex">
          <b>每次记</b>
          <div class="seg" id="memPerSeg">${[1, 2, 3, 4].map(n => `<button data-n="${n}" class="${memPer() === n ? 'on' : ''}">${n} 章</button>`).join('')}</div>
          <span class="spacer"></span>
          <div class="seg" id="memModeSeg">
            <button data-m="both" class="${mode === 'both' ? 'on' : ''}">双语</button>
            <button data-m="en" class="${mode === 'en' ? 'on' : ''}">只看英文</button>
            <button data-m="zh" class="${mode === 'zh' ? 'on' : ''}">只看中文</button>
          </div>
        </div>
        <p class="muted small" style="margin:10px 0 0">共 ${MEM.length} 章，按每次 ${memPer()} 章分成 ${ss.length} 次；当前第 ${cur + 1} 次：${session.map(id => esc(byId[id].title)).join(' + ')}。</p>
        <div class="list" style="margin-top:10px">${ss.map((ids, i) => {
          const allDone = ids.every(id => done.has(id));
          return `<div class="item"><div class="l"><b>第 ${i + 1} 次</b><span>${ids.map(id => esc(byId[id].title)).join(' + ')}</span></div>
            <div class="flex"><span class="chip ${allDone ? 'ok' : ''}">${allDone ? '已完成' : ids.filter(id => done.has(id)).length + '/' + ids.length}</span>
            <button class="btn sm" data-jump="${i}">背这一组</button></div></div>`;
        }).join('')}</div>
      </div>

      <div id="memReader">
        ${session.map(id => {
          const ch = byId[id];
          const isDone = done.has(id);
          return `<div class="card mem-chapter">
            <div class="flex" style="margin-bottom:6px">
              <h2 style="margin:0">${esc(ch.title)}</h2>
              <span class="chip ${isDone ? 'ok' : ''}">${isDone ? '已记完' : '未记完'}</span>
              <span class="spacer"></span>
              <button class="btn sm ${isDone ? '' : 'primary'}" data-done="${id}">${isDone ? '撤销' : '标记已记完'}</button>
            </div>
            <p class="muted small" style="margin:0 0 12px">${esc(ch.title_en)}</p>
            ${ch.sections.map(sec => `
              <div class="mem-sec">
                <h3 class="mem-h">${esc(sec.h)}</h3>
                ${(sec.items || []).map(it => `<div class="mem-item">
                  ${showEn && it.en ? `<div class="mem-en">${esc(it.en)}</div>` : ''}
                  ${showZh && it.zh ? `<div class="mem-zh">${esc(it.zh)}</div>` : ''}
                </div>`).join('')}
                ${(sec.tables || []).map(tb => memTable(tb)).join('')}
              </div>`).join('')}
          </div>`;
        }).join('')}
      </div>

      <div class="flex" style="margin-top:6px">
        <button class="btn" id="memPrev" ${cur === 0 ? 'disabled' : ''}>← 上一组</button>
        <button class="btn" id="memNext" ${cur >= ss.length - 1 ? 'disabled' : ''}>下一组 →</button>
        <span class="spacer"></span>
        <button class="btn ghost sm" id="memReset">重置背诵进度</button>
      </div>
      <p class="tiny muted" style="margin-top:10px">进度只保存在本机浏览器；「只看英文 / 只看中文」适合自测。</p>`;

    app.querySelectorAll('#memPerSeg button').forEach(b => b.onclick = () => {
      Store.setSetting('memoryPer', Number(b.dataset.n));
      memState.session = -1;
      viewMemory();
    });
    app.querySelectorAll('#memModeSeg button').forEach(b => b.onclick = () => { memState.mode = b.dataset.m; viewMemory(); });
    app.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { memState.session = Number(b.dataset.jump); viewMemory(); window.scrollTo(0, 0); });
    app.querySelectorAll('[data-done]').forEach(b => b.onclick = () => { memToggle(b.dataset.done); memState.session = cur; viewMemory(); });
    const prev = document.getElementById('memPrev');
    if (prev) prev.onclick = () => { memState.session = Math.max(0, cur - 1); viewMemory(); window.scrollTo(0, 0); };
    const next = document.getElementById('memNext');
    if (next) next.onclick = () => { memState.session = Math.min(ss.length - 1, cur + 1); viewMemory(); window.scrollTo(0, 0); };
    document.getElementById('memReset').onclick = () => {
      if (confirmBox('重置全部背诵进度？')) { Store.setSetting('memoryDone', []); memState.session = -1; viewMemory(); }
    };
  }

  /* ---------- 视图：知识点 ---------- */
  function topicRows() {
    const meta = {};
    BANK.forEach(q => {
      const k = (q.topic || '未分类').trim() || '未分类';
      const m = meta[k] || (meta[k] = { n: 0, lec: new Set(), qids: [] });
      m.n++; m.lec.add(q.lecture); m.qids.push(q.id);
    });
    const acc = {};
    Store.attempts.forEach(r => (r.items || []).forEach(it => {
      const q = BY_ID.get(it.qid); if (!q) return;
      const k = (q.topic || '未分类').trim() || '未分类';
      const a = acc[k] || (acc[k] = { done: 0, ok: 0 });
      a.done++; if (it.correct) a.ok++;
    }));
    const wrongs = {};
    Object.entries(Store.wrong).forEach(([id, w]) => {
      const q = BY_ID.get(id); if (!q) return;
      const k = (q.topic || '未分类').trim() || '未分类';
      wrongs[k] = (wrongs[k] || 0) + (w.n || 0);
    });
    return Object.keys(meta).map(k => ({
      k, n: meta[k].n, lec: [...meta[k].lec].sort(), qids: meta[k].qids,
      done: (acc[k] || {}).done || 0, ok: (acc[k] || {}).ok || 0,
      wrong: wrongs[k] || 0,
      p: acc[k] && acc[k].done ? Math.round(acc[k].ok / acc[k].done * 100) : null
    }));
  }

  function viewTopics() {
    let rows = topicRows();
    if (topicFilter.lec) rows = rows.filter(r => r.lec.includes(topicFilter.lec));
    if (topicFilter.q) {
      const s = topicFilter.q.toLowerCase();
      rows = rows.filter(r => r.k.toLowerCase().includes(s));
    }
    rows.sort((a, b) => (a.p == null ? 101 : a.p) - (b.p == null ? 101 : b.p) || b.n - a.n);

    app.innerHTML = `
      <div class="flex" style="margin-bottom:12px"><h1 style="margin:0">知识点</h1>
        <span class="chip">${rows.length} 个</span><span class="spacer"></span>
        <a class="btn ghost sm" href="#/">返回首页</a></div>
      <div class="card"><div class="flex">
        <input class="fill" id="tq" placeholder="搜索知识点…" style="max-width:260px" value="${esc(topicFilter.q)}">
        <select id="tLec" class="fill" style="max-width:240px">
          <option value="">全部讲次</option>
          ${LECTURES.map(l => `<option value="${l.id}" ${topicFilter.lec === l.id ? 'selected' : ''}>${esc(lectureName(l.id))}</option>`).join('')}
        </select>
        <span class="spacer"></span><span class="muted small">按正确率从低到高</span>
      </div></div>
      ${rows.length ? `<div class="card"><div class="list">${rows.map((r, i) => {
        const p = r.p == null ? 0 : r.p;
        return `<div class="item">
          <div class="l" style="flex:1;min-width:0">
            <b>${esc(r.k)} ${r.wrong ? `<span class="chip bad">错 ${r.wrong}</span>` : ''}</b>
            <span>${r.lec.map(id => lectureName(id).split(' · ')[0]).join(' / ')} · 共 ${r.n} 题 · ${r.done ? '做过 ' + r.done + ' 题（' + p + '%）' : '未练'}</span>
            <div class="bar" style="margin-top:6px"><i style="width:${p}%"></i></div>
          </div>
          <div class="flex">
            <button class="btn sm" data-tp="${i}" data-n="10">练 10 题</button>
            <button class="btn sm primary" data-tp="${i}" data-n="0">练全部</button>
          </div></div>`;
      }).join('')}</div></div>` : '<div class="empty">没有匹配的知识点。</div>'}`;

    const tq = document.getElementById('tq');
    if (tq) tq.oninput = () => {
      topicFilter.q = tq.value;
      const pos = tq.selectionStart;
      viewTopics();
      const el = document.getElementById('tq');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
    const tl = document.getElementById('tLec');
    if (tl) tl.onchange = () => { topicFilter.lec = tl.value; viewTopics(); };
    app.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => {
      const r = rows[Number(b.dataset.tp)]; if (!r) return;
      const n = Number(b.dataset.n) || r.qids.length;
      const s2 = newSession({ lectures: [], types: [], difficulty: 'mixed', count: n, mode: 'practice', minutes: 0, qids: r.qids });
      if (!s2.items.length) return;
      session = s2; saveSession(); location.hash = '#/quiz';
    });
  }

  /* ---------- 视图：术语卡 ---------- */
  function buildCards() {
    const known = new Set(Store.knownTerms || []);
    const un = TERMS.filter(x => !known.has(x.t));
    const kn = TERMS.filter(x => known.has(x.t));
    shuffle(un); shuffle(kn);
    cards.order = un.concat(kn).map(x => x.t);
    cards.i = 0; cards.flip = false;
  }

  function viewCards() {
    if (!TERMS.length) { app.innerHTML = '<div class="empty">术语表没有加载（data/terms.js）。</div>'; return; }
    if (!cards.order.length) buildCards();
    const known = new Set(Store.knownTerms || []);
    const total = TERMS.length;
    const cur = TERM_BY.get(cards.order[cards.i]) || TERMS[0];
    const isZh = cards.mode === 'zh2en';
    const front = isZh ? (cur.tz || cur.dz || cur.t) : cur.t;
    const backTitle = isZh ? cur.t : (cur.tz || '');
    const pct = total ? Math.round(known.size / total * 100) : 0;

    app.innerHTML = `
      <div class="flex" style="margin-bottom:12px"><h1 style="margin:0">术语卡</h1>
        <span class="chip">已掌握 ${known.size}/${total}</span>
        <span class="spacer"></span>
        <div class="seg" id="cardMode">
          <button data-m="en2zh" class="${isZh ? '' : 'on'}">英 → 中</button>
          <button data-m="zh2en" class="${isZh ? 'on' : ''}">中 → 英</button>
        </div>
      </div>
      <div class="progress" style="margin-bottom:16px"><i style="width:${pct}%"></i></div>

      <div class="flashcard ${cards.flip ? 'flipped' : ''}" id="flashcard">
        <div class="fc-inner">
          <div class="fc-face fc-front">
            <span class="fc-label">${isZh ? '中文' : 'TERM'}</span>
            <div class="fc-term">${esc(front)}</div>
            <div class="fc-hint">点击卡片 / 空格 翻面</div>
          </div>
          <div class="fc-face fc-back">
            <span class="fc-label">${isZh ? 'ENGLISH' : '释义'}</span>
            <div class="fc-title">${esc(backTitle)}</div>
            ${cur.dz ? `<div class="fc-def">${esc(cur.dz)}</div>` : ''}
            ${cur.d ? `<div class="fc-def en">${esc(cur.d)}</div>` : ''}
          </div>
        </div>
      </div>

      <div class="flex" style="margin-top:16px">
        <button class="btn" id="prevCard" ${cards.i === 0 ? 'disabled' : ''}>← 上一个</button>
        <button class="btn" id="flipCard">翻面</button>
        <button class="btn danger" id="unknownCard">不认识</button>
        <button class="btn primary" id="knownCard">认识</button>
        <span class="spacer"></span>
        <span class="muted small">${cards.i + 1} / ${total}</span>
        <button class="btn ghost sm" id="resetCards">重置进度</button>
      </div>
      <p class="tiny muted" style="margin-top:10px">快捷键：<span class="kbd">空格</span> 翻面 · <span class="kbd">1</span> 认识 · <span class="kbd">2</span> 不认识 · <span class="kbd">←</span>/<span class="kbd">→</span> 切换</p>`;

    const fc = document.getElementById('flashcard');
    const flip = () => { cards.flip = !cards.flip; fc.classList.toggle('flipped'); };
    fc.onclick = flip;
    document.getElementById('flipCard').onclick = flip;
    const go = (delta, mark) => {
      if (mark === true) Store.addKnownTerm(cur.t);
      else if (mark === false) Store.removeKnownTerm(cur.t);
      if (delta > 0 && cards.i < cards.order.length - 1) { cards.i++; cards.flip = false; viewCards(); }
      else if (delta > 0) { buildCards(); viewCards(); }
      else if (delta < 0 && cards.i > 0) { cards.i--; cards.flip = false; viewCards(); }
    };
    document.getElementById('knownCard').onclick = () => go(1, true);
    document.getElementById('unknownCard').onclick = () => go(1, false);
    document.getElementById('prevCard').onclick = () => go(-1, null);
    document.getElementById('resetCards').onclick = () => {
      if (confirmBox('重置全部术语的掌握进度？')) { Store.clearKnownTerms(); buildCards(); viewCards(); }
    };
    app.querySelectorAll('#cardMode button').forEach(b => b.onclick = () => { cards.mode = b.dataset.m; viewCards(); });
    document.onkeydown = e => {
      if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === ' ') { e.preventDefault(); flip(); }
      else if (e.key === '1') go(1, true);
      else if (e.key === '2') go(1, false);
      else if (e.key === 'ArrowRight') go(1, null);
      else if (e.key === 'ArrowLeft') go(-1, null);
    };
  }

  /* ---------- 路由 ---------- */
  function router() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const path = raw.split('?')[0];
    const parts = path.split('/').filter(Boolean);
    document.querySelectorAll('[data-nav]').forEach(a => {
      const target = a.getAttribute('href').replace('#/', '').split('/')[0];
      a.classList.toggle('active', (parts[0] || '') === target);
    });
    window.scrollTo(0, 0);
    switch (parts[0]) {
      case undefined: viewHome(); break;
      case 'setup': viewSetup(); break;
      case 'quiz': viewQuiz(); break;
      case 'result': viewResult(parts[1]); break;
      case 'history': viewHistory(); break;
      case 'wrong': viewWrong(); break;
      case 'stats': viewStats(); break;
      case 'cards': viewCards(); break;
      case 'topics': viewTopics(); break;
      case 'memory': viewMemory(); break;
      case 'exams': viewExams(); break;
      case 'paper': viewPaper(parts[1]); break;
      default: viewHome();
    }
  }

  window.addEventListener('hashchange', () => { stopTimer(); stopPaperTimer(); document.onkeydown = null; router(); });

  const langBtn = document.getElementById('langBtn');
  function syncLangBtn() { if (langBtn) langBtn.textContent = lang() === 'en' ? '中' : 'EN'; }
  syncLangBtn();
  if (langBtn) langBtn.onclick = () => {
    Store.setSetting('questionLang', lang() === 'en' ? 'zh' : 'en');
    syncLangBtn();
    router();
  };

  if (!BANK.length) {
    app.innerHTML = `<div class="empty">题库没有加载。请确认 <code>data/questions.js</code> 存在并且先于 app.js 加载。</div>`;
  } else {
    router();
  }

  /* 供自动化测试使用（不影响页面） */
  window.__APP_TEST__ = { newSession, isCorrect, gradeSession, norm, BANK, BY_ID, LECTURES, GRADE, validateBank, checkQuestion, dueQuestions };

})();
