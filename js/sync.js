/* Đồng bộ giữa các máy qua một gist riêng trong tài khoản GitHub của người dùng.
   Mã truy cập chỉ nằm trong localStorage của máy này, không đi kèm link tiến độ và không ghi vào gist. */
const GIST_KEY = 'oly-gist', GIST_FILE = 'o-ly-tien-do.json', API = 'https://api.github.com';
let G = null;
try { G = JSON.parse(localStorage.getItem(GIST_KEY)); } catch {}
const Sync = {state: G ? 'idle' : 'off', at:0, timer:0, busy:null, again:false};
const keepG = () => { try { G ? localStorage.setItem(GIST_KEY, JSON.stringify(G)) : localStorage.removeItem(GIST_KEY); } catch {} };
const setSync = s => { Sync.state = s; if (typeof onSync === 'function') onSync(); };

async function gh(path, token, method = 'GET', body) {
  let r;
  try { r = await fetch(API + path, {method, cache:'no-store', headers:{Authorization:'Bearer ' + token, Accept:'application/vnd.github+json', ...(body ? {'Content-Type':'application/json'} : {})}, body: body && JSON.stringify(body)}); }
  catch { throw Object.assign(new Error('offline'), {code:'offline'}); }
  if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), {code: r.status === 401 ? 'token' : r.status === 404 ? 'missing' : r.status === 403 ? 'denied' : 'server'});
  return r.json();
}
async function findGist(token) {
  const mine = [];
  for (let page = 1; page <= 10; page++) {
    const l = await gh(`/gists?per_page=100&page=${page}`, token);
    mine.push(...l.filter(g => g.files && g.files[GIST_FILE]));
    if (l.length < 100) break;
  }
  return mine.sort((a, b) => a.created_at < b.created_at ? -1 : 1)[0];   // máy nào cũng chọn cùng một gist
}
const makeGist = token => gh('/gists', token, 'POST', {description:'Tiến độ học tiếng Anh (Ô Ly)', public:false, files:{[GIST_FILE]:{content:JSON.stringify(cleanState(S))}}});

async function connectGist(token) {
  token = token.trim().replace(/^(.*#)?pair-/s, '');
  if (!/^(gh[a-z]_|github_pat_)\w{20,}$/.test(token)) throw Object.assign(new Error('format'), {code:'format'});
  const user = await gh('/user', token);
  let g;
  try { g = await findGist(token) || await makeGist(token); }
  catch (e) { if (e.code === 'missing' || e.code === 'denied') e.code = 'scope'; throw e; }
  G = {token, id:g.id, user:String(user.login)}; keepG();
  await syncNow();
  if (Sync.state !== 'ok') throw Object.assign(new Error('sync'), {code:Sync.state});
}
function disconnectGist() { clearTimeout(Sync.timer); G = null; keepG(); setSync('off'); }

/* Luôn đọc bản trên gist, gộp với máy này rồi mới ghi, nên không máy nào đè mất máy nào */
function syncNow() {
  if (!G) return Promise.resolve();
  if (Sync.busy) { Sync.again = true; return Sync.busy; }
  clearTimeout(Sync.timer); Sync.timer = 0; setSync('busy');
  Sync.busy = (async () => {
    const g = G;
    try {
      let file;
      try { file = (await gh('/gists/' + g.id, g.token)).files[GIST_FILE]; }
      catch (e) { if (e.code !== 'missing') throw e; const n = await findGist(g.token) || await makeGist(g.token); g.id = n.id; if (G === g) keepG(); file = (await gh('/gists/' + g.id, g.token)).files[GIST_FILE]; }
      if (G !== g) return;
      const raw = file ? JSON.parse(file.content) : {}, remote = raw.log ? cleanState(raw) : blank(), before = stable(cleanState(S));
      S = merge(S, remote); store();
      const now = stable(cleanState(S));
      if (now !== before && typeof onMerged === 'function') onMerged();
      if (now !== stable(remote)) await gh('/gists/' + g.id, g.token, 'PATCH', {files:{[GIST_FILE]:{content:now}}});
      if (G === g) { Sync.at = Date.now(); setSync('ok'); }
    } catch (e) { if (G === g) setSync(e.code || 'server'); }
  })().finally(() => { Sync.busy = null; if (Sync.again) { Sync.again = false; syncSoon(1500); } });
  return Sync.busy;
}
function syncSoon(ms = 4000) { if (!G) return; clearTimeout(Sync.timer); Sync.timer = setTimeout(syncNow, ms); }

document.addEventListener('visibilitychange', () => {
  if (document.hidden ? Sync.timer : Date.now() - Sync.at > 20000) syncNow();
});
addEventListener('online', () => syncNow());
setInterval(() => { if (!document.hidden && Date.now() - Sync.at > 300000) syncNow(); }, 60000);
