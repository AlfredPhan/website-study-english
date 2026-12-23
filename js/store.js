/* Lưu tiến độ trong trình duyệt (localStorage) */
const KEY = 'oly-v1';
const REST_MAX = 2;
const STEP_DAYS = [0, 1, 3, 7, 14, 30, 60];   // khoảng cách ôn theo mức nhớ
const KNOWN = 4;                              // từ mức này coi là đã thuộc

const blank = () => ({epoch:0, setT:0, name:'', level:'', goal:30, sound:true, rate:1,
  log:{}, rest:[], lessons:{}, words:{}, best:{}, day:{}, puzzle:{}});

const pad = n => String(n).padStart(2, '0');
const dayStr = (off = 0, from = new Date()) => {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + off);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const parseDay = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => dayStr(n, parseDay(s));
const stable = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v)
  ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a < b ? -1 : 1)) : v);

/* Ghép hai bản tiến độ: không bản nào làm mất điểm hay từ đã học của bản kia */
function merge(a, b) {
  a = {...blank(), ...a}; b = {...blank(), ...b};
  if (a.epoch !== b.epoch) return JSON.parse(JSON.stringify(a.epoch > b.epoch ? a : b));
  const out = blank(); out.epoch = a.epoch;
  const pick = (x, y, key) => x[key] !== y[key] ? (x[key] > y[key] ? x : y) : (stable(x) >= stable(y) ? x : y);
  const setA = {setT:a.setT, name:a.name, level:a.level, goal:a.goal, sound:a.sound, rate:a.rate};
  const setB = {setT:b.setT, name:b.name, level:b.level, goal:b.goal, sound:b.sound, rate:b.rate};
  Object.assign(out, pick(setA, setB, 'setT'));
  const each = (key, fn) => { for (const k of new Set([...Object.keys(a[key]), ...Object.keys(b[key])]))
    out[key][k] = k in a[key] ? (k in b[key] ? fn(a[key][k], b[key][k]) : a[key][k]) : b[key][k]; };
  each('log', Math.max); each('best', Math.max); each('lessons', Math.max);
  each('words', (x, y) => pick(x, y, 't'));
  out.rest = [...new Set([...a.rest, ...b.rest])].filter(d => !out.log[d]).sort();
  const da = a.day.d || '', db = b.day.d || '';
  out.day = da === db ? {...a.day, ...b.day} : da > db ? a.day : b.day;
  const pa = a.puzzle.d || '', pb = b.puzzle.d || '';
  out.puzzle = pa !== pb ? (pa > pb ? a.puzzle : b.puzzle)
    : (a.puzzle.g || []).length !== (b.puzzle.g || []).length
      ? ((a.puzzle.g || []).length > (b.puzzle.g || []).length ? a.puzzle : b.puzzle)
      : (stable(a.puzzle) >= stable(b.puzzle) ? a.puzzle : b.puzzle);
  return JSON.parse(JSON.stringify(out));
}

let S = blank();
try { S = merge(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch {}

function store() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }
function save() { store(); if (typeof syncSoon === 'function') syncSoon(); }

/* Chuyển tiến độ giữa các thiết bị: nén thành một mã ngắn, máy nhận sẽ gộp chứ không ghi đè */
const pipe = async (bytes, tr) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(tr)).arrayBuffer());
async function packState() {
  const z = await pipe(new TextEncoder().encode(JSON.stringify(S)), new CompressionStream('deflate-raw'));
  let bin = ''; z.forEach(b => bin += String.fromCharCode(b));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function unpackState(text) {
  const code = text.trim().replace(/^(.*#)?sync-/s, '');
  const bin = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
  const raw = await pipe(Uint8Array.from(bin, c => c.charCodeAt(0)), new DecompressionStream('deflate-raw'));
  return cleanState(JSON.parse(new TextDecoder().decode(raw)));
}
/* Dữ liệu từ ngoài vào: chỉ giữ đúng kiểu, bỏ mọi thứ lạ */
function cleanState(d) {
  if (!d || typeof d !== 'object' || !d.log || !d.words) throw new Error('bad');
  const num = (x, max = 1e6) => Math.max(0, Math.min(max, Number(x) || 0)), isDay = x => /^\d{4}-\d\d-\d\d$/.test(x);
  const nums = (o, key, max) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => key.test(k)).map(([k, v]) => [k, num(v, max)]));
  const out = blank();
  out.epoch = num(d.epoch); out.setT = num(d.setT, 1e14); out.name = String(d.name || '').slice(0, 24);
  out.level = LEVEL_NAME[d.level] ? d.level : ''; out.goal = [15, 30, 60].includes(d.goal) ? d.goal : 30;
  out.sound = d.sound !== false; out.rate = [.8, 1].includes(d.rate) ? d.rate : 1;
  out.log = nums(d.log, /^\d{4}-\d\d-\d\d$/, 1e5); out.lessons = nums(d.lessons, /^\d{1,2}-[0-3]$/, 100); out.best = nums(d.best, /^[a-z]+$/, 1e6);
  out.rest = (Array.isArray(d.rest) ? d.rest : []).filter(isDay);
  for (const [k, w] of Object.entries(d.words)) if (WORD[k] && w && isDay(w.due)) out.words[k] = {b:Math.round(num(w.b, 6)), due:w.due, t:num(w.t, 1e14)};
  if (d.day && isDay(d.day.d)) { out.day = {d:d.day.d}; for (const k of ['lesson', 'review', 'game']) if (d.day[k]) out.day[k] = true; }
  if (d.puzzle && isDay(d.puzzle.d) && Array.isArray(d.puzzle.g)) out.puzzle = {d:d.puzzle.d, g:d.puzzle.g.filter(x => /^[a-z]{5}$/.test(x)).slice(0, 6), hint:!!d.puzzle.hint, paid:!!d.puzzle.paid};
  return out;
}

/* ---- Chuỗi ngày ---- */
const studied = d => (S.log[d] || 0) > 0;
const studyDays = () => Object.keys(S.log).filter(studied).sort();
const restLeft = () => Math.max(0, Math.min(REST_MAX, 1 + Math.floor(studyDays().length / 7) - S.rest.length));
function settle() {           // tự dùng ngày nghỉ phép cho những hôm bỏ lỡ
  const days = [...studyDays(), ...S.rest].sort(), last = days[days.length - 1], today = dayStr();
  if (!last || last >= today) return;
  const missed = [];
  for (let d = addDays(last, 1); d < today && missed.length <= REST_MAX; d = addDays(d, 1)) missed.push(d);
  if (missed.length && missed.length <= restLeft()) { S.rest.push(...missed); save(); }
}
function streak() {
  let d = studied(dayStr()) ? dayStr() : dayStr(-1), n = 0;
  while (studied(d) || S.rest.includes(d)) { if (studied(d)) n++; d = addDays(d, -1); }
  return n;
}
function bestStreak() {
  let best = 0, n = 0, prev = '';
  for (const d of [...new Set([...studyDays(), ...S.rest])].sort()) {
    if (prev && addDays(prev, 1) !== d) n = 0;
    if (studied(d)) n++; best = Math.max(best, n); prev = d;
  }
  return best;
}
const todayPts = () => S.log[dayStr()] || 0;
const today = () => S.day.d === dayStr() ? S.day : {d:dayStr()};
function addPoints(n, kind) {
  const was = todayPts(), d = dayStr();
  S.log[d] = was + n; S.rest = S.rest.filter(x => x !== d);
  S.day = {...today(), [kind]:true};
  save();
  return {first: was === 0 && n > 0, goal: was < S.goal && was + n >= S.goal};
}

/* ---- Trí nhớ từng từ ---- */
function learnWord(en, ok) {       // sau bài học: từ mới vào sổ, hẹn ôn ngày mai
  if (!S.words[en]) S.words[en] = {b: ok ? 1 : 0, due: dayStr(1), t: Date.now()};
}
function gradeWord(en, g) {        // 0 quên, 1 lơ mơ, 2 nhớ
  const w = S.words[en] || {b:0};
  const b = g === 0 ? 0 : g === 1 ? Math.max(1, w.b) : Math.min(6, w.b + 1);
  const wait = g === 2 ? STEP_DAYS[b] : g === 1 ? Math.max(1, Math.round(STEP_DAYS[b] / 2)) : 1;
  S.words[en] = {b, due: dayStr(wait), t: Date.now()};
}
const myWords = () => WORDS.filter(w => S.words[w.en]);
const dueWords = () => myWords().filter(w => S.words[w.en].due <= dayStr()).sort((a, b) => S.words[a.en].b - S.words[b.en].b);
const knownWords = () => myWords().filter(w => S.words[w.en].b >= KNOWN);

/* ---- Bài học ---- */
const lessonId = (u, k) => `${u}-${k}`;
const isDone = (u, k) => S.lessons[lessonId(u, k)] !== undefined;
function nextLesson() {
  const first = Math.max(0, UNITS.findIndex(u => u.level === S.level));
  for (let i = 0; i < UNITS.length; i++) {
    const u = (first + i) % UNITS.length;
    for (let k = 0; k < 4; k++) if (!isDone(u, k)) return {u, k};
  }
  return null;
}

/* ---- Âm thanh ---- */
let voice = null;
function pickVoice() {
  if (!window.speechSynthesis) return;
  const vs = speechSynthesis.getVoices(), en = vs.filter(v => /^en/i.test(v.lang));
  const rank = v => (/^en[-_]US/i.test(v.lang) ? 4 : /^en[-_]GB/i.test(v.lang) ? 2 : 0) + (/natural|google|samantha|premium|enhanced/i.test(v.name) ? 3 : 0);
  voice = en.sort((a, b) => rank(b) - rank(a))[0] || null;
}
pickVoice();
if (window.speechSynthesis) speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
const canListen = () => !!voice;
function say(text, slow) {
  const rate = (S.rate || 1) * (slow ? .7 : 1);
  if (!voice) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice; u.lang = voice.lang; u.rate = rate * .95;
  speechSynthesis.speak(u);
}
function hush() { try { window.speechSynthesis?.cancel(); } catch {} }

let ac;
function tone(kind) {
  if (!S.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const seq = {ok:[[660, 0], [880, .07]], no:[[220, 0], [185, .09]], tap:[[520, 0]], end:[[523, 0], [659, .1], [784, .2], [1047, .32]]}[kind];
    for (const [f, at] of seq) {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
      o.type = kind === 'no' ? 'triangle' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .2);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .22);
    }
  } catch {}
}

/* ---- Tiện ích ---- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const hasViet = s => /[^\x00-\x7F]/.test(s);
if (typeof module !== 'undefined') module.exports = {merge, blank, stable, dayStr, addDays};
