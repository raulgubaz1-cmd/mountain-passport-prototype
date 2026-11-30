/* Горный паспорт Абхазии - прототип интерфейса. Без бэкенда, данные условные. */
(function () {
  "use strict";

  var ROUTES = window.ROUTES || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var num = function (n) { return String(n).replace(".", ","); };
  var byId = function (id) { return ROUTES.filter(function (r) { return r.id === id; })[0]; };

  /* ---------- иконки ---------- */
  var P = {
    back: "M15 18l-6-6 6-6",
    share: "M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13",
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3 2",
    up: "M3 17l6-6 4 4 8-8M15 7h6v6",
    route: "M6 19a2 2 0 1 0 0-.01M18 5a2 2 0 1 0 0-.01M6 17V9a3 3 0 0 1 3-3h6",
    mountain: "M3 20 9 9l4 7 2-3 6 7H3Z",
    off: "M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M2 8.8a15 15 0 0 1 4.2-2.6M10.7 5.1A15 15 0 0 1 22 8.8M5 12.9a10 10 0 0 1 5.2-2.6M13.5 10.4A10 10 0 0 1 19 12.9M12 20h.01",
    drop: "M12 3s-6 6.4-6 11a6 6 0 0 0 12 0c0-4.6-6-11-6-11Z",
    tent: "M3 20 12 5l9 15H3ZM9.5 20 12 15l2.5 5",
    flag: "M5 21V4h11l-2 4 2 4H5",
    warn: "M12 3 2 21h20L12 3ZM12 10v5M12 18v.01",
    check: "M5 13l4 4L19 7",
    phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
    expand: "M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7",
    close: "M18 6 6 18M6 6l12 12",
    zoom: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM21 21l-4.3-4.3M11 8v6M8 11h6",
    chev: "M6 9l6 6 6-6",
    gps: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v3M12 19v3M2 12h3M19 12h3",
    qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v.01M14 20h3M20 17v3",
    trophy: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3",
    gift: "M3 8h18v4H3zM12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5",
    shield: "M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Z",
    book: "M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4ZM9 8h6M9 12h6",
    walk: "M13 4a1.5 1.5 0 1 0 0-.01M9 21l2-6-2-3 2-4 3 2 3 1M11 15l3 2v4",
    info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 11v5M12 8v.01",
    camera: "M4 8h3l2-3h6l2 3h3v11H4V8ZM12 11a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z",
    pin: "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21ZM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
    sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"
  };
  function ic(n, s, st) {
    s = s || 20;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (st || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + P[n] + '"/></svg>';
  }

  /* ---------- топографические линии (генерируются) ---------- */
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function topo(w, h, seed, color, n, cx, cy) {
    var r = rnd(seed), out = "", ph = [r() * 6, r() * 6, r() * 6];
    cx = cx == null ? w * 0.72 : cx; cy = cy == null ? h * 0.35 : cy;
    for (var k = 1; k <= n; k++) {
      var base = k * (Math.max(w, h) / n) * 0.62, d = "";
      for (var a = 0; a <= 64; a++) {
        var t = a / 64 * Math.PI * 2;
        var wob = 1 + 0.16 * Math.sin(t * 2 + ph[0] + k * .3) + 0.09 * Math.sin(t * 3 + ph[1]) + 0.05 * Math.sin(t * 5 + ph[2] + k * .2);
        var x = cx + Math.cos(t) * base * wob * 1.35, y = cy + Math.sin(t) * base * wob * .85;
        d += (a ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      }
      out += '<path d="' + d + 'Z" fill="none" stroke="' + color + '" stroke-width="' + (k % 4 === 0 ? 1.6 : .9) + '"/>';
    }
    return out;
  }
  function topoSvg(w, h, seed, color, n, cx, cy, cls) {
    return '<svg class="' + (cls || "topo") + '" viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + topo(w, h, seed, color, n, cx, cy) + "</svg>";
  }
  (function setBg() {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">' + topo(1600, 1000, 7, "#3f6a55", 22, 1150, 380) + topo(1600, 1000, 11, "#2c4d3d", 14, 260, 760) + "</svg>";
    document.documentElement.style.setProperty("--topo", 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")');
  })();

  /* ---------- штампы ---------- */
  var ICON = {
    peak: '<path d="M-18 13-5-11 2 1 7-6 18 13Z"/><path d="M-5-11-9.5-3.5-6.5-5.2-4-3.5-2-5.5Z" fill="#F8F1DE"/>',
    pass: '<path d="M-19 14-9-9 0 3 9-9 19 14Z"/><path d="M-9-9v-6l7 2-7 4" />',
    lake: '<path d="M-18 14 -10 -6 -3 4 4 -3 18 14Z" opacity=".35"/><path d="M-17 2q4-4 8 0t8 0 8 0 8 0M-17 9q4-4 8 0t8 0 8 0 8 0" fill="none" stroke-width="2.6" stroke-linecap="round"/>',
    camp: '<path d="M-17 14 0-13 17 14Z"/><path d="M-5 14 0 4 5 14" fill="#F8F1DE"/>',
    hut: '<path d="M-15 14V1L0-12 15 1V14Z"/><path d="M-4 14V5h8v9" fill="#F8F1DE"/><path d="M8-14q-3-4 1-7" fill="none" stroke-width="2" stroke-linecap="round"/>',
    house: '<path d="M-16 14V-1L0-13 16-1V14Z"/><rect x="-9" y="-1" width="7" height="7" fill="#F8F1DE"/><rect x="3" y="2" width="6" height="12" fill="#F8F1DE"/>',
    cheese: '<path d="M-17 8 17-6V10H-17Z"/><circle cx="-5" cy="6" r="2.4" fill="#F8F1DE"/><circle cx="6" cy="3" r="2" fill="#F8F1DE"/><circle cx="10" cy="8" r="1.6" fill="#F8F1DE"/><path d="M-17 8 -3-12 17-6" fill="none" stroke-width="2.4" stroke-linejoin="round"/>',
    water: '<path d="M0-15s-12 13-12 21a12 12 0 0 0 24 0c0-8-12-21-12-21Z"/>'
  };
  function stamp(o) {
    var c = o.color || "#B24E27", id = "tp" + Math.random().toString(36).slice(2, 8);
    var top = esc(o.top || ""), bot = esc(o.bot || "");
    var fsT = Math.min(7.6, (92 / Math.max(1, (o.top || "").length) - .8) / .74).toFixed(2), fsB = Math.min(6.8, (112 / Math.max(1, (o.bot || "").length) - .8) / .74).toFixed(2);
    if (o.empty) {
      return '<svg class="stamp" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="rgba(31,61,49,.04)" stroke="#8A9A90" stroke-width="2" stroke-dasharray="4 4"/><g transform="translate(50 49) scale(.95)" fill="#8A9A90" stroke="#8A9A90" opacity=".5">' + (ICON[o.kind] || "") + '</g><text x="50" y="86" text-anchor="middle" font-family="Onest,sans-serif" font-size="7.5" font-weight="700" fill="#7A8A80" letter-spacing=".6">НЕТ ШТАМПА</text></svg>';
    }
    var ring2 = o.ring === "b" ? '<circle cx="50" cy="50" r="41.5" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-dasharray="1.2 3.4" stroke-linecap="round"/>'
      : o.ring === "c" ? '<circle cx="50" cy="50" r="41.5" fill="none" stroke="' + c + '" stroke-width="1.2"/><circle cx="50" cy="50" r="30" fill="none" stroke="' + c + '" stroke-width="1" stroke-dasharray="3 2"/>'
      : '<circle cx="50" cy="50" r="41.5" fill="none" stroke="' + c + '" stroke-width="1.2"/>';
    return '<svg class="stamp" viewBox="0 0 100 100" aria-hidden="true" style="transform:rotate(' + (o.rot || 0) + 'deg)"><defs>' +
      '<path id="' + id + 'a" d="M17 50A33 33 0 0 1 83 50"/><path id="' + id + 'b" d="M9.5 50A40.5 40.5 0 0 0 90.5 50"/></defs>' +
      '<g class="stamp-ink" filter="url(#ink)" fill="' + c + '" stroke="' + c + '" color="' + c + '">' +
      '<circle cx="50" cy="50" r="47" fill="none" stroke-width="2.8"/>' + ring2 +
      '<text font-family="Onest,sans-serif" font-size="' + fsT + '" font-weight="800" letter-spacing=".8" stroke="none"><textPath href="#' + id + 'a" startOffset="50%" text-anchor="middle">' + top + '</textPath></text>' +
      '<text font-family="Onest,sans-serif" font-size="' + fsB + '" font-weight="800" letter-spacing=".8" stroke="none"><textPath href="#' + id + 'b" startOffset="50%" text-anchor="middle">' + bot + '</textPath></text>' +
      '<g transform="translate(50 50) scale(.88)" stroke-width="2" stroke-linejoin="round">' + (ICON[o.kind] || "") + '</g></g></svg>';
  }

  /* ---------- состояние игры (только в памяти) ---------- */
  var S = [
    { id: "pass-anchkho", kind: "pass", name: "Перевал Анчхо (Пыв)", top: "ПЕРЕВАЛ АНЧХО", bot: "2030 М", ele: 2030, done: true, date: "14 сент.", how: "GPS", color: "#B24E27", rot: -6, type: "Перевал" },
    { id: "lake-mzy", kind: "lake", name: "Озеро Мзы", top: "ОЗЕРО МЗЫ", bot: "29 АВГ.", ele: 2050, done: true, date: "29 авг.", how: "GPS", color: "#256F86", rot: 5, type: "Озеро" },
    { id: "lake-seven", kind: "lake", name: "Долина Семи озер", top: "СЕМЬ ОЗЕР", bot: "15 СЕНТ.", ele: 2390, done: true, date: "15 сент.", how: "QR", color: "#2F6B45", rot: -3, type: "Озеро" },
    { id: "peak-anchkho", kind: "peak", name: "Вершина Анчхо", top: "ВЕРШИНА АНЧХО", bot: "2697 М", ele: 2697, done: true, date: "13 сент.", how: "GPS", color: "#6B4E9B", rot: 7, type: "Вершина" },
    { id: "host-balagan", kind: "hut", name: "Пастуший балаган, пример", top: "ПАСТУШИЙ БАЛАГАН", bot: "ПЕЧАТЬ ХОЗЯИНА", done: true, date: "15 сент.", how: "QR", color: "#8A3718", rot: -8, ring: "b", type: "Горный хозяин", host: true },
    { id: "camp-valley", kind: "camp", name: "Стоянка в долине", top: "СТОЯНКА", bot: "15 СЕНТ.", ele: 2420, done: true, date: "15 сент.", how: "GPS", color: "#2A5C86", rot: 4, type: "Стоянка" },
    { id: "lake-sineokoe", kind: "lake", name: "Озеро Синеокое", top: "СИНЕОКОЕ", bot: "ОЗЕРО", done: false, color: "#256F86", rot: -4, type: "Озеро", hint: "Озеро в стороне от основной тропы, около 3 км от Семи озер (условно)." },
    { id: "lake-chhy", kind: "lake", name: "Озеро Чхы", top: "ОЗЕРО ЧХЫ", bot: "ОЗЕРО", done: false, color: "#2F6B45", rot: 3, type: "Озеро", hint: "Одно из озер долины. Отметка только у берега." },
    { id: "peak-atsetuka", kind: "peak", name: "Ацетука, триангулятор", top: "АЦЕТУКА", bot: "2538 М", ele: 2538, done: false, color: "#B24E27", rot: 6, type: "Вершина", hint: "Вершина с триангулятором. В планах команды: маршрут пока не проверен." },
    { id: "pass-kvata", kind: "pass", name: "Перевал Квата", top: "ПЕРЕВАЛ КВАТА", bot: "2458 М", ele: 2458, done: false, color: "#8A3718", rot: -5, type: "Перевал", hint: "Перевал на востоке Ауадхары (условно)." },
    { id: "host-cheese", kind: "cheese", name: "Сыроварня, пример", top: "СЫРОВАРНЯ", bot: "ПЕЧАТЬ ХОЗЯИНА", done: false, color: "#8A5F0B", rot: 5, ring: "c", type: "Горный хозяин", host: true, hint: "Зайдите, попробуйте сыр и попросите печать в паспорт." },
    { id: "host-guest", kind: "house", name: "Гостевой дом, пример", top: "ГОСТЕВОЙ ДОМ", bot: "ПЕЧАТЬ ХОЗЯИНА", done: false, color: "#2A5C86", rot: -6, ring: "b", type: "Горный хозяин", host: true, hint: "Печать ставят при заселении или за обед." }
  ];
  var OTHER_STAMPS = 8;               // штампы на других страницах паспорта
  var OTHER_PEAKS = [{ n: "Шепси", e: 2819, d: true }, { n: "Аджара", e: 2907, d: true }, { n: "Кардывач", e: 2970 }, { n: "Турья Главная", e: 2905 }, { n: "Цындышха", e: 3139 }, { n: "Агепста", e: 3257 }];
  var OTHER_PASSES = [{ n: "Перевал Мзымта", e: 2390 }, { n: "Перевал Озерный", e: 2700 }];
  var LEVELS = [[0, "Прогулочник"], [5, "Тропник"], [10, "Перевальщик"], [20, "Вершинник"], [40, "Хранитель троп"]];
  var DOMES = {}; S.forEach(function (s) { DOMES[s.id] = s; });
  function sdone(id) { return DOMES[id].done; }
  function totalStamps() { return OTHER_STAMPS + S.filter(function (s) { return s.done; }).length; }
  function peaksCount() { return OTHER_PEAKS.filter(function (p) { return p.d; }).length + S.filter(function (s) { return s.kind === "peak" && s.done; }).length; }
  function level() {
    var t = totalStamps(), i = 0;
    for (var k = 0; k < LEVELS.length; k++) if (t >= LEVELS[k][0]) i = k;
    var next = LEVELS[i + 1];
    return { n: i + 1, name: LEVELS[i][1], t: t, next: next ? next[0] : null, nextName: next ? next[1] : null, pct: next ? Math.round(t / next[0] * 100) : 100 };
  }
  function collections() {
    return [
      { n: "Вершины Западной Абхазии", items: [S[3], S[8]].map(function (s) { return { t: s.name, d: s.done }; }).concat(OTHER_PEAKS.map(function (p) { return { t: p.n + ", " + p.e + " м", d: !!p.d }; })) },
      { n: "Перевалы Ауадхары", items: [S[0], S[9]].map(function (s) { return { t: s.name, d: s.done }; }).concat(OTHER_PASSES.map(function (p) { return { t: p.n + ", " + p.e + " м", d: false }; })) },
      { n: "Озера Ауадхары", items: [S[1], S[2], S[6], S[7]].map(function (s) { return { t: s.name, d: s.done }; }) },
      { n: "Горные хозяева", items: [S[4], S[10], S[11]].map(function (s) { return { t: s.name, d: s.done }; }) }
    ];
  }
  function challenge() {
    var steps = [
      { t: "Озеро Мзы", d: sdone("lake-mzy") },
      { t: "Долина Семи озер", d: sdone("lake-seven") },
      { t: "Озеро Синеокое", d: sdone("lake-sineokoe") },
      { t: "Печать любого горного хозяина", d: S.some(function (s) { return s.host && s.done; }) }
    ];
    var done = steps.filter(function (s) { return s.d; }).length;
    return { steps: steps, done: done, total: steps.length, pct: Math.round(done / steps.length * 100) };
  }

  /* ---------- графики ---------- */
  function sparkSvg(r) {
    var p = r.profile, w = 360, h = 84, mn = r.min - 30, mx = r.max + 30, kmax = p[p.length - 1][0];
    var pts = p.map(function (q) { return [q[0] / kmax * w, h - 6 - (q[1] - mn) / (mx - mn) * (h - 22)]; });
    var d = pts.map(function (q, i) { return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("");
    return '<svg class="spark" viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sg' + r.id + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2E5A46" stop-opacity=".75"/><stop offset="1" stop-color="#2E5A46" stop-opacity=".15"/></linearGradient></defs>' +
      '<path d="' + d + "L" + w + " " + h + "L0 " + h + 'Z" fill="url(#sg' + r.id + ')"/><path d="' + d + '" fill="none" stroke="#1F3D31" stroke-width="2.4" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
  }
  var TYPE_COLOR = { start: "#17251F", end: "#B24E27", stamp: "#B24E27", water: "#256F86", camp: "#6B4E9B", fork: "#C98A12", warn: "#A12B1C" };
  var TYPE_ICON = { start: "walk", end: "flag", stamp: "flag", water: "drop", camp: "tent", fork: "pin", warn: "warn" };
  var TYPE_NAME = { start: "Старт", end: "Финиш", stamp: "Штамп-точка", water: "Вода", camp: "Ночевка", fork: "Развилка", warn: "Осторожно" };

  var PW = 360, PH = 200, PL = 40, PR = 10, PT = 12, PB = 26;
  function profileSvg(r) {
    var p = r.profile, kmax = p[p.length - 1][0];
    var mn = Math.floor((r.min - 40) / 100) * 100, mx = Math.ceil((r.max + 40) / 100) * 100;
    var X = function (k) { return PL + k / kmax * (PW - PL - PR); };
    var Y = function (e) { return PT + (1 - (e - mn) / (mx - mn)) * (PH - PT - PB); };
    var g = "", i, area = "";
    var step = (mx - mn) > 900 ? 300 : 200;
    for (var e = Math.ceil(mn / step) * step; e <= mx; e += step) {
      g += '<line x1="' + PL + '" x2="' + (PW - PR) + '" y1="' + Y(e) + '" y2="' + Y(e) + '" stroke="#D5CAAE" stroke-width="1" stroke-dasharray="3 4"/><text x="' + (PL - 6) + '" y="' + (Y(e) + 4) + '" text-anchor="end" font-size="10.5" fill="#6B7A72" font-family="Onest,sans-serif">' + e + '</text>';
    }
    var kstep = kmax > 9 ? 2 : 1;
    for (var k = 0; k <= kmax; k += kstep) g += '<text x="' + X(k) + '" y="' + (PH - 8) + '" text-anchor="middle" font-size="10.5" fill="#6B7A72" font-family="Onest,sans-serif">' + k + (k === 0 ? " км" : "") + '</text>';
    area = p.map(function (q, j) { return (j ? "L" : "M") + X(q[0]).toFixed(1) + " " + Y(q[1]).toFixed(1); }).join("");
    var segs = "";
    for (i = 0; i < p.length - 1; i++) {
      var i0 = Math.max(0, i - 2), i1 = Math.min(p.length - 1, i + 3), dx = (p[i1][0] - p[i0][0]) * 1000, slope = dx ? (p[i1][1] - p[i0][1]) / dx * 100 : 0, a = Math.abs(slope);
      var col = a < 10 ? "#5E8A45" : a < 20 ? "#D49A1A" : "#B23A22";
      segs += '<line x1="' + X(p[i][0]).toFixed(1) + '" y1="' + Y(p[i][1]).toFixed(1) + '" x2="' + X(p[i + 1][0]).toFixed(1) + '" y2="' + Y(p[i + 1][1]).toFixed(1) + '" stroke="' + col + '" stroke-width="3.4" stroke-linecap="round"/>';
    }
    var marks = "";
    r.pois.forEach(function (o) {
      marks += '<line x1="' + X(o.km) + '" x2="' + X(o.km) + '" y1="' + Y(o.ele) + '" y2="' + (PH - PB) + '" stroke="' + TYPE_COLOR[o.type] + '" stroke-width="1" stroke-dasharray="2 3" opacity=".6"/><circle cx="' + X(o.km) + '" cy="' + Y(o.ele) + '" r="5.2" fill="' + TYPE_COLOR[o.type] + '" stroke="#fff" stroke-width="1.8"/>';
    });
    return '<svg id="profSvg" viewBox="0 0 ' + PW + " " + PH + '" role="img" aria-label="Профиль высоты маршрута"><defs><linearGradient id="pg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2E5A46" stop-opacity=".30"/><stop offset="1" stop-color="#2E5A46" stop-opacity=".04"/></linearGradient></defs>' +
      g + '<path d="' + area + "L" + X(kmax) + " " + (PH - PB) + "L" + X(0) + " " + (PH - PB) + 'Z" fill="url(#pg)"/>' + segs + marks +
      '<g id="profCur" style="display:none"><line id="pcl" y1="' + PT + '" y2="' + (PH - PB) + '" stroke="#17251F" stroke-width="1.4"/><circle id="pcc" r="6" fill="#E8AE35" stroke="#17251F" stroke-width="2.4"/></g></svg>';
  }

  /* ---------- главная ---------- */
  function renderHome() {
    var ch = challenge(), seven = byId("seven-lakes");
    var ridge = '<svg class="ridge" viewBox="0 0 390 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
      '<circle cx="300" cy="46" r="26" fill="#E8AE35"/><circle cx="300" cy="46" r="38" fill="none" stroke="#E8AE35" stroke-width="1.5" opacity=".5"/>' +
      '<path d="M0 118 52 76l30 28 44-52 48 56 34-26 60 52 40-34 82 42v38H0Z" fill="#2E5A46"/>' +
      '<path d="M0 132 40 104l36 24 52-46 44 54 40-30 64 48 36-26 78 34v30H0Z" fill="#244A38"/>' +
      '<path d="M0 146 46 126l40 18 60-34 50 36 56-26 70 28 68-18v20H0Z" fill="#17251F"/>' +
      '<path d="M126 52l-12 14 8-3 6 5 4-6 6 3-12-13Z" fill="#F3ECDB"/><path d="M52 76 44 88l6-2 4 4 3-6 5 2-10-10Z" fill="#F3ECDB"/></svg>';
    var h = '<div class="hero">' + topoSvg(390, 420, 3, "#4d7d65", 16, 300, 120) +
      '<div class="hero-top"><div class="brand"><svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true"><use href="#logo"/></svg><b>Горный паспорт<br>Абхазии</b></div><span class="chip chip-off">' + ic("off", 14) + 'Работает офлайн</span></div>' +
      '<h1>Проверенные тропы и <em>паспорт</em> со штампами</h1>' +
      '<p class="lead">Мы сами проходим маршруты и записываем трек, развилки, воду и ночевки. За вершины, перевалы и гостей у горных хозяев вы получаете штампы.</p>' +
      '<div class="hero-cta"><a class="btn btn-primary" href="#/routes">' + ic("route", 20) + 'Выбрать маршрут</a><a class="btn btn-ghost" href="#/game">' + ic("book", 20) + 'Мой паспорт</a></div>' + ridge + '</div>';
    h += '<section class="sec"><div class="kicker">Как это работает</div><h2>Три шага до первого штампа</h2><div class="steps">' +
      '<div class="step"><div class="ico">' + ic("route", 24) + '</div><div><h3>Выберите тропу</h3><p>Трек, набор высоты, время и дата последней проверки. Видно, насколько данным можно верить.</p></div></div>' +
      '<div class="step"><div class="ico">' + ic("off", 24) + '</div><div><h3>Сохраните офлайн</h3><p>Карта, трек, точки воды и ночевок работают без связи. Панораму тропы лучше посмотреть заранее, по Wi-Fi.</p></div></div>' +
      '<div class="step"><div class="ico">' + ic("flag", 24) + '</div><div><h3>Отметьтесь и получите штамп</h3><p>По GPS или QR-коду на вершине, перевале, стоянке и у горного хозяина.</p></div></div></div></section>';
    h += '<div class="chal" id="homeChal">' + topoSvg(390, 300, 5, "#8a5f0b", 12, 320, 40) +
      '<div class="row"><span class="chip" style="background:rgba(23,37,31,.88);color:#FBF7EC">' + ic("trophy", 14) + 'Сезонный челлендж</span><span style="font-size:13px;font-weight:700">до 15 октября</span></div>' +
      '<h3>Озера до снега</h3><p style="font-size:14.5px;max-width:36ch">Соберите штампы трех озер Ауадхары и зайдите к горному хозяину. Скорость не учитывается.</p>' +
      '<div class="lakes" aria-hidden="true">' + ch.steps.map(function (s) { return '<span class="' + (s.d ? "done" : "") + '">' + esc(s.t.replace("Печать любого горного хозяина", "Хозяин").replace("Долина Семи озер", "Семь озер")) + '</span>'; }).join("") + '</div>' +
      '<div class="prog" style="margin-top:12px"><i style="width:' + ch.pct + '%"></i></div><div class="prog-meta"><span>' + ch.done + ' из ' + ch.total + ' шагов</span><span>' + ch.pct + '%</span></div>' +
      '<div class="prize">' + ic("gift", 28) + '<span><b>Приз от партнеров (пример):</b> набор горного сыра и значок сезона.</span></div>' +
      '<a class="btn btn-dark btn-block" href="#/game/challenge">Смотреть челлендж</a></div>';
    h += '<section class="sec"><div class="kicker">Первый этап</div><h2>Ауадхара и район Рицы</h2>' +
      '<a class="rcard" href="#/routes/seven-lakes" style="margin-top:14px"><div class="sparkw">' + sparkSvg(seven) + '<i class="a">' + seven.min + ' м</i><i class="b">' + seven.max + ' м</i></div><div class="body"><h3>' + esc(seven.name) + '</h3><p class="sub">' + esc(seven.sub) + '</p><div class="meta"><span>' + ic("route", 16) + num(seven.km) + ' км</span><span>' + ic("up", 16) + '+' + seven.up + ' м</span><span>' + ic("clock", 16) + esc(seven.time) + '</span></div><div class="foot2"><span class="diff mid">' + dots(seven) + 'Средний</span><span class="chip chip-ok">' + ic("check", 13, 2.6) + 'Проверен ' + seven.lastCheck + '</span></div></div></a>' +
      '<div style="margin-top:12px"><a class="btn btn-line btn-block" href="#/routes">Все маршруты (' + ROUTES.length + ')</a></div></section>';
    h += '<section class="sec"><div class="kicker">Принципы</div><h2>Безопасность важнее скорости</h2><div class="safety">' +
      '<div>' + ic("trophy", 22) + '<p><b>Рейтинг по числу вершин</b><span>Время не считается, поэтому гнать нет смысла.</span></p></div>' +
      '<div>' + ic("shield", 22) + '<p><b>План выхода и спасатели</b><span>Перед стартом: контакты, время возврата, что взять.</span></p></div>' +
      '<div>' + ic("check", 22) + '<p><b>Дата проверки у каждой тропы</b><span>Туристы могут сообщить, что тропа закрыта или размыта.</span></p></div></div></section>';
    h += '<div class="foot"><b>Проект на стадии планирования.</b> Трек, цифры, даты и названия хозяев в прототипе условные. Партнеры и организации здесь не названы, переговоры еще не начаты.</div>';
    $("#s-home").innerHTML = h;
  }
  function dots(r) { var o = "<i>"; for (var i = 1; i <= 5; i++) o += '<b class="' + (i <= r.diffScore ? "f" : "") + '"></b>'; return o + "</i>"; }

  /* ---------- маршруты ---------- */
  var filter = "all";
  function renderRoutes() {
    var h = '<div class="page-head"><div class="kicker">Ауадхара</div><h2>Маршруты</h2><p>' + ROUTES.length + ' маршрута первого этапа. Нажмите на карточку, чтобы открыть карту, профиль, прогулку по тропе и план выхода.</p></div>' +
      '<div class="filters" role="group" aria-label="Фильтр по сложности">' +
      [["all", "Все"], ["easy", "Легкие"], ["mid", "Средние"], ["hard", "Сложные"]].map(function (f) { return '<button class="fbtn" data-f="' + f[0] + '" aria-pressed="' + (filter === f[0]) + '">' + f[1] + '</button>'; }).join("") + '</div><div class="rlist" id="rlist"></div>' +
      '<div class="hint-card">' + ic("info", 20) + '<span>Цифры маршрутов условные. Трек взят из открытых данных OpenStreetMap и показывает примерное направление тропы.</span></div>';
    $("#s-routes").innerHTML = h;
    drawList();
    $$(".fbtn", $("#s-routes")).forEach(function (b) {
      b.onclick = function () { filter = b.getAttribute("data-f"); $$(".fbtn", $("#s-routes")).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); drawList(); };
    });
  }
  function drawList() {
    var list = ROUTES.filter(function (r) { return filter === "all" || r.diff === filter; });
    $("#rlist").innerHTML = list.map(function (r) {
      return '<a class="rcard" href="#/routes/' + r.id + '"><div class="sparkw">' + sparkSvg(r) + '<i class="a">' + r.min + ' м</i><i class="b">' + r.max + ' м</i></div>' +
        '<span class="badge-off chip chip-off" style="background:rgba(251,247,236,.92);color:#1F3D31;border-color:transparent">' + ic("off", 13) + 'Офлайн</span>' +
        '<div class="body"><h3>' + esc(r.name) + '</h3><p class="sub">' + esc(r.sub) + '</p>' +
        '<div class="meta"><span>' + ic("route", 16) + num(r.km) + ' км</span><span>' + ic("up", 16) + '+' + r.up + ' м</span><span>' + ic("clock", 16) + esc(r.time) + '</span></div>' +
        '<div class="foot2"><span class="diff ' + r.diff + '">' + dots(r) + esc(r.diffLabel) + '</span>' +
        (r.status === "ok" ? '<span class="chip chip-ok">' + ic("check", 13, 2.6) + 'Проверен ' + r.lastCheck + '</span>' : '<span class="chip chip-warn">' + ic("warn", 13, 2.4) + 'Проверен ' + r.lastCheck + '</span>') + '</div></div></a>';
    }).join("") || '<p class="muted">Нет маршрутов с такой сложностью.</p>';
  }

  /* ---------- карточка маршрута ---------- */
  var ctx = { map: null, pano: null, io: null, cursor: null, r: null, downloaded: {} };
  function destroyRoute() {
    if (ctx.map) { ctx.map.remove(); ctx.map = null; }
    if (ctx.pano) { try { ctx.pano.destroy(); } catch (e) {} ctx.pano = null; }
    if (ctx.io) { ctx.io.disconnect(); ctx.io = null; }
    if (ctx.raf) { cancelAnimationFrame(ctx.raf); ctx.raf = null; }
    clearTimeout(ctx.gt);
    ctx.profCursor = null; ctx.miniDot = null; ctx.miniProj = null; ctx.walkerKm = null; ctx.walkGo = null;
  }
  function renderRoute(id) {
    var r = byId(id); if (!r) { location.hash = "#/routes"; return; }
    destroyRoute(); ctx.r = r; ctx.cum = null; ctx.walkerKm = null;
    var waters = r.pois.filter(function (p) { return p.type === "water"; }), camps = r.pois.filter(function (p) { return p.type === "camp" || (p.type === "stamp" && /балаган|Гостевой/.test(p.title)); });
    var h = '<div class="rhead">' + topoSvg(390, 260, 9, "#4d7d65", 14, 330, 60) +
      '<div class="rbar"><button class="iconbtn" id="rBack" aria-label="Назад к маршрутам">' + ic("back", 22) + '</button><span class="chip chip-off" id="offChip">' + ic("off", 14) + 'Работает офлайн</span><button class="iconbtn" data-toast="Поделиться маршрутом: в прототипе кнопка не работает" aria-label="Поделиться">' + ic("share", 20) + '</button></div>' +
      '<h2>' + esc(r.name) + '</h2><p class="sub">' + esc(r.sub) + '</p>' +
      '<div class="chips"><span class="chip" style="background:rgba(251,247,236,.95);color:#17251F">' + ic("sun", 14) + 'Сезон: ' + esc(r.season) + '</span></div></div>';
    h += '<div class="stats">' +
      '<div class="stat"><small>Сложность</small><b>' + esc(r.diffLabel) + '</b><span class="diff ' + r.diff + '">' + dots(r) + '</span></div>' +
      '<div class="stat"><small>Время в пути</small><b>' + esc(r.time) + '</b><em>в одну сторону</em></div>' +
      '<div class="stat"><small>Набор высоты</small><b>+' + r.up + '<span>м</span></b><em>спуск ' + r.down + ' м</em></div>' +
      '<div class="stat"><small>Расстояние</small><b>' + num(r.km) + '<span>км</span></b><em>макс. высота ' + r.max + ' м</em></div></div>' +
      '<p class="note-cond">' + ic("info", 15) + '<span>Цифры условные. ' + esc(r.diffNote) + ' ' + esc(r.timeBack) + '.</span></p>';
    h += '<div class="check ' + r.status + '">' + ic(r.status === "ok" ? "check" : "warn", 22) + '<p><b>Проверено ' + r.lastCheck + ' (дата условная)</b><span>' + esc(r.statusText) + '. Тропу проходила команда проекта.</span><br><button class="link" data-toast="Туристы смогут отправить отчет: тропа закрыта, размыта, завал. Сейчас кнопка не работает.">Сообщить, что тропа закрыта или размыта</button></p></div>';
    h += '<nav class="subnav" id="subnav" aria-label="Разделы карточки">' + [["map", "Карта"], ["prof", "Профиль"], ["pano", "Прогулка 360"], ["fork", "Развилка"], ["pts", "Вода и ночлег"]].map(function (x, i) { return '<button data-go="b-' + x[0] + '"' + (i === 0 ? ' class="on"' : "") + '>' + x[1] + '</button>'; }).join("") + '</nav>';
    // карта
    h += '<section class="block" id="b-map"><h3>Карта и трек <small>условный</small></h3><p class="lead">Топографическая карта с тропой. Нажмите на точку, чтобы прочитать подсказку.</p>' +
      '<div class="mapwrap" id="mapwrap"><div class="mapfilters" id="mapfilters">' +
      [["water", "Вода", "drop"], ["camp", "Ночевки", "tent"], ["fork", "Развилки", "pin"], ["stamp", "Штампы", "flag"]].map(function (f) { return '<button data-layer="' + f[0] + '" aria-pressed="true">' + ic(f[2], 14) + f[1] + '</button>'; }).join("") +
      '</div><div id="routeMap" aria-label="Карта маршрута"></div><button class="mapexpand" id="mapExpand" aria-label="Развернуть карту">' + ic("expand", 20) + '</button><div class="maphint" id="mapHint">Двигайте карту двумя пальцами</div></div>' +
      '<p class="caption">' + ic("info", 14) + '<span>Трек условный: взят из открытых данных OpenStreetMap и показывает примерное направление тропы. Не используйте для навигации.</span></p></section>';
    // профиль
    h += '<section class="block" id="b-prof"><h3>Профиль высоты <small>условный</small></h3><p class="lead">Проведите по графику: точка побежит по карте.</p>' +
      '<div class="prof"><div class="read" id="profRead"><span>Проведите по графику</span><span>' + r.min + ' - ' + r.max + ' м</span></div>' + profileSvg(r) +
      '<div class="legend"><span><i style="background:#5E8A45"></i>до 10%: полого</span><span><i style="background:#D49A1A"></i>10-20%: круто</span><span><i style="background:#B23A22"></i>больше 20%: очень круто</span></div></div></section>';
    // прогулка по тропе
    h += '<section class="block" id="b-pano"><h3>Прогулка по тропе <small>360°</small></h3><p class="lead">Пройдите тропу до выхода и посмотрите каждую развилку. Жмите стрелки: точка на карте идет вместе с кадром.</p>' +
      '<div class="pano"><div id="panoView"></div></div>' +
      '<div class="walk-ctrl"><button class="btn btn-line" id="wBack">' + ic("back", 18, 2.6) + 'Назад</button><button class="btn btn-primary" id="wFwd">Вперед</button></div>' +
      '<div class="walkrail" id="walkRail"></div><div class="walk-info" id="walkInfo"></div>' +
      '<button class="btn btn-line btn-sm" id="toMap" style="margin-top:12px">' + ic("pin", 16) + 'Показать точку на карте</button>' +
      '<p class="caption">' + ic("camera", 14) + '<span>Кадры идут сплошь вдоль всей тропы, а не в отдельных точках. В прототипе для примера показано ' + framesWord((WALKS[r.id] || []).length) + '.</span></p>' +
      '<p class="caption">' + ic("off", 14) + '<span>Панорамы удобнее смотреть до выхода, по Wi-Fi. Карта, трек и точки воды и ночевок работают без сети.</span></p>' +
      '<p class="caption">' + ic("info", 14) + '<span>Кадры взяты из свободных источников, автор и лицензия указаны под кадром. В приложении будут снимки нашей команды.</span></p></section>';
    // развилка
    h += '<section class="block" id="b-fork"><h3>Сложная развилка <small>фото-пример</small></h3>';
    if (r.hasFork) {
      h += '<p class="lead">Перед выходом турист видит, где можно свернуть не туда, и как это выглядит на месте.</p>' +
        '<div class="fork" id="forkPhoto" role="button" tabindex="0" aria-label="Открыть фото развилки"><img src="assets/fork-anchkho.jpg" alt="Развилка дорог и троп у перевала Анчхо, справа старый грузовик, на склоне деревянная хижина" loading="lazy">' +
        '<span class="tag" style="left:5%;top:37%"><b>1</b>Хижина: ориентир</span><span class="tag" style="left:40%;top:27%"><b>2</b>Тропа вверх по склону</span><span class="tag" style="left:6%;top:80%"><b>3</b>Дорога вниз</span><span class="zoom">' + ic("zoom", 20) + '</span></div>' +
        '<div class="hintbox"><b>Подсказка команды (пример)</b>У перевала не идите по дороге. Ориентир: деревянная хижина на склоне. Тропа идет мимо нее вверх.</div>' +
        '<p class="caption">' + ic("camera", 14) + '<span>Фото для примера: перевал Анчхо (Пыв), автор mechanik, <a href="https://commons.wikimedia.org/wiki/File:Georgia,_Abkhasia,_Gudauta_-_%D0%9F%D0%B5%D1%80%D0%B5%D0%B2%D0%B0%D0%BB_%D0%90%D0%BD%D1%87%D1%85%D0%BE_(%D0%9F%D1%8B%D0%B2),_2030_%D0%BC_WMID9590642.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>, CC BY-SA 3.0. Метки наши. В приложении будут снимки команды.</span></p>';
    } else {
      h += '<div class="empty">' + ic("camera", 30) + '<p>' + esc(r.forkNote) + '</p></div>';
    }
    h += '</section>';
    // точки
    var groups = [["Вода", ["water"]], ["Ночевки и горные хозяева", ["camp", "stamp"]], ["Ориентиры и осторожно", ["start", "fork", "warn", "end"]]];
    h += '<section class="block" id="b-pts"><h3>Вода и ночлег</h3><p class="lead">Точки вдоль трека. Нажмите, чтобы показать на карте. Штамп-точки помечены флажком.</p><div class="points">';
    groups.forEach(function (g) {
      var list = r.pois.filter(function (p) { return g[1].indexOf(p.type) > -1; });
      if (!list.length) return;
      h += '<h4>' + g[0] + '</h4>' + list.map(function (p) { return poiRow(p); }).join("");
    });
    h += '</div></section>';
    h += '<details class="srcs"><summary>Источники и лицензии</summary><ul>' +
      '<li>Карта: данные © участники <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL), стиль © <a href="https://opentopomap.org" target="_blank" rel="noopener">OpenTopoMap</a> (CC-BY-SA), рельеф SRTM. Библиотека Leaflet (BSD-2).</li>' +
      '<li>Трек: примерный, по открытым данным OpenStreetMap. Высоты: Copernicus DEM через <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a> (CC BY 4.0). Все цифры условные.</li>' +
      '<li>Кадры прогулки: GvozdevN, серия "Ауадхара" (конец дороги, общий вид, вид на север), <a href="https://commons.wikimedia.org/wiki/Category:Avadhara" target="_blank" rel="noopener">Wikimedia Commons</a>, CC BY-SA 4.0. Горное озеро: Vitosha, CC BY-SA 2.5.</li>' +
      '<li>Перевал Анчхо (Пыв): mechanik, <a href="https://commons.wikimedia.org/wiki/Category:Anchkho_Pass" target="_blank" rel="noopener">Wikimedia Commons</a>, CC BY-SA 3.0.</li>' +
      '<li>Демо полной сферы 360°: Cmglee, Монте-Кроче, Ломбардия, Италия, <a href="https://commons.wikimedia.org/wiki/File:Cmglee_Wikimania2016_Monte_Croce_photosphere.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>, CC BY-SA 4.0. Просмотр: Pannellum (MIT).</li>' +
      '<li>Фото и панорамы Commons использованы только для примера. На маршрутах будут снимки команды проекта.</li></ul></details>';
    h += '<div class="cta"><button class="btn btn-primary" id="planBtn">' + ic("shield", 24) + '<span class="two">План выхода<small>с контактами спасателей</small></span></button><button class="btn btn-line" id="dlBtn" aria-label="Скачать офлайн" title="Скачать офлайн">' + ic("off", 22) + '</button></div>';
    var sc = $("#s-route"); sc.innerHTML = h; sc.scrollTop = 0;
    $("#rBack").onclick = function () { location.hash = "#/routes"; };
    $$("[data-toast]", sc).forEach(function (b) { b.onclick = function () { toast(b.getAttribute("data-toast")); }; });
    $("#planBtn").onclick = function () { openPlan(r); };
    $("#dlBtn").onclick = function () { toggleDownload(r); };
    if (ctx.downloaded[r.id]) markDownloaded(r, true);
    $$("#subnav button", sc).forEach(function (b) { b.onclick = function () { var t = document.getElementById(b.getAttribute("data-go")); sc.scrollTo({ top: t.offsetTop - 44, behavior: "smooth" }); }; });
    $$(".pt", sc).forEach(function (b) { b.onclick = function () { focusPoi(b.getAttribute("data-poi")); }; });
    var fp = $("#forkPhoto"); if (fp) { var open = function () { lightbox("assets/fork-anchkho.jpg", "Перевал Анчхо (Пыв). Фото: mechanik, Wikimedia Commons, CC BY-SA 3.0. Для примера."); }; fp.onclick = open; fp.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } }; }
    setTimeout(function () { initMap(r); initProfile(r); initPano(); initSpy(); }, 60);
  }
  function framesWord(n) { var a = n % 10, b = n % 100; return n + ((a === 1 && b !== 11) ? " кадр" : (a >= 2 && a <= 4 && (b < 10 || b >= 20)) ? " кадра" : " кадров"); }
  function poiRow(p) {
    return '<button class="pt" data-poi="' + p.id + '"><span class="pin ' + p.type + '">' + ic(TYPE_ICON[p.type], 20) + '</span><span style="flex:1;min-width:0"><b>' + esc(p.title) + '</b><span>' + esc(p.text) + '</span></span><span class="km">' + num(p.km) + ' км<small>' + p.ele + ' м</small></span></button>';
  }
  function initSpy() {
    var sc = $("#s-route"), btns = $$("#subnav button", sc), ids = btns.map(function (b) { return b.getAttribute("data-go"); });
    sc.onscroll = function () {
      var y = sc.scrollTop + 90, cur = 0;
      ids.forEach(function (id, i) { var t = document.getElementById(id); if (t && t.offsetTop <= y) cur = i; });
      btns.forEach(function (b, i) { b.classList.toggle("on", i === cur); });
    };
  }

  /* карта */
  function initMap(r) {
    if (!window.L || !$("#routeMap")) return;
    var map = L.map("routeMap", { zoomControl: true, scrollWheelZoom: false, attributionControl: true, tap: false });
    ctx.map = map;
    var topoL = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", { maxZoom: 17, subdomains: "abc", attribution: 'Данные: © <a href="https://www.openstreetmap.org/copyright">участники OpenStreetMap</a>, SRTM | Стиль: © <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)' });
    var osmL = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">участники OpenStreetMap</a>' });
    topoL.addTo(map);
    L.control.layers({ "Топокарта": topoL, "Схема OSM": osmL }, null, { position: "topright" }).addTo(map);
    var line = L.polyline(r.track, { color: "#FFFFFF", weight: 8, opacity: .92, lineCap: "round", lineJoin: "round" }).addTo(map);
    L.polyline(r.track, { color: "#B24E27", weight: 4.2, opacity: 1, lineCap: "round", lineJoin: "round" }).addTo(map);
    map.fitBounds(line.getBounds(), { padding: [34, 34] });
    var groups = { water: L.layerGroup(), camp: L.layerGroup(), fork: L.layerGroup(), stamp: L.layerGroup(), base: L.layerGroup() };
    ctx.markers = {};
    r.pois.forEach(function (p) {
      var g = p.type === "warn" ? "fork" : (p.type === "start" || p.type === "end") ? "base" : p.type;
      var m = L.marker(p.ll, { icon: L.divIcon({ className: "", html: '<div class="pin ' + p.type + '">' + ic(TYPE_ICON[p.type], 16) + "</div>", iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] }), title: p.title, keyboard: true });
      m.bindPopup("<b>" + esc(p.title) + "</b>" + esc(p.text) + '<br><small style="color:#6B7A72">' + TYPE_NAME[p.type] + " - " + num(p.km) + " км от старта, " + p.ele + " м</small>", { maxWidth: 240 });
      m.addTo(groups[g]); ctx.markers[p.id] = m;
    });
    Object.keys(groups).forEach(function (k) { groups[k].addTo(map); });
    ctx.groups = groups;
    $$("#mapfilters button").forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-layer"), on = b.getAttribute("aria-pressed") === "true";
        b.setAttribute("aria-pressed", !on); if (on) map.removeLayer(groups[k]); else groups[k].addTo(map);
      };
    });
    ctx.cursor = L.marker(r.track[0], { icon: L.divIcon({ className: "", html: '<div class="cursor-dot"></div>', iconSize: [16, 16], iconAnchor: [8, 8] }), interactive: false, zIndexOffset: 1000 });
    // мобильные: карта двигается двумя пальцами, чтобы не мешать прокрутке страницы
    var wrap = $("#mapwrap"), cont = map.getContainer(), hint = $("#mapHint"), ht;
    var touchy = L.Browser.mobile || ("ontouchstart" in window);
    function full() { return wrap.classList.contains("full"); }
    if (touchy) {
      map.dragging.disable();
      cont.addEventListener("touchstart", function (e) {
        if (full() || e.touches.length > 1) { map.dragging.enable(); }
        else { map.dragging.disable(); hint.classList.add("on"); clearTimeout(ht); ht = setTimeout(function () { hint.classList.remove("on"); }, 1300); }
      }, { passive: true });
    }
    map.on("click", function () { map.scrollWheelZoom.enable(); });
    cont.addEventListener("mouseleave", function () { if (!full()) map.scrollWheelZoom.disable(); });
    $("#mapExpand").onclick = function () {
      var f = wrap.classList.toggle("full");
      $("#mapExpand").innerHTML = f ? ic("close", 20) : ic("expand", 20);
      $("#mapExpand").setAttribute("aria-label", f ? "Свернуть карту" : "Развернуть карту");
      if (f) { map.dragging.enable(); map.scrollWheelZoom.enable(); } else if (touchy) { map.dragging.disable(); }
      $("#s-route").style.overflow = f ? "hidden" : "";
      setTimeout(function () { map.invalidateSize(); map.fitBounds(line.getBounds(), { padding: [34, 34] }); }, 50);
    };
  }
  function focusPoi(id) {
    var sc = $("#s-route"), t = $("#b-map");
    sc.scrollTo({ top: t.offsetTop - 44, behavior: "smooth" });
    var m = ctx.markers && ctx.markers[id]; if (!m || !ctx.map) return;
    setTimeout(function () { ctx.map.setView(m.getLatLng(), Math.max(ctx.map.getZoom(), 14), { animate: true }); m.openPopup(); }, 350);
  }

  /* общие функции: движение по треку */
  function hav(a, b) { var R = 6371000, p1 = a[0] * Math.PI / 180, p2 = b[0] * Math.PI / 180, dl = (b[1] - a[1]) * Math.PI / 180, dp = p2 - p1, h = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2); return 2 * R * Math.asin(Math.sqrt(h)); }
  function kmax(r) { return r.profile[r.profile.length - 1][0]; }
  function trackCum(r) {
    if (ctx.cumFor === r.id && ctx.cum) return ctx.cum;
    var tr = r.track, c = [0]; for (var i = 1; i < tr.length; i++) c.push(c[i - 1] + hav(tr[i - 1], tr[i]));
    ctx.cum = c; ctx.cumFor = r.id; return c;
  }
  function llAt(r, k) {
    var tr = r.track, cum = trackCum(r), tot = cum[cum.length - 1], d = Math.max(0, Math.min(1, k / kmax(r))) * tot;
    for (var j = 0; j < cum.length - 1; j++) if (d <= cum[j + 1]) { var t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1); return [tr[j][0] + (tr[j + 1][0] - tr[j][0]) * t, tr[j][1] + (tr[j + 1][1] - tr[j][1]) * t]; }
    return tr[tr.length - 1];
  }
  /* единая "точка пешехода": карта, профиль и мини-карта двигаются вместе */
  function setWalker(k) {
    var r = ctx.r; if (!r) return;
    ctx.walkerKm = k;
    var ll = llAt(r, k);
    if (ctx.map && ctx.cursor) { ctx.cursor.setLatLng(ll); if (!ctx.map.hasLayer(ctx.cursor)) ctx.cursor.addTo(ctx.map); }
    if (ctx.profCursor) ctx.profCursor(k);
    if (ctx.miniDot && ctx.miniProj) { var q = ctx.miniProj(ll); ctx.miniDot.setAttribute("transform", "translate(" + q[0].toFixed(1) + " " + q[1].toFixed(1) + ")"); }
  }
  function glide(from, to, ms) {
    if (ctx.raf) cancelAnimationFrame(ctx.raf);
    clearTimeout(ctx.gt); ctx.gt = setTimeout(function () { if (ctx.raf) cancelAnimationFrame(ctx.raf); ctx.raf = null; setWalker(to); }, ms + 80);
    var t0 = null;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      setWalker(from + (to - from) * e);
      if (p < 1) ctx.raf = requestAnimationFrame(step); else ctx.raf = null;
    }
    ctx.raf = requestAnimationFrame(step);
  }

  /* профиль высоты: связь с картой */
  function initProfile(r) {
    var svg = $("#profSvg"); if (!svg) return;
    var p = r.profile, km = kmax(r);
    var mn = Math.floor((r.min - 40) / 100) * 100, mx = Math.ceil((r.max + 40) / 100) * 100;
    function at(k) { for (var i = 0; i < p.length - 1; i++) if (k <= p[i + 1][0]) { var t = (k - p[i][0]) / ((p[i + 1][0] - p[i][0]) || 1); return { e: p[i][1] + (p[i + 1][1] - p[i][1]) * t, i: i }; } return { e: p[p.length - 1][1], i: p.length - 2 }; }
    ctx.profCursor = function (k) {
      k = Math.max(0, Math.min(km, k));
      var q = at(k), e = Math.round(q.e);
      var a0 = Math.max(0, q.i - 2), a1 = Math.min(p.length - 1, q.i + 3);
      var sl = Math.round((p[a1][1] - p[a0][1]) / (((p[a1][0] - p[a0][0]) * 1000) || 1) * 100);
      var px = PL + k / km * (PW - PL - PR), py = PT + (1 - (q.e - mn) / (mx - mn)) * (PH - PT - PB);
      var cur = $("#profCur"); if (!cur) return;
      cur.style.display = ""; $("#pcl").setAttribute("x1", px); $("#pcl").setAttribute("x2", px); $("#pcc").setAttribute("cx", px); $("#pcc").setAttribute("cy", py);
      $("#profRead").innerHTML = "<span>" + num(Math.round(k * 10) / 10) + " км от старта</span><span>" + e + " м, уклон " + (sl > 0 ? "+" : "") + sl + "%</span>";
    };
    function move(ev) {
      var rc = svg.getBoundingClientRect(), x = (ev.clientX - rc.left) / rc.width * PW;
      setWalker(Math.max(0, Math.min(km, (x - PL) / (PW - PL - PR) * km)));
    }
    svg.addEventListener("pointermove", move); svg.addEventListener("pointerdown", move);
  }

  /* прогулка по тропе: кадры вдоль трека, стрелки вперед и назад */
  function cu(t) { return "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(t.replace(/ /g, "_")); }
  var FR = {
    roadend: { img: "assets/walk/f-roadend.jpg", w: 1280, h: 853, haov: 72, by: "GvozdevN", lic: "CC BY-SA 4.0", src: cu("Ауадхара. Конец дороги.JPG") },
    ford: { img: "assets/walk/f-ford.jpg", w: 1280, h: 853, haov: 72, by: "GvozdevN", lic: "CC BY-SA 4.0", src: cu("Авадхара. Общий вид.JPG") },
    valley: { img: "assets/walk/f-valley.jpg", w: 1280, h: 731, haov: 82, by: "GvozdevN", lic: "CC BY-SA 4.0", src: cu("Авадхара. Вид на север.JPG") },
    pass: { img: "assets/fork-anchkho.jpg", w: 1400, h: 1050, haov: 66, by: "mechanik", lic: "CC BY-SA 3.0", src: cu("Georgia, Abkhasia, Gudauta - Перевал Анчхо (Пыв), 2030 м WMID9590642.jpg") },
    lake: { img: "assets/walk/f-lake.jpg", w: 1280, h: 960, haov: 64, by: "Vitosha", lic: "CC BY-SA 2.5", src: cu("Mountain Lake (Abkhazia).jpg") },
    sphere: { img: "assets/pano-croce-4096.jpg", sphere: true, by: "Cmglee", lic: "CC BY-SA 4.0", src: cu("Cmglee Wikimania2016 Monte Croce photosphere.jpg") }
  };
  var WALKS = {
    "seven-lakes": [
      { k: 0, f: "roadend", t: "Старт у дороги", x: "Начало тропы. Запомните, как выглядит место, чтобы не искать его в тумане на обратном пути." },
      { k: 1.7, f: "ford", t: "Брод через ручей", x: "Рядом вода, можно набрать. После дождя ручей поднимается, переходите там, где мельче." },
      { k: 5.0, f: "pass", t: "Перевал Анчхо (Пыв): развилка", x: "Здесь расходятся тропы. Ориентир: деревянная хижина на склоне, тропа идет мимо нее вверх.", fork: true },
      { k: 7.9, f: "valley", t: "Долина Семи озер", x: "Открытая долина, тропа хорошо видна. Для ночевки есть ровные площадки." },
      { k: 9.0, f: "sphere", t: "Смотровая площадка", x: "Здесь показана полная сфера 360°: ее можно крутить во все стороны. Это демо-кадр из другого места.", sphere: true },
      { k: 12.1, f: "lake", t: "Верхнее озеро", x: "Конец маршрута. Вода из озера только после кипячения. Здесь штамп по GPS или QR." }
    ],
    "anchkho": [
      { k: 0, f: "roadend", t: "Старт у дороги", x: "Тот же старт, что и у маршрута Семи озер." },
      { k: 1.8, f: "ford", t: "Ручей у тропы", x: "Последняя надежная вода до вершины. Наберите с запасом." },
      { k: 4.4, f: "valley", t: "Открытый склон", x: "Дальше деревьев нет, ветер сильнее. Проверьте, что куртка под рукой." },
      { k: 6.8, f: "sphere", t: "Вершина Анчхо", x: "Здесь показана полная сфера 360° с вершины. Это демо-кадр из другого места. Штамп по GPS или QR.", sphere: true }
    ],
    "mzy": [
      { k: 0, f: "roadend", t: "Старт у дороги", x: "Начало тропы, небольшая площадка у дороги." },
      { k: 2.5, f: "ford", t: "Ручей", x: "Вода есть весь сезон. Пейте после фильтра или кипячения." },
      { k: 5.7, f: "lake", t: "Озеро Мзы", x: "Конец маршрута. Здесь штамп по GPS или QR." }
    ],
    "pass": [
      { k: 0, f: "roadend", t: "Старт у дороги", x: "Отсюда стартуют тропы на Семь озер и Анчхо." },
      { k: 1.9, f: "ford", t: "Родник у дороги", x: "Единственная вода до перевала." },
      { k: 5.1, f: "pass", t: "Перевал Анчхо (Пыв): развилка", x: "Здесь расходятся тропы. Ориентир: деревянная хижина на склоне, тропа идет мимо нее вверх.", fork: true }
    ]
  };
  var STR = { loadButtonLabel: "Нажмите, чтобы загрузить панораму", loadingLabel: "Загрузка...", bylineLabel: "автор: %s", noPanoramaError: "Панорама не задана.", fileAccessError: "Файл %s недоступен.", malformedURLError: "Ошибка в адресе панорамы.", iOS8WebGLError: "Панорама требует WebGL.", genericWebGLError: "Ваш браузер не поддерживает WebGL, панорама недоступна.", textureSizeError: "Панорама слишком большая для этого устройства (%spx, максимум %spx).", unknownError: "Неизвестная ошибка панорамы." };
  var ARROW_F = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15l7-8 7 8M5 21l7-8 7 8"/></svg>';
  var ARROW_B = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 8 7-8M5 3l7 8 7-8"/></svg>';
  function arrowHS(dir, label, yaw, pitch, fn) {
    return { type: "custom", yaw: yaw, pitch: pitch, cssClass: "walk-arrow " + dir, createTooltipArgs: { dir: dir, label: label },
      createTooltipFunc: function (div, a) { div.innerHTML = '<b class="c">' + (a.dir === "fwd" ? ARROW_F : ARROW_B) + "</b><span>" + esc(a.label) + "</span>"; div.setAttribute("role", "button"); div.setAttribute("aria-label", a.label); },
      clickHandlerFunc: fn };
  }
  function miniMap(r) {
    var tr = r.track, la = tr.map(function (p) { return p[0]; }), lo = tr.map(function (p) { return p[1]; });
    var minLa = Math.min.apply(null, la), maxLa = Math.max.apply(null, la), minLo = Math.min.apply(null, lo), maxLo = Math.max.apply(null, lo);
    var cl = Math.cos((minLa + maxLa) / 2 * Math.PI / 180), W = 88, H = 88, pad = 10;
    var sx = (W - 2 * pad) / ((maxLo - minLo) * cl || 1e-6), sy = (H - 2 * pad) / ((maxLa - minLa) || 1e-6), s = Math.min(sx, sy);
    var ox = (W - (maxLo - minLo) * cl * s) / 2, oy = (H - (maxLa - minLa) * s) / 2;
    var proj = function (p) { return [ox + (p[1] - minLo) * cl * s, H - oy - (p[0] - minLa) * s]; };
    var d = tr.map(function (p, i) { var q = proj(p); return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("");
    ctx.miniProj = proj;
    var dots = r.pois.filter(function (p) { return p.type === "fork" || p.type === "stamp" || p.type === "end"; }).map(function (p) { var q = proj(p.ll); return '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="2.6" fill="' + TYPE_COLOR[p.type] + '" stroke="#fff" stroke-width="1"/>'; }).join("");
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" height="100%" aria-hidden="true"><path d="' + d + '" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="#B24E27" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' + dots + '<g id="mmDot"><circle r="9" fill="#E8AE35" opacity=".35"/><circle r="5" fill="#E8AE35" stroke="#17251F" stroke-width="2"/></g></svg>';
  }
  function frameConfig(frames, i, go) {
    var fr = frames[i], F = FR[fr.f], hs = [], c;
    var next = frames[i + 1], prev = frames[i - 1];
    var lbl = next ? "Вперед " + num(Math.round((next.k - fr.k) * 10) / 10) + " км" : "";
    if (F.sphere) {
      c = { type: "equirectangular", panorama: F.img, yaw: -30, pitch: 4, hfov: 105, minHfov: 50, maxHfov: 120 };
      if (next) hs.push(arrowHS("fwd", lbl, -8, -14, function () { go(i + 1); }));
      if (prev) hs.push(arrowHS("back", "Назад", -150, -12, function () { go(i - 1); }));
    } else {
      var vaov = F.haov * F.h / F.w;
      c = { type: "equirectangular", panorama: F.img, haov: F.haov, vaov: vaov, vOffset: 0, yaw: 0, pitch: 0, hfov: Math.min(F.haov, 52), minHfov: 30, maxHfov: F.haov };
      if (next) hs.push(arrowHS("fwd", lbl, 0, -2, function () { go(i + 1); }));
      if (prev) hs.push(arrowHS("back", "Назад", -19, -2, function () { go(i - 1); }));
    }
    c.hotSpots = hs; c.title = fr.t; c.author = F.by + ", " + F.lic;
    return c;
  }
  function eleAtKm(r, k) { var p = r.profile; for (var j = 0; j < p.length - 1; j++) if (k <= p[j + 1][0]) { var t = (k - p[j][0]) / ((p[j + 1][0] - p[j][0]) || 1); return Math.round(p[j][1] + (p[j + 1][1] - p[j][1]) * t); } return p[p.length - 1][1]; }
  function renderWalkUi(r, frames) {
    var km = kmax(r);
    $("#walkRail").innerHTML = '<div class="rail-line"><i id="railFill"></i></div>' + frames.map(function (f, i) {
      return '<button class="rdot" data-i="' + i + '" style="--x:' + (Math.max(0, Math.min(1, f.k / km)) * 100).toFixed(2) + '%" aria-label="Кадр ' + (i + 1) + ', ' + num(f.k) + ' км: ' + esc(f.t) + '">' + (i + 1) + (f.fork ? "<s></s>" : "") + "</button>";
    }).join("") + '<div class="rail-ends"><span>0 км</span><span>' + num(Math.round(km * 10) / 10) + " км</span></div>";
    $$("#walkRail .rdot").forEach(function (b) { b.onclick = function () { ctx.walkGo(+b.getAttribute("data-i")); }; });
  }
  function updateWalkUi(r, frames, i) {
    var fr = frames[i], F = FR[fr.f], km = kmax(r), n = frames.length;
    $("#walkInfo").innerHTML = '<div class="wi-top"><span class="wi-n">Кадр ' + (i + 1) + " из " + n + '</span><span class="wi-km">' + num(fr.k) + " км, " + eleAtKm(r, fr.k) + " м</span></div><h4>" + esc(fr.t) + "</h4>" +
      (fr.fork ? '<span class="chip chip-warn" style="margin:2px 0 6px">' + ic("pin", 13, 2.4) + "Сложная развилка</span> " : "") + (fr.sphere ? '<span class="chip chip-ok" style="margin:2px 0 6px">' + ic("camera", 13, 2.4) + "Полная сфера 360°</span> " : "") +
      "<p>" + esc(fr.x) + '</p><p class="wi-src">Фото: ' + esc(F.by) + ", " + esc(F.lic) + ', <a href="' + F.src + '" target="_blank" rel="noopener">Wikimedia Commons</a></p>';
    $("#wBack").disabled = i === 0; $("#wFwd").disabled = i === n - 1;
    $("#wFwd").innerHTML = i === n - 1 ? "Конец тропы" : "Вперед <small>" + num(Math.round((frames[i + 1].k - fr.k) * 10) / 10) + " км</small>" + ic("back", 18, 2.6).replace("<svg ", '<svg style="transform:rotate(180deg)" ');
    $$("#walkRail .rdot").forEach(function (b, j) { b.classList.toggle("on", j === i); b.classList.toggle("past", j < i); });
    $("#railFill").style.width = (Math.max(0, Math.min(1, fr.k / km)) * 100) + "%";
    var chip = $("#frameChip"); if (chip) chip.textContent = "Кадр " + (i + 1) + " из " + n;
  }
  function initPano() {
    var el = $("#panoView"), r = ctx.r, frames = WALKS[r && r.id]; if (!el || !window.pannellum || !frames) return;
    var cur = 0;
    renderWalkUi(r, frames);
    $("#wBack").onclick = function () { ctx.walkGo(cur - 1); };
    $("#wFwd").onclick = function () { ctx.walkGo(cur + 1); };
    $("#toMap").onclick = function () { $("#s-route").scrollTo({ top: $("#b-map").offsetTop - 44, behavior: "smooth" }); };
    el.style.background = "#0d1a2a url(" + FR[frames[0].f].img + ") center/cover";
    el.innerHTML = '<div class="pano-wait">Загрузка прогулки...</div>';
    updateWalkUi(r, frames, 0);
    ctx.walkGo = function (i) {
      if (i < 0 || i >= frames.length || i === cur) return;
      var from = ctx.walkerKm == null ? frames[cur].k : ctx.walkerKm; cur = i;
      updateWalkUi(r, frames, i);
      glide(from, frames[i].k, 900);
      if (ctx.pano) { try { ctx.pano.loadScene("s" + i); } catch (e) {} }
      var nx = frames[i + 1]; if (nx && !FR[nx.f].sphere) { var im = new Image(); im.src = FR[nx.f].img; }
    };
    function start() {
      var scenes = {};
      frames.forEach(function (f, i) { scenes["s" + i] = frameConfig(frames, i, function (j) { ctx.walkGo(j); }); });
      el.innerHTML = "";
      try {
        ctx.pano = pannellum.viewer("panoView", { "default": { firstScene: "s0", sceneFadeDuration: 800, autoLoad: true, showZoomCtrl: true, showFullscreenCtrl: true, compass: false, mouseZoom: true, strings: STR, backgroundColor: [0.05, 0.1, 0.16] }, scenes: scenes });
      } catch (e) { el.innerHTML = '<div class="pano-wait">Панорама не запустилась в этом браузере.</div>'; return; }
      var mm = document.createElement("div"); mm.className = "minimap"; mm.innerHTML = miniMap(r) + '<b class="mm-l">Вы здесь</b>'; el.appendChild(mm);
      var fc = document.createElement("div"); fc.className = "frame-chip"; fc.id = "frameChip"; fc.textContent = "Кадр " + (cur + 1) + " из " + frames.length; el.appendChild(fc);
      ctx.miniDot = $("#mmDot"); setWalker(ctx.walkerKm == null ? frames[cur].k : ctx.walkerKm);
      var nx = frames[cur + 1]; if (nx && !FR[nx.f].sphere) { var im = new Image(); im.src = FR[nx.f].img; }
    }
    setWalker(0);
    if ("IntersectionObserver" in window) {
      ctx.io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { ctx.io.disconnect(); ctx.io = null; start(); } }, { root: $("#s-route"), rootMargin: "300px" });
      ctx.io.observe(el);
    } else start();
  }

  /* скачать офлайн (макет) */
  function markDownloaded(r, on) {
    var b = $("#dlBtn"), chip = $("#offChip"); if (!b) return;
    b.innerHTML = on ? ic("check", 22, 2.6) : ic("off", 22);
    b.style.background = on ? "#DDE8CC" : ""; b.title = on ? "Скачано" : "Скачать офлайн";
    chip.innerHTML = on ? ic("check", 14, 2.6) + "Скачано, " + r.offlineMb + " МБ" : ic("off", 14) + "Работает офлайн";
  }
  function toggleDownload(r) {
    if (ctx.downloaded[r.id]) { ctx.downloaded[r.id] = false; markDownloaded(r, false); toast("Офлайн-копия удалена (макет)"); return; }
    var b = $("#dlBtn"); b.innerHTML = '<span style="font-weight:700;font-size:13px">...</span>';
    setTimeout(function () { ctx.downloaded[r.id] = true; markDownloaded(r, true); toast("Маршрут сохранен офлайн: карта, фото и панорамы, " + r.offlineMb + " МБ (макет)"); }, 900);
  }

  /* план выхода */
  function openPlan(r) {
    var st = { n: 2 };
    var html = '<div class="grab"></div><div class="sheet-head"><div><h3 id="sheetTitle">План выхода</h3><p>' + esc(r.name) + ', ' + num(r.km) + ' км, +' + r.up + ' м. Заполните за минуту, чтобы вас искали быстро.</p></div><button class="x" data-close aria-label="Закрыть">' + ic("close", 20) + '</button></div>' +
      '<div class="fgroup"><h4>Ваш выход</h4><div class="frow"><div class="field"><label for="pDate">Дата выхода</label><select id="pDate"><option>Сб, 17 июля</option><option>Вс, 18 июля</option><option>Сб, 24 июля</option></select></div>' +
      '<div class="field"><label for="pStart">Старт</label><select id="pStart"><option>06:30</option><option selected>07:00</option><option>08:00</option></select></div></div>' +
      '<div class="frow"><div class="field"><label for="pBack">Вернуться не позже</label><select id="pBack"><option>17:00</option><option selected>18:00</option><option>19:00</option></select></div>' +
      '<div class="field"><label>Людей в группе</label><div class="stepper"><button id="nMinus" aria-label="Меньше">-</button><b id="nVal">2</b><button id="nPlus" aria-label="Больше">+</button></div></div></div>' +
      '<div class="field"><label for="pWho">Кто ждет вас внизу</label><input id="pWho" placeholder="Имя и телефон близкого человека"></div>' +
      '<p class="tip">' + ic("sun", 16) + '<span>Светлое время в июле: примерно до 20:10 (условно). Если не успеваете, поворачивайте раньше.</span></p></div>' +
      '<div class="fgroup"><h4>Если что-то пошло не так</h4>' +
      '<div class="rescue">' + ic("phone", 26) + '<p><b>Спасательная служба</b><span>+7 000 000-00-00 (условный номер)</span></p><button class="btn btn-sm btn-primary" data-toast="Звонок в прототипе не работает. В приложении здесь будут настоящие номера.">Позвонить</button></div>' +
      '<div class="rescue" style="background:#F3E7C9;border-color:#E2C888">' + ic("phone", 26) + '<p><b>Дежурный района</b><span>+7 000 000-00-01 (условный номер)</span></p><button class="btn btn-sm btn-dark" data-toast="Звонок в прототипе не работает.">Позвонить</button></div>' +
      '<p class="tip">' + ic("info", 16) + '<span>Без связи оставайтесь на тропе и ждите. В приложении есть текст для SOS с вашими координатами, он отправится, как только появится сеть.</span></p></div>' +
      '<div class="fgroup"><h4>Что взять</h4><div class="cl">' + ["Вода, не меньше 2 литров", "Теплая куртка и непромокаемый слой", "Налобный фонарь", "Павербанк и карта, скачанная офлайн"].map(function (t, i) { return '<label><input type="checkbox"' + (i === 3 ? " checked" : "") + '>' + t + '</label>'; }).join("") + '</div></div>' +
      '<div style="display:grid;gap:8px;margin-top:16px"><button class="btn btn-primary btn-block" id="planCopy">Скопировать план для близких</button><button class="btn btn-line btn-block" data-close>Закрыть</button></div>';
    openSheet(html);
    var sh = $("#sheet");
    $$("[data-toast]", sh).forEach(function (b) { b.onclick = function () { toast(b.getAttribute("data-toast")); }; });
    $("#nMinus").onclick = function () { st.n = Math.max(1, st.n - 1); $("#nVal").textContent = st.n; };
    $("#nPlus").onclick = function () { st.n = Math.min(12, st.n + 1); $("#nVal").textContent = st.n; };
    $("#planCopy").onclick = function () {
      var t = "План выхода: " + r.name + ", " + num(r.km) + " км. Дата: " + $("#pDate").value + ". Старт " + $("#pStart").value + ", вернуться до " + $("#pBack").value + ". Людей: " + st.n + ". Прототип, данные условные.";
      try { navigator.clipboard.writeText(t); } catch (e) {}
      toast("План скопирован. Отправьте его близкому человеку.");
    };
  }

  /* ---------- игра ---------- */
  var coll = { open: 0 }, boardTab = "season", hostSel = 0;
  function renderGame() {
    var prevTop = $("#s-game").scrollTop;
    var lv = level(), ch = challenge(), done = S.filter(function (s) { return s.done; }).length;
    var h = '<div class="ghead">' + topoSvg(390, 300, 13, "#4d7d65", 14, 40, 200) +
      '<div class="kicker" style="color:var(--ochre)">Игра</div><h2>Мой горный паспорт</h2><p class="sub">Турист (пример). Первый сезон.</p>' +
      '<div class="lvl"><div class="ring" style="--p:' + lv.pct + '%"><b>' + lv.n + '</b></div><div style="flex:1;min-width:0"><h3>' + esc(lv.name) + '</h3><p>' + (lv.next ? lv.t + ' из ' + lv.next + ' штампов до уровня "' + esc(lv.nextName) + '"' : lv.t + " штампов, высший уровень") + '</p><div class="prog"><i style="width:' + lv.pct + '%"></i></div></div></div></div>';
    h += '<nav class="subnav" id="gnav" aria-label="Разделы игры" style="margin-top:0">' + [["pass", "Паспорт"], ["chal", "Челлендж"], ["coll", "Коллекции"], ["rank", "Рейтинг"], ["host", "Хозяева"]].map(function (x, i) { return '<button data-go="g-' + x[0] + '"' + (i === 0 ? ' class="on"' : "") + '>' + x[1] + '</button>'; }).join("") + '</nav>';
    h += '<section class="block" id="g-pass" style="padding-top:6px"><div class="pass"><div class="pass-head"><div><div class="kicker">Страница</div><h3>Ауадхара</h3></div><span>' + done + ' из ' + S.length + ' штампов</span></div><div class="pgrid" id="pgrid">' +
      S.map(function (s) { return slot(s); }).join("") + '</div>' +
      '<div class="paper-note">' + ic("book", 26) + '<span><b>Тот же паспорт на бумаге.</b> Хозяева ставят свою печать в книжку, а QR на странице связывает ее с приложением.</span></div></div></section>';
    h += '<section class="block" id="g-chal"><h3>Сезонный челлендж</h3>' +
      '<div class="chal chal-big" style="margin:12px 0 0">' + topoSvg(390, 300, 5, "#8a5f0b", 12, 320, 40) +
      '<div class="row"><span class="chip" style="background:rgba(23,37,31,.88);color:#FBF7EC">' + ic("trophy", 14) + 'Сезон, пример</span><span style="font-size:13px;font-weight:700">до 15 октября</span></div>' +
      '<h3 style="font-size:30px">Озера до снега</h3><p style="font-size:14.5px">Три озера Ауадхары и визит к горному хозяину. За скорость очков нет.</p>' +
      '<div class="csteps">' + ch.steps.map(function (s) { return '<div class="' + (s.d ? "d" : "") + '"><i>' + ic("check", 14, 3) + '</i>' + esc(s.t) + '</div>'; }).join("") + '</div>' +
      '<div class="prog" style="margin-top:14px"><i style="width:' + ch.pct + '%"></i></div><div class="prog-meta"><span>' + ch.done + ' из ' + ch.total + '</span><span>' + (ch.done === ch.total ? "Челлендж выполнен!" : "осталось " + (ch.total - ch.done)) + '</span></div>' +
      '<div class="prize">' + ic("gift", 30) + '<span><b>Приз от партнеров (пример):</b> набор горного сыра, значок сезона и именная печать в паспорт. Призы получают все, кто закрыл челлендж.</span></div></div></section>';
    h += '<section class="block" id="g-coll"><h3>Коллекции</h3><p class="lead">Нажмите на коллекцию, чтобы увидеть, чего не хватает.</p><div class="coll" id="coll">' + collHtml() + '</div></section>';
    h += '<section class="block" id="g-rank"><h3>Рейтинг по вершинам</h3>' +
      '<div class="rule">' + ic("shield", 24) + '<span>Рейтинг считает число вершин, а не скорость. Быстрее бежать не нужно.</span></div>' +
      '<div class="seg" role="group" aria-label="Период"><button data-b="season" aria-pressed="' + (boardTab === "season") + '">Сезон</button><button data-b="all" aria-pressed="' + (boardTab === "all") + '">Все время</button></div><div class="board" id="board"></div></section>';
    h += '<section class="block" id="g-host"><h3>Штамп-точки у горных хозяев</h3><p class="lead">Заходите за печатью: попробуйте сыр, пообедайте или останьтесь на ночь. Деньги остаются у местных. Все названия условные.</p>' +
      '<div class="hosts" id="hosts"></div><div id="hostCard"></div></section>';
    h += '<div class="foot">Ники, места в рейтинге, призы и хозяева в прототипе условные. Это интерфейс, а не работающая игра.</div>';
    $("#s-game").innerHTML = h;
    $("#s-game").style.scrollBehavior = "auto"; $("#s-game").scrollTop = prevTop; $("#s-game").style.scrollBehavior = "";
    drawBoard(); drawHost();
    $$("#pgrid .slot").forEach(function (b) { b.onclick = function () { openStamp(b.getAttribute("data-id")); }; });
    $$("#coll .coll-i>button").forEach(function (b) { b.onclick = function () { b.parentNode.classList.toggle("open"); }; });
    $$(".seg button", $("#s-game")).forEach(function (b) { b.onclick = function () { boardTab = b.getAttribute("data-b"); $$(".seg button", $("#s-game")).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); drawBoard(); }; });
    var sc = $("#s-game"), btns = $$("#gnav button", sc);
    btns.forEach(function (b) { b.onclick = function () { var t = document.getElementById(b.getAttribute("data-go")); sc.scrollTo({ top: t.offsetTop - 44, behavior: "smooth" }); }; });
    sc.onscroll = function () { var y = sc.scrollTop + 100, cur = 0; btns.forEach(function (b, i) { var t = document.getElementById(b.getAttribute("data-go")); if (t && t.offsetTop <= y) cur = i; }); btns.forEach(function (b, i) { b.classList.toggle("on", i === cur); }); };
  }
  function slot(s) {
    return '<button class="slot ' + (s.done ? "" : "empty-s") + (s.just ? " just" : "") + '" data-id="' + s.id + '" aria-label="' + esc(s.name) + (s.done ? ", штамп получен" : ", штампа нет") + '">' + stamp({ kind: s.kind, top: s.top, bot: s.bot, color: s.color, rot: s.rot, ring: s.ring, empty: !s.done }) + '<span>' + esc(s.name.replace(", пример", "")) + (s.host ? " (пример)" : "") + '</span><small>' + (s.done ? s.date : (s.host ? "печать хозяина" : "еще нет")) + '</small></button>';
  }
  function collHtml() {
    return collections().map(function (c, i) {
      var d = c.items.filter(function (x) { return x.d; }).length, pct = Math.round(d / c.items.length * 100);
      return '<div class="coll-i"><button aria-label="' + esc(c.n) + '"><div class="top"><b>' + esc(c.n) + '</b><span class="cnt">' + d + '/' + c.items.length + ' <svg class="chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="' + P.chev + '"/></svg></span></div><div class="prog"><i style="width:' + pct + '%"></i></div></button><ul>' +
        c.items.map(function (x) { return '<li class="' + (x.d ? "d" : "") + '"><i>' + ic("check", 12, 3.4) + '</i>' + esc(x.t) + '</li>'; }).join("") + '</ul></div>';
    }).join("");
  }
  function drawBoard() {
    var me = peaksCount();
    var season = [["Серый кедр", 11], ["Тропа 77", 9], ["Рюкзак и чай", 8], ["Синий перевал", 7], ["Вершинник-М", 6]];
    var all = [["Серый кедр", 34], ["Горный еж", 29], ["Тропа 77", 27], ["Синий перевал", 22], ["Рюкзак и чай", 19]];
    var list = boardTab === "season" ? season : all, rank = boardTab === "season" ? 14 : 63, total = boardTab === "season" ? 212 : 540, mine = boardTab === "season" ? me : me + 2;
    $("#board").innerHTML = list.map(function (r, i) { return '<div class="rowb"><span class="n">' + (i + 1) + '</span><span class="nm">' + esc(r[0]) + '<small>условный ник</small></span><span class="v">' + r[1] + ' <small>' + plural(r[1]) + '</small></span></div>'; }).join("") +
      '<div class="gap-row">...</div><div class="rowb me"><span class="n">' + rank + '</span><span class="nm">Вы<small>из ' + total + ' участников</small></span><span class="v">' + mine + ' <small>' + plural(mine) + '</small></span></div>';
  }
  function plural(n) { var a = n % 10, b = n % 100; return (a === 1 && b !== 11) ? "вершина" : (a >= 2 && a <= 4 && (b < 10 || b >= 20)) ? "вершины" : "вершин"; }
  var HOST_META = [
    { id: "host-cheese", tags: ["Сыр и молоко", "Чай", "Июнь - сентябрь (пример)"], dist: "1,2 км от тропы Озера Мзы", text: "Небольшая сыроварня в горах. Здесь можно посмотреть, как делают сыр, и купить его с собой.", scene: "cheese" },
    { id: "host-balagan", tags: ["Ночлег", "Горячая еда", "Без связи"], dist: "на тропе в долине Семи озер", text: "Пастуший балаган на высоте. Хозяин подскажет погоду и состояние тропы, можно остаться на ночь.", scene: "hut" },
    { id: "host-guest", tags: ["Ночлег", "Завтрак", "Сушилка для вещей"], dist: "в начале тропы, у дороги", text: "Гостевой дом у старта. Хорошее место, чтобы переночевать перед выходом и оставить лишние вещи.", scene: "house" }
  ];
  function scene(kind) {
    var b = { cheese: '<path d="M138 70h70v34h-70Z" fill="#8A5F0B"/><path d="M130 72 173 44 216 72Z" fill="#5a3a06"/><rect x="154" y="84" width="16" height="20" fill="#F8F1DE"/><circle cx="196" cy="86" r="6" fill="#F8F1DE"/><ellipse cx="86" cy="98" rx="22" ry="11" fill="#fff"/><circle cx="68" cy="92" r="7" fill="#fff"/><path d="M68 88h-8M100 106v10M74 106v10" stroke="#17251F" stroke-width="3" stroke-linecap="round"/><circle cx="64" cy="90" r="1.5" fill="#17251F"/><path d="M80 90a6 6 0 0 1 8 0" stroke="#17251F" stroke-width="3" fill="none"/>',
      hut: '<path d="M120 106V74l45-38 45 38v32Z" fill="#8A3718"/><path d="M148 106V82h34v24Z" fill="#F8F1DE"/><path d="M198 40q-8-10 3-18t0-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M60 106l12-26 12 26M92 106l9-20 9 20" fill="#2E5A46"/>',
      house: '<path d="M126 106V68l48-34 48 34v38Z" fill="#2A5C86"/><rect x="142" y="72" width="22" height="20" fill="#F8F1DE"/><rect x="184" y="78" width="20" height="28" fill="#F8F1DE"/><rect x="226" y="86" width="40" height="20" fill="#8A5F0B"/><path d="M60 106l12-26 12 26M92 106l9-20 9 20" fill="#2E5A46"/>' };
    return '<svg viewBox="0 0 330 132" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="270" cy="30" r="14" fill="#E8AE35"/><path d="M0 92 60 58l50 34 60-48 60 50 50-32 50 32v46H0Z" fill="#9db98e" opacity=".7"/><path d="M0 108 50 92l46 16 58-20 56 24 64-22 56 20v14H0Z" fill="#5E8A45"/><path d="M0 120c60-8 110-2 330 0v12H0Z" fill="#3F6A2A"/>' + b[kind] + "</svg>";
  }
  function drawHost() {
    $("#hosts").innerHTML = HOST_META.map(function (m, i) { var s = DOMES[m.id]; return '<button data-i="' + i + '" aria-pressed="' + (hostSel === i) + '">' + stamp({ kind: s.kind, top: s.top, bot: s.bot, color: s.color, ring: s.ring, rot: 0 }) + esc(s.name.replace(", пример", "")) + '</button>'; }).join("");
    $$("#hosts button").forEach(function (b) { b.onclick = function () { hostSel = +b.getAttribute("data-i"); drawHost(); }; });
    var m = HOST_META[hostSel], s = DOMES[m.id];
    $("#hostCard").innerHTML = '<article class="host"><div class="art">' + scene(m.scene) + '</div><div class="body"><h3>' + esc(s.name) + '</h3><div class="tags">' + m.tags.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join("") + '</div><p>' + esc(m.text) + '</p><p class="muted" style="margin-top:6px;font-size:13.5px">' + ic("pin", 14) + ' ' + esc(m.dist) + '</p>' +
      '<div class="seal">' + stamp({ kind: s.kind, top: s.top, bot: s.bot, color: s.color, ring: s.ring, rot: -4 }) + '<span><b>Своя печать хозяина.</b> Ее ставят в бумажный паспорт. В приложении штамп появляется после отметки по QR.</span></div>' +
      '<div class="acts"><button class="btn btn-primary" id="hostQR">' + ic("qr", 20) + (s.done ? "Штамп уже получен" : "Отметиться по QR") + '</button><button class="btn btn-line" data-toast="Показать на карте: в прототипе не работает">' + ic("pin", 20) + 'Показать на карте</button></div></div></article>';
    $("#hostQR").onclick = function () { openStamp(s.id, "qr"); };
    $$("#hostCard [data-toast]").forEach(function (b) { b.onclick = function () { toast(b.getAttribute("data-toast")); }; });
  }
  function openStamp(id, mode) {
    var s = DOMES[id];
    var big = '<div style="width:150px;margin:0 auto" id="bigStamp">' + stamp({ kind: s.kind, top: s.top, bot: s.bot, color: s.color, ring: s.ring, rot: s.rot, empty: !s.done }) + '</div>';
    var h = '<div class="grab"></div><div class="sheet-head"><div><div class="kicker">' + esc(s.type) + '</div><h3 id="sheetTitle">' + esc(s.name) + '</h3><p>' + (s.ele ? s.ele + " м над уровнем моря" : (s.host ? "Горный хозяин, условное название" : "Точка на маршруте")) + '</p></div><button class="x" data-close aria-label="Закрыть">' + ic("close", 20) + '</button></div>' + big + '<div id="stBody"></div>';
    openSheet(h);
    function body() {
      var b;
      if (s.done) b = '<div class="fgroup" style="text-align:center"><h4>Штамп получен</h4><p class="muted">' + esc(s.date) + ', отметка по ' + (s.how === "GPS" ? "GPS: вы были в 12 м от точки" : "QR-коду на месте") + '.</p></div><button class="btn btn-line btn-block" style="margin-top:12px" data-toast="Поделиться штампом: в прототипе не работает">Поделиться</button>';
      else b = '<div class="fgroup"><h4>Как получить</h4><p class="muted">' + esc(s.hint || "Подойдите к точке и отметьтесь.") + (s.host ? " Печать хозяина ставят и в бумажный паспорт." : "") + '</p></div>' +
        '<div style="display:grid;gap:8px;margin-top:12px"><button class="btn btn-primary btn-block" id="doGps">' + ic("gps", 20) + 'Отметиться по GPS (макет)</button><button class="btn btn-line btn-block" id="doQr">' + ic("qr", 20) + 'Сканировать QR (макет)</button></div><p class="tip">' + ic("shield", 16) + '<span>Отметка засчитывается, только если вы рядом с точкой. В прототипе проверка имитируется.</span></p>';
      $("#stBody").innerHTML = b;
      $$("#stBody [data-toast]").forEach(function (x) { x.onclick = function () { toast(x.getAttribute("data-toast")); }; });
      if (!s.done) { $("#doGps").onclick = function () { run("gps"); }; $("#doQr").onclick = function () { run("qr"); }; }
    }
    function run(how) {
      var box = $("#stBody");
      if (how === "gps") box.innerHTML = '<div class="fgroup" style="text-align:center"><h4>Проверяем геопозицию...</h4><p class="muted">Ищем вас рядом с точкой. Это работает и без интернета.</p></div>';
      else box.innerHTML = '<div class="scan"><div class="frame"><span class="line"></span></div><span>Наведите камеру на QR-код на указателе или у хозяина</span></div>';
      setTimeout(function () {
        s.done = true; s.how = how === "gps" ? "GPS" : "QR"; s.date = "сегодня"; s.just = true;
        $("#bigStamp").innerHTML = stamp({ kind: s.kind, top: s.top, bot: s.bot, color: s.color, ring: s.ring, rot: s.rot });
        $("#bigStamp").style.animation = "thump .7s cubic-bezier(.2,1.6,.4,1)";
        box.innerHTML = '<div class="fgroup" style="text-align:center"><h4>Штамп получен!</h4><p class="muted">' + (how === "gps" ? "Вы в 18 м от точки." : "QR-код распознан.") + ' Паспорт, коллекции и челлендж обновились.</p></div><button class="btn btn-dark btn-block" style="margin-top:12px" data-close>Готово</button>';
        $$("#stBody [data-close]").forEach(function (x) { x.onclick = closeSheet; });
        renderGame(); renderHome();
        setTimeout(function () { S.forEach(function (x) { x.just = false; }); }, 900);
      }, how === "gps" ? 1500 : 1900);
    }
    body();
    if (mode === "qr" && !s.done) run("qr");
  }

  /* ---------- шторки, подсказки ---------- */
  var lastFocus = null;
  function openSheet(html) {
    lastFocus = document.activeElement;
    var l = $("#sheetLayer"), sh = $("#sheet"); sh.innerHTML = html; l.hidden = false; sh.scrollTop = 0;
    $$("[data-close]", l).forEach(function (b) { b.onclick = closeSheet; });
    var x = $(".x", sh); if (x) x.focus();
  }
  function closeSheet() { $("#sheetLayer").hidden = true; $("#sheet").innerHTML = ""; if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {} }
  $("#sheetLayer .sheet-backdrop").addEventListener("click", closeSheet);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (!$("#lightbox").hidden) closeLightbox(); else if (!$("#sheetLayer").hidden) closeSheet(); } });
  function lightbox(src, cap) {
    var lb = $("#lightbox"); lb.hidden = false;
    lb.innerHTML = '<button class="iconbtn" aria-label="Закрыть" id="lbx">' + ic("close", 22) + '</button><img src="' + src + '" alt=""><p>' + esc(cap) + '</p>';
    $("#lbx").onclick = closeLightbox; lb.onclick = function (e) { if (e.target === lb) closeLightbox(); };
  }
  function closeLightbox() { $("#lightbox").hidden = true; $("#lightbox").innerHTML = ""; }
  var tt;
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("on"); }, 3200); }

  /* ---------- роутинг ---------- */
  var built = { home: false, routes: false, game: false };
  function route() {
    var h = (location.hash || "#/home").replace(/^#\/?/, "").split("/"), sec = h[0] || "home", sub = h[1];
    closeSheet(); closeLightbox();
    var screen = sec === "routes" && sub ? "s-route" : "s-" + (["home", "routes", "game"].indexOf(sec) > -1 ? sec : "home");
    var tab = screen === "s-route" ? "routes" : screen.slice(2);
    if (screen === "s-home") { renderHome(); }
    if (screen === "s-routes" && !built.routes) { renderRoutes(); built.routes = true; }
    if (screen === "s-game" && !built.game) { renderGame(); built.game = true; }
    if (screen === "s-route") renderRoute(sub); else if (ctx.map || ctx.pano) destroyRoute();
    $$(".screen").forEach(function (s) { s.classList.toggle("on", s.id === screen); });
    $$("#tabbar a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-tab") === tab); });
    $$(".side-steps a").forEach(function (a) { a.style.borderColor = a.getAttribute("href") === location.hash ? "rgba(232,174,53,.9)" : ""; });
    if (screen === "s-game" && sub === "challenge") setTimeout(function () { var sc = $("#s-game"), t = $("#g-chal"); sc.scrollTo({ top: t.offsetTop - 44, behavior: "smooth" }); }, 80);
    else if (screen !== "s-route") { var sc2 = document.getElementById(screen); if (!sub) sc2.scrollTop = 0; }
  }
  window.addEventListener("hashchange", route);
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href^='#/']");
    if (a && a.getAttribute("href") === location.hash) route();
  });

  // фильтр "чернила" для штампов
  var defs = document.querySelector("body > svg defs");
  defs.insertAdjacentHTML("beforeend", '<filter id="ink" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.7" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 2.05" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>');

  if (!location.hash) history.replaceState(null, "", "#/home");
  route();
})();
