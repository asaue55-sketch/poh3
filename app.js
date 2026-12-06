(function () {
  var app = document.getElementById('app');
  var top = document.getElementById('top');
  var tabs = document.getElementById('tabs');
  var sheet = document.getElementById('sheet');
  var C = {}; COURSES.forEach(function (c) { C[c.id] = c; });
  var cache = {};
  var DAYN = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  var DAYF = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
  var MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

  // ---------- рисунки ----------
  var BERRY = '#d23a6e', RED = '#e8344e', GREEN = '#2a8a57', LINE = '#3d2633', MINTBOW = '#4cbf7f';
  function heart(s, c) { return '<svg class="h" width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><path fill="' + (c || '#f06a9f') + '" d="M12 21s-7.5-4.6-9.6-9.2C.8 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.6h2c.7-1.4 2.2-2.6 4.3-2.6 3.7 0 5.9 3.8 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>'; }
  function bow(s, c) {
    c = c || RED;
    return '<svg class="bow" width="' + s + '" height="' + s * 0.7 + '" viewBox="0 0 40 28"><path fill="' + c + '" stroke="' + LINE + '" stroke-width="1.6" stroke-linejoin="round" d="M20 14C14 4 3 1 3 8v12c0 7 11 4 17-6zM20 14c6-10 17-13 17-6v12c0 7-11 4-17-6z"/>' +
      '<path fill="#fff" opacity=".5" d="M7 8c2-2 6 0 8 3-3 1-6 1-8-3zM33 8c-2-2-6 0-8 3 3 1 6 1 8-3z"/>' +
      '<ellipse cx="20" cy="14" rx="5" ry="5.5" fill="' + c + '" stroke="' + LINE + '" stroke-width="1.6"/><ellipse cx="18.6" cy="12.4" rx="1.6" ry="1.2" fill="#fff" opacity=".6"/></svg>';
  }
  // Котик Мими — по мотивам серой плюшевой игрушки: пушистая серая мордочка,
  // большие глаза с золотым ободком и бликами, маленький носик, бантик между ушками.
  var FUR = '#77727c', FUR2 = '#8d8892', FURD = '#3b3640';
  function kitty(s, bowc) {
    bowc = bowc || RED;
    function eye(x) {
      return '<circle cx="' + x + '" cy="32" r="8" fill="#e2c07a"/><circle cx="' + x + '" cy="32" r="6.6" fill="#1d1a20"/>' +
        '<circle cx="' + (x + 2.2) + '" cy="29.4" r="2.4" fill="#f6e6bd"/><circle cx="' + (x - 2.4) + '" cy="35" r=".9" fill="#f6e6bd" opacity=".8"/>';
    }
    return '<svg class="kit" width="' + s + '" height="' + Math.round(s * 0.9) + '" viewBox="-2 -4 68 62">' +
      '<path fill="' + FUR + '" stroke="' + FURD + '" stroke-width="2.2" stroke-linejoin="round" d="M11 24C7.5 15 7 7 10.5 5c3-1.8 9 2.5 15 7.5M53 24c3.5-9 4-17 .5-19-3-1.8-9 2.5-15 7.5"/>' +
      '<path fill="' + FUR2 + '" d="M12.5 19c-1.5-5-1.4-9 .4-10.2 1.6-1 4.6 1.2 7.6 3.8zM51.5 19c1.5-5 1.4-9-.4-10.2-1.6-1-4.6 1.2-7.6 3.8z"/>' +
      '<path fill="' + FUR + '" stroke="' + FURD + '" stroke-width="2.2" stroke-linejoin="round" d="M32 10.5c15 0 27 8.5 27 21.5 0 2.4-.5 4.6-1.4 6.6l2.4 1.6-3.4.9C52.6 48 43.5 53.5 32 53.5S11.4 48 7.4 41.1L4 40.2l2.4-1.6C5.5 36.6 5 34.4 5 32c0-13 12-21.5 27-21.5z"/>' +
      '<path fill="none" stroke="' + FUR2 + '" stroke-width="1.6" stroke-linecap="round" d="M27 14.5l1.5 3M32 13.5v3.4M37 14.5l-1.5 3"/>' +
      eye(21) + eye(43) +
      '<ellipse cx="13" cy="41" rx="4.2" ry="2.4" fill="#f4a3c0" opacity=".45"/><ellipse cx="51" cy="41" rx="4.2" ry="2.4" fill="#f4a3c0" opacity=".45"/>' +
      '<path fill="#2a262d" d="M29.6 40.2c0-1 1.1-1.5 2.4-1.5s2.4.5 2.4 1.5c0 1.1-1.6 2.3-2.4 2.3s-2.4-1.2-2.4-2.3z"/>' +
      '<g transform="translate(20 -1.5)"><path fill="' + bowc + '" stroke="' + FURD + '" stroke-width="1.9" stroke-linejoin="round" d="M12 9C8.5 2.5 1.5 1.5 1.5 6v6c0 4.5 7 3.5 10.5-3zM12 9c3.5-6.5 10.5-7.5 10.5-3v6c0 4.5-7 3.5-10.5-3z"/>' +
      '<circle cx="12" cy="9" r="3.4" fill="' + bowc + '" stroke="' + FURD + '" stroke-width="1.9"/><ellipse cx="5.8" cy="5.8" rx="1.8" ry="1.2" fill="#fff" opacity=".55"/></g>' +
      '</svg>';
  }
  function calendar(s) {
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 32 32"><rect x="4" y="6" width="24" height="22" rx="5" fill="#fff" stroke="' + BERRY + '" stroke-width="2.2"/><path d="M4 13h24" stroke="' + BERRY + '" stroke-width="2.2"/><path d="M11 3v6M21 3v6" stroke="' + BERRY + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<g fill="#f06a9f"><circle cx="11" cy="18" r="1.7"/><circle cx="16" cy="18" r="1.7"/><circle cx="21" cy="18" r="1.7"/><circle cx="11" cy="23" r="1.7"/><circle cx="16" cy="23" r="1.7"/></g></svg>';
  }
  function atom(s) {
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 32 32" fill="none" stroke="' + BERRY + '" stroke-width="1.8"><ellipse cx="16" cy="16" rx="13" ry="5"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)"/><circle cx="16" cy="16" r="2.4" fill="#f06a9f" stroke="none"/></svg>';
  }
  function flask(s) {
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 32 32"><path d="M12 3h8M13 3v9L5 26c-1 2 0 3 2 3h18c2 0 3-1 2-3l-8-14V3" fill="#fff" stroke="' + GREEN + '" stroke-width="2" stroke-linejoin="round"/><path d="M9 20h14l3 6c.5 1 0 1.6-1 1.6H7c-1 0-1.5-.6-1-1.6z" fill="#3fae6c"/><circle cx="14" cy="23" r="1.3" fill="#fff"/><circle cx="19" cy="25" r="1" fill="#fff"/></svg>';
  }
  function chev(c) { return '<svg width="10" height="16" viewBox="0 0 10 16"><path d="M2 2l6 6-6 6" fill="none" stroke="' + (c || 'currentColor') + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function arrow(left) { return '<svg width="14" height="20" viewBox="0 0 10 16"><path d="' + (left ? 'M8 2 2 8l6 6' : 'M2 2l6 6-6 6') + '" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  var PIN = '<svg width="14" height="14" viewBox="0 0 24 24"><path fill="currentColor" d="M15 3l6 6-3 1-4 4 1 5-2 2-4-4-5 5-1-1 5-5-4-4 2-2 5 1 4-4z"/></svg>';
  var PEN = '<svg width="13" height="13" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" d="M4 20h4L19 9l-4-4L4 16z"/></svg>';
  var NAV = {
    home: '<path d="M4 13 14 4l10 9M7 11v12h5v-7h4v7h5V11" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>',
    book: '<path d="M14 7c-3-2-7-2-10-1v16c3-1 7-1 10 1 3-2 7-2 10-1V6c-3-1-7-1-10 1zM14 7v16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    cal: '<rect x="4" y="6" width="20" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 11h20M10 3v5M18 3v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><g fill="currentColor"><circle cx="10" cy="16" r="1.4"/><circle cx="14" cy="16" r="1.4"/><circle cx="18" cy="16" r="1.4"/><circle cx="10" cy="20" r="1.4"/><circle cx="14" cy="20" r="1.4"/></g>',
    stat: '<path d="M5 23h18M7 23V15h4v8M12 23V10h4v13M17 23V5h4v18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    search: '<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M17.5 17.5 24 24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'
  };
  function nav(k) { return '<svg width="26" height="26" viewBox="0 0 28 28">' + NAV[k] + '</svg>'; }

  // ---------- утилиты ----------
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function d(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function dm(dt) { return ('0' + dt.getDate()).slice(-2) + '.' + ('0' + (dt.getMonth() + 1)).slice(-2); }
  function range(w) { return dm(d(WEEKS[w][0])) + '–' + dm(d(WEEKS[w][1])); }
  function isChem(c) { return C[c] && C[c].subj === 'Химия'; }
  function today() { var t = new Date(); t.setHours(0, 0, 0, 0); return t; }
  function addDays(t, k) { var r = new Date(t); r.setDate(r.getDate() + k); return r; }
  function same(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function longDate(t) { return DAYF[t.getDay()] + ', ' + t.getDate() + ' ' + MON[t.getMonth()]; }
  function toast(msg) {
    var el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    document.body.appendChild(el); setTimeout(function () { el.classList.add('out'); }, 1800); setTimeout(function () { el.remove(); }, 2300);
  }

  // Номер текущей учебной недели (с 0); before = сейчас каникулы перед этой неделей.
  function nowWeek() {
    var t = today();
    for (var i = 0; i < WEEKS.length; i++) {
      var a = d(WEEKS[i][0]), b = d(WEEKS[i][1]);
      a.setDate(a.getDate() - ((a.getDay() + 6) % 7));
      b.setDate(b.getDate() + 1);
      if (t < a) return { w: i, before: true };
      if (t <= b) return { w: i };
    }
    return { w: WEEKS.length - 1, after: true };
  }
  function weekOf(c, n) { return Math.ceil(n / C[c].perWeek) - 1; }
  function lessonsOfWeek(c, w) {
    var pw = C[c].perWeek, r = [];
    for (var n = w * pw + 1; n <= (w + 1) * pw && n <= C[c].count; n++) r.push(n);
    return r;
  }

  // Дни уроков: из Профиля (на этом устройстве) или из schedule.js.
  function userDays() { try { return JSON.parse(store('days') || 'null') || {}; } catch (e) { return {}; } }
  function daysOf(c) { var u = userDays()[c]; if (u && u.length) return u; return ((window.DAYS || {})[c]) || []; }
  function hasDays() { return COURSES.some(function (c) { return daysOf(c.id).length; }); }
  function lessonDate(c, n) {
    var w = weekOf(c, n), days = daysOf(c), k = (n - 1) % C[c].perWeek;
    if (w < 0 || w >= WEEKS.length || !days[k]) return null;
    var a = d(WEEKS[w][0]); a.setDate(a.getDate() - ((a.getDay() + 6) % 7) + days[k] - 1);
    return a;
  }
  function dayLabel(c, n) {
    var w = weekOf(c, n);
    if (w < 0 || w >= WEEKS.length) return '';
    var a = lessonDate(c, n);
    if (a) return DAYN[a.getDay()] + ', ' + dm(a) + (same(a, today()) ? ' · сегодня' : '');
    return 'Неделя ' + (w + 1) + ' · ' + range(w);
  }
  function titleOf(c, n) {
    for (var i = 0; i < INDEX.length; i++) if (INDEX[i][0] === c && INDEX[i][1] === n) return INDEX[i][2];
    return '';
  }
  function load(c) {
    if (window.ALLDATA) return Promise.resolve(window.ALLDATA[c]);
    if (cache[c]) return Promise.resolve(cache[c]);
    return fetch('data/' + c + '.json').then(function (r) { return r.json(); }).then(function (j) { cache[c] = j; return j; });
  }

  // ---------- заметки ----------
  // Цвета заметок хранятся как hex, а рисуются классами c0…c5 (у тёмной темы свои оттенки).
  var COLORS = ['#ffffff', '#ffe0ec', '#fff1bf', '#dcf4e5', '#e1ebff', '#efe2ff'];
  function colIdx(c) { var i = COLORS.indexOf(c); return i < 0 ? 0 : i; }
  function notes() { try { return JSON.parse(store('notes') || '[]'); } catch (e) { return []; } }
  function saveNotes(a) { store('notes', JSON.stringify(a)); }
  function findNote(id) { return notes().filter(function (x) { return x.id === id; })[0]; }
  function sortNotes(a) {
    return a.slice().sort(function (x, y) {
      return (y.pin ? 1 : 0) - (x.pin ? 1 : 0) || (x.done ? 1 : 0) - (y.done ? 1 : 0) || y.t - x.t;
    });
  }
  function upsert(x) {
    var a = notes(), i;
    for (i = 0; i < a.length; i++) if (a[i].id === x.id) break;
    x.u = Date.now(); a[i] = x; saveNotes(a); syncSoon();
  }
  function removeNote(id) {
    saveNotes(notes().filter(function (x) { return x.id !== id; }));
    var d = tombs(); d[id] = Date.now(); store('deleted', JSON.stringify(d)); syncSoon();
  }
  function tombs() { try { return JSON.parse(store('deleted') || '{}') || {}; } catch (e) { return {}; } }

  // ---------- синхронизация через GitHub Gist ----------
  // Заметки, удаления и дни уроков лежат в секретном гисте uroki-notes.json в аккаунте владельца.
  // Ключ GitHub (только права gist) хранится лишь в браузере этого устройства.
  // Слияние: у каждой заметки побеждает версия с более поздним временем правки (u), удаление — если оно позже правки.
  var GFILE = 'uroki-notes.json', syncing = false, again = false, syncTimer = null, syncErr = '';
  function ghTok() { return store('ghtok') || ''; }
  function gh(path, opt) {
    opt = opt || {};
    return fetch('https://api.github.com' + path, {
      method: opt.method || 'GET', cache: 'no-store',
      headers: { 'Authorization': 'Bearer ' + ghTok(), 'Accept': 'application/vnd.github+json', 'Content-Type': 'application/json' },
      body: opt.body ? JSON.stringify(opt.body) : undefined
    }).then(function (r) {
      if (r.status === 401) throw new Error('Ключ не подходит или устарел — вставьте новый');
      if (r.status === 403 || r.status === 404) throw new Error('У ключа нет доступа к гистам (нужна галочка gist)');
      if (!r.ok) throw new Error('GitHub ответил ошибкой ' + r.status);
      return r.json();
    });
  }
  function localState() { return { v: 2, notes: notes(), deleted: tombs(), days: userDays(), daysU: +(store('daysU') || 0) }; }
  function mergeState(a, b) {
    var del = {}, by = {}, cut = Date.now() - 90 * 864e5;
    [a.deleted || {}, b.deleted || {}].forEach(function (d) { for (var k in d) if (d[k] > cut && !(del[k] >= d[k])) del[k] = d[k]; });
    (a.notes || []).concat(b.notes || []).forEach(function (x) {
      if (!x || !x.id) return;
      var o = by[x.id]; if (!o || (x.u || x.t || 0) > (o.u || o.t || 0)) by[x.id] = x;
    });
    var out = [];
    for (var id in by) if (!(del[id] >= (by[id].u || by[id].t || 0))) out.push(by[id]);
    var bd = (b.daysU || 0) > (a.daysU || 0);
    return { v: 2, notes: out, deleted: del, days: bd ? (b.days || {}) : (a.days || {}), daysU: Math.max(a.daysU || 0, b.daysU || 0) };
  }
  function sameState(a, b) {
    function key(s) { return JSON.stringify([s.notes.slice().sort(function (x, y) { return x.id < y.id ? -1 : 1; }), Object.keys(s.deleted).sort(), s.days]); }
    return key(a) === key(b);
  }
  function findGist() {
    var id = store('gistid'); if (id) return Promise.resolve(id);
    return gh('/gists?per_page=100').then(function (list) {
      var g = list.filter(function (x) { return x.files && x.files[GFILE]; })[0];
      if (g) return g.id;
      var files = {}; files[GFILE] = { content: JSON.stringify(localState()) };
      return gh('/gists', { method: 'POST', body: { description: 'Уроки — заметки (синхронизация сайта)', public: false, files: files } }).then(function (n) { return n.id; });
    }).then(function (gid) { store('gistid', gid); return gid; });
  }
  function readGist(id) {
    return gh('/gists/' + id).then(function (g) {
      var f = g.files && g.files[GFILE];
      if (!f) return { notes: [], deleted: {} };
      if (!f.truncated) return JSON.parse(f.content || '{}');
      return fetch(f.raw_url, { cache: 'no-store' }).then(function (r) { return r.json(); });
    });
  }
  function syncNow() {
    if (!ghTok()) return Promise.resolve();
    if (syncing) { again = true; return Promise.resolve(); }
    syncing = true; again = false; paintSync();
    var gid;
    return findGist().then(function (id) { gid = id; return readGist(id); }).then(function (remote) {
      var local = localState(), m = mergeState(local, remote || {});
      var localChanged = !sameState(m, mergeState(local, {})), remoteChanged = !sameState(m, mergeState(remote || {}, {}));
      if (localChanged) {
        saveNotes(m.notes); store('deleted', JSON.stringify(m.deleted)); store('days', JSON.stringify(m.days)); store('daysU', String(m.daysU));
        if (!sheet.classList.contains('open')) { var y = window.scrollY; route(); window.scrollTo(0, y); }
      }
      if (!remoteChanged) return;
      var files = {}; files[GFILE] = { content: JSON.stringify(m) };
      return gh('/gists/' + gid, { method: 'PATCH', body: { files: files } });
    }).then(function () { syncErr = ''; store('syncAt', String(Date.now())); }, function (e) {
      if (/404/.test(e.message) || /доступа/.test(e.message)) store('gistid', '');
      syncErr = navigator.onLine === false ? 'Нет интернета — синхронизирую, когда появится' : e.message;
    }).then(function () { syncing = false; paintSync(); if (again) syncNow(); });
  }
  function syncSoon() { if (!ghTok()) return; clearTimeout(syncTimer); syncTimer = setTimeout(syncNow, 1200); }
  function syncText() {
    if (syncing) return 'Синхронизирую…';
    if (syncErr) return '⚠ ' + syncErr;
    var t = +(store('syncAt') || 0);
    return t ? 'Синхронизировано: ' + dm(new Date(t)) + ' в ' + new Date(t).toTimeString().slice(0, 5) : 'Ещё не синхронизировано';
  }
  function paintSync() { var el = document.getElementById('syncst'); if (el) { el.textContent = syncText(); el.classList.toggle('err', !!syncErr && !syncing); } }
  function setDone(id, v) { var x = findNote(id); if (x) { x.done = v; upsert(x); } }
  var NM = {};
  function noteMap() {
    var m = {};
    notes().forEach(function (x) {
      if (!x.c || !x.n) return;
      var k = x.c + '/' + x.n; m[k] = m[k] || { n: 0, todo: 0 };
      m[k].n++; if (x.k === 'todo' && !x.done) m[k].todo++;
    });
    return m;
  }
  function openTodos() { return notes().filter(function (x) { return x.k === 'todo' && !x.done; }).length; }
  function noteTag(x) {
    if (!x.c || !C[x.c]) return '<span class="ntag gen">Общее</span>';
    return '<a class="ntag' + (isChem(x.c) ? ' chem' : '') + '" href="' + (x.n ? '#/l/' + x.c + '/' + x.n : '#/c/' + x.c) + '">' + esc(C[x.c].name) + (x.n ? ' · урок ' + x.n : '') + '</a>';
  }
  function noteCard(x) {
    var txt = esc(x.text).replace(/\n/g, '<br>');
    var body = x.k === 'todo'
      ? '<label class="chk"><input type="checkbox" data-done="' + x.id + '"' + (x.done ? ' checked' : '') + '><i></i><span>' + txt + '</span></label>'
      : '<p>' + txt + '</p>';
    return '<div class="nc c' + colIdx(x.col) + (x.done ? ' done' : '') + '" data-edit="' + x.id + '">' +
      '<div class="nct">' + noteTag(x) + (x.k === 'todo' ? '<span class="kind">подготовить</span>' : '') + (x.pin ? '<span class="pin">' + PIN + '</span>' : '') + '</div>' +
      body + '<small>' + dm(new Date(x.t)) + ' ' + PEN + '</small></div>';
  }
  function prepItem(x) {
    return '<label class="chk pi' + (x.done ? ' done' : '') + '"><input type="checkbox" data-done="' + x.id + '"' + (x.done ? ' checked' : '') + '><i></i><span>' +
      esc(x.text).replace(/\n/g, '<br>') + (x.c && C[x.c] ? ' <em>' + esc(C[x.c].name) + (x.n ? ' · ' + x.n : '') + '</em>' : '') + '</span></label>';
  }

  // Окно заметки
  function closeSheet() { sheet.classList.remove('open'); sheet.innerHTML = ''; document.body.classList.remove('noscroll'); }
  function openEditor(src) {
    var isNew = !src.id;
    var x = { id: src.id || (Date.now().toString(36) + Math.random().toString(36).slice(2, 6)), c: src.c || '', n: src.n || 0, k: src.k || 'note', text: src.text || '', col: src.col || '#ffffff', pin: !!src.pin, done: !!src.done, t: src.t || Date.now() };
    var opts = '<option value="">Общее (без класса)</option>' + COURSES.map(function (c) { return '<option value="' + c.id + '"' + (x.c === c.id ? ' selected' : '') + '>' + c.name + '</option>'; }).join('');
    sheet.innerHTML = '<div class="sh-bg" data-close></div><div class="sh" role="dialog" aria-label="Заметка">' +
      '<div class="sh-h">' + kitty(38) + '<h3>' + (isNew ? 'Новая заметка' : 'Заметка') + '</h3><button class="x" data-close aria-label="Закрыть">×</button></div>' +
      '<div class="seg"><button data-k="note">' + heart(13) + ' Заметка</button><button data-k="todo">' + bow(20) + ' Подготовить</button></div>' +
      '<textarea id="nt" rows="5"></textarea>' +
      '<div class="frow"><select id="nc" aria-label="Класс">' + opts + '</select><input id="nn" type="number" inputmode="numeric" min="1" placeholder="Урок №" aria-label="Номер урока" value="' + (x.n || '') + '"></div>' +
      '<div class="colors">' + COLORS.map(function (c, i) { return '<button data-col="' + c + '" class="c' + i + '" aria-label="Цвет"></button>'; }).join('') + '</div>' +
      '<div class="sh-act">' + (isNew ? '' : '<button class="del" id="ndel">Удалить</button>') + '<button class="pinb" id="npin">' + PIN + '<span></span></button><button class="save" id="nsave">Сохранить ♡</button></div></div>';
    sheet.classList.add('open'); document.body.classList.add('noscroll');
    var ta = document.getElementById('nt'), sh = sheet.querySelector('.sh');
    ta.value = x.text;
    function paint() {
      sheet.querySelectorAll('.seg button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-k') === x.k); });
      sheet.querySelectorAll('.colors button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-col') === x.col); });
      sh.className = 'sh c' + colIdx(x.col);
      ta.placeholder = x.k === 'todo' ? 'Что подготовить: распечатки, динамометры, проверить тетради…' : 'Например: 8А — не сдали лабораторную, повторить тему…';
      var p = document.getElementById('npin'); p.classList.toggle('on', x.pin); p.querySelector('span').textContent = x.pin ? 'Закреплено' : 'Закрепить';
    }
    paint();
    sheet.querySelectorAll('.seg button').forEach(function (b) { b.onclick = function () { x.k = b.getAttribute('data-k'); paint(); }; });
    sheet.querySelectorAll('.colors button').forEach(function (b) { b.onclick = function () { x.col = b.getAttribute('data-col'); paint(); }; });
    document.getElementById('npin').onclick = function () { x.pin = !x.pin; paint(); };
    if (!isNew) document.getElementById('ndel').onclick = function () {
      if (confirm('Удалить эту заметку?')) { removeNote(x.id); closeSheet(); route(); toast('Заметка удалена'); }
    };
    document.getElementById('nsave').onclick = function () {
      x.text = ta.value.trim();
      if (!x.text) { ta.focus(); toast('Напишите текст заметки ♡'); return; }
      x.c = document.getElementById('nc').value;
      var n = parseInt(document.getElementById('nn').value, 10) || 0;
      x.n = x.c && n > 0 ? Math.min(n, C[x.c].count) : 0;
      upsert(x); closeSheet(); route(); toast('Сохранено ♡');
    };
    if (isNew) setTimeout(function () { ta.focus(); }, 60);
  }

  // ---------- шапка и меню ----------
  function header(title, back) {
    if (!title) {
      top.innerHTML = '<div class="deco-l">' + kitty(58) + '</div>' +
        '<div class="brand">' + heart(16) + '<h1>Уроки</h1>' + heart(16) + '</div>' +
        '<div class="deco-r"><a href="#/s/" class="round" aria-label="Поиск">' + nav('search') + '</a></div>';
    } else {
      top.innerHTML = '<div class="sub"><a class="round" href="' + back + '" aria-label="Назад">' + arrow(true) + '</a><h1>' + esc(title) + '</h1>' +
        '<a href="#/s/" class="round" aria-label="Поиск">' + nav('search') + '</a></div>';
    }
    document.title = title ? title + ' · Уроки' : 'Уроки';
  }
  var curTab = 'home';
  function setTabs(on) {
    curTab = on;
    var items = [['home', '#/', 'Главная', 'home'], ['book', '#/classes', 'Уроки', 'lessons'], ['cal', '#/weeks', 'Расписание', 'weeks'], ['stat', '#/stats', 'Статистика', 'stats'], ['me', '#/me', 'Профиль', 'me']];
    var od = openTodos();
    tabs.innerHTML = items.map(function (t) {
      var ic = t[0] === 'me' ? kitty(30) : nav(t[0]);
      var badge = t[0] === 'me' && od ? '<b class="tb">' + od + '</b>' : '';
      return '<a href="' + t[1] + '" class="' + (on === t[3] ? 'on' : '') + '"><span class="ti">' + ic + badge + '</span><span>' + t[2] + '</span></a>';
    }).join('');
  }
  function page(title, back, tab) { NM = noteMap(); header(title, back); setTabs(tab); window.scrollTo(0, 0); }

  function lessonRow(c, n, i, showPill, cur) {
    var ch = isChem(c), m = NM[c + '/' + n];
    var left = showPill
      ? '<span class="pill">' + (i % 2 ? bow(26, ch ? MINTBOW : RED) : kitty(30, ch ? MINTBOW : RED)) + esc(C[c].name) + '</span>'
      : '<span class="num">' + n + '</span>';
    var badge = m ? '<span class="nb' + (m.todo ? ' todo' : '') + '" title="Заметки">' + PEN + m.n + '</span>' : '';
    return '<a class="row' + (ch ? ' chem' : '') + (cur ? ' cur' : '') + '" href="#/l/' + c + '/' + n + '">' + left +
      '<span class="txt">' + (showPill ? 'Урок ' + n + '. ' : '') + esc(titleOf(c, n)) + '<small>' + esc(dayLabel(c, n)) + '</small></span>' +
      '<span class="end">' + badge + chev() + '</span></a>';
  }
  function classGrid() {
    var h = '<div class="grid">';
    COURSES.forEach(function (c) {
      var ch = c.subj === 'Химия';
      h += '<a class="cls' + (ch ? ' chem' : '') + '" href="#/c/' + c.id + '"><span class="ic">' + (ch ? flask(22) : atom(22)) + '</span>' +
        '<span class="t"><b>' + c.grade + ' кл.</b><span>' + c.subj + '</span></span><span class="chev">' + chev() + '</span></a>';
    });
    return h + '</div>';
  }

  // ---------- страницы ----------
  var viewWeek = null;

  // Ближайший учебный день с уроками (сегодня или позже) — по дням из Профиля.
  function todayCard(now) {
    if (!hasDays()) {
      return '<a class="hint" href="#/me/days">' + kitty(40) + '<span><b>Привяжите уроки к дням недели</b>Отметьте в Профиле, в какие дни идут уроки, — и здесь появится план на сегодня.</span>' + chev(BERRY) + '</a>';
    }
    var t = today(), list = [];
    for (var w = now.w; w <= now.w + 2 && w < WEEKS.length; w++) {
      COURSES.forEach(function (c) {
        lessonsOfWeek(c.id, w).forEach(function (n) { var dt = lessonDate(c.id, n); if (dt && dt >= t) list.push({ c: c.id, n: n, dt: dt }); });
      });
    }
    if (!list.length) return '';
    var first = list.reduce(function (a, b) { return b.dt < a.dt ? b : a; }).dt;
    var day = list.filter(function (x) { return same(x.dt, first); });
    var label = same(first, t) ? 'Сегодня' : same(first, addDays(t, 1)) ? 'Завтра' : 'Ближайшие уроки';
    var h = '<section class="card todaycard"><div class="ch">' + kitty(40) + '<h2>' + label + '</h2><span class="dpill">' + DAYN[first.getDay()] + ', ' + dm(first) + '</span></div><div class="rows">';
    day.forEach(function (x, i) { h += lessonRow(x.c, x.n, i, true); });
    return h + '</div></section>';
  }
  function prepCard(w) {
    var inWeek = {};
    COURSES.forEach(function (c) { lessonsOfWeek(c.id, w).forEach(function (n) { inWeek[c.id + '/' + n] = 1; }); });
    var list = sortNotes(notes().filter(function (x) { return x.k === 'todo' && !x.done && (!x.n || inWeek[x.c + '/' + x.n]); }));
    if (!list.length) return '';
    return '<section class="card prepcard"><div class="ch">' + bow(34) + '<h2>Подготовить</h2><a class="more" href="#/me">все заметки</a></div>' +
      list.map(prepItem).join('') + '</section>';
  }

  function home() {
    var now = nowWeek();
    if (viewWeek === null) viewWeek = now.w;
    var w = viewWeek;
    page('', '', 'home');
    var h = '<p class="dateline">' + heart(11) + ' Сегодня ' + longDate(today()) + ' ' + heart(11) + '</p><div class="cols"><div class="col">';
    h += '<div class="week"><button class="round" id="wp" aria-label="Прошлая неделя">' + arrow(true) + '</button>' +
      '<a class="cal" href="#/weeks" aria-label="Все недели">' + calendar(30) + '</a>' +
      '<div class="mid"><b>Неделя ' + (w + 1) + '</b><span>' + range(w).replace('–', ' – ') + '</span>' + (w === now.w && !now.before ? '<em>текущая</em>' : '') + '</div>' +
      '<button class="round" id="wn" aria-label="Следующая неделя">' + arrow(false) + '</button></div>';
    if (w === now.w && now.before && w > 0) h += '<p class="note">Сейчас каникулы ♡ Показана следующая учебная неделя.</p>';
    if (w === now.w && now.before && w === 0) h += '<p class="note">Учебный год ещё не начался.</p>';
    if (now.after && w === now.w) h += '<p class="note">Учебный год закончился ♡ Хорошего лета!</p>';
    if (w !== now.w) h += '<button class="today" id="today">Вернуться к текущей неделе</button>';
    if (w === now.w) h += todayCard(now);
    h += prepCard(w);
    h += '</div><div class="col">';
    h += '<section class="card"><div class="ch">' + bow(34) + '<h2>' + (w === now.w ? 'Уроки этой недели' : 'Уроки недели') + '</h2>' +
      '<span class="cheer">Ты можешь! ' + heart(16) + '</span></div><div class="rows">';
    var i = 0;
    COURSES.forEach(function (c) { lessonsOfWeek(c.id, w).forEach(function (n) { h += lessonRow(c.id, n, i++, true); }); });
    h += '</div></section>';
    h += '<section class="card"><div class="ch">' + heart(20) + '<h2>Все уроки по классам</h2></div>' + classGrid() +
      '<div class="cheerline">' + kitty(48) + '<span class="bubble">Всё получится! ' + heart(12) + '</span>' + bow(40) + '</div></section></div></div>';
    app.innerHTML = h;
    document.getElementById('wp').onclick = function () { if (viewWeek > 0) { viewWeek--; home(); } };
    document.getElementById('wn').onclick = function () { if (viewWeek < WEEKS.length - 1) { viewWeek++; home(); } };
    var t = document.getElementById('today'); if (t) t.onclick = function () { viewWeek = now.w; home(); };
  }

  function classes() {
    page('Все уроки', '#/', 'lessons');
    app.innerHTML = '<section class="card"><div class="ch">' + bow(34) + '<h2>Выберите класс</h2></div>' + classGrid() + '</section>';
  }

  function course(c) {
    page(C[c].name + ' класс', '#/classes', 'lessons');
    app.innerHTML = '<p class="empty">Загрузка…</p>';
    var cw = nowWeek().w;
    load(c).then(function (j) {
      var h = '<div class="cgrid">';
      j.sections.forEach(function (s) {
        h += '<section class="card secblock"><div class="sec">' + esc(s.title) + '</div><div class="rows">';
        s.lessons.forEach(function (l) { h += lessonRow(c, l.n, 0, false, weekOf(c, l.n) === cw); });
        h += '</div></section>';
      });
      app.innerHTML = h + '</div>';
      var cur = app.querySelector('.row.cur');
      if (cur) cur.scrollIntoView({ block: 'center' });
    }).catch(fail);
  }

  function lesson(c, n) {
    page(C[c].name + ' · Урок ' + n, '#/c/' + c, 'lessons');
    app.innerHTML = '<p class="empty">Загрузка…</p>';
    load(c).then(function (j) {
      var L, sec;
      j.sections.forEach(function (s) { s.lessons.forEach(function (l) { if (l.n === n) { L = l; sec = s; } }); });
      if (!L) { app.innerHTML = '<p class="empty">Урок не найден</p>'; return; }
      var mine = sortNotes(notes().filter(function (x) { return x.c === c && x.n === n; }));
      var todo = mine.filter(function (x) { return x.k === 'todo' && !x.done; });
      var nb = '<button data-new data-c="' + c + '" data-n="' + n + '" data-k="note">' + heart(12) + ' Заметка</button>' +
        '<button data-new data-c="' + c + '" data-n="' + n + '" data-k="todo">' + bow(18) + ' Подготовить</button>' +
        (n < C[c].count ? '<button data-new data-c="' + c + '" data-n="' + (n + 1) + '" data-k="todo">' + bow(18) + ' К уроку ' + (n + 1) + '</button>' : '');
      var h = '<div class="narrow' + (isChem(c) ? ' chem' : '') + '"><div class="tools"><button id="fm" aria-label="Мельче">A−</button><button id="fp" aria-label="Крупнее">A+</button></div>' +
        (todo.length ? '<div class="prep">' + bow(30) + '<div><b>Подготовить к этому уроку</b>' + todo.map(prepItem).join('') + '</div></div>' : '') +
        '<article class="lesson"><p class="meta">' + esc(C[c].name) + ' класс · ' + esc(sec.title) + '<br>' + esc(dayLabel(c, n)) + '</p>' +
        '<h3>Урок ' + n + '. ' + esc(L.t) + '</h3>' + L.h + '</article>' +
        '<section class="card lnotes"><div class="ch">' + kitty(36) + '<h2>Заметки к уроку</h2></div>' +
        (mine.length ? '<div class="ngrid">' + mine.map(noteCard).join('') + '</div>' : '<p class="empty sm">Здесь можно записать, что получилось, что не успели и что подготовить ♡</p>') +
        '<div class="qadd">' + nb + '</div></section>' +
        '<div class="pager">' +
        '<button id="pv"' + (n > 1 ? '' : ' disabled') + '><small>‹ Назад</small>' + (n > 1 ? 'Урок ' + (n - 1) : '') + '</button>' +
        '<button class="n" id="nx"' + (n < C[c].count ? '' : ' disabled') + '><small>Вперёд ›</small>' + (n < C[c].count ? 'Урок ' + (n + 1) : '') + '</button></div></div>';
      app.innerHTML = h;
      document.getElementById('pv').onclick = function () { location.replace('#/l/' + c + '/' + (n - 1)); };
      document.getElementById('nx').onclick = function () { location.replace('#/l/' + c + '/' + (n + 1)); };
      document.getElementById('fm').onclick = function () { font(-1); };
      document.getElementById('fp').onclick = function () { font(1); };
    }).catch(fail);
  }

  function weeks() {
    page('Расписание', '#/', 'weeks');
    var cw = nowWeek().w, h = '<section class="card"><div class="ch">' + calendar(28) + '<h2>Учебные недели</h2></div><div class="rows">';
    for (var w = 0; w < WEEKS.length; w++) {
      if (w > 0) {
        var prevEnd = d(WEEKS[w - 1][1]), start = d(WEEKS[w][0]);
        if ((start - prevEnd) / 864e5 > 3) h += '<div class="gap">каникулы ♡</div>';
      }
      h += '<a class="weekrow' + (w === cw ? ' cur' : '') + '" href="#/w/' + w + '"><b>Неделя ' + (w + 1) + '</b><span>' + range(w) + '</span>' + (w === cw ? '<em>сейчас</em>' : '') + chev(BERRY) + '</a>';
    }
    app.innerHTML = h + '</div></section>';
    var cur = app.querySelector('.weekrow.cur'); if (cur) cur.scrollIntoView({ block: 'center' });
  }

  function stats() {
    page('Статистика', '#/', 'stats');
    var now = nowWeek(), done = now.before ? now.w : now.w + 1;
    var h = '<section class="card"><div class="ch">' + bow(34) + '<h2>Сколько уроков пройдено</h2></div>' +
      '<p class="big">По расписанию на сегодня (считая текущую неделю):</p>';
    var all = 0, allDone = 0;
    COURSES.forEach(function (c) {
      var k = Math.min(c.count, done * c.perWeek); all += c.count; allDone += k;
      h += '<div class="stat' + (c.subj === 'Химия' ? ' chem' : '') + '"><span class="lbl">' + c.name + '</span><span class="bar"><i style="width:' + Math.round(100 * k / c.count) + '%"></i></span><span class="v">' + k + ' из ' + c.count + '</span></div>';
    });
    h += '<p class="big">Всего: <b>' + allDone + ' из ' + all + '</b> уроков. Учебная неделя ' + Math.min(done || 1, WEEKS.length) + ' из ' + WEEKS.length + '.</p>' +
      '<div class="cheerline">' + kitty(48) + '<span class="bubble">Ты молодец! ' + heart(12) + '</span>' + bow(40) + '</div></section>';
    app.innerHTML = h;
  }

  var PHOTOS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (n) { return 'img/me-' + n + '.jpg'; });
  // Полноэкранный просмотр фото: стрелки, свайп, клавиши ← →, Esc.
  function openPhoto(i) {
    var n = PHOTOS.length;
    sheet.innerHTML = '<div class="lb" role="dialog" aria-label="Фото"><img id="lbimg" alt="">' +
      '<button class="lbx" data-close aria-label="Закрыть">×</button><span class="lbc" id="lbc"></span>' +
      '<button class="lbn p" data-step="-1" aria-label="Назад">' + arrow(true) + '</button><button class="lbn n" data-step="1" aria-label="Вперёд">' + arrow(false) + '</button></div>';
    sheet.classList.add('open'); document.body.classList.add('noscroll');
    var img = document.getElementById('lbimg'), cnt = document.getElementById('lbc'), lb = sheet.querySelector('.lb');
    function show(k) { i = (k + n) % n; img.src = PHOTOS[i]; cnt.textContent = (i + 1) + ' / ' + n; new Image().src = PHOTOS[(i + 1) % n]; }
    lb.step = function (d) { show(i + d); };
    sheet.querySelectorAll('[data-step]').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); show(i + +b.getAttribute('data-step')); }; });
    sheet.querySelector('[data-close]').onclick = closeSheet;
    lb.onclick = function (e) { if (e.target === lb) closeSheet(); };
    var x0 = null, y0 = 0;
    lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(i + (dx < 0 ? 1 : -1));
      else if (dy > 80) closeSheet();
    });
    show(i);
  }
  var noteFilter = 'all';
  function me(focus) {
    page('Профиль', '#/', 'me');
    var fs = parseInt(store('fs'), 10) || 18;
    var all = sortNotes(notes());
    var chips = [['all', 'Все'], ['todo', 'Подготовить']].concat(COURSES.map(function (c) { return [c.id, c.name]; })).concat([['gen', 'Общее']]);
    var list = all.filter(function (x) {
      if (noteFilter === 'all') return true;
      if (noteFilter === 'todo') return x.k === 'todo' && !x.done;
      if (noteFilter === 'gen') return !x.c;
      return x.c === noteFilter;
    });
    var h = '<section class="card"><div class="ch">' + heart(22) + '<h2>Фото</h2><span class="gcount">' + PHOTOS.length + ' фото</span>' +
      '<button class="gnav" data-gal="-1" aria-label="Назад">' + arrow(true) + '</button><button class="gnav" data-gal="1" aria-label="Вперёд">' + arrow(false) + '</button></div>' +
      '<div class="gal" id="gal">' + PHOTOS.map(function (s, i) { return '<button data-photo="' + i + '" aria-label="Фото ' + (i + 1) + '"><img src="' + s + '" alt="" loading="lazy"></button>'; }).join('') + '</div></section>';
    h += '<section class="card"><div class="ch">' + kitty(42) + '<h2>Мои заметки</h2><button class="addbtn" data-new data-c="' + (C[noteFilter] ? noteFilter : '') + '" data-k="' + (noteFilter === 'todo' ? 'todo' : 'note') + '">+ Новая</button></div>' +
      '<div class="chips">' + chips.map(function (c) { return '<button data-filter="' + c[0] + '" class="' + (noteFilter === c[0] ? 'on' : '') + (isChem(c[0]) ? ' chem' : '') + '">' + c[1] + '</button>'; }).join('') + '</div>' +
      (list.length ? '<div class="ngrid">' + list.map(noteCard).join('') + '</div>' : '<p class="empty">Пока пусто. Нажмите «+ Новая» ♡</p>') + '</section>';
    h += '<div class="cols2"><section class="card" id="days"><div class="ch">' + calendar(28) + '<h2>Дни уроков</h2></div><p class="big muted">Отметьте, в какие дни недели идут уроки, — тогда на главной появится «Сегодня», а у уроков — точные даты.</p>';
    COURSES.forEach(function (c) {
      var ds = daysOf(c.id);
      h += '<div class="dayrow' + (c.subj === 'Химия' ? ' chem' : '') + '"><b>' + c.name + '</b><span class="dd">' +
        [1, 2, 3, 4, 5, 6].map(function (k) { return '<button data-day="' + c.id + ':' + k + '" class="' + (ds.indexOf(k) >= 0 ? 'on' : '') + '">' + DAYN[k] + '</button>'; }).join('') +
        '</span><small>' + ds.length + '/' + c.perWeek + '</small></div>';
    });
    h += '</section>';
    var th = store('theme') || 'auto';
    h += '<div><section class="card"><div class="ch">' + bow(34) + '<h2>Настройки</h2></div>' +
      '<div class="setrow"><span class="grow">Тема</span></div>' +
      '<div class="seg themes">' + [['auto', 'Как в системе'], ['light', '☀ Светлая'], ['dark', '☾ Тёмная']].map(function (t) { return '<button data-theme-set="' + t[0] + '" class="' + (th === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="setrow"><span class="grow">Размер текста урока: <span id="fsv">' + fs + '</span></span><button id="fm">A−</button><button id="fp">A+</button></div></section>';
    h += '<section class="card" id="sync"><div class="ch">' + heart(20) + '<h2>Синхронизация</h2></div>' + (ghTok()
      ? '<p class="big muted">Заметки и дни уроков сохраняются в вашем аккаунте GitHub и одинаковы на всех устройствах, где подключён ключ.</p>' +
        '<p class="syncst" id="syncst"></p><div class="setrow"><button id="snow" class="wide">Синхронизировать</button><button id="soff" class="wide">Отключить</button></div>'
      : '<p class="big muted">Сейчас заметки хранятся только на этом устройстве. Подключите GitHub — и они будут одинаковыми на телефоне и компьютере.</p>' +
        '<div class="big"><ol><li><a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=%D0%A3%D1%80%D0%BE%D0%BA%D0%B8" target="_blank" rel="noopener">Создайте ключ на GitHub</a>: срок — «No expiration», галочка только <b>gist</b>, внизу «Generate token».</li>' +
        '<li>Скопируйте ключ (начинается с ghp_) и вставьте сюда. На каждом устройстве — один раз.</li></ol></div>' +
        '<div class="setrow"><input id="stok" class="search" type="password" autocomplete="off" placeholder="ghp_…" aria-label="Ключ GitHub"><button id="son">Подключить</button></div>') + '</section>';
    h += '<section class="card"><div class="ch">' + heart(20) + '<h2>Копия заметок</h2></div><p class="big muted">Файл-копия заметок и дней уроков — на всякий случай или чтобы перенести их без GitHub.</p>' +
      '<div class="setrow"><button id="exp" class="wide">Сохранить копию</button><label class="wide filebtn">Загрузить копию<input type="file" id="imp" accept=".json,application/json" hidden></label></div></section>';
    h += '<section class="card"><div class="ch">' + heart(20) + '<h2>Значок на экране «Домой»</h2></div><div class="big"><ol>' +
      '<li>Откройте этот сайт в Safari.</li><li>Нажмите «Поделиться» (квадрат со стрелкой вверх).</li><li>Выберите «На экран «Домой»» и нажмите «Добавить».</li></ol>' +
      'Сайт будет открываться как приложение, даже без интернета.</div></section>' +
      '<section class="card"><div class="ch">' + kitty(36) + '<h2>О сайте</h2></div><p class="big">Поурочные планы по КТП КАО 2026/27: физика 7–9 и химия 7–9 классов, ' + INDEX.length + ' уроков с заданиями и ответами.</p></section></div></div>';
    app.innerHTML = h;
    var gal = document.getElementById('gal');
    app.querySelectorAll('[data-gal]').forEach(function (b) {
      b.onclick = function () { gal.scrollBy({ left: +b.getAttribute('data-gal') * gal.clientWidth * 0.9, behavior: 'smooth' }); };
    });
    gal.querySelectorAll('[data-photo]').forEach(function (b) { b.onclick = function () { openPhoto(+b.getAttribute('data-photo')); }; });
    app.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.onclick = function () { var t = b.getAttribute('data-theme-set'); store('theme', t); applyTheme(); var y = window.scrollY; me(); window.scrollTo(0, y); };
    });
    app.querySelectorAll('[data-filter]').forEach(function (b) { b.onclick = function () { noteFilter = b.getAttribute('data-filter'); me(); }; });
    app.querySelectorAll('[data-day]').forEach(function (b) {
      b.onclick = function () {
        var p = b.getAttribute('data-day').split(':'), c = p[0], k = +p[1];
        var u = userDays(), ds = daysOf(c).slice(), i = ds.indexOf(k);
        if (i >= 0) ds.splice(i, 1);
        else if (ds.length >= C[c].perWeek) { toast(C[c].name + ': ' + C[c].perWeek + ' ' + (C[c].perWeek === 1 ? 'урок' : 'урока') + ' в неделю — сначала снимите другой день'); return; }
        else ds.push(k);
        ds.sort(); u[c] = ds; store('days', JSON.stringify(u)); store('daysU', String(Date.now())); syncSoon();
        var y = window.scrollY; me(); window.scrollTo(0, y);
      };
    });
    paintSync();
    var son = document.getElementById('son');
    if (son) son.onclick = function () {
      var t = document.getElementById('stok').value.trim();
      if (!/^(ghp_|github_pat_)\w{20,}$/.test(t)) { toast('Это не похоже на ключ GitHub (ghp_…)'); return; }
      store('ghtok', t); store('gistid', ''); syncErr = ''; me('sync');
      syncNow().then(function () { toast(syncErr ? 'Не получилось: ' + syncErr : 'Подключено ♡'); });
    };
    var snow = document.getElementById('snow'); if (snow) snow.onclick = function () { syncNow(); };
    var soff = document.getElementById('soff');
    if (soff) soff.onclick = function () {
      if (!confirm('Отключить синхронизацию на этом устройстве? Заметки останутся и здесь, и в GitHub.')) return;
      ['ghtok', 'gistid', 'syncAt'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
      syncErr = ''; me('sync');
    };
    document.getElementById('fm').onclick = function () { font(-1); document.getElementById('fsv').textContent = store('fs'); };
    document.getElementById('fp').onclick = function () { font(1); document.getElementById('fsv').textContent = store('fs'); };
    document.getElementById('exp').onclick = function () {
      var blob = new Blob([JSON.stringify({ v: 1, notes: notes(), days: userDays() }, null, 1)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      var t = today(); a.download = 'uroki-zametki-' + t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
    };
    document.getElementById('imp').onchange = function (e) {
      var f = e.target.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var j = JSON.parse(r.result), have = {}, a = notes(), k = 0;
          a.forEach(function (x) { have[x.id] = 1; });
          (j.notes || []).forEach(function (x) { if (x && x.id && x.text && !have[x.id]) { a.push(x); k++; } });
          saveNotes(a);
          if (j.days && typeof j.days === 'object') { store('days', JSON.stringify(j.days)); store('daysU', String(Date.now())); }
          toast('Загружено заметок: ' + k); me(); syncSoon();
        } catch (err) { toast('Не получилось прочитать файл'); }
      };
      r.readAsText(f);
    };
    if (focus) { var el = document.getElementById(focus); if (el) el.scrollIntoView({ block: 'start' }); }
  }

  // Тема: auto — как в системе; light / dark — выбрано вручную в Профиле.
  var darkMq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() {
    var t = store('theme') || 'auto', root = document.documentElement;
    if (t === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', t);
    var dark = t === 'dark' || (t === 'auto' && darkMq && darkMq.matches);
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', dark ? '#1f1720' : '#ffe6ef');
  }
  if (darkMq && darkMq.addEventListener) darkMq.addEventListener('change', applyTheme);
  applyTheme();

  function font(delta) {
    var v = parseInt(store('fs'), 10) || 18;
    v = Math.max(14, Math.min(28, v + delta * 2));
    store('fs', String(v));
    document.documentElement.style.setProperty('--fs', v + 'px');
  }

  function norm(s) { return s.toLowerCase().replace(/ё/g, 'е'); }
  function search(q) {
    page('Поиск', '#/', 'lessons');
    app.innerHTML = '<input class="search" id="q" type="search" placeholder="Тема урока, например «давление»" autocomplete="off" value="' + esc(q) + '"><div id="res"></div>';
    var inp = document.getElementById('q'), res = document.getElementById('res');
    function run() {
      var v = norm(inp.value.trim());
      history.replaceState(null, '', '#/s/' + encodeURIComponent(inp.value));
      if (v.length < 2) { res.innerHTML = '<p class="empty">Введите хотя бы 2 буквы ♡</p>'; return; }
      var words = v.split(/\s+/), h = '', k = 0;
      INDEX.forEach(function (e) {
        var hay = norm(e[2] + ' ' + e[3] + ' ' + C[e[0]].name);
        if (words.every(function (w) { return hay.indexOf(w) >= 0; })) { h += lessonRow(e[0], e[1], k, true); k++; }
      });
      var nl = notes().filter(function (x) { var hay = norm(x.text); return words.every(function (w) { return hay.indexOf(w) >= 0; }); });
      res.innerHTML = (k ? '<section class="card"><div class="ch">' + heart(18) + '<h2>Уроки: ' + k + '</h2></div><div class="rows">' + h + '</div></section>' : '') +
        (nl.length ? '<section class="card"><div class="ch">' + kitty(34) + '<h2>Заметки: ' + nl.length + '</h2></div><div class="ngrid">' + sortNotes(nl).map(noteCard).join('') + '</div></section>' : '') ||
        '<p class="empty">Ничего не найдено</p>';
    }
    inp.oninput = run; run();
    if (!q) inp.focus();
  }

  function fail() { app.innerHTML = '<p class="empty">Не удалось загрузить. Проверьте интернет и обновите страницу.</p>'; }

  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    if (p[0] === 'c' && C[p[1]]) return course(p[1]);
    if (p[0] === 'l' && C[p[1]]) return lesson(p[1], parseInt(p[2], 10) || 1);
    if (p[0] === 's') return search(decodeURIComponent(p.slice(1).join('/') || ''));
    if (p[0] === 'classes') return classes();
    if (p[0] === 'weeks') return weeks();
    if (p[0] === 'w') { viewWeek = Math.max(0, Math.min(WEEKS.length - 1, parseInt(p[1], 10) || 0)); location.replace('#/'); return; }
    if (p[0] === 'stats') return stats();
    if (p[0] === 'me') return me(p[1]);
    home();
  }

  // Общие обработчики: новые заметки, редактирование, галочки, закрытие окна.
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-close]');
    if (el) { closeSheet(); return; }
    el = e.target.closest('[data-new]');
    if (el) { openEditor({ c: el.getAttribute('data-c') || '', n: +el.getAttribute('data-n') || 0, k: el.getAttribute('data-k') || 'note' }); return; }
    if (e.target.closest('input,label,a,button')) return;
    el = e.target.closest('[data-edit]');
    if (el) { var x = findNote(el.getAttribute('data-edit')); if (x) openEditor(x); }
  });
  document.addEventListener('change', function (e) {
    var id = e.target.getAttribute && e.target.getAttribute('data-done');
    if (!id) return;
    setDone(id, e.target.checked);
    var card = e.target.closest('.nc,.pi'); if (card) card.classList.toggle('done', e.target.checked);
    setTabs(curTab);
  });
  document.addEventListener('keydown', function (e) {
    if (!sheet.classList.contains('open')) return;
    if (e.key === 'Escape') closeSheet();
    var lb = sheet.querySelector('.lb');
    if (lb && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) lb.step(e.key === 'ArrowLeft' ? -1 : 1);
  });

  // Неделя и «Сегодня» сами обновляются, когда наступает новый день (даже если сайт не закрывали).
  var dayKey = today().getTime();
  function tick() {
    var k = today().getTime();
    if (k !== dayKey) { dayKey = k; viewWeek = null; if (!sheet.classList.contains('open')) route(); }
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
  window.addEventListener('focus', tick);
  setInterval(tick, 60000);

  window.addEventListener('hashchange', function () { closeSheet(); route(); });
  var fs = parseInt(store('fs'), 10); if (fs) document.documentElement.style.setProperty('--fs', fs + 'px');
  route();
  syncNow();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') syncNow(); });
  window.addEventListener('online', function () { syncNow(); });
  if (!window.ALLDATA && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
})();
