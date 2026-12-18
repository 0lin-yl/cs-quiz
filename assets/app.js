/* 码题 · 计算机刷题站 前端逻辑 */
(function () {
  "use strict";

  /* ========== 数据 ========== */
  /* 多科目题库/目录缓存：已上线科目的 questions.js、topics.js 都在入口预加载，
     当前科目可在页面内切换；记录、笔记、错题按科目隔离存 localStorage。 */
  const SUBJECTS = window.SUBJECTS || [];
  const BANKS = {};
  SUBJECTS.forEach(s => {
    const suf = String(s.id).toUpperCase();
    const q = window["QB_" + suf] || [];
    const c = window["CHAPTERS_" + suf] || [];
    if (q.length || c.length) BANKS[s.id] = { questions: q, chapters: c };
  });
  let curSubj = window.QB_SUBJECT || "mysql";
  if (!BANKS[curSubj]) curSubj = Object.keys(BANKS)[0] || "mysql";

  /* 跳到指定科目的某个 hash 路由；同科目内只改 hash，跨科目带上 ?subj= */
  function subjUrl(id, hash) {
    return "index.html?subj=" + encodeURIComponent(id) + (hash || "#/");
  }

  /* 当前科目派生量（切换科目时由 buildSubj 重算） */
  let CUR = [], CHC = [], DB = null, IDX = {}, TYPE_ORDER = [];
  let CH = {}, PT = {}, CNAME = {}, TNAME = {}, TDESC = {}, PCH = {}, POINT_N = 0;
  let subjName = curSubj;

  /* 题型：这里只登记「中文名 + 分值」。题库里出现哪些题型，页面就自动出现哪些筛选项，
     新加题型（比如 complex 复合题、case 案例题）不用改这里以外的任何代码。 */
  const TYPE_CN = { single: "单选题", multiple: "多选题", judge: "判断题", fill: "填空题", short: "简答题", sql: "SQL 大题", complex: "复合题" };
  const POINTS = { single: 2, multiple: 3, judge: 1, fill: 2, short: 10, sql: 15, complex: 12 };
  const TYPE_SORT = ["single", "multiple", "judge", "fill", "short", "sql", "complex"];

  function buildSubj(subj) {
    const pack = BANKS[subj] || { questions: [], chapters: [] };
    CUR = pack.questions; CHC = pack.chapters;
    IDX = {}; CUR.forEach(q => { IDX[q.id] = q; });
    CH = {}; PT = {}; CNAME = {}; TNAME = {}; TDESC = {}; PCH = {};
    CHC.forEach(c => {
      CH[c.id] = c; CNAME[c.id] = c.name;
      (c.points || []).forEach(p => {
        PT[p.id] = p; PCH[p.id] = c.id; TNAME[p.id] = p.name; TDESC[p.id] = p.desc;
        (p.children || []).forEach(k => {
          PT[k.id] = k; PCH[k.id] = p.id; TNAME[k.id] = k.name; TDESC[k.id] = k.desc;
        });
      });
    });
    /* 考点数按叶子计：节下有小节则算小节数，节本身无子级则算 1 个考点 */
    POINT_N = CHC.reduce((n, c) => n + (c.points || []).reduce((m, p) => m + ((p.children || []).length ? p.children.length : 1), 0), 0);
    subjName = ((SUBJECTS.find(s => s.id === subj) || {}).name) || subj;
    /* 题型清单从题库现算：先按惯例排序，题库里多出来的自定义题型按出现顺序跟在后面 */
    const seen = [];
    CUR.forEach(q => { if (q.type && seen.indexOf(q.type) < 0) seen.push(q.type); });
    seen.forEach(t => { if (!TYPE_CN[t]) TYPE_CN[t] = t; });
    TYPE_ORDER = TYPE_SORT.filter(t => seen.indexOf(t) >= 0)
      .concat(seen.filter(t => TYPE_SORT.indexOf(t) < 0));
    DB = loadDB(subj);
  }

  /* 访问时间：非首页课程导航按最近访问倒序，越晚访问越靠前 */
  const VISIT_KEY = "matie_visit_v1";
  function loadVisits() { try { return JSON.parse(localStorage.getItem(VISIT_KEY)) || {}; } catch (e) { return {}; } }
  function saveVisits(v) { try { localStorage.setItem(VISIT_KEY, JSON.stringify(v)); } catch (e) { } }
  let visits = loadVisits();
  function touchVisit(id) { visits[id] = Date.now(); saveVisits(visits); }
  function orderedSubjs() {
    return Object.keys(BANKS).slice().sort((a, b) => (visits[b] || 0) - (visits[a] || 0));
  }


  /* 题目的归属：chapter 是板块，topic 是考点；筛选时两者都认 */
  function inScope(q, sel) {
    if (!sel) return true;
    return (q.chapter || "") === sel || q.topic === sel;
  }
  function scopeName(id) {
    return TNAME[id] || CNAME[id] || id;
  }
  const typeName = t => TYPE_CN[t] || t;
  const pointsOf = t => POINTS[t] || 2;
  const typeCount = t => CUR.filter(q => q.type === t).length;

  /* ========== 存储 ========== */
  const LEGACY_EXAM_KEY = "matie_exam_v1";   // 旧「测验」功能的残留键，启动时顺手清掉
  function dbKey(subj) { return subj === "mysql" ? "matie_db_v1" : "matie_db_v1_" + subj; }
  function loadDB(subj) {
    try {
      const d = JSON.parse(localStorage.getItem(dbKey(subj)));
      if (d && d.v === 1) { d.fav = d.fav || {}; d.rec = d.rec || {}; d.notes = d.notes || []; d.qnotes = d.qnotes || {}; return d; }
    } catch (e) { }
    return { v: 1, rec: {}, fav: {}, notes: [], qnotes: {} };
  }
  function saveDB() { try { localStorage.setItem(dbKey(curSubj), JSON.stringify(DB)); } catch (e) { } }
  try { localStorage.removeItem(LEGACY_EXAM_KEY); } catch (e) { }

  /* ========== 工具 ========== */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  // 题目配图（可选字段 img，相对站点根目录，如 "assets/img/caun-er-t1.png"）
  function fig(q) {
    return q.img ? `<img class="qimg" src="${esc(q.img)}" alt="题目配图" loading="lazy">` : "";
  }
  // 题干：可用 {{img}} 指定图片插在段落之间；没有占位符时图片跟在题干末尾
  function stemHtml(q) {
    const s = String(q.stem == null ? "" : q.stem);
    if (q.img && s.indexOf("{{img}}") >= 0) return s.split("{{img}}").map(esc).join(fig(q));
    return esc(s.replace(/\{\{img\}\}/g, "")) + fig(q);
  }
  /* 复合题题干前带上大题名，避免只显示引出段看不出来是哪道大题 */
  function headHtml(q) {
    const t = isComplex(q) && q.title ? `<b class="q-name">${esc(q.title)}</b>` : "";
    return t + stemHtml(q);
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; }
  function pickN(arr, n) { return shuffle(arr.slice()).slice(0, n); }
  function fmtTime(ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    const m = Math.floor(s / 60);
    return String(m).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }
  function fmtDate(ts) {
    const d = new Date(ts), p = n => String(n).padStart(2, "0");
    return (d.getMonth() + 1) + "月" + d.getDate() + "日 " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  /* 文本归一（填空判分） */
  function normText(s) {
    return String(s == null ? "" : s)
      .replace(/[\uff01-\uff5e]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
      .replace(/[\s\u3000]/g, "")
      .toLowerCase()
      .replace(/[，。；、：“”"'‘’（）()【】\[\]？?！!．.·\-—_`\\\/]/g, "");
  }
  function fillVariants(ans) {
    return String(ans == null ? "" : ans)
      .split(/[\/；;\|]|或|或者/)
      .map(s => s.trim())
      .filter(s => s.length > 0);
  }
  function matchFill(ans, user) {
    const u = normText(user);
    if (!u) return false;
    return fillVariants(ans).some(v => {
      const n = normText(v);
      if (!n) return false;
      if (n === u) return true;
      if (n.length >= 4 && (u.includes(n) || n.includes(u))) return true;
      return false;
    });
  }
  /* 自定义确认框（避免原生 confirm 在部分环境下阻塞） */
  function askConfirm(title, cb, okLabel, sub) {
    const d = document.createElement("div");
    d.className = "modal";
    d.innerHTML = `<div class="modal-card" style="max-width:420px">
      <h3>${esc(title)}</h3>
      ${sub ? `<p class="muted small" style="margin-top:-6px">${esc(sub)}</p>` : ""}
      <div class="row" style="margin-top:18px;justify-content:flex-end">
        <button class="line-btn" data-no>取消</button>
        <button class="primary-btn" data-yes>${esc(okLabel || "确定")}</button>
      </div></div>`;
    document.body.appendChild(d);
    d.querySelector("[data-no]").onclick = () => d.remove();
    d.querySelector("[data-yes]").onclick = () => { d.remove(); cb(); };
    d.onclick = e => { if (e.target === d) d.remove(); };
  }

  function isCorrect(q, user) {
    if (user == null || user === "") return false;
    switch (q.type) {
      case "single": return String(user) === String(q.answer);
      case "multiple": {
        const a = String(q.answer).split("").sort().join("");
        const b = String(user).split("").sort().join("");
        return a === b && a.length > 0;
      }
      case "judge": return String(user) === String(q.answer);
      case "fill": return matchFill(q.answer, user);
      default: return false;
    }
  }
  const isSubjective = q => q.type === "short" || q.type === "sql" || q.type === "complex";
  const hasOptions = q => q.type === "single" || q.type === "multiple";
  const isComplex = q => q.type === "complex";

  /* 参考答案里的配图（如 E-R 图），只在点了「看参考答案」之后出现 */
  const ansImg = s => (s && s.aimg ? `<img class="qimg ansimg" src="${esc(s.aimg)}" alt="参考答案配图">` : "");
  /* 复合题的小问答案：一排排「小问号 + 参考答案」 */
  function subsAnswerHtml(q) {
    return (q.subs || []).map(s =>
      `<div class="subans"><b>${esc(s.no)}．</b>${esc(s.answer).replace(/\n/g, "<br>")}${ansImg(s)}</div>`
    ).join("");
  }
  /* 复合题「小问题干 + 参考答案」成对渲染（错题本、报告用，方便脱离答题页看题） */
  function subsQaHtml(q) {
    return (q.subs || []).map(s =>
      `<div class="subq"><div class="subq-h"><b>${esc(s.no)}．</b></div>
        <div class="subq-stem">${esc(s.stem).replace(/\n/g, "<br>")}</div>
        <div class="subans"><b>答案：</b>${esc(s.answer).replace(/\n/g, "<br>")}${ansImg(s)}</div></div>`
    ).join("");
  }
  /* 小问上的考点小标签，没填就不显示 */
  function subMeta(s) {
    const bits = [];
    if (s.chapter && CNAME[s.chapter]) bits.push(CNAME[s.chapter]);
    if (s.topic && TNAME[s.topic]) bits.push(TNAME[s.topic]);
    return bits.join(" · ");
  }
  /* 复合题各小问的用户作答：存在 sel 里是一段 JSON，取的时候容错 */
  function parseSubSel(v) {
    if (!v) return {};
    if (typeof v === "object") return v;
    try { const o = JSON.parse(v); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; }
  }
  /* 复合题一小问一页，页面上只有一个 textarea，所以要把已存的其余小问合并回来 */
  function collectSubs(cur) {
    const o = Object.assign({}, parseSubSel(cur));
    $$("[data-sub]").forEach(t => { o[t.dataset.sub] = t.value; });
    return o;
  }
  /* 当前正在看的小问序号（不分页时恒为 0） */
  function subIndexOf(map, q) {
    const n = (q.subs || []).length;
    if (!n) return 0;
    return Math.min(Math.max(map[q.id] || 0, 0), n - 1);
  }
  function answerLabel(q) {
    if (q.type === "judge") return q.answer === "对" ? "对（正确）" : "错（错误）";
    if (hasOptions(q)) {
      const keys = String(q.answer).split("");
      const txt = q.options.filter(o => keys.includes(o.k)).map(o => o.t).join("；");
      return esc(q.answer + (txt ? "　" + txt : ""));
    }
    return esc(q.answer);
  }

  /* ========== 首页 ========== */
  function viewHome() {
    const answered = Object.keys(DB.rec).length;
    const right = Object.values(DB.rec).filter(r => r.c === 1).length;
    const wrongN = Object.values(DB.rec).filter(r => r.c === 0).length;
    const rate = answered ? Math.round(right / answered * 100) : 0;
    const subs = SUBJECTS.map(s => {
      if (s.status === "ready") {
        const total = (BANKS[s.id] ? BANKS[s.id].questions.length : 0) || s.total;
        return `<a class="subject ready" href="${subjUrl(s.id, '#/practice')}">
          <span class="cnt">${total} 题</span>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.desc)}</p>
          <div class="row" style="margin-top:auto">
            <span class="tag blue">可直接刷题</span>
            <span class="tag green">含答题记录</span>
          </div>
        </a>`;
      }
      return `<div class="subject soon">
        <span class="cnt">筹备中</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.desc)}</p>
        <div class="row" style="margin-top:auto"><span class="tag">敬请期待</span></div>
      </div>`;
    }).join("");

    return `<section class="hero">
      <h1>计算机专业课，边刷边记</h1>
      <p>题目按 <b>${CHC.length} 个知识板块 / ${POINT_N} 个考点</b>和<b>题型</b>重新归类：刷题模式边做边看答案，做错的自动进错题本；想记点什么，去笔记本随手写下来。</p>
      <div class="hero-form">
        <button class="primary-btn" data-go="#/practice">开始刷题</button>
        <button class="line-btn" data-go="#/notes">记点笔记</button>
      </div>
    </section>
    <div class="kpis">
      <div class="kpi"><b>${CUR.length}</b><span>${esc(subjName)} 题目总数</span></div>
      <div class="kpi"><b>${answered}</b><span>累计已做</span></div>
      <div class="kpi"><b>${rate}%</b><span>总正确率</span></div>
      <div class="kpi"><b>${wrongN}</b><span>错题待复习</span></div>
    </div>
    <h2 style="font-size:17px;margin:30px 0 0">科目</h2>
    <div class="subjects">${subs}</div>`;
  }

  /* ========== 刷题：目录页 + 答题页（答题页不带侧栏） ========== */
  const P = {
    revealed: {}, revSub: {}, sel: {}, self: {}, peek: false,
    key: "", list: [], idx: 0, open: {}, fixed: null, sub: {},
    shuffle: false, gotoQ: "", noteOpen: {},
    /* 目录页的多选状态：topics 里可混装板块编号（C03）与考点编号（C03-2），__none__ 表示未归类的复合大题 */
    pick: { topics: [], types: [], scope: "all" }
  };

  function partStr(v) {
    if (Array.isArray(v)) return v.length ? v.join(",") : "-";
    return (v == null || v === "") ? "-" : String(v);
  }
  function drillHref(topics, types, scope, opt) {
    const o = opt || {};
    const base = "#/drill/" + encodeURIComponent(partStr(topics)) + "/" + encodeURIComponent(partStr(types)) + "/" + ((!scope || scope === "all") ? "-" : scope) + "/" + (o.shuffle ? "r" : "-");
    return o.qid ? base + "/" + encodeURIComponent(o.qid) : base;
  }
  function splitPart(s) {
    if (!s || s === "-") return [];
    return String(s).split(",").map(x => x.trim()).filter(Boolean);
  }
  function parseDrill() {
    const m = (location.hash || "").match(/^#\/drill\/([^\/]*)\/([^\/]*)\/([^\/]*)(?:\/([^\/]*))?(?:\/([^\/]*))?/);
    if (!m) return { topics: [], types: [], scope: "-", shuffle: false, qid: "" };
    /* 兼容 #/drill/x/y/r 这种少写一段的写法：第三段是 r 就当「全部范围 + 随机」 */
    const third = m[3] || "-";
    const looseRnd = !m[4] && third === "r";
    return {
      topics: splitPart(decodeURIComponent(m[1] || "-")),
      types: splitPart(decodeURIComponent(m[2] || "-")),
      scope: looseRnd ? "-" : third,
      shuffle: looseRnd || (m[4] || "") === "r",
      qid: m[5] ? decodeURIComponent(m[5]) : ""
    };
  }
  function topicInNode(q, t) {
    if ((q.chapter || "") === t || q.topic === t) return true;
    const node = PT[t];
    if (node && node.children) return node.children.some(k => q.topic === k.id);
    return false;
  }
  function inAnyScope(q, list) {
    return list.some(t => t === "__none__" ? !q.chapter : topicInNode(q, t));
  }
  function poolOf(topics, types, scope) {
    if (topics.length === 1 && topics[0] === "fixed") return (P.fixed || []).slice();
    let arr = CUR;
    if (topics.length) arr = arr.filter(q => inAnyScope(q, topics));
    if (types.length) arr = arr.filter(q => types.indexOf(q.type) >= 0);
    if (scope === "unseen") arr = arr.filter(q => !DB.rec[q.id]);
    else if (scope === "wrong") arr = arr.filter(q => DB.rec[q.id] && DB.rec[q.id].c === 0);
    else if (scope === "fav") arr = arr.filter(q => DB.fav[q.id]);
    return arr;
  }
  const doneIn = arr => arr.filter(q => DB.rec[q.id]).length;

  /* 目录页：题型 / 范围 / 状态全部先选，点「开始刷题」才进答题界面 */
  function scopeLabel(s) {
    return s === "unseen" ? "只练没做过的" : s === "wrong" ? "只练做错的" : s === "fav" ? "只看收藏" : "不限";
  }
  function pickSummary() {
    const mine = P.pick, bits = [];
    const ts = mine.topics.filter(t => t !== "__none__");
    if (!ts.length) bits.push("全部范围");
    else if (ts.length <= 3) bits.push(ts.map(t => scopeName(t)).join("、"));
    else bits.push(ts.length + " 个范围");
    if (mine.topics.indexOf("__none__") >= 0) bits.push("未归类大题");
    bits.push(mine.types.length ? mine.types.map(typeName).join("、") : "所有题型");
    bits.push(scopeLabel(mine.scope));
    return bits.join(" · ");
  }

  function viewCatalog() {
    const total = CUR.length, done = doneIn(CUR);
    const pct = total ? Math.round(done / total * 100) : 0;
    const wrongN = Object.keys(DB.rec).filter(id => DB.rec[id].c === 0).length;
    const favN = Object.keys(DB.fav).length;
    const mine = P.pick;
    const has = k => mine.topics.indexOf(k) >= 0;

    const typeChips = TYPE_ORDER.map(t =>
      `<button class="qchip ${mine.types.indexOf(t) >= 0 ? "on" : ""}" data-type="${esc(t)}">${esc(typeName(t))} <b>${typeCount(t)}</b></button>`
    ).join("");
    const scopeChips = [["all", "不限"], ["unseen", "只练没做过的"], ["wrong", "只练做错的 " + wrongN], ["fav", "只看收藏 " + favN]]
      .map(a => `<button class="qchip ${mine.scope === a[0] ? "on" : ""}" data-scope="${a[0]}">${esc(a[1])}</button>`).join("");

    const rows = CHC.map((c, i) => {
      const cp = CUR.filter(q => q.chapter === c.id);
      const open = P.open[c.id] !== false;
      const pts = (c.points || []).map((p, j) => {
        const kids = p.children || [];
        const pq = CUR.filter(q => topicInNode(q, p.id));
        const kidRows = kids.map((k, ki) => {
          const kq = CUR.filter(q => q.topic === k.id);
          return `<button class="pt-row kid ${has(k.id) ? "on" : ""}" data-pick="${esc(k.id)}">
            <span class="pick-box">${has(k.id) ? "✓" : ""}</span>
            <span class="pt-idx">${i + 1}.${j + 1}.${ki + 1}</span>
            <span class="pt-name">${esc(k.name)}</span>
            <span class="pt-meta">${kq.length} 题 · 已练 ${doneIn(kq)}</span>
          </button>`;
        }).join("");
        return `<button class="pt-row ${has(p.id) ? "on" : ""}" data-pick="${esc(p.id)}">
          <span class="pick-box">${has(p.id) ? "✓" : ""}</span>
          <span class="pt-idx">${i + 1}.${j + 1}</span>
          <span class="pt-name">${esc(p.name)}</span>
          <span class="pt-meta">${pq.length} 题 · 已练 ${doneIn(pq)}</span>
        </button>${kidRows ? `<div class="kid-rows">${kidRows}</div>` : ""}`;
      }).join("");
      return `<div class="chap-block">
        <div class="chap-row">
          <button class="chap-toggle" data-open="${c.id}" title="展开考点">${open ? "▾" : "▸"}</button>
          <button class="chap-name ${has(c.id) ? "on" : ""}" data-pick="${esc(c.id)}">
            <span class="pick-box">${has(c.id) ? "✓" : ""}</span>
            <span class="chap-no">第 ${i + 1} 章</span><b>${esc(c.name)}</b>
          </button>
          <span class="chap-meta">${cp.length} 题 · 已练 ${doneIn(cp)}</span>
        </div>
        ${open ? `<div class="pt-rows">${pts}</div>` : ""}
      </div>`;
    }).join("");

    const loose = CUR.filter(q => !q.chapter).length;
    const looseRow = loose ? `<div class="chap-block"><div class="chap-row">
        <button class="chap-toggle" data-open="__none__" style="visibility:hidden">▾</button>
        <button class="chap-name ${has("__none__") ? "on" : ""}" data-pick="__none__">
          <span class="pick-box">${has("__none__") ? "✓" : ""}</span>
          <span class="chap-no">未归类</span><b>跨板块的复合大题</b>
        </button>
        <span class="chap-meta">${loose} 题</span>
      </div></div>` : "";

    const n = poolOf(mine.topics, mine.types, mine.scope).length;
    return `<div class="cat">
      <div class="cat-head">
        <div class="row" style="align-items:baseline;gap:10px;flex-wrap:wrap">
          <h2 style="margin:0;font-size:18px">刷题目录</h2>
          <span class="muted small">${total} 题 · ${CHC.length} 个板块 · ${POINT_N} 个考点</span>
        </div>
        <div class="progress" style="margin-top:14px"><i style="width:${pct}%"></i></div>
        <div class="muted small" style="margin-top:8px">已练 ${done} / ${total} 题</div>
        <div class="pick-label">题型 <span class="muted small">可多选，不选＝全部</span></div>
        <div class="qchips">${typeChips}</div>
        <div class="pick-label">练习状态 <span class="muted small">单选</span></div>
        <div class="qchips">${scopeChips}</div>
        <div class="pick-label">练习范围 <span class="muted small">点章节或考点勾选，可多选，不选＝全部</span></div>
      </div>
      <div class="chap-list">${rows}${looseRow}</div>
      <div class="startbar">
        <div class="sb-main"><b>${n}</b> 题符合条件<span class="muted small">${esc(pickSummary())}</span></div>
        <div class="row" style="gap:8px">
          <button class="line-btn" data-reset>清空选择</button>
          <button class="line-btn" data-start-rnd ${n ? "" : "disabled"}>随机出题</button>
          <button class="primary-btn" data-start ${n ? "" : "disabled"}>${n ? "开始刷题" : "没有符合条件的题"}</button>
        </div>
      </div>
    </div>`;
  }

  function bindCatalog() {
    $$("[data-open]").forEach(b => b.onclick = () => {
      const cid = b.dataset.open;
      if (cid === "__none__") return;
      P.open[cid] = P.open[cid] !== true;
      render();
    });
    const toggle = (arr, v) => { const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); };
    $$("[data-pick]").forEach(b => b.onclick = () => { toggle(P.pick.topics, b.dataset.pick); render(); });
    $$("[data-type]").forEach(b => b.onclick = () => { toggle(P.pick.types, b.dataset.type); render(); });
    $$("[data-scope]").forEach(b => b.onclick = () => { P.pick.scope = b.dataset.scope; render(); });
    const rs = $("[data-reset]");
    if (rs) rs.onclick = () => { P.pick = { topics: [], types: [], scope: "all" }; render(); };
    const st = $("[data-start]");
    if (st) st.onclick = () => { location.hash = drillHref(P.pick.topics, P.pick.types, P.pick.scope); render(); };
    const sr = $("[data-start-rnd]");
    if (sr) sr.onclick = () => { location.hash = drillHref(P.pick.topics, P.pick.types, P.pick.scope, { shuffle: true }); render(); };
  }

  function viewDrill() {
    const d = parseDrill();
    const key = d.topics.join(",") + "|" + d.types.join(",") + "|" + d.scope + "|" + (d.shuffle ? "r" : "s");
    P.shuffle = d.shuffle;
    if (P.key !== key) {
      P.key = key; P.idx = 0; P.revealed = {}; P.revSub = {}; P.sel = {}; P.sub = {}; P.gotoQ = "";
      const base = poolOf(d.topics, d.types, d.scope).slice();
      // 随机只打乱题目顺序；复合大题整道题在列表里只占一格，翻到它时五个小问照常连着做
      P.list = d.shuffle ? shuffle(base) : base;
    }
    /* 从笔记本点进来：直接定位到这道题 */
    if (d.qid && P.gotoQ !== d.qid) {
      const i = P.list.findIndex(x => x.id === d.qid);
      if (i >= 0) P.idx = i;
      P.gotoQ = d.qid;
    }
    const pool = poolOf(d.topics, d.types, d.scope);
    const crumb = (function () {
      if (d.topics.length === 1 && d.topics[0] === "fixed") return "错题重练";
      const types = d.types.length ? d.types.map(typeName).join("、") : "";
      let scope;
      if (!d.topics.length) scope = d.scope === "wrong" ? "做错的题" : d.scope === "unseen" ? "没做过的题" : d.scope === "fav" ? "收藏的题" : "全部题目";
      else if (d.topics.length === 1) {
        const t = d.topics[0];
        scope = t === "__none__" ? "未归类的复合大题" : (CNAME[t] ? CNAME[t] + (TNAME[t] ? " · " + TNAME[t] : "") : (TNAME[t] || t));
      } else scope = d.topics.length + " 个范围";
      return [scope, types].filter(Boolean).join(" · ");
    })();
    const top = `<div class="drill-top">
      <a class="back" href="#/practice">‹ 目录</a>
      <span class="crumb">${esc(crumb)}</span>
      <span class="spacer"></span>
      <button class="text-btn ${d.shuffle ? "on" : ""}" data-rnd>${d.shuffle ? "✓ 随机出题" : "随机出题"}</button>
      <button class="text-btn ${P.peek ? "on" : ""}" data-peek>${P.peek ? "✓ 背题模式" : "背题模式"}</button>
    </div>`;

    const q = P.list[P.idx];
    if (!q) {
      return `<div class="drill"><div class="drill-top"><a class="back" href="#/practice">‹ 目录</a><span class="crumb">${esc(crumb)}</span></div>
        <div class="card pad empty-state"><b>这里暂时没有题目</b>换一个考点，或者回到目录挑别的</div></div>`;
    }

    const revealed = P.peek || P.revealed[q.id];
    const sel = P.sel[q.id];
    const cxCur = isComplex(q) ? subIndexOf(P.sub, q) : -1;
    /* 复合题一小问一页：第 2 页起把大题材料折起来，省得每页都翻一大段 */
    const stemBlock = (q.stem || q.img)
      ? (cxCur > 0
        ? `<details class="qmat"><summary>大题材料（点开看）</summary><div class="qstem">${stemHtml(q)}</div></details>`
        : `<div class="qstem">${stemHtml(q)}</div>`)
      : "";
    let bodyHtml = "";

    if (hasOptions(q)) {
      bodyHtml = `<div class="opts">${q.options.map(o => {
        let cls = "opt";
        if (revealed) {
          const ans = String(q.answer).split("");
          if (ans.includes(o.k)) cls += " right";
          else if (sel && String(sel).includes(o.k)) cls += " wrong";
          else cls += " dim";
        } else if (sel && String(sel).includes(o.k)) cls += " sel";
        /* 选项可以是文字（t），也可以是一张图（img）：E-R 图那种「四个选项就是四幅图」的题靠这个 */
        const body = o.img
          ? `<img class="oimg" src="${esc(o.img)}" alt="选项 ${o.k}" loading="lazy">${o.t ? `<span class="otxt">${esc(o.t)}</span>` : ""}`
          : `<span>${esc(o.t)}</span>`;
        return `<button class="${cls}" data-opt="${o.k}"><span class="k">${o.k}</span>${body}</button>`;
      }).join("")}</div>`;
      if (q.type === "multiple" && !revealed) {
        bodyHtml += `<div class="row" style="margin-top:14px">
          <button class="primary-btn" data-submit="1">提交答案</button>
          <span class="muted small">多选题：选出全部正确项，漏选错选都不得分</span></div>`;
      }
    } else if (q.type === "judge") {
      const opts = [["对", "正确"], ["错", "错误"]].map(([v, label]) => {
        let cls = "judge-btn";
        if (revealed) {
          if (v === q.answer) cls += " right";
          else if (sel === v) cls += " wrong";
        } else if (sel === v) cls += " sel";
        return `<button class="${cls}" data-judge="${v}"><span class="k">${v === "对" ? "A" : "B"}</span><span>${label}</span></button>`;
      }).join("");
      bodyHtml = `<div class="judge-row two">${opts}</div>`;
    } else if (q.type === "fill") {
      bodyHtml = `<input class="blank-input" id="blankInput" placeholder="输入你的答案，回车提交" value="${esc(sel || "")}" ${revealed ? "disabled" : ""}>
        ${revealed
        ? `<div class="row" style="margin-top:14px"><button class="line-btn" data-hide="1">收起答案</button></div>`
        : `<div class="row" style="margin-top:14px"><button class="primary-btn" data-submit="1">提交</button><button class="line-btn" data-reveal="1">直接看答案</button></div>`}`;
    } else if (isComplex(q)) {
      const saved = parseSubSel(sel);
      const subs = q.subs || [];
      const cur = subIndexOf(P.sub, q);
      const s = subs[cur];
      const meta = s ? subMeta(s) : "";
      const shown = !!(P.revSub[q.id] && P.revSub[q.id][cur]) || P.peek;
      bodyHtml = `<div class="subq">
          <div class="subq-h"><b>${esc(s.no)}．</b>${meta ? `<span class="tag">${esc(meta)}</span>` : ""}</div>
          <div class="subq-stem">${esc(s.stem)}</div>
          ${s.img ? `<img class="qimg" src="${esc(s.img)}" alt="小问配图" loading="lazy">` : ""}
          <textarea class="short-input sub-input" data-sub="${cur}" placeholder="先把这一小问的答案写在这里（选填）">${esc(saved[cur] || "")}</textarea>
          ${shown ? `<div class="subans"><b>参考答案：</b>${esc(s.answer).replace(/\n/g, "<br>")}${ansImg(s)}</div>` : ""}
        </div>
        <div class="row" style="margin-top:14px">
          ${P.peek ? `<span class="muted small">背题模式：答案常显</span>` : `<button class="${shown ? "line-btn" : "primary-btn"}" data-revsub="1">${shown ? "收起答案" : "看参考答案"}</button>
          <span class="muted small">只影响这一小问，其他小问各看各的</span>`}
        </div>
        <div class="subnav">
          <button class="line-btn" data-subnav="-1" ${cur === 0 ? "disabled" : ""}>‹ 上一小问</button>
          <span class="muted small">小问 ${cur + 1} / ${subs.length}</span>
          <button class="line-btn" data-subnav="1" ${cur >= subs.length - 1 ? "disabled" : ""}>下一小问 ›</button>
        </div>`;
    } else {
      bodyHtml = `<textarea class="short-input" id="shortInput" placeholder="可以先自己写一遍，再对照参考答案自评" ${revealed ? "disabled" : ""}>${esc(sel || "")}</textarea>
        ${revealed
        ? `<div class="row" style="margin-top:14px"><button class="line-btn" data-hide="1">收起答案</button></div>`
        : `<div class="row" style="margin-top:14px"><button class="primary-btn" data-reveal="1">看参考答案</button></div>`}`;
    }

    const anySubShown = isComplex(q) && Object.keys(P.revSub[q.id] || {}).some(k => P.revSub[q.id][k]);
    const showFb = isComplex(q) ? (anySubShown || P.peek) : revealed;
    let fb = "";
    if (showFb) {
      const ok = isSubjective(q) ? null : isCorrect(q, sel);
      const cls = ok === null ? "" : (ok ? "ok" : "bad");
      const head = P.peek && !P.revealed[q.id] ? "参考答案" : (ok === null ? "参考答案" : (ok ? "✓ 回答正确" : "✗ 回答错误"));
      const ansBlock = isComplex(q)
        ? ""  // 小问的参考答案跟在各小问下面，这里不再重复整题答案
        : `<div class="ansline"><b>正确答案：</b>${isSubjective(q) ? esc(q.answer) : answerLabel(q)}</div>`;
      const self = P.self && P.self[q.id];
      fb = `<div class="feedback ${cls}">
        ${isComplex(q) ? "" : `<div class="fhead">${head}</div>`}
        ${ansBlock}
        ${isSubjective(q) ? `<div class="muted small" style="margin-top:6px">对照参考答案给自己评一下，便于统计薄弱点：</div>
        <div class="selfeval" data-selfeval="${q.id}">
          <button data-eval="full" class="${self === "full" ? "on" : ""}">基本会了</button>
          <button data-eval="half" class="${self === "half" ? "on" : ""}">答出一半</button>
          <button data-eval="none" class="${self === "none" ? "on" : ""}">完全不会</button>
        </div>` : ""}
        ${q.explain ? `<div class="ansline" style="margin-top:8px"><b>解析：</b>${esc(q.explain)}</div>` : ""}
        <div class="srcline">${q.source ? esc(q.source[0] + " · " + q.source[1]) : "平台自编题"}</div>
      </div>`;
    }

    const fav = !!DB.fav[q.id];
    const qn = (DB.qnotes || {})[q.id];
    /* 三态：没点过就按有没有内容决定，点开/收起后听用户的 */
    const noteShown = P.noteOpen[q.id] === undefined
      ? !!(qn && qn.body && qn.body.trim())
      : !!P.noteOpen[q.id];
    const noteBox = noteShown
      ? `<div class="qnote">
          <div class="qnote-h">这道题的笔记
            <span class="muted small">${isComplex(q) ? "整道大题共用一条，小问可写在一起" : "哪里不清晰就记下来"} · 自动保存到本机</span>
          </div>
          <textarea class="qnote-input" id="qnoteInput" placeholder="例如：这条 SQL 的 GROUP BY 为什么必须带上分组的列……">${esc((qn && qn.body) || "")}</textarea>
          <div class="row" style="gap:10px;margin-top:6px">
            <span class="muted small" id="qnoteSaved">${qn && qn.t ? "已保存 · " + fmtDate(qn.t) : "还没写内容"}</span>
            <span class="spacer"></span>
            ${qn ? `<button class="line-btn" data-qnotedel="1">清空这条</button>` : ""}
            <button class="line-btn" data-qnoteclose="1">收起</button>
          </div>
        </div>`
      : "";
    const skip = `<div class="skip-row">${revealed ? "" : `<button class="link-btn" data-next="1">↓ 不会，先跳过</button>`}</div>`;
    const card = `<div class="qcard drill-card">
      <div class="qhead">
        <div class="row" style="gap:10px">
          <span class="tag blue">${esc(typeName(q.type))}</span>
          ${isComplex(q) && q.title ? `<span class="crumb2"><b>${esc(q.title)}</b></span>` : ""}
          <span class="crumb2">${esc(CNAME[q.chapter] || "")}${TNAME[q.topic] ? " · " + esc(TNAME[q.topic]) : ""}</span>
          ${DB.rec[q.id] ? (DB.rec[q.id].c === 1 ? `<span class="tag green">做过 · 对</span>` : `<span class="tag red">做过 · 错</span>`) : ""}
        </div>
        <div class="row" style="gap:6px">
          <button class="text-btn ${qn ? "on" : ""}" data-qnote>${qn ? "✎ 已记笔记" : "✎ 记笔记"}</button>
          <button class="text-btn ${fav ? "on" : ""}" data-fav>${fav ? "★ 已收藏" : "☆ 收藏"}</button>
        </div>
      </div>
      <div class="qbody">
        ${stemBlock}
        ${bodyHtml}
        ${skip}
        ${fb}
        ${noteBox}
      </div>
      <div class="drill-foot">
        <button class="line-btn" data-prev="1" ${P.idx === 0 ? "disabled" : ""}>上一题</button>
        <span class="muted small">已练 ${doneIn(pool)} / ${pool.length} 题</span>
        <button class="primary-btn" data-next="1" ${P.idx >= P.list.length - 1 ? "disabled" : ""}>下一题</button>
      </div>
    </div>`;

    return `<div class="drill">${top}${card}</div>`;
  }

  function bindDrill() {
    $$("[data-prev]").forEach(b => b.onclick = () => { if (P.idx > 0) { P.idx--; render(); } });
    $$("[data-next]").forEach(b => b.onclick = () => { if (P.idx < P.list.length - 1) { P.idx++; render(); } });
    const pk = $("[data-peek]");
    if (pk) pk.onclick = () => { P.peek = !P.peek; render(); };
    const rd = $("[data-rnd]");
    if (rd) rd.onclick = () => {
      const d = parseDrill();
      location.hash = drillHref(d.topics, d.types, d.scope, { shuffle: !d.shuffle });
      P.key = ""; render();
    };

    const q = P.list[P.idx];
    if (!q) return;

    const commit = (user, reveal) => {
      P.sel[q.id] = user;
      if (reveal) P.revealed[q.id] = true;
      if (!isSubjective(q) && !P.revealed[q.id]) P.revealed[q.id] = true;
      recordAnswer(q, user);
      render();
    };
    $$("[data-opt]").forEach(b => b.onclick = () => {
      if (P.revealed[q.id] || P.peek) return;
      const k = b.dataset.opt;
      if (q.type === "multiple") {
        const cur = new Set(String(P.sel[q.id] || "").split("").filter(Boolean));
        cur.has(k) ? cur.delete(k) : cur.add(k);
        P.sel[q.id] = Array.from(cur).sort().join("");
        render();
      } else commit(k, true);
    });
    $$("[data-judge]").forEach(b => b.onclick = () => {
      if (P.revealed[q.id] || P.peek) return;
      commit(b.dataset.judge, true);
    });
    const sub = $("[data-submit]");
    if (sub) sub.onclick = () => {
      let v = P.sel[q.id];
      if (q.type === "fill") v = ($("#blankInput") || {}).value || "";
      if (q.type === "multiple" && !v) return;
      commit(v, false);
    };
    $$("[data-revsub]").forEach(b => b.onclick = () => {
      const cur = subIndexOf(P.sub, q);
      const m = P.revSub[q.id] = P.revSub[q.id] || {};
      if (m[cur]) delete m[cur]; else { m[cur] = 1; P.sel[q.id] = JSON.stringify(collectSubs(P.sel[q.id])); }
      render();
    });
    const rv = $("[data-reveal]");
    if (rv) rv.onclick = () => {
      if (q.type === "fill") P.sel[q.id] = ($("#blankInput") || {}).value || "";
      if (isComplex(q)) P.sel[q.id] = JSON.stringify(collectSubs());
      else if (isSubjective(q)) P.sel[q.id] = ($("#shortInput") || {}).value || "";
      P.revealed[q.id] = true;
      if (!isSubjective(q)) recordAnswer(q, P.sel[q.id]);
      render();
    };
    $$("[data-hide]").forEach(b => b.onclick = () => { delete P.revealed[q.id]; render(); });
    const bi = $("#blankInput");
    if (bi) bi.onkeydown = e => { if (e.key === "Enter") { P.sel[q.id] = bi.value; commit(bi.value, false); } };
    const si = $("#shortInput");
    if (si) si.oninput = () => { P.sel[q.id] = si.value; };
    $$("[data-sub]").forEach(t => t.oninput = () => { P.sel[q.id] = JSON.stringify(collectSubs(P.sel[q.id])); });
    $$("[data-subnav]").forEach(b => b.onclick = () => {
      const n = (q.subs || []).length;
      P.sub[q.id] = Math.min(Math.max(subIndexOf(P.sub, q) + (+b.dataset.subnav), 0), n - 1);
      render();
    });

    const sev = $("[data-selfeval]");
    if (sev) $$("button", sev).forEach(b => b.onclick = () => {
      P.self = P.self || {};
      P.self[q.id] = b.dataset.eval;
      const c = b.dataset.eval === "full" ? 1 : (b.dataset.eval === "half" ? 0.5 : 0);
      DB.rec[q.id] = { u: P.sel[q.id] || "", c: c, t: Date.now() };
      saveDB(); render();
    });

    const fv = $("[data-fav]");
    if (fv) fv.onclick = () => {
      if (DB.fav[q.id]) delete DB.fav[q.id]; else DB.fav[q.id] = 1;
      saveDB(); render();
    };

    /* 这道题的笔记 */
    const qbtn = $("[data-qnote]");
    if (qbtn) qbtn.onclick = () => { P.noteOpen[q.id] = !(P.noteOpen[q.id] === undefined ? !!(DB.qnotes[q.id] && DB.qnotes[q.id].body && DB.qnotes[q.id].body.trim()) : P.noteOpen[q.id]); render(); };
    const qi = $("#qnoteInput");
    if (qi) {
      qi.oninput = () => {
        const cur = DB.qnotes[q.id] = DB.qnotes[q.id] || { t: 0, body: "" };
        cur.body = qi.value; cur.t = Date.now();
        saveDB();
        const s = $("#qnoteSaved");
        if (s) s.textContent = "已保存 · " + fmtDate(cur.t);
        const hb = $("[data-qnote]");
        if (hb && cur.body.trim()) { hb.textContent = "✎ 已记笔记"; hb.classList.add("on"); }
      };
      qi.focus();
    }
    const qdel = $("[data-qnotedel]");
    if (qdel) qdel.onclick = () => {
      askConfirm("清空这道题的笔记？", () => {
        delete DB.qnotes[q.id]; saveDB(); P.noteOpen[q.id] = false; render();
      }, "清空", "只影响这一题，笔记页里也会一起消失。");
    };
    const qclose = $("[data-qnoteclose]");
    if (qclose) qclose.onclick = () => { P.noteOpen[q.id] = false; render(); };
  }

  function recordAnswer(q, user) {
    const ok = isCorrect(q, user);
    DB.rec[q.id] = { u: user == null ? "" : user, c: ok ? 1 : 0, t: Date.now() };
    saveDB();
  }

  /* ========== 笔记本 ========== */
  function noteNewId() { return "n" + Date.now().toString(36) + Math.floor(Math.random() * 46656).toString(36); }
  const noteTitle = n => ((n.title || "").trim() || "无标题笔记");
  function viewNotes() {
    const m = (location.hash || "").match(/^#\/notes\/([\w-]+)/);
    const cur = m ? (DB.notes || []).find(n => n.id === m[1]) : null;
    return cur ? viewNoteEdit(cur) : viewNoteList();
  }
  function qLabel(q) {
    const stem = String(q.stem || "").replace(/\{\{img\}\}/g, "").replace(/\s+/g, " ").trim();
    const t = q.title ? q.title : stem.slice(0, 46) + (stem.length > 46 ? "…" : "");
    return t || typeName(q.type);
  }
  function viewNoteList() {
    const list = (DB.notes || []).slice().sort((a, b) => (b.t || 0) - (a.t || 0));
    const qn = Object.keys(DB.qnotes || {})
      .map(id => ({ id, t: DB.qnotes[id].t || 0, body: String(DB.qnotes[id].body || "") }))
      .filter(x => x.body.trim() && IDX[x.id])
      .sort((a, b) => b.t - a.t);
    const qnBlock = qn.length ? `<div class="note-sec">题目笔记 <span class="muted small">${qn.length} 条 · 点开直接回到那道题</span></div>
      <div class="note-grid">${qn.map(x => {
      const q = IDX[x.id];
      return `<a class="note-card qnote-card" href="${drillHref([], [], "-", { qid: x.id })}">
          <b>${esc(qLabel(q))}</b>
          <p>${esc(x.body.slice(0, 180))}</p>
          <span class="muted small">${esc(typeName(q.type))}${q.source ? " · " + esc(q.source[0]) : ""} · ${fmtDate(x.t)}</span>
        </a>`;
    }).join("")}</div>` : "";
    return `<div class="note-top">
        <h2>笔记本 <span class="muted small">${qn.length} 条题目笔记 · ${list.length} 篇随手记 · 只存在本机浏览器</span></h2>
        <button class="primary-btn" data-newnote>+ 新建随手记</button>
      </div>
      ${qnBlock}
      <div class="note-sec">随手记 <span class="muted small">不挂在具体题目上的独立笔记</span></div>
      ${list.length ? `<div class="note-grid">${list.map(n => {
      const body = String(n.body || "");
      return `<a class="note-card" href="#/notes/${n.id}">
          <b>${esc(noteTitle(n))}</b>
          <p>${esc(body.slice(0, 150) || "（还没写内容）")}</p>
          <span class="muted small">${fmtDate(n.t || Date.now())}${body.length > 150 ? " · 共 " + body.length + " 字" : ""}</span>
        </a>`;
    }).join("")}</div>` : `<div class="card pad empty-state"><b>还没有随手记</b>刷题时在题目右上角点「✎ 记笔记」，笔记会自动汇总到上面；整段的语法总结可以点右上角新建随手记</div>`}`;
  }
  function viewNoteEdit(n) {
    return `<div class="drill-top">
        <a class="back" href="#/notes">‹ 全部笔记</a>
        <span class="crumb">${esc(noteTitle(n))}</span>
        <span class="spacer"></span>
        <span class="muted small" id="noteSaved">已自动保存</span>
      </div>
      <div class="card note-edit" data-note="${n.id}">
        <input class="note-title" id="noteTitle" placeholder="标题（选填）" value="${esc(n.title || "")}">
        <textarea class="note-body" id="noteBody" placeholder="随便写：SQL 语法、错题原因、自己的总结……写多少都行，边写边存">${esc(n.body || "")}</textarea>
        <div class="note-foot">
          <span class="muted small">内容实时存进本机浏览器，关掉页面也不会丢</span>
          <button class="line-btn" data-delnote="${n.id}">删除这篇</button>
        </div>
      </div>`;
  }
  function bindNotes() {
    const nb = $("[data-newnote]");
    if (nb) nb.onclick = () => {
      const n = { id: noteNewId(), title: "", body: "", t: Date.now() };
      DB.notes.unshift(n); saveDB();
      location.hash = "#/notes/" + n.id; render();
      const ti = $("#noteTitle"); if (ti) ti.focus();
    };
    const box = $(".note-edit");
    if (box) {
      const n = (DB.notes || []).find(x => x.id === box.dataset.note);
      if (!n) return;
      const ti = $("#noteTitle"), bo = $("#noteBody");
      const stamp = () => {
        const s = $("#noteSaved");
        if (s) s.textContent = "已自动保存 · " + fmtDate(n.t);
      };
      const touch = () => {
        n.title = ti.value; n.body = bo.value; n.t = Date.now();
        saveDB(); stamp();
        const crumb = $(".drill-top .crumb");
        if (crumb) crumb.textContent = noteTitle(n);
      };
      if (ti) ti.oninput = touch;
      if (bo) bo.oninput = touch;
      stamp();
    }
    $$("[data-delnote]").forEach(b => b.onclick = () => {
      askConfirm("删除这篇笔记？", () => {
        DB.notes = (DB.notes || []).filter(x => x.id !== b.dataset.delnote);
        saveDB(); location.hash = "#/notes"; render();
      }, "删除", "删掉就找不回来了。");
    });
  }

  /* ========== 错题本 ========== */
  function viewWrong() {
    const wrong = Object.keys(DB.rec).filter(id => DB.rec[id].c === 0 && IDX[id]).map(id => IDX[id]);
    if (!wrong.length) return `<div class="card pad empty-state"><b>错题本是空的</b>答错和自评「完全不会」的题会自动收进来</div>`;
    const byTopic = {};
    wrong.forEach(q => { const k = q.chapter || "__none__"; (byTopic[k] = byTopic[k] || []).push(q); });
    return `<div class="row" style="margin-bottom:14px">
        <b>错题本</b><span class="muted small">共 ${wrong.length} 题</span>
        <button class="primary-btn" id="redoAll" style="margin-left:auto">全部重练</button>
        <button class="line-btn" id="clearWrong">清空错题</button>
      </div>
      ${Object.keys(byTopic).map(t => `<div class="card" style="margin-bottom:14px">
        <div class="pad" style="padding-bottom:6px"><b>${t === "__none__" ? "未归类的复合大题" : esc(CNAME[t] || t)}</b> <span class="muted small">${byTopic[t].length} 题</span></div>
        ${byTopic[t].map(q => `<div class="list-item" style="flex-direction:column;align-items:stretch;cursor:default">
          <div class="row" style="gap:8px"><span class="tag red">${esc(typeName(q.type))}</span>
            ${q.source ? `<span class="tag">${esc(q.source[0])}</span>` : `<span class="tag amber">平台自编题</span>`}</div>
          <p style="margin-top:6px">${headHtml(q)}</p>
          <div class="feedback" style="margin-top:10px">
            ${isComplex(q)
          ? `<div class="ansline"><b>题目与参考答案：</b></div>${subsQaHtml(q)}`
          : `<div class="ansline"><b>你的答案：</b>${esc((DB.rec[q.id] || {}).u || "（未作答）")}</div><div class="ansline"><b>正确答案：</b>${answerLabel(q)}</div>`}
            ${q.explain ? `<div class="ansline" style="margin-top:8px"><b>解析：</b>${esc(q.explain)}</div>` : ""}
          </div>
        </div>`).join("")}
      </div>`).join("")}`;
  }
  function bindWrong() {
    const all = $("#redoAll");
    if (all) all.onclick = () => {
      const wrong = Object.keys(DB.rec).filter(id => DB.rec[id].c === 0 && IDX[id]).map(id => IDX[id]);
      location.hash = drillHref("-", "-", "wrong"); render();
    };
    const cl = $("#clearWrong");
    if (cl) cl.onclick = () => {
      askConfirm("清空错题本？", () => {
        Object.keys(DB.rec).forEach(id => { if (DB.rec[id].c === 0) DB.rec[id].c = -1; });
        saveDB(); render();
      }, "清空", "只会清除错题标记，不影响已做记录。");
    };
  }

  /* ========== 统计 ========== */
  function viewStats() {
    const recs = Object.keys(DB.rec).filter(id => IDX[id] && DB.rec[id].c >= 0);
    const answered = recs.length;
    const right = recs.filter(id => DB.rec[id].c === 1).length;
    const rate = answered ? Math.round(right / answered * 100) : 0;
    const byTopic = {};
    recs.forEach(id => {
      const q = IDX[id], t = q.chapter || "C00";
      const o = byTopic[t] = byTopic[t] || { n: 0, ok: 0, total: CUR.filter(x => x.chapter === t).length };
      o.n++; if (DB.rec[id].c === 1) o.ok++;
    });
    const rows = CHC.map(t => {
      const o = byTopic[t.id] || { n: 0, ok: 0, total: CUR.filter(x => x.chapter === t.id).length };
      const pct = o.n ? Math.round(o.ok / o.n * 100) : 0;
      return `<div class="tbar"><span>${esc(t.name)}</span>
        <span class="track"><i class="${pct >= 80 ? "" : pct >= 60 ? "mid" : "low"}" style="width:${o.n ? pct : 0}%"></i></span>
        <span class="muted small">${o.n ? pct + "%" : "—"}</span></div>
        <div class="muted small" style="margin:-4px 0 8px 132px">已做 ${o.n} / ${o.total}</div>`;
    }).join("");

    const loose = byTopic.C00;
    const looseRow = loose ? (() => {
      const pct = loose.n ? Math.round(loose.ok / loose.n * 100) : 0;
      return `<div class="tbar"><span>未归类的复合大题</span>
        <span class="track"><i class="${pct >= 80 ? "" : pct >= 60 ? "mid" : "low"}" style="width:${pct}%"></i></span>
        <span class="muted small">${pct}%</span></div>
        <div class="muted small" style="margin:-4px 0 8px 132px">已做 ${loose.n} / ${loose.total}</div>`;
    })() : "";

    return `<div class="kpis" style="margin-top:0">
        <div class="kpi"><b>${answered}</b><span>累计已答</span></div>
        <div class="kpi"><b>${rate}%</b><span>正确率</span></div>
        <div class="kpi"><b>${(DB.notes || []).length}</b><span>笔记篇数</span></div>
        <div class="kpi"><b>${Object.keys(DB.fav).length}</b><span>收藏题目</span></div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="pad" style="padding-bottom:6px"><b>各知识板块掌握度</b> <span class="muted small">条形长度＝该板块正确率</span></div>
        <div class="pad" style="padding-top:4px"><div class="topic-bars">${rows}${looseRow}</div></div>
      </div>
      <div class="row" style="margin-top:18px">
        <button class="line-btn" id="resetAll">清空我的全部记录</button>
        <span class="muted small">数据仅保存在本机浏览器</span>
      </div>`;
  }
  function bindStats() {
    const b = $("#resetAll");
    if (b) b.onclick = () => {
      askConfirm("清空全部记录？", () => {
        DB = { v: 1, rec: {}, fav: {}, notes: [], qnotes: {} };
        saveDB(); render();
      }, "清空", "答题记录、错题本、笔记都会删除，且不可恢复。");
    };
  }

  /* ========== 路由 ========== */
  const ROUTES = [
    [/^#\/practice/, "practice", viewCatalog, bindCatalog],
    [/^#\/drill/, "drill", viewDrill, bindDrill],
    [/^#\/notes/, "notes", viewNotes, bindNotes],
    [/^#\/wrong/, "wrong", viewWrong, bindWrong],
    [/^#\/stats/, "stats", viewStats, bindStats],
    [/^#\//, "home", viewHome, null]
  ];

  /* 非首页课程导航：只列有题目的科目，按最近访问时间倒序 */
  function subjNavHtml() {
    const list = orderedSubjs().map(id => {
      const meta = SUBJECTS.find(s => s.id === id) || {};
      const n = BANKS[id].questions.length;
      const on = id === curSubj ? "on" : "";
      return `<button class="subj-tab ${on}" data-subjnav="${esc(id)}"><span class="subj-name">${esc(meta.name || id)}</span><span class="subj-cnt">${n} 题</span></button>`;
    }).join("");
    return `<div class="subjnav"><div class="subjnav-inner">${list}</div></div>`;
  }

  function switchSubj(id) {
    if (id === curSubj || !BANKS[id]) return;
    curSubj = id; touchVisit(id);
    buildSubj(id);
    /* 重置答题/筛选临时状态，避免上个科目的选择串到新科目 */
    P.revealed = {}; P.revSub = {}; P.sel = {}; P.sub = {}; P.self = {};
    P.fixed = []; P.gotoQ = ""; P.noteOpen = {}; P.open = {}; P.peek = false;
    P.key = ""; P.list = []; P.idx = 0;
    P.pick = { topics: [], types: [], scope: "all" };
    try {
      const url = new URL(location.href); url.searchParams.set("subj", id);
      history.replaceState(null, "", url);
    } catch (e) { }
    render();
  }

  function render() {
    const app = $("#app");
    let route = ROUTES.find(r => r[0].test(location.hash || "#/")) || ROUTES[ROUTES.length - 1];
    const isHome = route[1] === "home";
    app.innerHTML = (isHome ? "" : subjNavHtml()) + route[2]();
    if (route[3]) route[3]();
    const navKey = route[1] === "drill" ? "practice" : (route[1] === "notes" ? "notes" : route[1]);
    $$(".nav a").forEach(a => a.classList.toggle("on", a.dataset.nav === navKey));
    $$("[data-subjnav]").forEach(b => b.onclick = () => switchSubj(b.dataset.subjnav));
    $$("[data-go]").forEach(b => b.onclick = () => { location.hash = b.dataset.go; });
    window.scrollTo(0, 0);
  }

  document.addEventListener("keydown", e => {
    if (/input|textarea/i.test((e.target.tagName || ""))) return;
    if (!/#\/(practice|drill)/.test(location.hash)) return;
    if (e.key === "ArrowLeft" && $("[data-prev]")) $("[data-prev]").click();
    if (e.key === "ArrowRight" && $("[data-next]")) $("[data-next]").click();
  });

  $("#aboutBtn").onclick = () => { $("#aboutModal").hidden = false; };
  $("#closeAbout").onclick = () => { $("#aboutModal").hidden = true; };
  $("#aboutModal").onclick = e => { if (e.target.id === "aboutModal") $("#aboutModal").hidden = true; };
  window.addEventListener("hashchange", render);
  buildSubj(curSubj);
  touchVisit(curSubj);
  render();
})();
