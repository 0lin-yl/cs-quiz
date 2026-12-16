/* 码题 · 计算机刷题站 前端逻辑 */
(function () {
  "use strict";

  /* ========== 数据 ========== */
  const BANK = { mysql: window.QB_MYSQL || [] };
  const CHAPTERS = { mysql: window.CHAPTERS_MYSQL || [] };
  const SUBJECTS = window.SUBJECTS || [];
  const CH = {}, PT = {}, CNAME = {}, TNAME = {}, TDESC = {}, PCH = {};
  CHAPTERS.mysql.forEach(c => {
    CH[c.id] = c; CNAME[c.id] = c.name;
    (c.points || []).forEach(p => { PT[p.id] = p; PCH[p.id] = c.id; TNAME[p.id] = p.name; TDESC[p.id] = p.desc; });
  });
  const POINT_N = CHAPTERS.mysql.reduce((n, c) => n + (c.points || []).length, 0);
  /* 题目的归属：chapter 是板块，topic 是考点；筛选时两者都认 */
  function inScope(q, sel) {
    if (!sel) return true;
    return (q.chapter || "") === sel || q.topic === sel;
  }
  function scopeName(id) {
    return TNAME[id] || CNAME[id] || id;
  }
  const TYPE_CN = { single: "单选题", multiple: "多选题", judge: "判断题", fill: "填空题", short: "简答题", sql: "SQL 大题" };
  const POINTS = { single: 2, multiple: 3, judge: 1, fill: 2, short: 10, sql: 15 };
  const IDX = {};
  BANK.mysql.forEach(q => { IDX[q.id] = q; });
  const TYPE_ORDER = ["single", "multiple", "judge", "fill", "short", "sql"];

  /* ========== 存储 ========== */
  const DB_KEY = "matie_db_v1";
  const EXAM_KEY = "matie_exam_v1";
  let DB = loadDB();
  function loadDB() {
    try {
      const d = JSON.parse(localStorage.getItem(DB_KEY));
      if (d && d.v === 1) { d.fav = d.fav || {}; d.rec = d.rec || {}; d.exams = d.exams || []; return d; }
    } catch (e) { }
    return { v: 1, rec: {}, fav: {}, exams: [] };
  }
  function saveDB() { try { localStorage.setItem(DB_KEY, JSON.stringify(DB)); } catch (e) { } }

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
  const isSubjective = q => q.type === "short" || q.type === "sql";
  const hasOptions = q => q.type === "single" || q.type === "multiple";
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
        const total = (BANK[s.id] || []).length || s.total;
        return `<a class="subject ready" href="#/practice">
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
      <p>题目按 <b>${CHAPTERS.mysql.length} 个知识板块 / ${POINT_N} 个考点</b>和<b>题型</b>重新归类，两种用法：刷题模式边做边看答案，测验模式随机组卷满分 100、交卷后才看错题与解析。</p>
      <div class="hero-form">
        <button class="primary-btn" data-go="#/practice">开始刷题</button>
        <button class="line-btn" data-go="#/exam">来一套测验</button>
      </div>
    </section>
    <div class="kpis">
      <div class="kpi"><b>${BANK.mysql.length}</b><span>MySQL 题目总数</span></div>
      <div class="kpi"><b>${answered}</b><span>累计已做</span></div>
      <div class="kpi"><b>${rate}%</b><span>总正确率</span></div>
      <div class="kpi"><b>${wrongN}</b><span>错题待复习</span></div>
    </div>
    <h2 style="font-size:17px;margin:30px 0 0">科目</h2>
    <div class="subjects">${subs}</div>`;
  }

  /* ========== 刷题：目录页 + 答题页（答题页不带侧栏） ========== */
  const P = {
    revealed: {}, sel: {}, self: {}, peek: false,
    key: "", list: [], idx: 0, open: {}, fixed: null
  };

  function drillHref(topic, type, scope) {
    return "#/drill/" + encodeURIComponent(topic || "-") + "/" + (type || "-") + "/" + (scope || "-");
  }
  function parseDrill() {
    const m = (location.hash || "").match(/^#\/drill\/([^\/]*)\/([^\/]*)\/([^\/]*)/);
    if (!m) return { topic: "-", type: "-", scope: "-" };
    return { topic: decodeURIComponent(m[1] || "-"), type: m[2] || "-", scope: m[3] || "-" };
  }
  function poolOf(topic, type, scope) {
    if (topic === "fixed") return (P.fixed || []).slice();
    let arr = BANK.mysql;
    if (topic && topic !== "-") arr = arr.filter(q => inScope(q, topic));
    if (type && type !== "-") arr = arr.filter(q => q.type === type);
    if (scope === "unseen") arr = arr.filter(q => !DB.rec[q.id]);
    else if (scope === "wrong") arr = arr.filter(q => DB.rec[q.id] && DB.rec[q.id].c === 0);
    else if (scope === "fav") arr = arr.filter(q => DB.fav[q.id]);
    return arr;
  }
  const doneIn = arr => arr.filter(q => DB.rec[q.id]).length;

  function viewCatalog() {
    const total = BANK.mysql.length, done = doneIn(BANK.mysql);
    const pct = total ? Math.round(done / total * 100) : 0;
    const wrongN = Object.keys(DB.rec).filter(id => DB.rec[id].c === 0).length;
    const typeChips = TYPE_ORDER.map(t => {
      const n = BANK.mysql.filter(q => q.type === t).length;
      return n ? `<a class="qchip" href="${drillHref("-", t, "-")}">${TYPE_CN[t]} <b>${n}</b></a>` : "";
    }).join("");
    const rows = CHAPTERS.mysql.map((c, i) => {
      const cp = BANK.mysql.filter(q => q.chapter === c.id);
      const open = P.open[c.id] !== false;
      const pts = (c.points || []).map((p, j) => {
        const pq = BANK.mysql.filter(q => q.topic === p.id);
        return `<a class="pt-row" href="${drillHref(p.id)}">
          <span class="pt-idx">${i + 1}.${j + 1}</span>
          <span class="pt-name">${esc(p.name)}</span>
          <span class="pt-meta">已练 ${doneIn(pq)} / ${pq.length} 题 <span class="arrow">›</span></span>
        </a>`;
      }).join("");
      return `<div class="chap-block">
        <div class="chap-row">
          <button class="chap-toggle" data-open="${c.id}" title="展开考点">${open ? "▾" : "▸"}</button>
          <a class="chap-name" href="${drillHref(c.id)}">
            <span class="chap-no">第 ${i + 1} 章</span><b>${esc(c.name)}</b>
          </a>
          <span class="chap-meta">已练 ${doneIn(cp)} / ${cp.length} 题 <span class="arrow">›</span></span>
        </div>
        ${open ? `<div class="pt-rows">${pts}</div>` : ""}
      </div>`;
    }).join("");

    return `<div class="cat">
      <div class="cat-head">
        <div class="row" style="align-items:flex-end;gap:10px;flex-wrap:wrap">
          <h2 style="margin:0;font-size:20px">MySQL 数据库</h2>
          <span class="muted small">${total} 题 · ${CHAPTERS.mysql.length} 个板块 · ${POINT_N} 个考点</span>
        </div>
        <div class="progress" style="margin-top:14px"><i style="width:${pct}%"></i></div>
        <div class="muted small" style="margin-top:8px">已练 ${done} / ${total} 题</div>
        <div class="qchips">${typeChips}</div>
        <div class="row" style="margin-top:4px;gap:8px;flex-wrap:wrap">
          <a class="line-btn" href="${drillHref("-", "-", "unseen")}">只练没做过的</a>
          <a class="line-btn" href="${drillHref("-", "-", "wrong")}">只练做错的 ${wrongN}</a>
          <a class="line-btn" href="${drillHref("-", "-", "fav")}">只看收藏 ${Object.keys(DB.fav).length}</a>
        </div>
      </div>
      <div class="chap-list">${rows}</div>
    </div>`;
  }

  function bindCatalog() {
    $$("[data-open]").forEach(b => b.onclick = () => {
      const cid = b.dataset.open;
      P.open[cid] = P.open[cid] !== true;
      render();
    });
  }

  function viewDrill() {
    const d = parseDrill();
    const key = d.topic + "|" + d.type + "|" + d.scope;
    if (P.key !== key) {
      P.key = key; P.idx = 0; P.revealed = {}; P.sel = {};
      P.list = shuffle(poolOf(d.topic, d.type, d.scope).slice());
    }
    const pool = poolOf(d.topic, d.type, d.scope);
    const crumb = d.topic === "fixed" ? "错题重练"
      : d.topic === "-" ? (d.scope === "wrong" ? "做错的题" : d.scope === "unseen" ? "没做过的题" : d.scope === "fav" ? "收藏的题" : "全部题目")
        : (CNAME[d.topic] ? CNAME[d.topic] : (TNAME[d.topic] || "") + "")
          + (CNAME[d.topic] && TNAME[d.topic] ? " · " + TNAME[d.topic] : "");
    const top = `<div class="drill-top">
      <a class="back" href="#/practice">‹ 目录</a>
      <span class="crumb">${esc(crumb)}</span>
      <span class="spacer"></span>
      <button class="text-btn ${P.peek ? "on" : ""}" data-peek>${P.peek ? "✓ 背题模式" : "背题模式"}</button>
    </div>`;

    const q = P.list[P.idx];
    if (!q) {
      return `<div class="drill"><div class="drill-top"><a class="back" href="#/practice">‹ 目录</a><span class="crumb">${esc(crumb)}</span></div>
        <div class="card pad empty-state"><b>这里暂时没有题目</b>换一个考点，或者回到目录挑别的</div></div>`;
    }

    const revealed = P.peek || P.revealed[q.id];
    const sel = P.sel[q.id];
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
        return `<button class="${cls}" data-opt="${o.k}"><span class="k">${o.k}</span><span>${esc(o.t)}</span></button>`;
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
        ${revealed ? "" : `<div class="row" style="margin-top:14px"><button class="primary-btn" data-submit="1">提交</button><button class="line-btn" data-reveal="1">直接看答案</button></div>`}`;
    } else {
      bodyHtml = `<textarea class="short-input" id="shortInput" placeholder="可以先自己写一遍，再对照参考答案自评" ${revealed ? "disabled" : ""}>${esc(sel || "")}</textarea>
        ${revealed ? "" : `<div class="row" style="margin-top:14px"><button class="primary-btn" data-reveal="1">看参考答案</button></div>`}`;
    }

    let fb = "";
    if (revealed) {
      const ok = isSubjective(q) ? null : isCorrect(q, sel);
      const cls = ok === null ? "" : (ok ? "ok" : "bad");
      const head = P.peek && !P.revealed[q.id] ? "参考答案" : (ok === null ? "参考答案" : (ok ? "✓ 回答正确" : "✗ 回答错误"));
      const ansTxt = isSubjective(q) ? esc(q.answer) : answerLabel(q);
      const self = P.self && P.self[q.id];
      fb = `<div class="feedback ${cls}">
        <div class="fhead">${head}</div>
        <div class="ansline"><b>正确答案：</b>${ansTxt}</div>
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
    const skip = `<div class="skip-row">${revealed ? "" : `<button class="link-btn" data-next="1">↓ 不会，先跳过</button>`}</div>`;
    const card = `<div class="qcard drill-card">
      <div class="qhead">
        <div class="row" style="gap:10px">
          <span class="tag blue">${TYPE_CN[q.type]}</span>
          <span class="crumb2">${esc(CNAME[q.chapter] || "")}${TNAME[q.topic] ? " · " + esc(TNAME[q.topic]) : ""}</span>
          ${DB.rec[q.id] ? (DB.rec[q.id].c === 1 ? `<span class="tag green">做过 · 对</span>` : `<span class="tag red">做过 · 错</span>`) : ""}
        </div>
        <button class="text-btn ${fav ? "on" : ""}" data-fav>${fav ? "★ 已收藏" : "☆ 收藏"}</button>
      </div>
      <div class="qbody">
        <div class="qstem">${stemHtml(q)}</div>
        ${bodyHtml}
        ${skip}
        ${fb}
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
    const rv = $("[data-reveal]");
    if (rv) rv.onclick = () => {
      if (q.type === "fill") P.sel[q.id] = ($("#blankInput") || {}).value || "";
      if (isSubjective(q)) P.sel[q.id] = ($("#shortInput") || {}).value || "";
      P.revealed[q.id] = true;
      if (!isSubjective(q)) recordAnswer(q, P.sel[q.id]);
      render();
    };
    const bi = $("#blankInput");
    if (bi) bi.onkeydown = e => { if (e.key === "Enter") { P.sel[q.id] = bi.value; commit(bi.value, false); } };
    const si = $("#shortInput");
    if (si) si.oninput = () => { P.sel[q.id] = si.value; };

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
  }

  function recordAnswer(q, user) {
    const ok = isCorrect(q, user);
    DB.rec[q.id] = { u: user == null ? "" : user, c: ok ? 1 : 0, t: Date.now() };
    saveDB();
  }

  /* ========== 测验模式 ========== */
  const SPECS = {
    quick: { key: "quick", name: "快速测", n: 20, mix: { single: 10, multiple: 3, judge: 4, fill: 3 }, minutes: 20, desc: "20 题 · 全客观题 · 拖完即评分" },
    full: { key: "full", name: "全真卷", n: 51, mix: { single: 20, multiple: 8, judge: 10, fill: 10, short: 2, sql: 1 }, minutes: 90, desc: "51 题 · 含主观题 · 期末卷规格" }
  };
  let E = null;

  function loadExam() {
    try { const d = JSON.parse(localStorage.getItem(EXAM_KEY)); if (d && d.qs && d.qs.length) return d; } catch (e) { }
    return null;
  }
  function saveExam() { try { localStorage.setItem(EXAM_KEY, JSON.stringify(E)); } catch (e) { } }
  function clearExam() { E = null; try { localStorage.removeItem(EXAM_KEY); } catch (e) { } }

  function pickBalanced(pool, n) {
    if (pool.length <= n) return shuffle(pool.slice());
    const by = {};
    pool.forEach(q => { const k = q.chapter || "C00"; (by[k] = by[k] || []).push(q); });
    Object.keys(by).forEach(k => shuffle(by[k]));
    const keys = shuffle(Object.keys(by));
    const out = [];
    while (out.length < n && keys.some(k => by[k].length)) {
      for (const k of keys) {
        if (out.length >= n) break;
        if (by[k].length) out.push(by[k].pop());
      }
    }
    return out;
  }

  function drawExam(specKey, topics) {
    const spec = SPECS[specKey];
    let pool = BANK.mysql;
    if (topics && topics.length) pool = pool.filter(q => topics.includes(q.chapter));
    const qs = [];
    Object.keys(spec.mix).forEach(t => {
      const need = spec.mix[t];
      const cand = pool.filter(q => q.type === t && !qs.includes(q));
      const got = pickBalanced(cand, need);
      got.forEach(q => qs.push(q));
    });
    // 顺序：按题型固定顺序排列，符合真实卷面
    const order = { single: 0, multiple: 1, judge: 2, fill: 3, short: 4, sql: 5 };
    qs.sort((a, b) => (order[a.type] - order[b.type]));
    return qs;
  }

  function startExam(specKey, topics) {
    const qs = drawExam(specKey, topics);
    if (!qs.length) { alert("该范围内题目不足"); return; }
    E = { spec: specKey, topics: topics || [], qs: qs.map(q => q.id), ans: {}, self: {}, idx: 0, t0: Date.now(), submitted: false };
    saveExam(); render();
  }

  function examQuestions() { return E ? E.qs.map(id => IDX[id]).filter(Boolean) : []; }

  function gradeExam() {
    const qs = examQuestions();
    let total = 0, earned = 0;
    const perType = {}, perTopic = {};
    qs.forEach(q => {
      const p = POINTS[q.type] || 2;
      total += p;
      let got = 0, ok = 0;
      if (isSubjective(q)) {
        const s = E.self[q.id];
        got = s === "full" ? p : (s === "half" ? p / 2 : 0);
        ok = s === "full" ? 1 : (s === "half" ? 0.5 : 0);
      } else {
        ok = isCorrect(q, E.ans[q.id]) ? 1 : 0;
        got = ok ? p : 0;
      }
      earned += got;
      const ty = perType[q.type] = perType[q.type] || { got: 0, total: 0, n: 0 };
      ty.got += got; ty.total += p; ty.n++;
      const tp = perTopic[q.chapter || "C00"] = perTopic[q.chapter || "C00"] || { got: 0, total: 0, n: 0 };
      tp.got += got; tp.total += p; tp.n++;
    });
    return { total, earned, perType, perTopic, score: total ? Math.round(earned / total * 1000) / 10 : 0 };
  }

  function submitExam() {
    const qs = examQuestions();
    const un = qs.filter(q => !E.ans[q.id]).length;
    askConfirm("确定交卷吗？", doSubmit, "交卷",
      un ? `还有 ${un} 道题没有作答，交卷后才能查看答案与错题。` : "交卷后才能查看答案与错题解析。");
  }

  function doSubmit() {
    E.submitted = true;
    E.tEnd = Date.now();
    // 落库：客观题自动判，主观题先记为 0，自评后更新
    examQuestions().forEach(q => {
      if (isSubjective(q)) {
        DB.rec[q.id] = { u: E.ans[q.id] || "", c: E.self[q.id] === "full" ? 1 : 0, t: Date.now() };
      } else {
        const ok = isCorrect(q, E.ans[q.id]);
        DB.rec[q.id] = { u: E.ans[q.id] || "", c: ok ? 1 : 0, t: Date.now() };
      }
    });
    const g = gradeExam();
    DB.exams.push({
      ts: E.tEnd, spec: E.spec, n: E.qs.length, score: g.score,
      used: E.tEnd - E.t0, topics: E.topics, detail: examQuestions().map(q => ({
        id: q.id, type: q.type, ok: isSubjective(q) ? null : (isCorrect(q, E.ans[q.id]) ? 1 : 0)
      }))
    });
    DB.exams = DB.exams.slice(-30);
    saveDB(); saveExam(); render();
  }

  function viewExam() {
    if (!E) E = loadExam();
    if (E && E.submitted) return viewExamReport();
    if (E && !E.submitted) return viewExamRunning();
    return viewExamSetup();
  }

  function viewExamSetup() {
    const topics = CHAPTERS.mysql.map(c => `<label class="switch"><input type="checkbox" name="etopic" value="${c.id}"> ${esc(c.name)}</label>`).join("");
    return `<div class="card pad exam-setup">
      <h2 style="font-size:19px">组一套卷子</h2>
      <p class="muted small" style="margin:8px 0 0">题目从题库中随机抽取，并按知识板块尽量均衡覆盖。满分 100 分，交卷后才能查看答案与错题。</p>
      <div class="form-row">
        <label class="fl">卷面规格</label>
        <div class="spec-cards">
          ${Object.values(SPECS).map(s => `<button class="spec ${s.key === "quick" ? "on" : ""}" data-spec="${s.key}">
            <b>${s.name}</b><span>${s.desc}</span>
          </button>`).join("")}
        </div>
      </div>
      <div class="form-row">
        <label class="fl">考察范围（不选＝全部板块）</label>
        <div class="switch-row" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px">${topics}</div>
      </div>
      <div class="row" style="margin-top:24px">
        <button class="primary-btn" id="startExam">开始答题</button>
        <span class="muted small">主观题交卷后自评计入总分</span>
      </div>
    </div>`;
  }

  function bindExamSetup() {
    let spec = "quick";
    $$("[data-spec]").forEach(b => b.onclick = () => {
      spec = b.dataset.spec;
      $$("[data-spec]").forEach(x => x.classList.toggle("on", x === b));
    });
    $("#startExam").onclick = () => {
      const topics = $$('input[name="etopic"]:checked').map(x => x.value);
      startExam(spec, topics);
    };
  }

  function viewExamRunning() {
    const qs = examQuestions();
    const q = qs[E.idx];
    const ans = E.ans[q.id];
    let bodyHtml = "";
    if (hasOptions(q)) {
      bodyHtml = `<div class="opts">${q.options.map(o => {
        const on = ans && String(ans).includes(o.k);
        return `<button class="opt ${on ? "sel" : ""}" data-opt="${o.k}"><span class="k">${o.k}</span><span>${esc(o.t)}</span></button>`;
      }).join("")}</div>${q.type === "multiple" ? `<div class="muted small" style="margin-top:10px">多选题：漏选或错选均不得分</div>` : ""}`;
    } else if (q.type === "judge") {
      bodyHtml = `<div class="judge-row">${["对", "错"].map(v => `<button class="judge-btn ${ans === v ? "sel" : ""}" data-judge="${v}">${v}</button>`).join("")}</div>`;
    } else if (q.type === "fill") {
      bodyHtml = `<input class="blank-input" id="blankInput" placeholder="填写答案" value="${esc(ans || "")}">`;
    } else {
      bodyHtml = `<textarea class="short-input" id="shortInput" placeholder="写出你的答案（交卷后对照参考答案自评）">${esc(ans || "")}</textarea>`;
    }
    const doneN = qs.filter(x => E.ans[x.id]).length;
    const sheet = qs.map((x, i) => `<button class="as-cell ${E.ans[x.id] ? "done" : ""} ${i === E.idx ? "cur" : ""}" data-jump="${i}">${i + 1}</button>`).join("");
    return `<div class="qcard">
      <div class="qhead">
        <div class="row">
          <span class="tag blue">${TYPE_CN[q.type]}</span>
          <span class="muted small">第 ${E.idx + 1} / ${qs.length} 题</span>
          <span class="muted small">已答 ${doneN}</span>
        </div>
        <div class="row">
          <span class="timer" id="examTimer">00:00</span>
          <button class="line-btn" id="submitExam">交卷</button>
        </div>
      </div>
      <div class="progress" style="border-radius:0"><i style="width:${(E.idx + 1) / qs.length * 100}%"></i></div>
      <div class="qbody">
        <div class="qstem">${stemHtml(q)}</div>
        ${bodyHtml}
      </div>
      <div class="qactions">
        <span class="muted small">答案自动保存，可随时关闭页面</span>
        <div class="qnav">
          <button class="line-btn" data-prev="1" ${E.idx === 0 ? "disabled" : ""}>上一题</button>
          <button class="primary-btn" data-next="1" ${E.idx >= qs.length - 1 ? "disabled" : ""}>下一题</button>
        </div>
      </div>
    </div>
    <div class="card" style="margin-top:16px">
      <div class="pad" style="padding-bottom:0"><b>答题卡</b> <span class="muted small">蓝色＝已答</span></div>
      <div class="answer-sheet">${sheet}</div>
    </div>`;
  }

  let timerHandle = null;
  function bindExamRunning() {
    const qs = examQuestions();
    const q = qs[E.idx];
    const sync = () => {
      if (q.type === "fill") E.ans[q.id] = ($("#blankInput") || {}).value || "";
      if (isSubjective(q)) E.ans[q.id] = ($("#shortInput") || {}).value || "";
      saveExam();
    };
    $$("[data-opt]").forEach(b => b.onclick = () => {
      const k = b.dataset.opt;
      if (q.type === "multiple") {
        const cur = new Set(String(E.ans[q.id] || "").split("").filter(Boolean));
        cur.has(k) ? cur.delete(k) : cur.add(k);
        E.ans[q.id] = Array.from(cur).sort().join("");
      } else E.ans[q.id] = k;
      saveExam(); render();
    });
    $$("[data-judge]").forEach(b => b.onclick = () => { E.ans[q.id] = b.dataset.judge; saveExam(); render(); });
    const bi = $("#blankInput");
    if (bi) bi.oninput = () => { E.ans[q.id] = bi.value; saveExam(); };
    const si = $("#shortInput");
    if (si) si.oninput = () => { E.ans[q.id] = si.value; saveExam(); };
    $("[data-prev]").onclick = () => { if (E.idx > 0) { E.idx--; saveExam(); render(); } };
    $("[data-next]").onclick = () => { if (E.idx < qs.length - 1) { E.idx++; saveExam(); render(); } };
    $$("[data-jump]").forEach(b => b.onclick = () => { E.idx = +b.dataset.jump; saveExam(); render(); });
    $("#submitExam").onclick = submitExam;

    clearInterval(timerHandle);
    const tick = () => {
      const el = $("#examTimer");
      if (!el || !E) { clearInterval(timerHandle); return; }
      const ms = Date.now() - E.t0;
      el.textContent = fmtTime(ms);
      el.classList.toggle("warn", ms > SPECS[E.spec].minutes * 60000);
    };
    tick();
    timerHandle = setInterval(tick, 1000);
  }

  function viewExamReport() {
    const qs = examQuestions();
    const g = gradeExam();
    const used = (E.tEnd || Date.now()) - E.t0;
    const subj = qs.filter(isSubjective);
    const wrong = qs.filter(q => isSubjective(q) ? E.self[q.id] !== "full" : !isCorrect(q, E.ans[q.id]));
    const grade = g.score >= 85 ? "优秀" : g.score >= 70 ? "良好" : g.score >= 60 ? "及格" : "需要再练";
    const gradeColor = g.score >= 85 ? "var(--ok)" : g.score >= 60 ? "var(--warn)" : "var(--bad)";

    const typeRows = TYPE_ORDER.filter(t => g.perType[t]).map(t => {
      const v = g.perType[t], pct = Math.round(v.got / v.total * 100);
      return `<div class="tbar"><span>${TYPE_CN[t]}（${v.n}题）</span>
        <span class="track"><i class="${pct >= 80 ? "" : pct >= 60 ? "mid" : "low"}" style="width:${pct}%"></i></span>
        <span class="muted">${pct}%</span></div>`;
    }).join("");

    const topicRows = Object.keys(g.perTopic).sort((a, b) => (g.perTopic[a].got / g.perTopic[a].total) - (g.perTopic[b].got / g.perTopic[b].total)).map(t => {
      const v = g.perTopic[t], pct = Math.round(v.got / v.total * 100);
      return `<div class="tbar"><span>${esc(CNAME[t] || t)}</span>
        <span class="track"><i class="${pct >= 80 ? "" : pct >= 60 ? "mid" : "low"}" style="width:${pct}%"></i></span>
        <span class="muted">${pct}%</span></div>`;
    }).join("");

    const selfBlock = subj.length ? `<div class="card" style="margin-top:16px">
      <div class="pad" style="padding-bottom:6px"><b>主观题自评</b> <span class="muted small">对照参考答案给自己打分，分数会实时更新</span></div>
      ${subj.map((q, i) => `<div class="list-item" style="cursor:default;flex-direction:column;align-items:stretch">
          <div class="row" style="gap:8px"><span class="tag blue">${TYPE_CN[q.type]}</span><span class="tag">${esc(CNAME[q.chapter] || "")}${TNAME[q.topic] ? " · " + esc(TNAME[q.topic]) : ""}</span></div>
          <p style="margin-top:8px"><b>${i + 1}.</b> ${stemHtml(q)}</p>
          <div class="feedback" style="margin-top:10px">
            <div class="ansline"><b>参考答案：</b>${esc(q.answer)}</div>
            ${q.explain ? `<div class="ansline" style="margin-top:8px"><b>解析：</b>${esc(q.explain)}</div>` : ""}
            <div class="selfeval" data-selfeval="${q.id}">
              <button data-eval="full" class="${E.self[q.id] === "full" ? "on" : ""}">基本会了</button>
              <button data-eval="half" class="${E.self[q.id] === "half" ? "on" : ""}">答出一半</button>
              <button data-eval="none" class="${E.self[q.id] === "none" ? "on" : ""}">完全不会</button>
            </div>
          </div>
        </div>`).join("")}
    </div>` : "";

    const wrongBlock = wrong.length ? `<div class="card" style="margin-top:16px">
      <div class="pad" style="padding-bottom:6px"><b>答错的题（${wrong.length}）</b></div>
      ${wrong.map(q => {
      const ua = E.ans[q.id];
      return `<div class="list-item" style="cursor:default;flex-direction:column;align-items:stretch">
          <div class="row" style="gap:8px"><span class="tag red">${TYPE_CN[q.type]}</span><span class="tag">${esc(CNAME[q.chapter] || "")}${TNAME[q.topic] ? " · " + esc(TNAME[q.topic]) : ""}</span>
          ${q.source ? `<span class="tag">${esc(q.source[0])}</span>` : `<span class="tag amber">平台自编题</span>`}</div>
          <p style="margin-top:8px">${stemHtml(q)}</p>
          ${hasOptions(q) ? `<div class="opts">${q.options.map(o => {
        const right = String(q.answer).includes(o.k), mine = ua && String(ua).includes(o.k);
        return `<div class="opt ${right ? "right" : mine ? "wrong" : "dim"}"><span class="k">${o.k}</span><span>${esc(o.t)}</span></div>`;
      }).join("")}</div>` : ""}
          <div class="feedback bad" style="margin-top:10px">
            <div class="ansline"><b>你的答案：</b>${esc(ua || "（未作答）")}</div>
            <div class="ansline"><b>正确答案：</b>${answerLabel(q)}</div>
            ${q.explain ? `<div class="ansline" style="margin-top:8px"><b>解析：</b>${esc(q.explain)}</div>` : ""}
          </div>
        </div>`;
    }).join("")}
    </div>` : `<div class="card pad" style="margin-top:16px;text-align:center;color:var(--ok)"><b>全部答对，厉害。</b></div>`;

    return `<div class="card">
      <div class="score-hero">
        <div><div class="score-num" style="color:${gradeColor}">${g.score}<small> / 100</small></div>
          <div class="muted small" style="margin-top:8px">${SPECS[E.spec].name} · ${qs.length} 题 · 用时 ${fmtTime(used)}</div></div>
        <div style="flex:1;min-width:200px">
          <div class="row" style="gap:10px"><span class="tag ${g.score >= 60 ? "green" : "red"}">${grade}</span>
            <span class="tag">正确答案 ${qs.filter(q => isSubjective(q) ? E.self[q.id] === "full" : isCorrect(q, E.ans[q.id])).length} 题</span>
            <span class="tag red">错 ${wrong.length} 题</span></div>
          <div class="topic-bars" style="margin-top:16px">${typeRows}</div>
        </div>
      </div>
      <div class="qactions">
        <button class="line-btn" id="closeExam">结束，回到测验首页</button>
        <div class="qnav">
          <button class="line-btn" id="redoWrong">错题重练</button>
          <button class="primary-btn" id="againExam">再来一套</button>
        </div>
      </div>
    </div>
    <div class="card" style="margin-top:16px">
      <div class="pad" style="padding-bottom:6px"><b>知识点得分（弱项在前）</b></div>
      <div class="pad" style="padding-top:2px"><div class="topic-bars">${topicRows}</div></div>
    </div>
    ${selfBlock}
    ${wrongBlock}`;
  }

  function bindExamReport() {
    const sev = $$("[data-selfeval]");
    sev.forEach(box => $$("button", box).forEach(b => b.onclick = () => {
      const qid = box.dataset.selfeval;
      E.self[qid] = b.dataset.eval;
      DB.rec[qid] = { u: E.ans[qid] || "", c: b.dataset.eval === "full" ? 1 : 0, t: Date.now() };
      saveDB(); saveExam(); render();
    }));
    const ce = $("#closeExam"); if (ce) ce.onclick = () => { clearExam(); render(); };
    const ae = $("#againExam"); if (ae) ae.onclick = () => { clearExam(); render(); };
    const rw = $("#redoWrong");
    if (rw) rw.onclick = () => {
      const wrongIds = examQuestions().filter(q => isSubjective(q) ? E.self[q.id] !== "full" : !isCorrect(q, E.ans[q.id])).map(q => q.id);
      if (!wrongIds.length) { alert("没有错题"); return; }
      P.fixed = wrongIds.map(id => IDX[id]).filter(Boolean);
      clearExam(); location.hash = drillHref("fixed"); render();
    };
  }

  /* ========== 错题本 ========== */
  function viewWrong() {
    const wrong = Object.keys(DB.rec).filter(id => DB.rec[id].c === 0 && IDX[id]).map(id => IDX[id]);
    if (!wrong.length) return `<div class="card pad empty-state"><b>错题本是空的</b>答错和自评「完全不会」的题会自动收进来</div>`;
    const byTopic = {};
    wrong.forEach(q => (byTopic[q.chapter] = byTopic[q.chapter] || []).push(q));
    return `<div class="row" style="margin-bottom:14px">
        <b>错题本</b><span class="muted small">共 ${wrong.length} 题</span>
        <button class="primary-btn" id="redoAll" style="margin-left:auto">全部重练</button>
        <button class="line-btn" id="clearWrong">清空错题</button>
      </div>
      ${Object.keys(byTopic).map(t => `<div class="card" style="margin-bottom:14px">
        <div class="pad" style="padding-bottom:6px"><b>${esc(CNAME[t] || t)}</b> <span class="muted small">${byTopic[t].length} 题</span></div>
        ${byTopic[t].map(q => `<div class="list-item" style="flex-direction:column;align-items:stretch;cursor:default">
          <div class="row" style="gap:8px"><span class="tag red">${TYPE_CN[q.type]}</span>
            ${q.source ? `<span class="tag">${esc(q.source[0])}</span>` : `<span class="tag amber">平台自编题</span>`}</div>
          <p style="margin-top:6px">${stemHtml(q)}</p>
          <div class="feedback" style="margin-top:10px">
            <div class="ansline"><b>你的答案：</b>${esc((DB.rec[q.id] || {}).u || "（未作答）")}</div>
            <div class="ansline"><b>正确答案：</b>${answerLabel(q)}</div>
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
      const o = byTopic[t] = byTopic[t] || { n: 0, ok: 0, total: BANK.mysql.filter(x => x.chapter === t).length };
      o.n++; if (DB.rec[id].c === 1) o.ok++;
    });
    const rows = CHAPTERS.mysql.map(t => {
      const o = byTopic[t.id] || { n: 0, ok: 0, total: BANK.mysql.filter(x => x.chapter === t.id).length };
      const pct = o.n ? Math.round(o.ok / o.n * 100) : 0;
      return `<div class="tbar"><span>${esc(t.name)}</span>
        <span class="track"><i class="${pct >= 80 ? "" : pct >= 60 ? "mid" : "low"}" style="width:${o.n ? pct : 0}%"></i></span>
        <span class="muted small">${o.n ? pct + "%" : "—"}</span></div>
        <div class="muted small" style="margin:-4px 0 8px 132px">已做 ${o.n} / ${o.total}</div>`;
    }).join("");

    const exams = DB.exams.slice().reverse();
    return `<div class="kpis" style="margin-top:0">
        <div class="kpi"><b>${answered}</b><span>累计已答</span></div>
        <div class="kpi"><b>${rate}%</b><span>正确率</span></div>
        <div class="kpi"><b>${DB.exams.length}</b><span>测验次数</span></div>
        <div class="kpi"><b>${Object.keys(DB.fav).length}</b><span>收藏题目</span></div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="pad" style="padding-bottom:6px"><b>各知识板块掌握度</b> <span class="muted small">条形长度＝该板块正确率</span></div>
        <div class="pad" style="padding-top:4px"><div class="topic-bars">${rows}</div></div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="pad" style="padding-bottom:6px"><b>测验记录</b></div>
        ${exams.length ? exams.map(e => `<div class="list-item" style="cursor:default">
          <div class="li-main"><p>${SPECS[e.spec] ? SPECS[e.spec].name : "测验"} · ${e.n} 题 · 得分 <b style="color:${e.score >= 60 ? "var(--ok)" : "var(--bad)"}">${e.score}</b></p>
            <div class="li-meta"><span>${fmtDate(e.ts)}</span><span>用时 ${fmtTime(e.used)}</span></div></div>
        </div>`).join("") : `<div class="empty-state" style="padding:30px">还没有测验记录</div>`}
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
        DB = { v: 1, rec: {}, fav: {}, exams: [] };
        saveDB(); clearExam(); render();
      }, "清空", "答题记录、错题本、测验成绩都会删除，且不可恢复。");
    };
  }

  /* ========== 路由 ========== */
  const ROUTES = [
    [/^#\/practice/, "practice", viewCatalog, bindCatalog],
    [/^#\/drill/, "drill", viewDrill, bindDrill],
    [/^#\/exam/, "exam", viewExam, null],
    [/^#\/wrong/, "wrong", viewWrong, bindWrong],
    [/^#\/stats/, "stats", viewStats, bindStats],
    [/^#\//, "home", viewHome, null]
  ];

  function render() {
    const app = $("#app");
    let route = ROUTES.find(r => r[0].test(location.hash || "#/")) || ROUTES[ROUTES.length - 1];
    if (route[1] === "exam") {
      app.innerHTML = viewExam();
      if (E && E.submitted) bindExamReport();
      else if (E) bindExamRunning();
    } else {
      app.innerHTML = route[2]();
      if (route[3]) route[3]();
    }
    const navKey = route[1] === "drill" ? "practice" : route[1];
    $$(".nav a").forEach(a => a.classList.toggle("on", a.dataset.nav === navKey));
    $$("[data-go]").forEach(b => b.onclick = () => { location.hash = b.dataset.go; });
    if (route[1] === "exam" && !E && $("#startExam")) bindExamSetup();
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
  render();
})();
