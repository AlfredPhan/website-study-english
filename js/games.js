/* Trò chơi. Từ dùng trong trò chơi lấy từ sổ từ của bạn, thiếu thì mượn thêm từ trong trình độ hiện tại. */
const GAMES = {
  puzzle:{name:'Ô chữ hôm nay', desc:'Mỗi ngày một từ năm chữ cái, bạn có sáu lần đoán.', skill:'Chính tả'},
  rain:{name:'Mưa từ', desc:'Gõ đúng từ tiếng Anh trước khi nghĩa của nó rơi xuống trang vở.', skill:'Nhớ và gõ từ', unit:'từ',
    how:['Nghĩa tiếng Việt rơi từ trên xuống, kèm chữ cái đầu của từ.', 'Gõ đủ từ tiếng Anh là nó biến mất, không cần nhấn Enter.', 'Rơi ba từ là hết lượt. Càng lâu càng nhanh.']},
  match:{name:'Nối nhanh', desc:'Nối từ với nghĩa trong 45 giây. Dọn sạch bảng được thêm giờ.', skill:'Nhận mặt từ', unit:'cặp',
    how:['Chạm một từ bên trái rồi chạm nghĩa của nó bên phải.', 'Nối xong cả bảng: thêm 5 giây và bảng mới.', 'Nối sai: mất 2 giây.']},
  flash:{name:'Đúng hay sai', desc:'Nghĩa này có khớp với từ kia không? Trả lời liền tay để nhân điểm.', skill:'Phản xạ', unit:'điểm',
    how:['Nhìn từ và nghĩa, chọn Đúng hoặc Sai. Dùng được phím ← và →.', 'Cứ năm câu đúng liên tiếp, hệ số điểm tăng thêm một, tối đa ×4.', 'Bạn có 45 giây.']},
  ears:{name:'Tai thính', desc:'Ship hay sheep? Phân biệt những cặp âm người Việt hay nhầm.', skill:'Nghe', unit:'câu',
    how:['Nghe một từ, chọn từ bạn nghe thấy trong hai từ gần giống nhau.', 'Trả lời xong có thể nghe lại cả hai để so sánh.', 'Mỗi lượt 10 câu.']},
  talk:{name:'Nói theo', desc:'Nghe một câu, đọc lại vào micro và xem máy nghe được những từ nào.', skill:'Phát âm', unit:'%',
    how:['Nghe câu mẫu, bấm nút micro rồi đọc to.', 'Từ nào máy nghe được sẽ có màu xanh.', 'Mỗi lượt 5 câu, bạn có thể đọc lại bao nhiêu lần tùy thích.', 'Trình duyệt có thể gửi giọng nói tới máy chủ của hãng để nhận dạng. Trang này không lưu âm thanh.']},
};
const pool = () => {
  const mine = myWords(), from = Math.max(0, UNITS.findIndex(u => u.level === S.level));
  const extra = [...WORDS.filter(w => w.unit >= from), ...WORDS.filter(w => w.unit < from)].filter(w => !S.words[w.en]);
  return [...mine, ...extra.slice(0, Math.max(0, 30 - mine.length))];
};
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;

function gameIntro(id) {
  if (id === 'puzzle') return puzzleView();
  const g = GAMES[id]; if (!g || !g.how) return location.hash = 'games';
  focusMode(g.name, 'games', () => false);
  const block = id === 'ears' && !canListen() ? 'Trình duyệt này chưa có giọng đọc tiếng Anh. Hãy thử mở bằng Chrome, Edge hoặc Safari.'
    : id === 'talk' && !Rec ? 'Trình duyệt này không hỗ trợ nhận giọng nói. Hãy mở bằng Chrome hoặc Edge.' : '';
  $('#stage').innerHTML = `<div class="gintro"><h1>${g.name}</h1><ul>${g.how.map(h => `<li>${h}</li>`).join('')}</ul>
    ${S.best[id] ? `<p>Kỷ lục của bạn: <b>${S.best[id]} ${g.unit}</b></p>` : ''}${block ? `<p class="tip">${block}</p>` : ''}</div>`;
  $('#foot').innerHTML = `<div></div><button class="btn" id="go" ${block ? 'disabled' : ''}>Bắt đầu chơi</button>`;
  $('#go').onclick = () => { $('#foot').innerHTML = ''; ({rain:rainGame, match:matchGame, flash:flashGame, ears:earsGame, talk:talkGame})[id](); };
  $('#go').focus();
}
function endGame(id, score, pts, missed) {
  stopAll(); const g = GAMES[id], old = S.best[id] || 0, record = score > old;
  if (record) S.best[id] = score;
  const got = addPoints(Math.max(1, Math.min(15, Math.round(pts))), 'game');
  finish({title: record && old ? 'Kỷ lục mới' : `${score} ${g.unit}`, big: record && old ? `${score} ${g.unit}` : '',
    facts:[record ? (old ? `Kỷ lục cũ là ${old} ${g.unit}.` : 'Đây là mốc để lần sau bạn vượt qua.') : `Kỷ lục của bạn: ${old} ${g.unit}. ${score && old - score <= Math.max(2, old * .15) ? 'Sát nút rồi!' : ''}`],
    pts:Math.max(1, Math.min(15, Math.round(pts))), got, missed:[...new Set(missed)].slice(0, 8), again:() => gameIntro(id), againLabel:'Chơi lại', againFirst:true, next:null, back:'games'});
}

/* ---- Mưa từ ---- */
function rainGame() {
  const words = pool().filter(w => /^[a-z]+$/.test(w.en)), slow = matchMedia('(pointer:coarse)').matches ? 1.45 : 1;
  let live = [], score = 0, lives = 3, last = 0, nextAt = 0, bag = [], over = false; const missed = [];
  $('#stage').innerHTML = `<div class="hud"><span><b id="sc">0</b> từ</span><span id="lv" aria-label="Lượt còn lại"></span></div>
    <div class="sky" id="sky"><div class="page"></div></div>
    <input id="typed" class="typed" placeholder="Gõ từ tiếng Anh" aria-label="Gõ từ tiếng Anh" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false">
    <p class="ime" id="ime" hidden>Bộ gõ tiếng Việt đang bật. Hãy chuyển sang tiếng Anh (E) để gõ đúng.</p>`;
  const sky = $('#sky'), inp = $('#typed'); inp.focus();
  const hearts = () => $('#lv').innerHTML = [0, 1, 2].map(i => `<i class="drop ${i < lives ? '' : 'out'}"></i>`).join('');
  hearts();
  const spawn = () => {
    if (!bag.length) bag = shuffle(words);
    const w = bag.pop(); if (live.some(x => x.w === w || x.w.vi === w.vi)) return;
    const el = document.createElement('div'); el.className = 'slip';
    el.innerHTML = `<b>${esc(w.vi)}</b><span>${w.en[0]}${' _'.repeat(w.en.length - 1)}</span>`;
    sky.append(el); el.style.left = Math.random() * Math.max(0, sky.clientWidth - el.offsetWidth - 12) + 6 + 'px';
    live.push({w, el, y:-el.offsetHeight, speed:1 / (Math.max(5.5, 13 - score * .22) * slow)});
  };
  inp.oninput = () => {
    const v = inp.value.trim().toLowerCase(); $('#ime').hidden = !hasViet(v);
    const hit = live.filter(x => x.w.en === v).sort((a, b) => b.y - a.y)[0];
    live.forEach(x => x.el.classList.toggle('aim', v.length > 0 && x.w.en.startsWith(v)));
    if (hit) { live = live.filter(x => x !== hit); hit.el.innerHTML = `<b>${esc(hit.w.en)}</b>`; hit.el.classList.add('hit'); setTimeout(() => hit.el.remove(), 350); inp.value = ''; live.forEach(x => x.el.classList.remove('aim')); score++; $('#sc').textContent = score; tone('ok'); }
  };
  loop(t => {
    if (over) return; const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
    nextAt -= dt; if (nextAt <= 0 || !live.length) { spawn(); nextAt = Math.max(1.5, 3.4 - score * .05) * slow; }
    const h = sky.clientHeight - 34;
    for (const x of [...live]) {
      x.y += x.speed * h * dt; x.el.style.transform = `translateY(${x.y}px)`;
      if (x.y + x.el.offsetHeight >= h) {
        live = live.filter(o => o !== x); missed.push(x.w); lives--; hearts(); tone('no');
        const blot = document.createElement('i'); blot.className = 'blot'; blot.style.left = x.el.offsetLeft + x.el.offsetWidth / 2 - 24 + 'px'; sky.append(blot);
        x.el.innerHTML = `<b>${esc(x.w.en)}</b>`; x.el.classList.add('lost'); setTimeout(() => x.el.remove(), 1200);
        if (!lives) { over = true; inp.disabled = true; later(() => endGame('rain', score, score * .7, missed), 1100); return; }
      }
    }
  });
}

/* Đồng hồ chung cho các trò tính giờ; dừng khi rời tab */
function timer(sec, onEnd) {
  const T = {left:sec, end:false}; let last = 0;
  loop(t => { if (T.end) return; const dt = last ? Math.min(.25, (t - last) / 1000) : 0; last = t; T.left -= dt;
    const el = $('#tm'); if (el) { el.textContent = Math.max(0, Math.ceil(T.left)); el.parentElement.classList.toggle('hot', T.left < 8); }
    setBar(Math.max(0, T.left / sec)); if (T.left <= 0) { T.end = true; onEnd(); } });
  return T;
}

/* ---- Nối nhanh ---- */
function matchGame() {
  let score = 0, sel = null, left = 0, bag = []; const missed = [];
  $('#stage').innerHTML = `<div class="hud"><span><b id="sc">0</b> cặp</span><span><b id="tm">45</b> giây</span></div><div class="match" id="mt"></div>`;
  const T = timer(45, () => endGame('match', score, score * .45, missed));
  const deal = () => {
    if (bag.length < 5) bag = shuffle(pool());
    const set = bag.splice(0, 5); left = 5; sel = null;
    $('#mt').innerHTML = [['en', shuffle(set)], ['vi', shuffle(set)]].map(([k, l]) => `<div>${l.map(w => `<button data-k="${k}" data-w="${esc(w.en)}">${esc(w[k])}</button>`).join('')}</div>`).join('');
    $('#mt').querySelectorAll('button').forEach(b => b.onclick = () => tap(b));
  };
  const tap = b => {
    if (T.end || b.classList.contains('gone')) return;
    if (!sel || sel.dataset.k === b.dataset.k) { sel?.classList.remove('sel'); sel = sel === b ? null : b; sel?.classList.add('sel'); return; }
    const a = sel; sel = null; a.classList.remove('sel');
    if (a.dataset.w === b.dataset.w) { [a, b].forEach(x => { x.classList.add('gone'); x.disabled = true; }); score++; left--; $('#sc').textContent = score; tone('ok');
      if (!left) { T.left += 5; later(() => !T.end && deal(), 250); } }
    else { tone('no'); T.left -= 2; missed.push(WORD[a.dataset.w]); [a, b].forEach(x => { x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 350); }); }
  };
  deal();
}

/* ---- Đúng hay sai ---- */
function flashGame() {
  let score = 0, run = 0, cur = null, bag = [], lock = false; const missed = [];
  $('#stage').innerHTML = `<div class="hud"><span><b id="sc">0</b> điểm</span><span id="mx">×1</span><span><b id="tm">45</b> giây</span></div>
    <div class="flash" id="fl"><h1 id="fw"></h1><p id="fm"></p></div><div class="yesno"><button class="btn no" id="no">Sai</button><button class="btn yes" id="yes">Đúng</button></div>`;
  const T = timer(45, () => endGame('flash', score, score * .15, missed));
  const mult = () => Math.min(4, 1 + Math.floor(run / 5));
  const next = () => {
    if (!bag.length) bag = shuffle(pool()); const w = bag.pop(), ok = Math.random() < .5;
    cur = {w, ok}; $('#fw').textContent = w.en; $('#fm').textContent = ok ? w.vi : others(w, 1)[0].vi; $('#fl').className = 'flash'; lock = false;
  };
  const ans = v => {
    if (lock || T.end) return; lock = true; const ok = v === cur.ok;
    if (ok) { score += mult(); run++; } else { run = 0; missed.push(cur.w); $('#fm').textContent = cur.w.vi; }
    tone(ok ? 'ok' : 'no'); $('#sc').textContent = score; $('#mx').textContent = '×' + mult(); $('#fl').classList.add(ok ? 'good' : 'bad');
    later(() => !T.end && next(), ok ? 180 : 1100);
  };
  $('#yes').onclick = () => ans(true); $('#no').onclick = () => ans(false);
  onKey = e => { if (e.key === 'ArrowRight') ans(true); if (e.key === 'ArrowLeft') ans(false); };
  next();
}

/* ---- Tai thính ---- */
function earsGame() {
  const list = sample(PAIRS, 10); let i = 0, score = 0;
  const show = () => {
    if (i === list.length) return endGame('ears', score, 3 + score, []);
    const p = list[i], ans = Math.random() < .5 ? 'a' : 'b'; let lock = false; setBar(i / list.length);
    $('#stage').innerHTML = `<p class="ask">Câu ${i + 1} trên 10. Bạn nghe thấy từ nào?</p>${listenBtns(p[ans])}<div class="pair">${['a', 'b'].map(k => `<button data-k="${k}"><b>${esc(p[k])}</b><span>${esc(p[k + 'v'])}</span></button>`).join('')}</div>`;
    $('#foot').className = 'foot'; $('#foot').innerHTML = ''; later(() => say(p[ans]), 250);
    const pick = k => {
      if (lock) return; lock = true; const ok = k === ans; if (ok) score++; tone(ok ? 'ok' : 'no');
      $('#stage').querySelectorAll('.pair button').forEach(b => { b.classList.add(b.dataset.k === ans ? 'right' : b.dataset.k === k ? 'wrong' : 'dim'); b.onclick = () => say(p[b.dataset.k]); });
      $('#foot').className = 'foot ' + (ok ? 'good' : 'bad'); $('#foot').innerHTML = `<div><strong>${ok ? 'Đúng rồi' : `Đó là "${esc(p[ans])}"`}</strong><p>Khác nhau ở ${esc(p.note)}. Chạm từng từ để nghe lại.</p></div><button class="btn" id="go">Tiếp tục</button>`;
      $('#go').onclick = () => { i++; hush(); show(); }; $('#go').focus({preventScroll:true});
    };
    $('#stage').querySelectorAll('.pair button').forEach(b => b.onclick = () => pick(b.dataset.k));
    onKey = e => { if (!lock && /^[12]$/.test(e.key)) pick('ab'[e.key - 1]); };
  };
  show();
}

/* ---- Nói theo ---- */
const plainWords = s => s.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
function heardMask(target, heard) {      // khớp theo thứ tự (chuỗi con chung dài nhất)
  const a = plainWords(target), b = plainWords(heard), L = Array.from({length:a.length + 1}, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
  const m = a.map(() => false); for (let i = 0, j = 0; i < a.length && j < b.length;) { if (a[i] === b[j]) { m[i++] = true; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  return m;
}
function talkGame() {
  const list = sample(pool(), 5); let i = 0; const marks = []; let rec = null;
  cleanups.push(() => { try { rec?.abort(); } catch {} });
  const show = () => {
    if (i === list.length) { const avg = Math.round(marks.reduce((a, b) => a + b, 0) / 5); return endGame('talk', avg, 4 + avg / 10, []); }
    const w = list[i]; let best = 0; setBar(i / 5);
    $('#stage').innerHTML = `<p class="ask">Câu ${i + 1} trên 5. Nghe rồi đọc lại.</p><p class="sent talk" id="tk">${w.ex.split(' ').map(x => `<span>${esc(x)}</span>`).join(' ')}</p><p class="sub">${esc(w.exVi)}</p>${canListen() ? listenBtns(w.ex) : ''}
      <button class="mic" id="mic">${ICON.mic}<span>Bấm để nói</span></button><p class="sub" id="msg" aria-live="polite"></p>`;
    $('#foot').innerHTML = '<div></div><button class="btn" id="go">Bỏ qua câu này</button>';
    $('#go').onclick = () => { try { rec?.abort(); } catch {} marks.push(best); i++; show(); };
    $('#mic').onclick = () => {
      if (rec) { rec.stop(); return; }
      hush(); const r = rec = new Rec(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 4;
      const label = t => { const m = $('#mic span'); if (m) m.textContent = t; };
      $('#mic').classList.add('on'); label('Đang nghe, bấm để dừng'); $('#msg').textContent = '';
      r.onresult = e => {
        if (list[i] !== w) return;
        const tries = [...e.results[0]].map(x => heardMask(w.ex, x.transcript)), m = tries.sort((a, b) => b.filter(Boolean).length - a.filter(Boolean).length)[0];
        const pc = Math.round(m.filter(Boolean).length / m.length * 100); best = Math.max(best, pc); tone(pc >= 80 ? 'ok' : 'no');
        $('#tk').querySelectorAll('span').forEach((s, n) => s.className = m[n] ? 'yes' : 'no');
        $('#msg').textContent = pc === 100 ? 'Máy nghe được cả câu.' : `Máy nghe được ${pc}%. Nghe lại những từ màu đỏ rồi thử lần nữa.`; $('#go').textContent = 'Câu tiếp theo';
      };
      r.onerror = e => { if (list[i] === w && $('#msg')) $('#msg').textContent = /not-allowed|service/.test(e.error) ? 'Trình duyệt chưa được phép dùng micro. Hãy cho phép micro ở biểu tượng cạnh thanh địa chỉ.' : e.error === 'no-speech' ? 'Chưa nghe thấy gì, bạn thử nói to hơn nhé.' : e.error === 'network' ? 'Cần có mạng để nhận giọng nói.' : e.error === 'aborted' ? '' : 'Không dùng được micro.'; };
      r.onend = () => { if (rec === r) rec = null; if (list[i] === w && $('#mic')) { $('#mic').classList.remove('on'); label('Nói lại'); } };
      try { r.start(); } catch { rec = null; }
    };
  };
  show();
}

/* ---- Ô chữ hôm nay ---- */
const dayNumber = () => Math.round((Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())) / 864e5);
const dailyWord = () => FIVE[dayNumber() * 37 % FIVE.length];
function scoreGuess(g, a) {
  const r = Array(5).fill('off'), rest = [...a];
  [...g].forEach((c, i) => { if (a[i] === c) { r[i] = 'hit'; rest[i] = null; } });
  [...g].forEach((c, i) => { if (r[i] === 'off' && rest.includes(c)) { r[i] = 'near'; rest[rest.indexOf(c)] = null; } });
  return r;
}
function puzzleView(free) {
  if (!free && S.puzzle.d !== dayStr()) { S.puzzle = {d:dayStr(), g:[]}; save(); }
  const [ans, vi] = free ? sample(FIVE.filter(f => f[0] !== dailyWord()[0]), 1)[0] : dailyWord(), P = free ? {g:[]} : S.puzzle;
  let cur = ''; const over = () => P.g.includes(ans) || P.g.length >= 6;
  focusMode(free ? 'Ô chữ luyện thêm' : 'Ô chữ hôm nay', 'games', () => false); setBar(0);
  const WORDS_VI = {hit:'đúng chỗ', near:'có nhưng sai chỗ', off:'không có'};
  const draw = pop => {
    const keys = {}; P.g.forEach(g => scoreGuess(g, ans).forEach((s, i) => { const c = g[i]; if (s === 'hit' || (s === 'near' && keys[c] !== 'hit') || !keys[c]) keys[c] = s; }));
    $('#stage').innerHTML = `<div class="pz"><div class="rows">${[...Array(6)].map((_, r) => { const g = P.g[r], s = g && scoreGuess(g, ans), t = g || (r === P.g.length && !over() ? cur : '');
      return `<div class="row ${pop && r === P.g.length - 1 ? 'pop' : ''}">${[0, 1, 2, 3, 4].map(c => `<i class="${s ? s[c] : t[c] ? 'on' : ''}" ${s ? `role="img" aria-label="${t[c]} ${WORDS_VI[s[c]]}"` : ''}>${t[c] || ''}</i>`).join('')}</div>`; }).join('')}</div>
      <div class="side">${over() ? `<h2>${P.g.includes(ans) ? 'Bạn đoán ra rồi' : 'Hết lượt rồi'}</h2><p class="big">${ans} ${sayBtn(ans)}</p><p>${esc(vi)}</p><p class="sub">${free ? '' : 'Ngày mai có từ mới.'}</p>
          <p><button class="btn" id="more">Chơi thêm một từ</button></p><p><a class="link" href="#games">Về trang trò chơi</a></p>`
        : `<p class="key"><i class="hit">a</i> đúng chữ, đúng chỗ<br><i class="near">a</i> có chữ này nhưng sai chỗ<br><i class="off">a</i> không có chữ này</p>
          ${P.hint ? `<p class="tip"><b>Nghĩa:</b> ${esc(vi)}</p>` : '<button class="link" id="hint">Xem gợi ý nghĩa</button>'}`}</div>
      ${over() ? '' : `<div class="kb">${['qwertyuiop', 'asdfghjkl', '<zxcvbnm>'].map(r => `<div>${[...r].map(c => c === '<' ? '<button data-c="Enter" class="wide">Nhập</button>' : c === '>' ? '<button data-c="Backspace" class="wide" aria-label="Xóa">⌫</button>' : `<button data-c="${c}" class="${keys[c] || ''}">${c}</button>`).join('')}</div>`).join('')}</div>`}</div>`;
    $('#stage').querySelectorAll('.kb button').forEach(b => b.onclick = () => press(b.dataset.c));
    if ($('#hint')) $('#hint').onclick = () => { P.hint = true; if (!free) save(); draw(); };
    if ($('#more')) $('#more').onclick = () => puzzleView(true);
  };
  const press = k => {
    if (over()) return;
    if (k === 'Backspace') cur = cur.slice(0, -1);
    else if (k === 'Enter') { if (cur.length < 5) return; P.g.push(cur); cur = ''; const win = P.g.includes(ans); tone(win ? 'end' : 'tap');
      if (over() && !P.paid) { P.paid = true; addPoints(free ? 3 : win ? 12 - (P.hint ? 3 : 0) : 5, 'game'); later(() => say(ans), 500); } else if (!free) save(); return draw(true); }
    else if (/^[a-z]$/i.test(k) && cur.length < 5) cur += k.toLowerCase(); else return;
    draw();
  };
  onKey = e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Enter' && e.target.closest?.('button,a') && !e.target.closest('.kb')) return; if (/^([a-z]|Enter|Backspace)$/i.test(e.key)) { e.preventDefault(); press(e.key); } };
  draw();
}
if (typeof module !== 'undefined') module.exports = {scoreGuess, heardMask};
