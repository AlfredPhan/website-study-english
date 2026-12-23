/* Bài học: chuỗi câu hỏi ngắn, câu sai được hỏi lại ở cuối */
const blankOut = w => esc(w.ex).replace(new RegExp('\\b' + w.en + '\\b', 'i'), '<span class="gap"></span>');
const markWord = w => esc(w.ex).replace(new RegExp('\\b' + w.en + '\\b', 'i'), '<mark>$&</mark>');
function others(w, n) {          // đáp án nhiễu: ưu tiên cùng loại từ, cùng chủ đề
  const rank = x => (x.pos === w.pos ? 0 : 2) + (x.unit === w.unit ? 0 : 1);
  return shuffle(WORDS.filter(x => x !== w)).sort((a, b) => rank(a) - rank(b)).slice(0, n + 3).sort(() => Math.random() - .5).slice(0, n);
}
const sentenceParts = s => s.replace(/[.?!]$/, '').split(' ');

const makeStep = {
  intro: w => ({type:'intro', w}),
  mean: w => ({type:'pick', w, ask:'Từ này nghĩa là gì?', show:`<p class="big">${esc(w.en)} ${sayBtn(w.en)}</p>`, auto:w.en,
    opts:shuffle([w, ...others(w, 3)]).map(x => ({label:x.vi, ok:x === w}))}),
  word: w => ({type:'pick', w, ask:'Chọn từ tiếng Anh', show:`<p class="big">${esc(w.vi)}</p>`, sayAfter:w.en,
    opts:shuffle([w, ...others(w, 3)]).map(x => ({label:x.en, ok:x === w}))}),
  listen: w => canListen() ? ({type:'pick', w, ask:'Bạn nghe thấy từ nào?', show:listenBtns(w.en), auto:w.en,
    opts:shuffle([w, ...others(w, 3)]).map(x => ({label:x.en, ok:x === w})), after:esc(w.vi)}) : makeStep.word(w),
  gap: w => ({type:'pick', w, ask:'Điền từ còn thiếu', show:`<p class="sent">${blankOut(w)}</p><p class="sub">${esc(w.exVi)}</p>`, sayAfter:w.ex,
    opts:shuffle([w, ...others(w, 3)]).map(x => ({label:x.en, ok:x === w}))}),
  build: w => ({type:'build', w, ask:'Xếp thành câu', show:`<p class="sent">${esc(w.exVi)}</p>`, parts:sentenceParts(w.ex)}),
  type: w => ({type:'type', w, ask:'Gõ từ tiếng Anh', show:`<p class="big">${esc(w.vi)}</p>`}),
  rule: g => ({type:'rule', g}),
  gram: q => ({type:'pick', ask:'Chọn đáp án đúng', show:`<p class="sent">${esc(q.text).replace('___', '<span class="gap"></span>')}</p>`,
    opts:shuffle(q.opts.map((o, i) => ({label:o, ok:i === 0}))), after:esc(q.why), sayAfter:q.text.replace('___', q.opts[0]).replace(/\(.*\)/, '')}),
};

function lessonSteps(u, k) {
  const unit = UNITS[u], m = makeStep;
  if (k < 2) {
    const [a, b, c, d, e, f] = unit.words.slice(k * 6, k * 6 + 6);
    return [m.intro(a), m.intro(b), m.intro(c), m.mean(b), m.listen(a), m.mean(c), m.word(a),
      m.intro(d), m.intro(e), m.intro(f), m.listen(e), m.mean(d), m.word(f), m.listen(d),
      m.gap(b), m.gap(e), m.build(a), m.build(d), m.type(c), m.type(f)];
  }
  if (k === 2) return [m.rule(unit.grammar), ...unit.grammar.q.map(m.gram), ...sample(unit.words.filter(w => sentenceParts(w.ex).length < 9), 3).map(m.build)];
  const w = shuffle(unit.words);
  return [m.word(w[0]), m.listen(w[1]), m.gap(w[2]), m.type(w[3]), m.build(w[4]), m.gram(unit.grammar.q[0]), m.listen(w[5]), m.gap(w[6]),
    m.type(w[7]), m.gram(unit.grammar.q[3]), m.mean(w[8]), m.build(w[9]), m.type(w[10]), m.gap(w[11])];
}

function lessonView(u, k) {
  const unit = UNITS[u];
  runSteps({title:`${unit.title}: ${LESSON_KINDS[k]}`, steps:lessonSteps(u, k), back:'lessons', done(r) {
    const words = k < 2 ? unit.words.slice(k * 6, k * 6 + 6) : [];
    words.forEach(w => learnWord(w.en, !r.wrong.has(w.en)));
    if (k === 3) r.wrong.forEach(en => { learnWord(en, false); gradeWord(en, 0); });
    const id = lessonId(u, k), acc = Math.round(r.right / r.total * 100);
    S.lessons[id] = Math.max(S.lessons[id] || 0, acc);
    const pts = 10 + Math.round(acc / 10), got = addPoints(pts, 'lesson'), next = nextLesson();
    const facts = [`Đúng ${r.right} trên ${r.total} câu ngay lần đầu.`];
    if (words.length) facts.push('6 từ đã vào sổ, mai mình ôn lại.');
    finish({title: acc === 100 ? 'Không sai câu nào' : acc >= 80 ? 'Học chắc lắm' : 'Xong bài rồi', facts, pts, got,
      missed:[...r.wrong].map(en => WORD[en]), again:() => lessonView(u, k),
      next: next && {label:'Học bài tiếp theo', hash:`lesson-${next.u}-${next.k}`}});
  }});
}

function runSteps({title, steps, back, done}) {
  let i = 0, right = 0, total = steps.filter(s => !['intro', 'rule'].includes(s.type)).length, count = steps.length;
  const wrong = new Set();
  focusMode(title, back, () => i > 2);
  const body = $('#stage');

  const go = () => {
    if (i >= steps.length) { hush(); return done({right, total, wrong}); }
    setBar(i / steps.length);
    const s = steps[i]; let locked = false;
    const answer = (ok, right2) => {
      if (locked) return; locked = true;
      tone(ok ? 'ok' : 'no');
      if (ok && !s.retry) right++;
      if (!ok) { if (s.w) wrong.add(s.w.en); steps.push({...s, retry:true}); }
      if (s.sayAfter) later(() => locked && say(s.sayAfter), 250);
      foot(ok, ok ? 'Đúng rồi' : 'Chưa đúng', [ok || !right2 ? '' : `Đáp án: <b>${right2}</b>`, s.after || ''].filter(Boolean).join('. '));
    };
    const foot = (ok, head, text) => {
      const f = $('#foot'); f.className = 'foot ' + (ok ? 'good' : 'bad');
      f.innerHTML = `<div><strong>${head}</strong><p>${text}</p></div><button class="btn" id="go">Tiếp tục</button>`;
      $('#go').onclick = step; $('#go').focus({preventScroll:true});
    };
    const step = () => { i++; hush(); go(); };
    const plain = label => { const f = $('#foot'); f.className = 'foot'; f.innerHTML = `<div></div><button class="btn" id="go">${label}</button>`; $('#go').onclick = step; $('#go').focus({preventScroll:true}); };
    $('#foot').className = 'foot'; $('#foot').innerHTML = '';
    onKey = null; window.scrollTo(0, 0);
    if (s.auto) later(() => steps[i] === s && !locked && say(s.auto), 200);

    if (s.type === 'intro') {
      const w = s.w;
      body.innerHTML = `<p class="ask">Từ mới</p><div class="newword"><h1>${esc(w.en)}</h1><p class="ipa">${esc(w.ipa)} <span>${POS[w.pos]}</span></p>
        <p class="vi">${esc(w.vi)}</p>${canListen() ? listenBtns(w.en) : ''}<div class="ex"><p>${markWord(w)} ${sayBtn(w.ex)}</p><p>${esc(w.exVi)}</p></div></div>`;
      later(() => steps[i] === s && say(w.en), 200); plain('Tiếp tục');
    }
    if (s.type === 'rule') { body.innerHTML = `<p class="ask">Ngữ pháp</p>${ruleHTML(s.g)}`; plain('Vào luyện tập'); }
    if (s.type === 'pick') {
      body.innerHTML = `<p class="ask">${s.retry ? 'Hỏi lại: ' : ''}${s.ask}</p>${s.show}<div class="opts">${s.opts.map((o, n) => `<button data-n="${n}"><kbd>${n + 1}</kbd><span>${esc(o.label)}</span></button>`).join('')}</div>`;
      const btns = [...body.querySelectorAll('.opts button')];
      const choose = n => {
        if (locked || !btns[n]) return;
        btns.forEach((b, x) => { b.disabled = true; if (s.opts[x].ok) b.classList.add('right'); });
        if (!s.opts[n].ok) btns[n].classList.add('wrong');
        const gap = body.querySelector('.gap'), key = s.opts.find(o => o.ok).label;
        if (gap) { gap.textContent = key; gap.classList.add('filled'); }
        answer(s.opts[n].ok, esc(key));
      };
      btns.forEach((b, n) => b.onclick = () => choose(n));
      onKey = e => { if (/^[1-4]$/.test(e.key)) choose(e.key - 1); };
    }
    if (s.type === 'build') {
      const bank = shuffle(s.parts.map((t, n) => ({t, n}))); let used = [];
      body.innerHTML = `<p class="ask">${s.retry ? 'Hỏi lại: ' : ''}${s.ask}</p>${s.show}<div class="line" id="line" aria-label="Câu của bạn"></div><div class="bank" id="bank"></div>`;
      const draw = () => {
        $('#line').innerHTML = used.map((x, n) => `<button class="tile" data-n="${n}">${esc(x.t)}</button>`).join('');
        $('#bank').innerHTML = bank.map((x, n) => `<button class="tile" data-n="${n}" ${used.includes(x) ? 'disabled' : ''}>${esc(x.t)}</button>`).join('');
        $('#line').querySelectorAll('button').forEach(b => b.onclick = () => { if (!locked) { used.splice(b.dataset.n, 1); draw(); } });
        $('#bank').querySelectorAll('button').forEach(b => b.onclick = () => { if (!locked) { used.push(bank[b.dataset.n]); tone('tap'); draw(); } });
        if (!locked) {
          $('#foot').innerHTML = `<div></div><button class="btn" id="go" ${used.length < bank.length ? 'disabled' : ''}>Kiểm tra</button>`;
          $('#go').onclick = () => { const ok = used.map(x => x.t).join(' ') === s.parts.join(' '); $('#line').classList.add(ok ? 'right' : 'wrong'); answer(ok, esc(s.w.ex)); later(() => locked && say(s.w.ex), 250); };
        }
      };
      onKey = e => { if (e.key === 'Backspace' && !locked && used.length) { used.pop(); draw(); } };
      draw();
    }
    if (s.type === 'type') {
      const w = s.w;
      body.innerHTML = `<p class="ask">${s.retry ? 'Hỏi lại: ' : ''}${s.ask}</p>${s.show}<p class="sub">Bắt đầu bằng <b>${w.en[0]}</b>, gồm ${w.en.length} chữ cái</p>
        <input id="typed" class="typed" aria-label="Từ tiếng Anh" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24"><p class="ime" id="ime" hidden>Bộ gõ tiếng Việt đang bật. Hãy chuyển sang tiếng Anh (E) để gõ đúng.</p>`;
      const inp = $('#typed'); inp.focus({preventScroll:true});
      $('#foot').innerHTML = '<button class="link" id="skip">Không nhớ</button><button class="btn" id="go" disabled>Kiểm tra</button>';
      const check = v => { if (locked) return; const ok = v.trim().toLowerCase() === w.en; inp.disabled = true; inp.classList.add(ok ? 'right' : 'wrong'); answer(ok, `${esc(w.en)} <span class="ipa">${esc(w.ipa)}</span>`); later(() => locked && say(w.en), 250); };
      inp.oninput = () => { $('#go').disabled = !inp.value.trim(); $('#ime').hidden = !hasViet(inp.value); };
      inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); e.stopPropagation(); check(inp.value); } };
      $('#go').onclick = () => check(inp.value); $('#skip').onclick = () => check('');
    }
  };
  go();
}

const ruleHTML = g => `<div class="rule"><h2>${esc(g.title)}</h2><p>${g.text}</p><div class="scroll"><table>${g.table.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div><p class="tip"><b>Dễ nhầm.</b> ${g.tip}</p></div>`;

/* Ôn từ: tự nhớ, lật thẻ, tự chấm */
function reviewView() {
  const due = dueWords(), extra = !due.length;
  const list = (extra ? sample(myWords(), 12) : due.slice(0, 20));
  if (!list.length) return location.hash = 'words';
  let queue = [...list], done = 0, recalled = 0; const missed = new Set(), seen = new Set(), size = list.length;
  focusMode(extra ? 'Ôn thêm' : 'Ôn từ đến hạn', 'words', () => done > 0);
  const show = () => {
    if (!queue.length) {
      hush(); const pts = Math.max(3, Math.round(size * .8)), got = addPoints(pts, 'review');
      return finish({title:`Đã ôn ${size} từ`, facts:[`Bạn nhớ được ${recalled} trên ${size} từ ở lần đầu.`, dueWords().length ? `Còn ${dueWords().length} từ đến hạn.` : extra ? '' : 'Hôm nay không còn từ nào đến hạn.'], pts, got,
        missed:[...missed].map(e => WORD[e]), again:reviewView, againLabel:'Ôn thêm', next:null});
    }
    const w = queue[0]; setBar(done / size);
    $('#stage').innerHTML = `<p class="ask">Bạn còn nhớ nghĩa của từ này?</p><div class="card"><h1>${esc(w.en)}</h1><p class="ipa">${esc(w.ipa)}</p>${canListen() ? listenBtns(w.en) : ''}<div id="backside" hidden><p class="vi">${esc(w.vi)}</p><div class="ex"><p>${markWord(w)} ${sayBtn(w.ex)}</p><p>${esc(w.exVi)}</p></div></div></div>`;
    $('#foot').className = 'foot'; $('#foot').innerHTML = '<div></div><button class="btn" id="go">Xem nghĩa</button>'; $('#go').focus({preventScroll:true});
    later(() => queue[0] === w && say(w.en), 200); onKey = null;
    $('#go').onclick = () => {
      $('#backside').hidden = false;
      const labels = ['Quên', 'Lơ mơ', 'Nhớ rõ'];
      $('#foot').innerHTML = `<div class="grades">${labels.map((l, n) => `<button class="btn g${n}"><kbd>${n + 1}</kbd>${l}</button>`).join('')}</div>`;
      const grade = g => {
        tone(g ? 'ok' : 'no'); const first = !seen.has(w.en); seen.add(w.en);
        if (first) { if (!extra) { gradeWord(w.en, g); save(); } if (g) recalled++; else missed.add(w.en); }
        queue.shift(); if (g === 0) queue.splice(Math.min(3, queue.length), 0, w); else done++;
        hush(); show();
      };
      $('#foot').querySelectorAll('button').forEach((b, n) => b.onclick = () => grade(n));
      $('#foot').querySelectorAll('button')[2].focus({preventScroll:true});
      onKey = e => { if (/^[1-3]$/.test(e.key)) grade(e.key - 1); };
    };
  };
  show();
}
