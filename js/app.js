/* Khung trang: điều hướng, các trang chính, màn kết quả */
const $ = s => document.querySelector(s);
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  say:svg('<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),
  x:svg('<path d="M6 6l12 12M18 6L6 18"/>'), check:svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  mic:svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  home:svg('<path d="M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/>'), lessons:svg('<path d="M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.600 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"/>'),
  games:svg('<path d="M4 7h10v10H4zM14 10h6v10H10v-3"/>'), words:svg('<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 3v18M12 8h4M12 12h4"/>'), progress:svg('<path d="M5 20v-6M12 20V9M19 20V4"/>')};
const NAV = [['home', 'Hôm nay'], ['lessons', 'Bài học'], ['games', 'Trò chơi'], ['words', 'Sổ từ'], ['progress', 'Tiến bộ']];
const sayBtn = t => canListen() ? `<button class="say" data-say="${esc(t)}" aria-label="Nghe">${ICON.say}</button>` : '';
const listenBtns = t => `<div class="listen"><button class="say large" data-say="${esc(t)}" aria-label="Nghe">${ICON.say}</button><button class="link" data-say="${esc(t)}" data-slow="1">Nghe chậm</button></div>`;

/* Dọn dẹp hẹn giờ, vòng lặp khi rời màn hình */
let cleanups = [], onKey = null, leaveAsk = null;
function stopAll() { cleanups.forEach(f => f()); cleanups = []; onKey = null; hush(); }
const later = (f, ms) => { const t = setTimeout(f, ms); cleanups.push(() => clearTimeout(t)); return t; };
const loop = f => { let id, on = true; const tick = t => { if (!on) return; f(t); id = requestAnimationFrame(tick); }; id = requestAnimationFrame(tick); cleanups.push(() => { on = false; cancelAnimationFrame(id); }); };

function ask(title, text, yes, no = 'Ở lại') {
  return new Promise(res => {
    const d = $('#dlg'); d.innerHTML = `<h2>${title}</h2><p>${text}</p><div><button class="btn ghost" value="0">${no}</button><button class="btn" value="1">${yes}</button></div>`;
    d.returnValue = ''; d.showModal();
    d.querySelectorAll('button').forEach(b => b.onclick = () => d.close(b.value));
    d.onclose = () => res(d.returnValue === '1');
  });
}

/* Màn tập trung: ẩn menu, chỉ còn bài đang làm */
function focusMode(title, back, dirty) {
  stopAll(); document.body.className = 'focus'; document.title = title + ' | Ô Ly';
  $('#app').innerHTML = `<div class="top"><button class="icon" id="quit" aria-label="Thoát">${ICON.x}</button><div class="bar" role="progressbar" aria-label="Tiến độ" aria-valuemin="0" aria-valuemax="100"><i></i></div><span>${esc(title)}</span></div><div id="stage"></div><div id="foot" class="foot" aria-live="polite"></div>`;
  $('#quit').onclick = async () => { if (!dirty || !dirty() || await ask('Dừng giữa chừng?', 'Phần đang làm dở sẽ không được lưu.', 'Thoát')) location.hash = back; };
}
const setBar = p => { const b = $('.top .bar'); if (b) { b.firstChild.style.width = p * 100 + '%'; b.setAttribute('aria-valuenow', Math.round(p * 100)); } };

const DOW = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const monday = (off = 0) => { const d = new Date(), w = (d.getDay() + 6) % 7; return dayStr(-w + off * 7); };
const cellClass = d => { const p = S.log[d] || 0; return [p >= S.goal ? 'full' : p ? 'part' : S.rest.includes(d) ? 'rest' : '', d === dayStr() ? 'today' : '', d > dayStr() ? 'next' : ''].join(' '); };
const weekStrip = fresh => `<div class="week">${DOW.map((n, i) => { const d = addDays(monday(), i); return `<div><i class="cell ${cellClass(d)} ${fresh && d === dayStr() ? 'fresh' : ''}"></i><span>${n}</span></div>`; }).join('')}</div>`;

function finish(r) {
  stopAll(); setBar(1); tone('end'); window.scrollTo(0, 0);
  const n = streak(), left = S.goal - todayPts(), back = r.back || 'home';
  const line = r.got.goal ? 'Đủ mục tiêu hôm nay, ô của bạn đã kín mực.' : left > 0 ? `Còn ${left} điểm nữa là kín ô hôm nay.` : 'Ô hôm nay đã kín, phần này là học thêm.';
  $('#stage').innerHTML = `<div class="done"><h1>${r.title}</h1>${r.big ? `<p class="big">${r.big}</p>` : ''}<p>${r.facts.filter(Boolean).join(' ')}</p>
    ${weekStrip(r.got.first || r.got.goal)}<p><b>+${r.pts} điểm.</b> ${line} ${n > 1 ? `Bạn đang học ${n} ngày liên tiếp.` : ''}</p>
    ${r.missed.length ? `<h2>Xem lại những từ này</h2><ul class="wl">${r.missed.map(w => `<li>${sayBtn(w.en)}<b>${esc(w.en)}</b><span>${esc(w.vi)}</span></li>`).join('')}</ul>` : ''}</div>`;
  $('#foot').className = 'foot';
  const again = `<button class="btn ${r.againFirst ? '' : 'ghost'}" id="again">${r.againLabel || 'Học lại bài này'}</button>`;
  $('#foot').innerHTML = `<a class="link" href="#${back}">${back === 'home' ? 'Về trang hôm nay' : 'Về trang trò chơi'}</a><div class="pairbtn">${r.next ? `${again}<a class="btn" id="go" href="#${r.next.hash}">${r.next.label}</a>` : again}</div>`;
  $('#again').onclick = r.again; (($('#go')) || $('#again')).focus({preventScroll:true});
}

/* ---------- Các trang ---------- */
const V = {};
V.start = () => {
  let lv = S.level || 'A1', goal = S.goal;
  $('#app').innerHTML = `<section class="oly hero"><div class="wrap start"><form id="f"><h1><span>Mỗi ngày học tiếng Anh,</span> <span>tô kín một ô vở.</span></h1>
    <p>Bài học khoảng năm phút, trò chơi để nhớ lâu, và một cuốn sổ tự nhắc bạn ôn đúng từ sắp quên.</p>
    <label for="nm">Bạn tên gì?</label><input id="nm" maxlength="24" autocomplete="given-name" placeholder="Tên hoặc biệt danh" value="${esc(S.name)}">
    <fieldset><legend>Tiếng Anh của bạn đang ở đâu?</legend><div class="choice">${[['A1', 'Mới bắt đầu', 'Biết vài từ, chưa nói thành câu'], ['A2', 'Cơ bản', 'Nói được chuyện quen thuộc'], ['B1', 'Trung cấp', 'Trò chuyện được, muốn tự nhiên hơn']].map(([k, a, b]) => `<label><input type="radio" name="lv" value="${k}" ${k === lv ? 'checked' : ''}><span><b>${a}</b>${b}</span></label>`).join('')}</div></fieldset>
    <fieldset><legend>Mỗi ngày bạn muốn học bao nhiêu?</legend><div class="choice">${GOALS.map(([k, a, b]) => `<label><input type="radio" name="goal" value="${k}" ${k === goal ? 'checked' : ''}><span><b>${a}</b>${b}</span></label>`).join('')}</div></fieldset>
    <button class="btn huge">Vào học bài đầu tiên</button><p class="sub">Không cần tài khoản. Tiến độ lưu ngay trên máy này. <a href="#progress">Đã học trên máy khác?</a></p></form></div></section>`;
  $('#f').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); Object.assign(S, {name:$('#nm').value.trim(), level:f.get('lv'), goal:+f.get('goal'), setT:Date.now()}); save();
    const n = nextLesson(); location.hash = `lesson-${n.u}-${n.k}`; };
};
const GOALS = [[15, 'Nhẹ nhàng', 'Khoảng 5 phút'], [30, 'Đều đặn', 'Khoảng 10 phút'], [60, 'Nghiêm túc', 'Khoảng 20 phút']];

function calendar() {
  const first = studyDays()[0] || dayStr(), WEEKS = 16;
  let from = monday(-(WEEKS - 1)); if (first > from) { const d = parseDay(first); from = addDays(first, -((d.getDay() + 6) % 7)); }
  let cells = '', months = '', prev = '';
  for (let w = 0; w < WEEKS; w++) {
    const m = parseDay(addDays(from, w * 7 + 6)).getMonth() + 1; months += `<span>${m !== prev ? 'Th' + m : ''}</span>`; prev = m;
    for (let i = 0; i < 7; i++) { const d = addDays(from, w * 7 + i), p = S.log[d] || 0, [, mm, dd] = d.split('-'); cells += `<i class="cell ${cellClass(d)}" title="${+dd}/${+mm}${p ? `: ${p} điểm` : S.rest.includes(d) ? ': nghỉ phép' : ''}"></i>`; }
  }
  return `<div class="cal" role="img" aria-label="Lịch học: ${studyDays().length} ngày đã học, chuỗi hiện tại ${streak()} ngày"><div class="months">${months}</div><div class="days">${DOW.map(d => `<span>${d}</span>`).join('')}</div><div class="cells">${cells}</div></div>`;
}
V.home = () => {
  const n = nextLesson(), pts = todayPts(), st = streak(), due = dueWords().length, t = today(), hour = new Date().getHours();
  const hi = hour < 11 ? 'Chào buổi sáng' : hour < 14 ? 'Chào buổi trưa' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  const fresh = !studyDays().length, u = n && UNITS[n.u];
  const status = pts >= S.goal ? 'Ô hôm nay đã kín mực. Hẹn bạn ngày mai.' : pts ? `Còn ${S.goal - pts} điểm nữa là kín ô hôm nay.` : st > 0 ? `Học một bài để giữ chuỗi ${st} ngày.` : fresh ? 'Ô đầu tiên của bạn đang chờ được tô.' : 'Hôm nay viết tiếp nhé, những ô cũ vẫn còn nguyên.';
  const lvWords = WORDS.filter(w => UNITS[w.unit].level === S.level), wd = lvWords[dayNumber() * 7 % lvWords.length], pd = S.puzzle.d === dayStr() && (S.puzzle.g || []);
  const pzDone = pd && (pd.includes(dailyWord()[0]) || pd.length >= 6);
  const row = (done, name, text, hash, act) => `<li class="${done ? 'ok' : ''}"><i class="cell ${done ? 'full' : ''}">${done ? ICON.check : ''}</i><div><b>${name}</b><p>${text}</p></div><a class="btn ghost" href="#${hash}">${act}</a></li>`;
  $('#app').innerHTML = `<section class="oly hero"><div class="wrap two"><div class="lead"><h1><span>${hi}${S.name ? ',' : ''}</span> <span>${esc(S.name)}</span></h1><p>${status}</p>
      ${n ? `<a class="btn huge" href="#lesson-${n.u}-${n.k}">${fresh ? 'Bắt đầu bài đầu tiên' : 'Học bài tiếp theo'}</a><p class="sub">${esc(u.title)}: ${LESSON_KINDS[n.k].toLowerCase()}, khoảng 5 phút</p>` : `<a class="btn huge" href="#review">Ôn từ</a><p class="sub">Bạn đã học hết ${UNITS.length} chủ đề.</p>`}</div>
      <div class="calbox"><p class="streak"><b>${st}</b> ngày liên tiếp</p>${calendar()}<p class="sub">${pts} / ${S.goal} điểm hôm nay. Còn ${restLeft()} ngày nghỉ phép, tự dùng khi bạn bận.</p><p id="syncwarn" class="warn" ${badSync() ? '' : 'hidden'}>Đồng bộ đang bị lỗi. <a href="#progress">Xem cách sửa</a></p></div></div></section>
    <section class="wrap"><h2>Việc hôm nay</h2><ul class="todo">
      ${row(t.lesson, 'Học một bài mới', n ? `${esc(u.title)}, ${LESSON_KINDS[n.k].toLowerCase()}` : 'Đã học hết, chọn bài để học lại', n ? `lesson-${n.u}-${n.k}` : 'lessons', 'Học')}
      ${row(t.review && !due, 'Ôn từ sắp quên', due ? `${due} từ đến hạn, khoảng ${Math.max(1, Math.round(due / 6))} phút` : myWords().length ? 'Không còn từ nào đến hạn' : 'Học bài đầu tiên để có từ mà ôn', myWords().length ? 'review' : 'words', due ? 'Ôn' : 'Mở')}
      ${row(pzDone, 'Giải ô chữ hôm nay', pzDone ? 'Đã giải, mai có từ mới' : pd && pd.length ? `Đang giải dở, còn ${6 - pd.length} lượt` : 'Một từ năm chữ cái, sáu lượt đoán', 'play-puzzle', pzDone ? 'Xem' : 'Chơi')}</ul></section>
    <section class="yellow"><div class="wrap wod"><div><p>Từ của ngày</p><h2>${esc(wd.en)} ${sayBtn(wd.en)}</h2><p class="ipa">${esc(wd.ipa)}</p></div><div><p class="vi">${esc(wd.vi)}</p><p class="sent">${esc(wd.ex)}</p><p>${esc(wd.exVi)}</p></div></div></section>`;
};

V.lessons = () => {
  const total = Object.keys(S.lessons).length, n = nextLesson();
  $('#app').innerHTML = `<section class="wrap"><h1>Bài học</h1><p class="intro">${UNITS.length} chủ đề, mỗi chủ đề 4 bài ngắn. Học theo thứ tự hoặc chọn chủ đề bạn cần. Bạn đã xong ${total} trên ${UNITS.length * 4} bài.</p>
    ${['A1', 'A2', 'B1'].map(l => `<h2 class="lv">${LEVEL_NAME[l]} <span>${l}</span></h2><ol class="units">${UNITS.filter(u => u.level === l).map(u => `<li><div><h3>${esc(u.title)}</h3><p>${u.words.slice(0, 5).map(w => esc(w.en)).join(', ')}…</p></div>
      <div class="ls">${LESSON_KINDS.map((k, i) => `<a href="#lesson-${u.id}-${i}" class="${isDone(u.id, i) ? 'ok' : ''} ${n && n.u === u.id && n.k === i ? 'now' : ''}"><i class="cell ${isDone(u.id, i) ? 'full' : ''}">${isDone(u.id, i) ? ICON.check : ''}</i>${k}</a>`).join('')}</div></li>`).join('')}</ol>`).join('')}</section>`;
};

const DEMO = {
  rain:'<div class="d-sky"><b style="left:8%;top:14%">cà phê</b><b style="left:52%;top:40%">thời tiết</b><b style="left:18%;top:62%">mưa</b></div>',
  match:'<div class="d-two"><b>bridge</b><b>hộ chiếu</b><b class="s">passport</b><b class="s">cây cầu</b></div>',
  flash:'<div class="d-fl"><b>cheap</b><span>đắt</span><em>Sai</em><em class="y">Đúng</em></div>',
  ears:'<div class="d-ear"><b>ship</b><i></i><b>sheep</b></div>',
  talk:'<div class="d-talk"><b class="y">Turn</b> <b class="y">right</b> <b class="y">at</b> <b class="n">the</b> <b class="y">corner</b></div>'};
V.games = () => {
  const done = S.puzzle.d === dayStr() && (S.puzzle.g || []).length;
  $('#app').innerHTML = `<section class="blue"><div class="wrap pzband"><div><h1>Ô chữ hôm nay</h1><p>${GAMES.puzzle.desc}</p><a class="btn inv huge" href="#play-puzzle">${done ? 'Mở lại ô chữ' : 'Giải ô chữ'}</a></div>
      <div class="d-pz" aria-hidden="true">${['plant', 'learn', 'dream'].map(w => `<div>${[...w].map((c, i) => `<i class="${scoreGuess(w, 'dream')[i]}">${c}</i>`).join('')}</div>`).join('')}</div></div></section>
    <section class="wrap"><h2>Chơi để nhớ từ</h2><p class="intro">Trò chơi dùng chính những từ trong sổ của bạn, nên chơi cũng là ôn.</p><div class="games">${['rain', 'match', 'flash', 'ears', 'talk'].map(id => { const g = GAMES[id]; return `<a href="#play-${id}" class="g-${id}"><div class="demo" aria-hidden="true">${DEMO[id]}</div><div class="gt"><h3>${g.name}</h3><p>${g.desc}</p><p class="sub">${g.skill}${S.best[id] ? `. Kỷ lục ${S.best[id]}${g.unit === '%' ? '' : ' '}${g.unit}` : ''}</p></div></a>`; }).join('')}</div></section>`;
};

V.words = () => {
  const mine = myWords(), due = dueWords().length, known = knownWords().length;
  $('#app').innerHTML = `<section class="wrap"><h1>Sổ từ</h1><div class="wtop"><p class="intro">${mine.length ? `Sổ có <b>${mine.length}</b> từ, <b>${known}</b> từ đã thuộc. Từ nào bạn nhớ tốt sẽ được hỏi thưa dần, từ hay quên sẽ gặp lại sớm.` : 'Sổ còn trống. Mỗi bài học thêm vào đây sáu từ và tự hẹn ngày ôn.'}</p>
      ${mine.length ? `<a class="btn" href="#review">${due ? `Ôn ${due} từ đến hạn` : 'Ôn thêm 12 từ'}</a>` : `<a class="btn" href="#lesson-${nextLesson().u}-${nextLesson().k}">Học bài đầu tiên</a>`}</div>
    <div class="find"><input id="q" type="search" placeholder="Tìm từ hoặc nghĩa" aria-label="Tìm từ hoặc nghĩa"><div class="seg" role="group" aria-label="Lọc">${[['mine', 'Trong sổ'], ['all', 'Tất cả']].map(([k, l]) => `<button data-f="${k}">${l}</button>`).join('')}</div></div><ul class="wl full" id="wl"></ul></section>`;
  let f = mine.length ? 'mine' : 'all'; const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase();
  const draw = () => {
    const q = flat($('#q').value.trim()), l = (f === 'mine' ? mine : WORDS).filter(w => !q || flat(w.en).includes(q) || flat(w.vi).includes(q));
    document.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    $('#wl').innerHTML = l.map(w => { const s = S.words[w.en], d = s && Math.round((parseDay(s.due) - parseDay(dayStr())) / 864e5);
      return `<li>${sayBtn(w.en)}<div><b>${esc(w.en)}</b> <span class="ipa">${esc(w.ipa)}</span><p>${esc(w.ex)}</p></div><span>${esc(w.vi)}</span><small>${s ? `<i class="lvl" role="img" aria-label="Mức nhớ ${Math.min(s.b, 5)} trên 5">${[1, 2, 3, 4, 5].map(n => `<i class="${s.b >= n ? 'on' : ''}"></i>`).join('')}</i>${d <= 0 ? 'Ôn hôm nay' : d === 1 ? 'Ôn ngày mai' : `Ôn sau ${d} ngày`}` : 'Chưa học'}</small></li>`; }).join('') || '<li class="none">Không tìm thấy từ nào.</li>';
  };
  $('#q').oninput = draw; document.querySelectorAll('.seg button').forEach(b => b.onclick = () => { f = b.dataset.f; draw(); }); draw();
};

V.progress = () => {
  const days = studyDays().length, best = bestStreak(), learnt = myWords().length, known = knownWords().length, ls = Object.keys(S.lessons).length;
  const wk = o => [0, 1, 2, 3, 4, 5, 6].map(i => S.log[addDays(monday(o), i)] || 0), now = wk(0), sum = a => a.reduce((x, y) => x + y, 0), top = Math.max(S.goal, ...now), a = sum(now), b = sum(wk(-1));
  const marks = [['Chuỗi 3 ngày', best, 3], ['Chuỗi 7 ngày', best, 7], ['Chuỗi 30 ngày', best, 30], ['Chuỗi 100 ngày', best, 100], ['50 từ trong sổ', learnt, 50], ['Đủ 180 từ', learnt, 180], ['Thuộc 50 từ', known, 50], ['Xong 20 bài', ls, 20], ['Xong cả 60 bài', ls, 60]];
  $('#app').innerHTML = `<section class="wrap"><h1>Tiến bộ</h1><dl class="nums">${[[days, 'ngày đã học'], [best, 'chuỗi dài nhất'], [learnt, 'từ trong sổ'], [ls, 'bài đã xong']].map(([n, t]) => `<div><dd>${n}</dd><dt>${t}</dt></div>`).join('')}</dl>
    <div class="two"><div><h2>Tuần này: ${a} điểm</h2><p class="sub">${b ? (a >= b ? `Hơn tuần trước ${a - b} điểm.` : `Tuần trước ${b} điểm, còn ${b - a} điểm để vượt.`) : 'Tuần sau sẽ có số để so sánh.'}</p>
      <div class="chart"><i class="goal" style="bottom:calc(28px + (100% - 52px) * ${S.goal / top})"><span>Mục tiêu ${S.goal}</span></i>${now.map((p, i) => `<div><small>${p || ''}</small><i style="height:calc((100% - 52px) * ${p / top})" class="${p >= S.goal ? 'full' : 'part'}"></i><span>${DOW[i]}</span></div>`).join('')}</div></div>
    <div><h2>Dấu mốc</h2><ul class="marks">${marks.map(([t, v, m]) => `<li class="${v >= m ? 'ok' : ''}"><i class="cell ${v >= m ? 'full' : ''}">${v >= m ? ICON.check : ''}</i>${t}<span>${v >= m ? 'Đạt rồi' : `${v} / ${m}`}</span></li>`).join('')}</ul></div></div></section>
    <section class="yellow"><div class="wrap" id="sync"></div></section>
    <section class="wrap sets"><h2>Cài đặt</h2><div class="two"><div><label for="s-name">Tên</label><input id="s-name" maxlength="24" value="${esc(S.name)}">
      <label for="s-level">Trình độ</label><select id="s-level">${Object.entries(LEVEL_NAME).map(([k, n]) => `<option value="${k}" ${k === S.level ? 'selected' : ''}>${n} (${k})</option>`).join('')}</select>
      <label for="s-goal">Mục tiêu mỗi ngày</label><select id="s-goal">${GOALS.map(([k, n, t]) => `<option value="${k}" ${k === S.goal ? 'selected' : ''}>${n}: ${k} điểm, ${t.toLowerCase()}</option>`).join('')}</select></div>
      <div><label for="s-rate">Tốc độ giọng đọc</label><select id="s-rate"><option value="1">Bình thường</option><option value="0.8" ${S.rate < 1 ? 'selected' : ''}>Chậm hơn một chút</option></select>
      <label class="tick"><input type="checkbox" id="s-sound" ${S.sound ? 'checked' : ''}> Âm báo đúng, sai</label>
      ${canListen() ? '' : '<p class="tip">Trình duyệt này chưa có giọng đọc tiếng Anh nên các bài nghe đang được ẩn. Hãy thử Chrome, Edge hoặc Safari.</p>'}
      <button class="link" id="wipe">Xóa toàn bộ tiến độ</button></div></div></section>`;
  const set = (id, key, get) => $(id).onchange = e => { S[key] = get(e.target); S.setT = Date.now(); save(); };
  set('#s-name', 'name', x => x.value.trim()); set('#s-level', 'level', x => x.value); set('#s-goal', 'goal', x => +x.value); set('#s-rate', 'rate', x => +x.value); set('#s-sound', 'sound', x => x.checked);
  syncPanel();
  $('#wipe').onclick = async () => { if (await ask('Xóa toàn bộ tiến độ?', `Chuỗi ngày, sổ từ và kỷ lục ${G ? 'trên mọi máy đã kết nối' : 'trên máy này'} sẽ mất và không lấy lại được.`, 'Xóa hết', 'Giữ lại')) { S = {...blank(), epoch:S.epoch + 1}; save(); location.hash = 'home'; route(); } };
};
/* ---- Đồng bộ ---- */
const SYNC_MSG = {
  format:'Mã này không giống mã của GitHub. Mã đúng bắt đầu bằng ghp_ hoặc github_pat_.', token:'GitHub không nhận mã này. Có thể mã đã hết hạn hoặc bị xóa, hãy tạo mã mới.',
  scope:'Mã này chưa có quyền gist. Hãy tạo lại và đánh dấu ô gist.', offline:'Không kết nối được GitHub. Tiến độ vẫn lưu trên máy, có mạng sẽ tự đồng bộ.', denied:'GitHub đang từ chối. Thử lại sau ít phút, nếu vẫn lỗi hãy tạo mã mới có quyền gist.', server:'GitHub đang gặp trục trặc, trang sẽ tự thử lại.', missing:'Không ghi được vào gist. Hãy tạo mã mới có quyền gist.'};
const syncText = () => Sync.state === 'ok' ? `Đã đồng bộ lúc ${new Date(Sync.at).toLocaleTimeString('vi', {hour:'2-digit', minute:'2-digit'})}.` : ['busy', 'idle'].includes(Sync.state) ? 'Đang đồng bộ…' : SYNC_MSG[Sync.state] || '';
function syncPanel() {
  const box = $('#sync'); if (!box) return;
  box.innerHTML = G ? `<div class="two"><div><h2>Đang đồng bộ các máy</h2><p>Tiến độ được lưu trong một gist riêng của tài khoản GitHub <b>${esc(G.user)}</b>. Bạn học ở máy nào, máy khác mở lên là có.</p><p id="syncmsg" aria-live="polite"><b>${syncText()}</b></p>
      <div class="acts"><button class="btn" id="now">Đồng bộ ngay</button><button class="btn ghost" id="off">Ngắt máy này</button></div></div>
      <div><h3>Thêm máy khác</h3><p>Hiện mã QR rồi quét bằng camera điện thoại. Mã này mở được các gist của bạn, đừng chụp gửi cho ai.</p><div class="acts"><button class="btn" id="qr">Hiện mã QR</button><button class="btn ghost" id="cp">Chép mã</button></div><div id="qrbox"></div><p id="cpmsg" aria-live="polite"></p></div></div>`
    : `<div class="two"><div><h2>Đồng bộ các máy</h2><p>Kết nối tài khoản GitHub một lần, sau đó chuỗi ngày và sổ từ tự đi theo bạn sang máy khác. Dữ liệu nằm trong một gist riêng của chính bạn.</p>
      <ol class="how"><li><a href="https://github.com/settings/tokens/new?scopes=gist&description=O%20Ly" target="_blank" rel="noopener">Mở trang tạo mã của GitHub</a>. Ô <b>gist</b> đã được đánh dấu sẵn.</li><li>Ở mục Expiration, chọn thời hạn bạn muốn, rồi bấm <b>Generate token</b> ở cuối trang.</li><li>Chép mã vừa hiện ra và dán vào đây.</li></ol></div>
      <form id="cn"><label for="tok">Mã GitHub</label><input id="tok" type="password" autocomplete="off" spellcheck="false" placeholder="ghp_…"><button class="btn" id="cnb">Kết nối</button><p id="syncmsg" aria-live="polite"></p><p>Mã chỉ lưu trong trình duyệt này. Hãy dùng trên máy của riêng bạn.</p></form></div>
      <details><summary>Không dùng GitHub? Chuyển bằng link</summary><div class="two"><div><p>Tạo một đường link chứa tiến độ rồi mở trên máy kia. Hai bên được gộp lại. Mỗi lần đổi máy cần tạo link mới.</p><button class="btn" id="mk">Tạo link tiến độ</button><p id="mkmsg" aria-live="polite"></p></div>
      <div><label for="paste">Hoặc dán link nhận được vào đây</label><textarea id="paste" rows="3" spellcheck="false"></textarea><button class="btn ghost" id="get">Gộp vào máy này</button><p id="getmsg" aria-live="polite"></p></div></div></details>`;
  if (G) {
    $('#now').onclick = () => syncNow();
    $('#off').onclick = async () => { if (await ask('Ngắt kết nối máy này?', 'Tiến độ vẫn còn trên máy và trong gist, chỉ là không tự đồng bộ nữa.', 'Ngắt kết nối', 'Giữ lại')) { disconnectGist(); syncPanel(); } };
    $('#cp').onclick = async () => { try { await navigator.clipboard.writeText(G.token); $('#cpmsg').textContent = 'Đã chép mã. Dán vào ô Mã GitHub trên máy kia.'; } catch { $('#cpmsg').textContent = 'Trình duyệt không cho chép. Hãy dùng mã QR.'; } };
    $('#qr').onclick = async () => {
      const q = $('#qrbox'); if (q.innerHTML) { q.innerHTML = ''; $('#qr').textContent = 'Hiện mã QR'; return; }
      try {
        if (!window.qrcode) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/qrcode.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
        const c = qrcode(0, 'M'); c.addData(location.href.split('#')[0] + '#pair-' + G.token); c.make();
        q.innerHTML = c.createSvgTag({cellSize:5, margin:20, scalable:true}); $('#qr').textContent = 'Ẩn mã QR';
      } catch { $('#cpmsg').textContent = 'Không tạo được mã QR, hãy dùng nút Chép mã.'; }
    };
    return;
  }
  $('#cn').onsubmit = e => { e.preventDefault(); pair($('#tok').value); };
  $('#mk').onclick = async () => {
    const url = location.href.split('#')[0] + '#sync-' + await packState();
    if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({title:'Tiến độ Ô Ly', url}); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(url); $('#mkmsg').textContent = 'Đã chép link. Gửi cho chính bạn qua Zalo hoặc email rồi mở trên máy kia.'; }
    catch { $('#mkmsg').innerHTML = `<label for="lnk">Chép đường link này</label><textarea id="lnk" rows="3" readonly>${esc(url)}</textarea>`; $('#lnk').select(); }
  };
  $('#get').onclick = () => receive($('#paste').value, () => $('#getmsg').textContent = 'Link này không đúng hoặc bị cắt mất một phần. Hãy chép lại cả link.');
}
async function pair(token) {
  const m = $('#syncmsg'), b = $('#cnb'); if (b) b.disabled = true; if (m) m.textContent = 'Đang kết nối…';
  try { await connectGist(token); if (location.hash === '#progress') { route(); $('#sync')?.scrollIntoView({block:'center'}); } }
  catch (e) { if (G) return syncPanel(); if ($('#cnb')) $('#cnb').disabled = false; if ($('#syncmsg')) $('#syncmsg').textContent = SYNC_MSG[e.code] || SYNC_MSG.server; }
}
function onSync() { const m = $('#syncmsg'); if (G && m) m.innerHTML = `<b>${syncText()}</b>`; const w = $('#syncwarn'); if (w) w.hidden = !badSync(); }
const badSync = () => !!G && ['token', 'denied', 'missing', 'scope'].includes(Sync.state);
/* Có dữ liệu mới từ máy khác: vẽ lại trang đang xem, trừ khi đang làm bài hoặc đang nhập */
function onMerged() {
  if (document.body.classList.contains('focus') || $('#dlg').open || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) return;
  const y = scrollY; route(); window.scrollTo(0, y);
}
async function receive(text, bad) {
  let d; try { d = await unpackState(text); } catch { return bad(); }
  const n = Object.values(d.log).filter(Boolean).length;
  if (await ask('Gộp tiến độ vào máy này?', `Bản nhận được có ${n} ngày học và ${Object.keys(d.words).length} từ. Tiến độ đang có trên máy này vẫn được giữ.`, 'Gộp', 'Bỏ qua')) { S = merge(S, d); save(); }
  if (location.hash === '#home') route(); else location.replace('#home');
}

/* ---------- Điều hướng ---------- */
function route() {
  const h = location.hash.slice(1) || 'home'; let m;
  stopAll(); settle();
  if (h.startsWith('sync-')) { history.replaceState(null, '', '#home'); page('home'); return void receive(h, () => ask('Không đọc được link', 'Link bị cắt mất một phần khi gửi. Hãy tạo và chép lại trên máy kia.', 'Đã hiểu', 'Đóng')); }
  if (h.startsWith('pair-')) {      // quét QR từ máy đã kết nối; xóa mã khỏi thanh địa chỉ ngay
    history.replaceState(null, '', '#progress'); page('progress');
    return void ask('Kết nối máy này?', 'Tiến độ trên máy này sẽ được gộp và tự đồng bộ với các máy khác của bạn.', 'Kết nối', 'Bỏ qua').then(ok => ok && pair(h));
  }
  if (!S.level && h !== 'progress') return page('start');
  if ((m = /^lesson-(\d+)-([0-3])$/.exec(h)) && UNITS[m[1]]) return lessonView(+m[1], +m[2]);
  if ((m = /^play-([a-z]+)$/.exec(h)) && GAMES[m[1]]) return gameIntro(m[1]);
  if (h === 'review') return reviewView();
  page(NAV.some(n => n[0] === h) ? h : 'home');
}
function page(name) {
  if (name === 'home' && !S.level) name = 'start';
  document.body.className = 'p-' + name;
  const t = NAV.find(n => n[0] === name); document.title = (t ? t[1] + ' | ' : '') + 'Ô Ly: học tiếng Anh mỗi ngày';
  $('#nav').innerHTML = NAV.map(([k, n]) => `<a href="#${k}" ${k === name ? 'aria-current="page"' : ''}>${ICON[k]}<span>${n}</span></a>`).join('');
  V[name](); window.scrollTo(0, 0);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { e.preventDefault(); say(b.dataset.say, b.dataset.slow); } });
document.addEventListener('keydown', e => {
  if ($('#dlg').open) return;
  if (e.key === 'Enter' && !e.target.closest('button,a,input,textarea,select')) { const g = $('#foot #go'); if (g && !g.disabled) { e.preventDefault(); return g.click(); } }
  if (onKey && !e.target.closest('input,textarea,select')) onKey(e);
});
/* Để trang mở qua đêm: sang ngày mới thì vẽ lại */
let openDay = dayStr();
document.addEventListener('visibilitychange', () => { if (!document.hidden && openDay !== dayStr()) { openDay = dayStr(); if (!document.body.classList.contains('focus')) route(); } });
/* Mở ở hai tab: tab kia lưu thì tab này gộp vào, không ghi đè */
addEventListener('storage', e => { if (e.key === KEY && e.newValue) { try { S = merge(S, JSON.parse(e.newValue)); } catch {} } });
addEventListener('hashchange', route);
route();
syncNow();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
