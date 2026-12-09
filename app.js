'use strict';
(() => {
  /* =========================================================
   * 资产簿：纯前端净资产记录。数据只存在本机浏览器 localStorage。
   * ========================================================= */
  const STORE_KEY = 'zcb.data.v1';
  const UI_KEY = 'zcb.ui.v1';

  /* ---------- 图标（24×24 线条） ---------- */
  const ICONS = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    chevRight: '<path d="M9 5l7 7-7 7"/>',
    chevDown: '<path d="M5 9l7 7 7-7"/>',
    eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    eyeOff: '<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/><path d="M4 4l16 16"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    bars: '<path d="M5 20V11M10 20V4M15 20v-8M20 20v-5" stroke-width="2.6"/>',
    line: '<path d="M3 17l5-5 4 3 9-9" stroke-width="2.4"/>',
    more: '<circle cx="5.5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="18.5" cy="12" r="1.6" fill="currentColor"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
    sample: '<path d="M4 19h16M6 16l4-5 3 3 5-7"/>',
    wallet: '<path d="M4.5 7.5A2.5 2.5 0 0 1 7 5h11v3"/><rect x="3.5" y="8" width="17" height="11" rx="2.5"/><circle cx="16" cy="13.5" r="1.2"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
    phone: '<rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M11 18h2"/>',
    dots: '<circle cx="6" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18" cy="12" r="1.3" fill="currentColor"/>',
    pie: '<path d="M12 3v9h9"/><circle cx="12" cy="12" r="9"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    bank: '<path d="M3 9l9-5 9 5"/><path d="M5 10v7M10 10v7M14 10v7M19 10v7M3 20h18"/>',
    safe: '<rect x="3.5" y="4" width="17" height="15" rx="2.5"/><circle cx="12" cy="11.5" r="3"/><path d="M7 19v1.5M17 19v1.5"/>',
    house: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
    car: '<path d="M5 16v-4l2-5h10l2 5v4"/><path d="M3.5 16h17"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
    box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
    lend: '<path d="M7 17 17 7"/><path d="M9 7h8v8"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2"/>',
    credit: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 9.5h18M3 12.5h18"/>',
    bag: '<path d="M6 8h12l-1 12H7z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    borrow: '<path d="M17 7 7 17"/><path d="M15 17H7V9"/>',
  };
  const icon = (name, size = 22) =>
    `<svg class="ic" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  /* ---------- 分类 ---------- */
  const CATS = [
    { key: 'liquid', name: '流动资金', color: '#45C27B', text: '#0E1A13', types: [
      { key: 'cash', name: '现金', icon: 'wallet' },
      { key: 'debit', name: '储蓄卡', icon: 'card' },
      { key: 'epay', name: '支付宝 / 微信', icon: 'phone' },
      { key: 'liquid_other', name: '其他', icon: 'dots' },
    ] },
    { key: 'invest', name: '投资', color: '#6C63E0', text: '#FFFFFF', types: [
      { key: 'fund', name: '基金', icon: 'pie' },
      { key: 'stock', name: '股票', icon: 'trend' },
      { key: 'wealth', name: '银行理财', icon: 'bank' },
      { key: 'term', name: '定期存款', icon: 'safe' },
      { key: 'invest_other', name: '其他投资', icon: 'dots' },
    ] },
    { key: 'fixed', name: '固定资产', color: '#4C84E6', text: '#FFFFFF', types: [
      { key: 'house', name: '房产', icon: 'house' },
      { key: 'vehicle', name: '车辆', icon: 'car' },
      { key: 'fixed_other', name: '其他', icon: 'box' },
    ] },
    { key: 'recv', name: '应收款', color: '#F2A541', text: '#1E1406', types: [
      { key: 'lent', name: '借出款', icon: 'lend' },
      { key: 'depositpaid', name: '押金', icon: 'key' },
      { key: 'recv_other', name: '其他', icon: 'dots' },
    ] },
    { key: 'debt', name: '负债', color: '#E25D55', text: '#FFFFFF', liability: true, types: [
      { key: 'credit', name: '信用卡', icon: 'credit' },
      { key: 'consumer', name: '花呗 / 白条', icon: 'bag' },
      { key: 'mortgage', name: '房贷', icon: 'house' },
      { key: 'carloan', name: '车贷', icon: 'car' },
      { key: 'borrowed', name: '借入款', icon: 'borrow' },
      { key: 'debt_other', name: '其他', icon: 'dots' },
    ] },
  ];
  const CAT = Object.fromEntries(CATS.map(c => [c.key, c]));
  const TYPES = {};
  CATS.forEach(c => c.types.forEach(t => { TYPES[t.key] = { ...t, cat: c }; }));

  /* ---------- 工具函数 ---------- */
  const $ = sel => document.querySelector(sel);
  const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const round2 = v => Math.round(v * 100) / 100;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => ymd(new Date());
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
  const addMonths = (s, n) => {
    const d = parse(s); const day = d.getDate();
    d.setDate(1); d.setMonth(d.getMonth() + n);
    const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, last));
    return ymd(d);
  };
  const fmtMD = s => { const d = parse(s); return `${d.getMonth() + 1}月${d.getDate()}日`; };
  const fmtFull = s => { const d = parse(s); return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`; };
  const fmtShort = s => (s && s.slice(0, 4) === today().slice(0, 4)) ? fmtMD(s) : (s ? fmtFull(s) : '');

  const nf2 = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const hidden = () => db.settings.hide;
  /** 纯文本金额，如 12,345.67 */
  function money(v) {
    if (hidden()) return '****';
    return (v < 0 ? '-' : '') + nf2.format(Math.abs(v));
  }
  /** 小数部分缩小显示 */
  function moneyHTML(v) {
    if (hidden()) return '****';
    const [i, d] = nf2.format(Math.abs(v)).split('.');
    return `${v < 0 ? '-' : ''}${i}<small>.${d}</small>`;
  }
  function compact(v) {
    if (hidden()) return '';
    const a = Math.abs(v); const s = v < 0 ? '-' : '';
    const trim = x => x.toFixed(1).replace(/\.0$/, '');
    if (a >= 1e8) return s + trim(a / 1e8) + '亿';
    if (a >= 1e4) return s + trim(a / 1e4) + '万';
    return s + Math.round(a);
  }
  function parseAmount(s) {
    const t = String(s).replace(/[,，\s¥￥]/g, '');
    if (t === '') return NaN;
    if (!/^-?\d*\.?\d*$/.test(t)) return NaN;
    const n = Number(t);
    if (!Number.isFinite(n) || Math.abs(n) >= 1e13) return NaN;
    return round2(n);
  }

  /* ---------- 存储 ---------- */
  const emptyDB = () => ({ version: 1, accounts: [], records: [], settings: { hide: false } });
  function normalize(d) {
    if (!d || !Array.isArray(d.accounts) || !Array.isArray(d.records)) return null;
    const accounts = d.accounts
      .filter(a => a && typeof a.id === 'string' && TYPES[a.type])
      .map(a => ({
        id: a.id, type: a.type,
        name: String(a.name || TYPES[a.type].name).slice(0, 40),
        note: String(a.note || '').slice(0, 200),
        include: a.include !== false,
        currency: 'CNY',
        createdAt: Number(a.createdAt) || 0,
      }));
    const ids = new Set(accounts.map(a => a.id));
    const byKey = new Map();
    d.records.forEach(r => {
      if (!r || !ids.has(r.accountId) || !/^\d{4}-\d{2}-\d{2}$/.test(r.date) || !Number.isFinite(Number(r.balance))) return;
      const rec = { id: String(r.id || uid()), accountId: r.accountId, date: r.date, balance: round2(Number(r.balance)), ts: Number(r.ts) || 0 };
      const k = rec.accountId + '|' + rec.date;
      const prev = byKey.get(k);
      if (!prev || rec.ts >= prev.ts) byKey.set(k, rec);
    });
    return { version: 1, accounts, records: [...byKey.values()], settings: { hide: !!(d.settings && d.settings.hide) } };
  }
  function loadDB() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) { const d = normalize(JSON.parse(raw)); if (d) return d; }
    } catch (e) { /* 读不到就用空数据 */ }
    return emptyDB();
  }
  function saveDB() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); return true; }
    catch (e) { toast('保存失败：浏览器存储不可用'); return false; }
  }

  let db = loadDB();
  const ui = { expanded: new Set(['liquid']), addOpen: 'liquid', trendTab: 'net', trendRange: '6m', sheet: null, trendData: null };
  try {
    const u = JSON.parse(localStorage.getItem(UI_KEY) || 'null');
    if (u) {
      if (Array.isArray(u.expanded)) ui.expanded = new Set(u.expanded);
      if (u.trendTab) ui.trendTab = u.trendTab;
      if (u.trendRange) ui.trendRange = u.trendRange;
    }
  } catch (e) { /* ignore */ }
  function saveUI() {
    try { localStorage.setItem(UI_KEY, JSON.stringify({ expanded: [...ui.expanded], trendTab: ui.trendTab, trendRange: ui.trendRange })); } catch (e) { /* ignore */ }
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  /* ---------- 数据读写 ---------- */
  const acc = id => db.accounts.find(a => a.id === id);
  const byDate = (a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.ts - b.ts);
  const recordsOf = id => db.records.filter(r => r.accountId === id).sort(byDate);
  const latestOf = id => { const rs = recordsOf(id); return rs.length ? rs[rs.length - 1] : null; };
  /** 同一账户同一天只留一条记录 */
  function upsertRecord(accountId, date, balance, replaceId) {
    db.records = db.records.filter(r => r.id !== replaceId && !(r.accountId === accountId && r.date === date));
    db.records.push({ id: uid(), accountId, date, balance: round2(balance), ts: Date.now() });
  }

  function summary() {
    const cats = {};
    CATS.forEach(c => { cats[c.key] = { total: 0, items: [], lastDate: null }; });
    let assets = 0, debts = 0;
    db.accounts.slice().sort((a, b) => a.createdAt - b.createdAt).forEach(a => {
      const t = TYPES[a.type]; const r = latestOf(a.id); const bal = r ? r.balance : 0;
      const g = cats[t.cat.key];
      g.items.push({ a, t, bal, date: r ? r.date : null });
      if (r && (!g.lastDate || r.date > g.lastDate)) g.lastDate = r.date;
      if (!a.include) return;
      g.total += bal;
      if (t.cat.liability) debts += bal; else assets += bal;
    });
    return { cats, assets: round2(assets), debts: round2(debts), net: round2(assets - debts) };
  }

  /* ---------- 时间序列 ---------- */
  function dateList(start, end) {
    const span = (parse(end) - parse(start)) / 864e5;
    const step = span > 400 ? 7 : 1;
    const out = [];
    for (let d = start; d < end; d = addDays(d, step)) out.push(d);
    out.push(end);
    return out;
  }
  /** 每个日期取当天及之前最近一条记录；还没有记录时算 0 */
  function valuesAt(recs, dates) {
    const out = []; let i = -1;
    for (const d of dates) {
      while (i + 1 < recs.length && recs[i + 1].date <= d) i++;
      out.push(i >= 0 ? recs[i].balance : 0);
    }
    return out;
  }
  function rangeStart(key) {
    const t = today();
    switch (key) {
      case '30d': return addDays(t, -29);
      case '1y': return addMonths(t, -12);
      case 'ytd': return `${t.slice(0, 4)}-01-01`;
      case 'all': {
        const first = db.records.reduce((m, r) => (!m || r.date < m ? r.date : m), null);
        const floor = addDays(t, -29);
        return first && first < floor ? first : floor;
      }
      default: return addMonths(t, -6);
    }
  }
  function trendData() {
    const end = today();
    let start = rangeStart(ui.trendRange);
    if (start >= end) start = addDays(end, -1);
    const dates = dateList(start, end);
    const z = () => dates.map(() => 0);
    const agg = { net: z(), debt: z(), liquid: z(), invest: z() };
    db.accounts.forEach(a => {
      if (!a.include) return;
      const t = TYPES[a.type];
      valuesAt(recordsOf(a.id), dates).forEach((v, i) => {
        if (t.cat.liability) { agg.debt[i] += v; agg.net[i] -= v; }
        else {
          agg.net[i] += v;
          if (t.cat.key === 'liquid') agg.liquid[i] += v;
          if (t.cat.key === 'invest') agg.invest[i] += v;
        }
      });
    });
    Object.keys(agg).forEach(k => { agg[k] = agg[k].map(round2); });
    const series = ui.trendTab === 'net'
      ? [
        { label: '净资产', values: agg.net, color: '#14171F', area: true, width: 2.4 },
        { label: '负债', values: agg.debt, color: CAT.debt.color, dash: '5 5', width: 2, inverse: true },
      ]
      : [
        { label: '流动资金', values: agg.liquid, color: CAT.liquid.color, area: true, width: 2.4 },
        { label: '投资', values: agg.invest, color: CAT.invest.color, width: 2.4 },
      ];
    return { dates, series };
  }

  /* ---------- 折线图（手写 SVG，支持按住拖动查看某一天） ---------- */
  function niceTicks(min, max, count) {
    if (min === max) {
      if (min === 0) { max = 100; } else { const d = Math.abs(min) * 0.1; min -= d; max += d; }
    }
    const raw = (max - min) / count;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / mag;
    const step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
    const lo = Math.floor(min / step) * step;
    const hi = Math.ceil(max / step) * step;
    const ticks = [];
    for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Number(v.toFixed(6)));
    return { lo, hi: hi === lo ? lo + step : hi, ticks };
  }
  function xLabels(dates) {
    const n = dates.length;
    const span = (parse(dates[n - 1]) - parse(dates[0])) / 864e5;
    const out = [];
    if (span <= 62) {
      const k = Math.min(4, n - 1);
      for (let j = 0; j <= k; j++) {
        const i = Math.round(j * (n - 1) / k); const d = parse(dates[i]);
        out.push({ i, label: `${d.getMonth() + 1}/${d.getDate()}` });
      }
      return out;
    }
    let prev = dates[0].slice(0, 7);
    dates.forEach((s, i) => {
      const m = s.slice(0, 7);
      if (m !== prev) {
        const mon = Number(s.slice(5, 7));
        out.push({ i, label: mon === 1 ? `${s.slice(0, 4)}年` : `${mon}月` });
      }
      prev = m;
    });
    const stride = Math.ceil(out.length / 6);
    return out.filter((_, j) => j % stride === 0);
  }
  let gradSeq = 0;
  function drawChart(el, { dates, series, height = 230, onScrub }) {
    const W = Math.max(240, Math.round(el.clientWidth));
    const H = height;
    const pl = 2, pr = 44, pt = 12, pb = 26;
    const iw = W - pl - pr, ih = H - pt - pb;
    const n = dates.length;
    const all = series.flatMap(s => s.values);
    const { lo, hi, ticks } = niceTicks(Math.min(...all), Math.max(...all), 4);
    const X = i => pl + (n === 1 ? iw : (i * iw) / (n - 1));
    const Y = v => pt + ((hi - v) / (hi - lo)) * ih;
    const gid = 'g' + (++gradSeq);

    let s = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="走势图">`;
    s += '<defs>' + series.map((se, k) => se.area
      ? `<linearGradient id="${gid}-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${se.color}" stop-opacity=".16"/><stop offset="1" stop-color="${se.color}" stop-opacity="0"/></linearGradient>` : '').join('') + '</defs>';
    ticks.forEach(t => {
      const y = Y(t).toFixed(1);
      s += `<line x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}" stroke="#E8EBF1" stroke-width="1"/>`;
      s += `<text x="${W - pr + 6}" y="${Number(y) + 4}">${compact(t)}</text>`;
    });
    xLabels(dates).forEach(({ i, label }) => {
      const x = X(i);
      const anchor = x < 16 ? 'start' : 'middle';
      s += `<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${pt + ih}" y2="${pt + ih + 4}" stroke="#C9CED8"/>`;
      s += `<text x="${x.toFixed(1)}" y="${H - 6}" text-anchor="${anchor}">${label}</text>`;
    });
    series.forEach((se, k) => {
      const d = se.values.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
      if (se.area) s += `<path d="${d}L${X(n - 1).toFixed(1)} ${pt + ih}L${X(0).toFixed(1)} ${pt + ih}Z" fill="url(#${gid}-${k})"/>`;
      s += `<path d="${d}" fill="none" stroke="${se.color}" stroke-width="${se.width || 2}" stroke-linejoin="round" stroke-linecap="round"${se.dash ? ` stroke-dasharray="${se.dash}"` : ''}/>`;
    });
    s += `<line class="scrub-line" x1="0" x2="0" y1="${pt}" y2="${pt + ih}" stroke="#14171F" stroke-width="1"/>`;
    series.forEach(se => { s += `<circle class="scrub-dot" r="4.5" cx="0" cy="0" fill="#fff" stroke="${se.color}" stroke-width="2.4"/>`; });
    s += `<rect x="0" y="0" width="${W}" height="${H}" fill="transparent"/></svg>`;
    el.innerHTML = s;

    const svg = el.firstChild;
    const line = svg.querySelector('.scrub-line');
    const dots = [...svg.querySelectorAll('.scrub-dot')];
    const at = ev => {
      const r = svg.getBoundingClientRect();
      const x = (ev.clientX - r.left) * (W / r.width);
      const i = Math.max(0, Math.min(n - 1, Math.round(((x - pl) / iw) * (n - 1))));
      const xi = X(i).toFixed(1);
      line.setAttribute('x1', xi); line.setAttribute('x2', xi); line.style.opacity = 1;
      dots.forEach((dot, k) => { dot.setAttribute('cx', xi); dot.setAttribute('cy', Y(series[k].values[i]).toFixed(1)); dot.style.opacity = 1; });
      if (onScrub) onScrub(i);
    };
    const end = () => {
      line.style.opacity = 0; dots.forEach(dot => { dot.style.opacity = 0; });
      if (onScrub) onScrub(null);
    };
    svg.addEventListener('pointerdown', ev => { at(ev); try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ } });
    svg.addEventListener('pointermove', at);
    svg.addEventListener('pointerup', ev => { if (ev.pointerType !== 'mouse') end(); });
    svg.addEventListener('pointercancel', end);
    svg.addEventListener('pointerleave', end);
  }

  /* ---------- 路由（hash） ---------- */
  const app = document.getElementById('app');
  const tabbar = document.getElementById('tabbar');
  const curHash = () => location.hash.slice(1) || '/';
  const nav = { stack: [curHash()], replacing: false };
  function push(path) { if (curHash() !== path) location.hash = path; }
  function replace(path) {
    if (curHash() === path) { render(); return; }
    nav.replacing = true;
    location.replace('#' + path);
  }
  /** 回到某个页面：在历史里就后退过去，不在就替换当前页 */
  function backTo(path) {
    const i = nav.stack.lastIndexOf(path); const top = nav.stack.length - 1;
    if (i >= 0 && i < top) history.go(i - top); else replace(path);
  }
  window.addEventListener('hashchange', () => {
    const h = curHash();
    let forward = false;
    if (nav.replacing) { nav.stack[nav.stack.length - 1] = h; nav.replacing = false; forward = true; }
    else {
      const i = nav.stack.lastIndexOf(h);
      if (i >= 0) nav.stack.length = i + 1; else { nav.stack.push(h); forward = true; }
    }
    closeSheet();
    render();
    if (forward) window.scrollTo(0, 0);
  });

  function render() {
    const [p0, p1] = curHash().split('/').filter(Boolean);
    let html = null; let top = null;
    switch (p0) {
      case undefined: html = pageHome(); top = 'home'; break;
      case 'trend': html = pageTrend(); top = 'trend'; break;
      case 'more': html = pageMore(); top = 'more'; break;
      case 'add': html = pageAdd(); break;
      case 'new': html = TYPES[p1] ? pageForm({ mode: 'new', typeKey: p1 }) : null; break;
      case 'edit': { const a = acc(p1); html = a ? pageForm({ mode: 'edit', account: a }) : null; break; }
      case 'account': { const a = acc(p1); html = a ? pageAccount(a) : null; break; }
      default: html = null;
    }
    if (html == null) { replace('/'); return; }
    app.innerHTML = html;
    renderTabbar(top);
    mountCharts();
  }
  function renderTabbar(top) {
    if (!top) { tabbar.hidden = true; return; }
    tabbar.hidden = false;
    tabbar.innerHTML = [['home', '/', 'bars', '资产'], ['trend', '/trend', 'line', '趋势'], ['more', '/more', 'more', '更多']]
      .map(([k, p, ic, label]) => `<button class="tab ${k === top ? 'on' : ''}" data-act="tab" data-to="${p}" aria-label="${label}">${icon(ic, 24)}</button>`)
      .join('');
  }
  function topbar(title, { back = '/', right = '' } = {}) {
    return `<header class="topbar"><button class="icon-btn" data-act="back" data-to="${back}" aria-label="返回">${icon('back')}</button><h1>${esc(title)}</h1><div class="topbar-right">${right}</div></header>`;
  }

  /* ---------- 页面：首页 ---------- */
  function pageHome() {
    const s = summary();
    const has = db.accounts.length > 0;
    const hero = `<section class="hero">
      <div>
        <div class="hero-label">净资产<span class="ccy">(CNY)</span><button class="eye" data-act="toggleHide" aria-label="${hidden() ? '显示金额' : '隐藏金额'}">${icon(hidden() ? 'eyeOff' : 'eye', 20)}</button></div>
        <div class="hero-amount ${s.net < 0 && !hidden() ? 'neg' : ''}">${moneyHTML(s.net)}</div>
        ${has ? `<div class="hero-sub">资产 ${money(s.assets)}　负债 ${money(s.debts)}</div>` : ''}
      </div>
      <button class="fab-add" data-act="go" data-to="/add" aria-label="添加账户">${icon('plus', 26)}</button>
    </section>`;
    if (!has) return hero + emptyState();

    const assetCats = CATS.filter(c => !c.liability && s.cats[c.key].total > 0);
    const strip = `<div class="alloc" aria-hidden="true">${s.assets > 0
      ? assetCats.map(c => `<span style="flex:${s.cats[c.key].total / s.assets};background:${c.color}"></span>`).join('') : ''}</div>`;

    const groups = CATS.filter(c => s.cats[c.key].items.length).map(c => {
      const g = s.cats[c.key];
      const style = `--gc:${c.color};--gt:${c.text}`;
      if (!ui.expanded.has(c.key)) {
        return `<button class="group-card" data-act="toggleGroup" data-key="${c.key}" style="${style}">
          <div class="gc-left"><div class="g-title"><i class="g-dot"></i>${c.name}</div><div class="g-sub">${esc(g.items.map(x => x.a.name).join('、'))}</div></div>
          <div class="gc-right"><div class="g-amount">${moneyHTML(g.total)}</div><div class="g-date">${g.lastDate ? fmtShort(g.lastDate) + ' 更新' : ''}</div></div>
        </button>`;
      }
      const rows = g.items.map(({ a, t, bal, date }) => `
        <button class="acc-row ${a.include ? '' : 'excluded'}" data-act="go" data-to="/account/${a.id}">
          <span class="acc-icon">${icon(t.icon)}</span>
          <span class="acc-main"><span class="acc-name">${esc(a.name)}</span><span class="acc-sub">${esc(a.note || t.name)}${a.include ? '' : ' · 不计入'}</span></span>
          <span class="acc-right"><span class="acc-amt">${moneyHTML(bal)}</span><span class="acc-date">${date ? fmtShort(date) : ''}</span></span>
        </button>`).join('');
      return `<div class="group" style="${style}">
        <button class="group-head" data-act="toggleGroup" data-key="${c.key}"><span>${c.name}</span><span>${moneyHTML(g.total)}</span></button>
        <div class="acc-list">${rows}</div>
      </div>`;
    }).join('');
    return hero + `<section class="home-body">${strip}<div class="groups">${groups}</div></section>`;
  }
  function emptyState() {
    return `<div class="empty">
      <svg width="132" height="112" viewBox="0 0 132 112" aria-hidden="true">
        <rect x="14" y="60" width="22" height="40" rx="8" fill="${CAT.liquid.color}" opacity=".85"/>
        <rect x="44" y="40" width="22" height="60" rx="8" fill="${CAT.invest.color}" opacity=".85"/>
        <rect x="74" y="22" width="22" height="78" rx="8" fill="${CAT.fixed.color}" opacity=".85"/>
        <circle cx="110" cy="22" r="13" fill="${CAT.recv.color}" opacity=".9"/>
        <path d="M6 104h120" stroke="#C9CED8" stroke-width="3" stroke-linecap="round"/>
      </svg>
      <p>还没有账户<br>点右上角的 + 添加第一个账户</p>
      <button class="btn-ghost" data-act="loadSample">载入示例数据看看效果</button>
    </div>`;
  }

  /* ---------- 页面：添加账户（选类型） ---------- */
  function pageAdd() {
    const cats = CATS.map(c => {
      const open = ui.addOpen === c.key;
      return `<div class="cat" style="--gc:${c.color};--gt:${c.text}">
        <button class="cat-head" data-act="addOpen" data-key="${c.key}" aria-expanded="${open}"><span>${c.name}</span>${icon(open ? 'chevDown' : 'chevRight', 20)}</button>
        ${open ? `<div class="type-list">${c.types.map(t => `<button class="type-row" data-act="go" data-to="/new/${t.key}"><span class="acc-icon">${icon(t.icon)}</span><span>${t.name}</span>${icon('chevRight', 18)}</button>`).join('')}</div>` : ''}
      </div>`;
    }).join('');
    return topbar('添加账户') + `<div class="cat-list">${cats}</div>`;
  }

  /* ---------- 页面：新建 / 编辑账户表单 ---------- */
  function pageForm({ mode, typeKey, account }) {
    const isNew = mode === 'new';
    const t = TYPES[isNew ? typeKey : account.type];
    const right = `<button class="icon-btn check" data-act="${isNew ? 'saveNew' : 'saveEdit'}" data-id="${isNew ? t.key : account.id}" aria-label="保存">${icon('check', 24)}</button>`;
    const back = isNew ? '/add' : '/account/' + account.id;
    const include = isNew || account.include;
    return topbar(isNew ? '新建账户' : '编辑账户', { back, right }) + `
      <div class="form-type" style="--gc:${t.cat.color}"><span class="ft-label">${t.cat.name}</span><span class="ft-type"><span class="acc-icon sm">${icon(t.icon, 19)}</span>${t.name}</span></div>
      <div class="form-card">
        ${isNew ? `<label class="field"><span class="f-label">${t.cat.liability ? '欠款' : '余额'}</span><input id="f-amount" class="f-amount" inputmode="decimal" placeholder="0" autocomplete="off"><span class="ccy-tag">CNY</span></label>` : ''}
        <label class="field"><span class="f-label">名称</span><input id="f-name" maxlength="30" autocomplete="off" placeholder="默认为${esc(t.name)}" value="${isNew ? '' : esc(account.name)}"></label>
        ${isNew ? `<label class="field"><span class="f-label">记录日期</span><input id="f-date" type="date" value="${today()}" max="${today()}"></label>` : ''}
        <label class="field"><span class="f-label">计入净资产</span><input id="f-include" type="checkbox" class="switch" ${include ? 'checked' : ''}></label>
        <label class="field field-col"><span class="f-label">备注</span><textarea id="f-note" rows="2" maxlength="200" placeholder="选填">${isNew ? '' : esc(account.note)}</textarea></label>
      </div>
      <p class="hint">${t.cat.liability ? '负债按正数填写，会从净资产里扣除。' : '填这个账户现在的余额，之后随时可以更新。'}关闭「计入净资产」后，账户仍然显示，但不算进总额和走势图。</p>
      ${isNew ? '' : `<button class="btn-danger" data-act="deleteAccount" data-id="${account.id}">删除账户</button>`}`;
  }

  /* ---------- 页面：账户详情 ---------- */
  function pageAccount(a) {
    const t = TYPES[a.type];
    const rs = recordsOf(a.id);
    const last = rs[rs.length - 1];
    const right = `<button class="icon-btn" data-act="go" data-to="/edit/${a.id}" aria-label="编辑账户">${icon('pencil', 20)}</button>`;
    const showChart = rs.length > 0 && rs[0].date < today();
    const desc = rs.slice().reverse();
    const hist = desc.map((r, i) => {
      const prev = desc[i + 1];
      let delta = '';
      if (prev) {
        const d = round2(r.balance - prev.balance);
        const good = t.cat.liability ? d < 0 : d > 0;
        delta = d === 0 ? '<span class="delta">没有变化</span>'
          : `<span class="delta ${good ? 'good' : 'bad'}">${hidden() ? '****' : (d > 0 ? '+' : '-') + nf2.format(Math.abs(d))}</span>`;
      } else delta = '<span class="delta">初始记录</span>';
      return `<button class="hist-row" data-act="editRecord" data-id="${r.id}"><span class="hist-date">${fmtFull(r.date)}</span><span class="hist-val"><b>${money(r.balance)}</b>${delta}</span></button>`;
    }).join('');
    return topbar(a.name, { back: '/', right }) + `
      <section class="detail-hero" style="--gc:${t.cat.color}">
        <div class="detail-type"><span class="acc-icon sm">${icon(t.icon, 19)}</span>${t.cat.name} · ${t.name}</div>
        <div class="detail-amt">${t.cat.liability && !hidden() ? '<span style="font-size:.5em;color:var(--muted);font-weight:500">欠款 </span>' : ''}${moneyHTML(last ? last.balance : 0)}</div>
        <div class="detail-meta">${last ? fmtFull(last.date) + ' 更新' : '还没有记录'}${a.include ? '' : ' · 不计入净资产'}</div>
      </section>
      <button class="btn-primary" data-act="updateBalance" data-id="${a.id}">更新余额</button>
      ${showChart ? `<div class="card"><div class="card-title">余额走势<span class="scrub-info" id="acc-scrub"></span></div><div class="chart" data-chart="account" data-id="${a.id}"></div></div>` : ''}
      <div class="card"><div class="card-title">历史记录<span class="scrub-info">点一条可修改</span></div><div class="hist">${hist || '<div class="trend-empty">还没有记录</div>'}</div></div>
      ${a.note ? `<div class="card"><div class="card-title">备注</div><div class="note-text">${esc(a.note)}</div></div>` : ''}`;
  }

  /* ---------- 页面：趋势 ---------- */
  const RANGES = [['30d', '30天'], ['6m', '6个月'], ['1y', '1年'], ['ytd', '今年'], ['all', '全部']];
  function pageTrend() {
    const seg = `<div class="seg">${[['net', '净资产与负债'], ['mix', '流动资金与投资']].map(([k, l]) => `<button class="${ui.trendTab === k ? 'on' : ''}" data-act="trendTab" data-key="${k}">${l}</button>`).join('')}</div>`;
    if (!db.accounts.length) {
      return `<h1 class="page-title">趋势</h1>${seg}<div class="card"><div class="trend-empty">添加账户并记录几次余额后，这里会显示走势</div></div>`;
    }
    ui.trendData = trendData();
    const legend = ui.trendData.series.map(s => `<span><i class="${s.dash ? 'dash' : ''}" style="background:${s.color};color:${s.color}"></i>${s.label}</span>`).join('');
    const chips = `<div class="chips">${RANGES.map(([k, l]) => `<button class="${ui.trendRange === k ? 'on' : ''}" data-act="trendRange" data-key="${k}">${l}</button>`).join('')}</div>`;
    return `<h1 class="page-title">趋势</h1>${seg}
      <div class="card">
        <div class="trend-summary" id="trend-summary"></div>
        <div class="legend">${legend}</div>
        <div class="chart" data-chart="trend"></div>
      </div>
      ${chips}
      <p class="hint">按住图表左右拖动，可以查看某一天的数值。</p>`;
  }
  function changeLine(se, from, to) {
    const d = round2(to - from);
    if (d === 0) return `<div class="ts-line">${se.label}没有变化</div>`;
    const good = se.inverse ? d < 0 : d > 0;
    const pct = !hidden() && from !== 0 ? `<span class="pct">(${d > 0 ? '+' : '-'}${Math.abs((d / from) * 100).toFixed(1)}%)</span>` : '';
    return `<div class="ts-line">${se.label}<span class="${good ? 'good' : 'bad'}">${d > 0 ? '增加' : '减少'} <b>¥${money(Math.abs(d))}</b></span>${pct}</div>`;
  }
  function trendSummary(data, idx) {
    const { dates, series } = data; const n = dates.length;
    if (idx == null) {
      return `<div class="ts-range">${fmtFull(dates[0])} – ${fmtFull(dates[n - 1])}</div>` +
        series.map(se => changeLine(se, se.values[0], se.values[n - 1])).join('');
    }
    return `<div class="ts-range">${fmtFull(dates[idx])}</div>` +
      series.map(se => `<div class="ts-line">${se.label} <b>¥${money(se.values[idx])}</b></div>`).join('');
  }

  /* ---------- 页面：更多 ---------- */
  function pageMore() {
    return `<h1 class="page-title">更多</h1>
      <div class="list">
        <label class="list-row">${icon(hidden() ? 'eyeOff' : 'eye')}<span>隐藏金额</span><input type="checkbox" class="switch" data-change="toggleHide" ${hidden() ? 'checked' : ''}></label>
      </div>
      <div class="list">
        <button class="list-row" data-act="exportData">${icon('download')}<span>导出备份</span>${icon('chevRight', 18)}</button>
        <label class="list-row">${icon('upload')}<span>导入备份</span>${icon('chevRight', 18)}<input type="file" accept="application/json,.json" data-change="importFile" hidden></label>
        <button class="list-row" data-act="loadSample">${icon('sample')}<span>载入示例数据</span>${icon('chevRight', 18)}</button>
      </div>
      <div class="list">
        <button class="list-row danger" data-act="clearAll">${icon('trash')}<span>清空所有数据</span></button>
      </div>
      <div class="info">
        <p>数据只保存在这台设备的浏览器里，不会上传到任何服务器。清除浏览器数据或换手机会丢失，建议定期导出备份。</p>
        <p>添加到主屏幕：用 Safari 打开本页，点底部「分享」按钮，选「添加到主屏幕」。</p>
        <p>当前共 ${db.accounts.length} 个账户、${db.records.length} 条余额记录。</p>
      </div>`;
  }

  /* ---------- 图表挂载 ---------- */
  function mountCharts() {
    app.querySelectorAll('[data-chart]').forEach(el => {
      if (el.dataset.chart === 'trend') {
        const data = ui.trendData || trendData();
        const sumEl = document.getElementById('trend-summary');
        const upd = i => { sumEl.innerHTML = trendSummary(data, i); };
        upd(null);
        drawChart(el, { ...data, onScrub: upd });
      } else if (el.dataset.chart === 'account') {
        const a = acc(el.dataset.id); if (!a) return;
        const t = TYPES[a.type];
        const rs = recordsOf(a.id);
        const dates = dateList(rs[0].date, today());
        const values = valuesAt(rs, dates);
        const info = document.getElementById('acc-scrub');
        drawChart(el, {
          dates, height: 180,
          series: [{ label: '余额', values, color: t.cat.color, area: true, width: 2.4 }],
          onScrub: i => { info.textContent = i == null ? '' : `${fmtShort(dates[i])}  ¥${money(values[i])}`; },
        });
      }
    });
  }
  let resizeTimer;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(mountCharts, 150); });

  /* ---------- 弹层 & 提示 ---------- */
  function openSheet(html) {
    closeSheet();
    const bd = document.createElement('div');
    bd.className = 'sheet-backdrop';
    bd.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(bd);
    document.body.classList.add('noscroll');
  }
  function closeSheet() {
    document.querySelectorAll('.sheet-backdrop').forEach(n => n.remove());
    document.body.classList.remove('noscroll');
    ui.sheet = null;
  }
  function balanceSheet(a, rec) {
    const t = TYPES[a.type];
    const last = latestOf(a.id);
    const v = rec ? rec.balance : (last ? last.balance : '');
    return `<div class="sheet-head"><h2>${rec ? '修改记录' : '更新余额'}</h2><button class="icon-btn sm" data-act="sheetClose" aria-label="关闭">${icon('close', 18)}</button></div>
      <div class="sheet-sub">${esc(a.name)} · ${t.name}</div>
      <div class="form-card">
        <label class="field"><span class="f-label">${t.cat.liability ? '欠款' : '余额'}</span><input id="s-amount" class="f-amount" inputmode="decimal" autocomplete="off" value="${v}"><span class="ccy-tag">CNY</span></label>
        <label class="field"><span class="f-label">日期</span><input id="s-date" type="date" value="${rec ? rec.date : today()}" max="${today()}"></label>
      </div>
      <p class="hint">同一天只保留一条记录，同一天再次保存会覆盖。</p>
      <button class="btn-primary" data-act="sheetSave">保存</button>
      ${rec ? '<button class="btn-danger" data-act="sheetDelete">删除这条记录</button>' : ''}`;
  }
  let toastTimer;
  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
  }

  /* ---------- 示例数据 ---------- */
  function sampleDB() {
    let seed = 20261209;
    const rand = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const t0 = today(); const start = addMonths(t0, -10);
    const d = emptyDB();
    const defs = [
      { type: 'debit', name: '工资卡', base: 38000, drift: 2200, vol: 2600, step: 15 },
      { type: 'epay', name: '支付宝余额', base: 6200, drift: 150, vol: 700, step: 9 },
      { type: 'cash', name: '钱包现金', base: 1200, drift: 0, vol: 300, step: 31 },
      { type: 'fund', name: '指数基金', base: 52000, drift: 900, vol: 3200, step: 7 },
      { type: 'stock', name: '股票账户', base: 30000, drift: 300, vol: 3800, step: 7 },
      { type: 'lent', name: '借给朋友', base: 5000, drift: 0, vol: 0, step: 9999, note: '约好年底还' },
      { type: 'credit', name: '信用卡', base: 3800, drift: 0, vol: 1500, step: 30 },
      { type: 'carloan', name: '车贷', base: 86000, drift: -2600, vol: 0, step: 30 },
    ];
    defs.forEach((def, k) => {
      const id = uid() + k;
      d.accounts.push({ id, type: def.type, name: def.name, note: def.note || '', include: true, currency: 'CNY', createdAt: Date.now() + k });
      let v = def.base; let ts = 1;
      for (let day = addDays(start, Math.floor(rand() * 5)); day <= t0; day = addDays(day, def.step)) {
        d.records.push({ id: uid() + k + ts, accountId: id, date: day, balance: round2(Math.max(0, v)), ts: ts++ });
        v += def.drift * (def.step / 30) + (rand() * 2 - 1) * def.vol;
      }
    });
    d.settings.hide = db.settings.hide;
    return d;
  }

  /* ---------- 交互 ---------- */
  const actions = {
    go: el => push(el.dataset.to),
    tab: el => replace(el.dataset.to),
    back: el => backTo(el.dataset.to || '/'),
    toggleHide: () => { db.settings.hide = !db.settings.hide; saveDB(); render(); },
    toggleGroup: el => {
      const k = el.dataset.key;
      if (ui.expanded.has(k)) ui.expanded.delete(k); else ui.expanded.add(k);
      saveUI(); render();
    },
    addOpen: el => { ui.addOpen = ui.addOpen === el.dataset.key ? null : el.dataset.key; render(); },
    saveNew: el => {
      const t = TYPES[el.dataset.id];
      const raw = val('f-amount').trim();
      const amt = raw === '' ? 0 : parseAmount(raw);
      if (!Number.isFinite(amt)) { toast('金额格式不对'); return; }
      const date = val('f-date') || today();
      if (date > today()) { toast('日期不能晚于今天'); return; }
      const a = {
        id: uid(), type: t.key, name: val('f-name').trim() || t.name, note: val('f-note').trim(),
        include: $('#f-include').checked, currency: 'CNY', createdAt: Date.now(),
      };
      db.accounts.push(a);
      upsertRecord(a.id, date, amt);
      if (!saveDB()) return;
      ui.expanded.add(t.cat.key); saveUI();
      toast('已添加「' + a.name + '」');
      backTo('/');
    },
    saveEdit: el => {
      const a = acc(el.dataset.id); if (!a) return;
      a.name = val('f-name').trim() || TYPES[a.type].name;
      a.note = val('f-note').trim();
      a.include = $('#f-include').checked;
      if (!saveDB()) return;
      toast('已保存');
      backTo('/account/' + a.id);
    },
    deleteAccount: el => {
      const a = acc(el.dataset.id); if (!a) return;
      const n = db.records.filter(r => r.accountId === a.id).length;
      if (!confirm(`删除「${a.name}」和它的 ${n} 条余额记录？删除后无法恢复。`)) return;
      db.accounts = db.accounts.filter(x => x.id !== a.id);
      db.records = db.records.filter(r => r.accountId !== a.id);
      saveDB();
      toast('已删除');
      backTo('/');
    },
    updateBalance: el => {
      const a = acc(el.dataset.id); if (!a) return;
      ui.sheet = { accountId: a.id, recordId: null };
      openSheet(balanceSheet(a, null));
      ui.sheet = { accountId: a.id, recordId: null };
    },
    editRecord: el => {
      const r = db.records.find(x => x.id === el.dataset.id); if (!r) return;
      const a = acc(r.accountId);
      openSheet(balanceSheet(a, r));
      ui.sheet = { accountId: a.id, recordId: r.id };
    },
    sheetClose: () => closeSheet(),
    sheetSave: () => {
      const s = ui.sheet; if (!s) return;
      const amt = parseAmount(val('s-amount'));
      if (!Number.isFinite(amt)) { toast('请输入正确的金额'); return; }
      const date = val('s-date');
      if (!date) { toast('请选择日期'); return; }
      if (date > today()) { toast('日期不能晚于今天'); return; }
      upsertRecord(s.accountId, date, amt, s.recordId);
      if (!saveDB()) return;
      closeSheet(); render();
      toast(s.recordId ? '记录已修改' : '余额已更新');
    },
    sheetDelete: () => {
      const s = ui.sheet; if (!s || !s.recordId) return;
      if (!confirm('删除这条余额记录？')) return;
      db.records = db.records.filter(r => r.id !== s.recordId);
      saveDB(); closeSheet(); render();
      toast('记录已删除');
    },
    trendTab: el => { ui.trendTab = el.dataset.key; saveUI(); render(); },
    trendRange: el => { ui.trendRange = el.dataset.key; saveUI(); render(); },
    exportData: async () => {
      const json = JSON.stringify({ app: 'zichanbu', exportedAt: new Date().toISOString(), ...db }, null, 2);
      const name = `资产簿备份-${today().replace(/-/g, '')}.json`;
      const file = new File([json], name, { type: 'application/json' });
      const mobile = /iPhone|iPad|Android/i.test(navigator.userAgent);
      if (mobile && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: name }); return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
      }
      const url = URL.createObjectURL(file);
      const a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast('已导出 ' + name);
    },
    importFile: el => {
      const f = el.files && el.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        let d = null;
        try { d = normalize(JSON.parse(rd.result)); } catch (e) { d = null; }
        el.value = '';
        if (!d) { toast('文件格式不对，导入失败'); return; }
        if (!confirm(`导入 ${d.accounts.length} 个账户、${d.records.length} 条记录？当前数据会被替换。`)) return;
        d.settings.hide = db.settings.hide;
        db = d; saveDB(); render();
        toast('导入成功');
      };
      rd.readAsText(f);
    },
    loadSample: () => {
      if (db.accounts.length && !confirm('载入示例数据会替换当前所有数据，确定吗？建议先导出备份。')) return;
      db = sampleDB();
      ui.expanded = new Set(['liquid', 'invest']); saveUI();
      saveDB();
      toast('已载入示例数据');
      if (curHash() === '/') render(); else replace('/');
    },
    clearAll: () => {
      if (!db.accounts.length) { toast('现在没有数据'); return; }
      if (!confirm(`清空全部 ${db.accounts.length} 个账户和 ${db.records.length} 条记录？清空后无法恢复。`)) return;
      const hide = db.settings.hide;
      db = emptyDB(); db.settings.hide = hide;
      saveDB(); render();
      toast('已清空');
    },
  };

  document.addEventListener('click', e => {
    if (e.target.classList && e.target.classList.contains('sheet-backdrop')) { closeSheet(); return; }
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const fn = actions[el.dataset.act];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  document.addEventListener('change', e => {
    const el = e.target.closest('[data-change]');
    if (!el) return;
    const fn = actions[el.dataset.change];
    if (fn) fn(el, e);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'Enter' && e.target.matches('.sheet input')) { e.preventDefault(); actions.sheetSave(); }
  });

  render();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
  }
})();
