'use strict';

/* =========================================================
   i18n
   ========================================================= */
const I18N = {
  ar: {
    brand: 'المساعد الشخصي',
    authTitle: 'أهلاً بيك',
    authSub: 'سجّل دخولك أو اعمل حساب جديد',
    tabLogin: 'دخول', tabSignup: 'حساب جديد',
    name: 'الاسم', namePh: 'اسمك',
    email: 'البريد الإلكتروني', password: 'كلمة السر', passPh: '٨ حروف على الأقل',
    login: 'دخول', signup: 'إنشاء الحساب',
    fineprint: 'حسابك ومحادثاتك وذاكرتك محفوظين على الجهاز ده.',
    newChat: '＋ محادثة جديدة', logout: 'خروج',
    emptyTitle: 'ابتدأ الكلام', emptySub: 'اسأل أي حاجة، وأنا هفضل فاكر اللي بتقوله.',
    inputPh: 'اكتب رسالتك…',
    memory: 'الذاكرة', memorySub: 'الحاجات اللي المساعد فاكرها عنك. تقدر تشيل أي حاجة.',
    memoryEmpty: 'لسه مفيش حاجة محفوظة.',
    settings: 'الإعدادات', geminiKey: 'مفتاح Gemini',
    geminiSub: 'اختياري. بيدّي ردود أسرع وأقوى. المفتاح بيتحفظ على الجهاز ده بس، ومش بيتبعت لأي حتة تانية.',
    save: 'حفظ', removeKey: 'شيل المفتاح', language: 'اللغة',
    deleteAccount: 'حذف الحساب', deleteSub: 'بيمسح حسابك وكل محادثاتك وذاكرتك من الجهاز ده نهائيًا.', deleteBtn: 'امسح حسابي',
    keyOn: 'متضاف', keyOff: 'مش متضاف',
    errFill: 'كمّل البيانات الأول.',
    errEmail: 'اكتب بريد إلكتروني صحيح.',
    errPass: 'كلمة السر ٨ حروف على الأقل.',
    errName: 'اكتب اسمك.',
    errExists: 'فيه حساب بالبريد ده بالفعل. جرّب تسجل دخول.',
    errNoUser: 'مفيش حساب بالبريد ده.',
    errWrong: 'كلمة السر غلط.',
    errNet: 'مش قادر أوصل بالسيرفر. اتأكد من النت وجرّب تاني.',
    errModel: 'الموديل مش راضي يرد دلوقتي. جرّب تاني بعد شوية.',
    errSecure: 'افتح الموقع على https عشان الحساب يشتغل.',
    typing: 'بيكتب…',
    rateNotice: 'الموديل المجاني بيسمح برد واحد كل ٤٥ ثانية. الرد الجاي بعد {s} ثانية.',
    retry: 'جرّب تاني',
    confirmDelConv: 'تمسح المحادثة دي؟',
    confirmDelAcc: 'ده هيمسح حسابك وكل حاجة عليه نهائيًا. متأكد؟',
    copied: 'اتنسخ',
    you: 'انت',
    freeMode: 'الموديل المجاني',
    geminiMode: 'Gemini',
    newChatTitle: 'محادثة جديدة'
  },
  en: {
    brand: 'Personal Assistant',
    authTitle: 'Welcome',
    authSub: 'Sign in or create an account',
    tabLogin: 'Sign in', tabSignup: 'Sign up',
    name: 'Name', namePh: 'Your name',
    email: 'Email', password: 'Password', passPh: '8 characters minimum',
    login: 'Sign in', signup: 'Create account',
    fineprint: 'Your account, chats and memory are stored on this device.',
    newChat: '＋ New chat', logout: 'Sign out',
    emptyTitle: 'Start talking', emptySub: 'Ask anything. I will remember what you tell me.',
    inputPh: 'Type your message…',
    memory: 'Memory', memorySub: 'What the assistant remembers about you. Remove anything you like.',
    memoryEmpty: 'Nothing saved yet.',
    settings: 'Settings', geminiKey: 'Gemini key',
    geminiSub: 'Optional. Gives faster, stronger replies. The key is stored only on this device and never sent anywhere else.',
    save: 'Save', removeKey: 'Remove key', language: 'Language',
    deleteAccount: 'Delete account', deleteSub: 'Deletes your account, chats and memory from this device for good.', deleteBtn: 'Delete my account',
    keyOn: 'Added', keyOff: 'Not added',
    errFill: 'Please fill in the fields.',
    errEmail: 'Enter a valid email address.',
    errPass: 'Password must be at least 8 characters.',
    errName: 'Enter your name.',
    errExists: 'An account with this email already exists. Try signing in.',
    errNoUser: 'No account with this email.',
    errWrong: 'Wrong password.',
    errNet: 'Cannot reach the server. Check your connection and try again.',
    errModel: 'The model is not responding right now. Try again shortly.',
    errSecure: 'Open the site over https for accounts to work.',
    typing: 'Typing…',
    rateNotice: 'The free model allows one reply every 45 seconds. Next reply in {s}s.',
    retry: 'Try again',
    confirmDelConv: 'Delete this conversation?',
    confirmDelAcc: 'This deletes your account and everything on it for good. Sure?',
    copied: 'Copied',
    you: 'You',
    freeMode: 'Free model',
    geminiMode: 'Gemini',
    newChatTitle: 'New chat'
  }
};
let LANG = localStorage.getItem('ap_lang') || 'ar';
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N.ar[k] || k;

/* =========================================================
   helpers
   ========================================================= */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const uid = () => (Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
const enc = new TextEncoder();
const toHex = buf => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
const fromHex = h => new Uint8Array(h.match(/.{1,2}/g).map(x => parseInt(x, 16)));
const norm = s => s.toLowerCase().replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function fmt(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return out;
}
const fmtTime = ts => new Date(ts).toLocaleTimeString(LANG === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' });

/* =========================================================
   IndexedDB
   ========================================================= */
const DB_NAME = 'assistant_db';
const DB_VER = 1;
let _db = null;
function openDB() {
  if (_db) return Promise.resolve(_db);
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VER);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('users')) {
        const s = db.createObjectStore('users', { keyPath: 'id' });
        s.createIndex('email', 'email', { unique: true });
      }
      if (!db.objectStoreNames.contains('sessions')) {
        const s = db.createObjectStore('sessions', { keyPath: 'token' });
        s.createIndex('userId', 'userId');
      }
      if (!db.objectStoreNames.contains('conversations')) {
        const s = db.createObjectStore('conversations', { keyPath: 'id' });
        s.createIndex('userId', 'userId');
      }
      if (!db.objectStoreNames.contains('messages')) {
        const s = db.createObjectStore('messages', { keyPath: 'id' });
        s.createIndex('conversationId', 'conversationId');
      }
      if (!db.objectStoreNames.contains('memories')) {
        const s = db.createObjectStore('memories', { keyPath: 'id' });
        s.createIndex('userId', 'userId');
      }
    };
    req.onsuccess = () => { _db = req.result; resolve(_db); };
    req.onerror = () => reject(req.error);
  });
}
async function idb(store, mode, fn) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, mode);
    const os = tx.objectStore(store);
    let out;
    try { out = fn(os); } catch (e) { reject(e); return; }
    tx.oncomplete = () => resolve(out && out.result !== undefined ? out.result : out);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
const dbPut = (store, val) => idb(store, 'readwrite', os => os.put(val));
const dbGet = (store, key) => idb(store, 'readonly', os => os.get(key));
const dbDel = (store, key) => idb(store, 'readwrite', os => os.delete(key));
const dbAll = (store) => idb(store, 'readonly', os => os.getAll());
const dbByIndex = (store, index, val) => idb(store, 'readonly', os => os.index(index).getAll(val));

/* =========================================================
   crypto
   ========================================================= */
async function derive(password, saltHex) {
  const salt = saltHex ? fromHex(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const km = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, km, 256);
  return { salt: toHex(salt), hash: toHex(bits) };
}

/* =========================================================
   state
   ========================================================= */
const state = {
  user: null,
  convs: [],
  activeId: null,
  msgs: [],
  memories: [],
  settings: {},
  busy: false,
  authMode: 'login'
};

function settingsKey() { return 'ap_settings_' + (state.user ? state.user.id : 'anon'); }
function loadSettings() {
  try { state.settings = JSON.parse(localStorage.getItem(settingsKey()) || '{}'); }
  catch { state.settings = {}; }
}
function saveSettings() { localStorage.setItem(settingsKey(), JSON.stringify(state.settings)); }

/* =========================================================
   language
   ========================================================= */
function applyLang() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.title = t('brand');
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (I18N[LANG][k]) el.textContent = I18N[LANG][k]; });
  $$('[data-i18n-ph]').forEach(el => { const k = el.dataset.i18nPh; if (I18N[LANG][k]) el.placeholder = I18N[LANG][k]; });
  $$('.lang').forEach(b => b.classList.toggle('active', b.dataset.lang === LANG));
  renderAuthMode();
  if (state.user) {
    renderUserLine();
    renderKeyState();
    renderConvs();
    renderMessages();
    renderMemories();
  }
}

/* =========================================================
   auth
   ========================================================= */
function showAuth() {
  $('#authScreen').hidden = false;
  $('#appScreen').hidden = true;
}
function showApp() {
  $('#authScreen').hidden = true;
  $('#appScreen').hidden = false;
}
function authError(msg) {
  const el = $('#authError');
  if (!msg) { el.hidden = true; el.textContent = ''; return; }
  el.hidden = false; el.textContent = msg;
}
function renderAuthMode() {
  const signup = state.authMode === 'signup';
  $('#nameField').hidden = !signup;
  $('#authSubmit').textContent = signup ? t('signup') : t('login');
  $$('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === state.authMode));
  $('#passInput').autocomplete = signup ? 'new-password' : 'current-password';
}

async function doAuth(e) {
  e.preventDefault();
  authError('');
  if (!window.crypto || !crypto.subtle) { authError(t('errSecure')); return; }
  const email = $('#emailInput').value.trim().toLowerCase();
  const pass = $('#passInput').value;
  const name = $('#nameInput').value.trim();
  const signup = state.authMode === 'signup';
  if (signup && !name) { authError(t('errName')); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { authError(t('errEmail')); return; }
  if (pass.length < 8) { authError(t('errPass')); return; }

  const btn = $('#authSubmit');
  btn.disabled = true;
  try {
    const existing = await dbByIndex('users', 'email', email);
    if (signup) {
      if (existing.length) { authError(t('errExists')); return; }
      const { salt, hash } = await derive(pass);
      const user = { id: uid(), name, email, salt, hash, createdAt: Date.now() };
      await dbPut('users', user);
      await startSession(user);
    } else {
      if (!existing.length) { authError(t('errNoUser')); return; }
      const user = existing[0];
      const { hash } = await derive(pass, user.salt);
      if (hash !== user.hash) { authError(t('errWrong')); return; }
      await startSession(user);
    }
  } catch (err) {
    console.error(err);
    authError(t('errNet'));
  } finally {
    btn.disabled = false;
  }
}

async function startSession(user) {
  const token = toHex(crypto.getRandomValues(new Uint8Array(24)));
  const session = { token, userId: user.id, createdAt: Date.now(), expiresAt: Date.now() + 30 * 24 * 3600 * 1000 };
  await dbPut('sessions', session);
  localStorage.setItem('ap_session', token);
  await enterApp(user);
}

async function restoreSession() {
  const token = localStorage.getItem('ap_session');
  if (!token) return false;
  const s = await dbGet('sessions', token);
  if (!s || s.expiresAt < Date.now()) { localStorage.removeItem('ap_session'); return false; }
  const user = await dbGet('users', s.userId);
  if (!user) { localStorage.removeItem('ap_session'); return false; }
  await enterApp(user);
  return true;
}

async function enterApp(user) {
  state.user = user;
  loadSettings();
  showApp();
  await loadConvs();
  await loadMemories();
  renderUserLine();
  renderKeyState();
  applyLang();
  if (state.convs.length) {
    await openConv(state.convs[0].id);
  } else {
    state.activeId = null; state.msgs = [];
    renderConvs(); renderMessages();
  }
  $('#input').focus();
}

function logout() {
  const token = localStorage.getItem('ap_session');
  if (token) dbDel('sessions', token).catch(() => {});
  localStorage.removeItem('ap_session');
  state.user = null; state.convs = []; state.msgs = []; state.memories = []; state.activeId = null;
  $('#emailInput').value = ''; $('#passInput').value = ''; $('#nameInput').value = '';
  showAuth();
  applyLang();
}

/* =========================================================
   conversations & messages
   ========================================================= */
async function loadConvs() {
  const all = await dbByIndex('conversations', 'userId', state.user.id);
  state.convs = all.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}
function renderConvs() {
  const box = $('#convList');
  box.innerHTML = '';
  if (!state.convs.length) {
    box.innerHTML = '<p class="muted small" style="padding:8px 10px">' + esc(LANG === 'ar' ? 'لسه مفيش محادثات.' : 'No chats yet.') + '</p>';
    return;
  }
  state.convs.forEach(c => {
    const row = document.createElement('div');
    row.className = 'conv' + (c.id === state.activeId ? ' active' : '');
    row.innerHTML = '<button class="t" style="all:unset;flex:1;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(c.title || t('newChatTitle')) + '</button>' +
      '<button class="del" title="' + esc(LANG === 'ar' ? 'حذف' : 'Delete') + '">✕</button>';
    row.querySelector('.t').onclick = () => { openConv(c.id); closeSidebar(); };
    row.querySelector('.del').onclick = async (ev) => {
      ev.stopPropagation();
      if (!confirm(t('confirmDelConv'))) return;
      const msgs = await dbByIndex('messages', 'conversationId', c.id);
      for (const m of msgs) await dbDel('messages', m.id);
      await dbDel('conversations', c.id);
      state.convs = state.convs.filter(x => x.id !== c.id);
      if (state.activeId === c.id) { state.activeId = null; state.msgs = []; }
      renderConvs(); renderMessages();
      if (!state.activeId && state.convs.length) await openConv(state.convs[0].id);
    };
    box.appendChild(row);
  });
}
async function openConv(id) {
  state.activeId = id;
  const msgs = await dbByIndex('messages', 'conversationId', id);
  state.msgs = msgs.sort((a, b) => a.createdAt - b.createdAt);
  renderConvs();
  renderMessages();
}
async function ensureConv(firstText) {
  if (state.activeId) return state.convs.find(c => c.id === state.activeId);
  const c = {
    id: uid(), userId: state.user.id,
    title: (firstText || '').slice(0, 48) || t('newChatTitle'),
    createdAt: Date.now(), updatedAt: Date.now()
  };
  await dbPut('conversations', c);
  state.convs.unshift(c);
  state.activeId = c.id;
  state.msgs = [];
  renderConvs();
  return c;
}
async function addMessage(convId, role, text) {
  const m = { id: uid(), conversationId: convId, userId: state.user.id, role, text, createdAt: Date.now() };
  await dbPut('messages', m);
  state.msgs.push(m);
  const c = state.convs.find(x => x.id === convId);
  if (c) { c.updatedAt = Date.now(); await dbPut('conversations', c); }
  renderMessages();
  renderConvs();
  return m;
}
function renderMessages() {
  const box = $('#messages');
  const typing = box.querySelector('.typing');
  box.innerHTML = '';
  state.msgs.forEach(m => {
    const div = document.createElement('div');
    div.className = 'msg ' + (m.role === 'user' ? 'user' : m.role === 'assistant' ? 'bot' : 'sys');
    div.innerHTML = fmt(m.text) + '<span class="meta">' + fmtTime(m.createdAt) + '</span>';
    box.appendChild(div);
  });
  if (typing) box.appendChild(typing);
  const empty = $('#emptyState');
  empty.hidden = state.msgs.length > 0;
  scrollBottom();
}
function scrollBottom() {
  const box = $('#messages');
  box.scrollTop = box.scrollHeight;
}
function showTyping() {
  const box = $('#messages');
  if (box.querySelector('.typing')) return;
  const d = document.createElement('div');
  d.className = 'typing';
  d.innerHTML = '<i></i><i></i><i></i>';
  box.appendChild(d);
  $('#emptyState').hidden = true;
  scrollBottom();
}
function hideTyping() {
  const el = $('#messages').querySelector('.typing');
  if (el) el.remove();
}

/* =========================================================
   memory
   ========================================================= */
async function loadMemories() {
  const all = await dbByIndex('memories', 'userId', state.user.id);
  state.memories = all.sort((a, b) => a.createdAt - b.createdAt);
}
function renderMemories() {
  const box = $('#memoryList');
  if (!box) return;
  box.innerHTML = '';
  if (!state.memories.length) {
    box.innerHTML = '<p class="muted small">' + esc(t('memoryEmpty')) + '</p>';
    return;
  }
  state.memories.slice().reverse().forEach(m => {
    const row = document.createElement('div');
    row.className = 'mem';
    row.innerHTML = '<p>' + esc(m.text) + '</p><button title="' + esc(LANG === 'ar' ? 'حذف' : 'Delete') + '">✕</button>';
    row.querySelector('button').onclick = async () => {
      await dbDel('memories', m.id);
      state.memories = state.memories.filter(x => x.id !== m.id);
      renderMemories();
    };
    box.appendChild(row);
  });
}
async function saveFacts(facts) {
  if (!facts || !facts.length) return;
  let added = 0;
  for (const raw of facts) {
    const text = raw.replace(/^[-•\s]+/, '').trim().slice(0, 220);
    if (text.length < 3) continue;
    if (state.memories.some(m => norm(m.text) === norm(text))) continue;
    const m = { id: uid(), userId: state.user.id, text, createdAt: Date.now() };
    await dbPut('memories', m);
    state.memories.push(m);
    added++;
  }
  if (added) renderMemories();
}

/* =========================================================
   providers
   ========================================================= */
const MEM_RE = /<<MEM>>([\s\S]*?)(?:<<END>>|$)/;
function parseMem(text) {
  let facts = [];
  let clean = text;
  const m = text.match(MEM_RE);
  if (m) {
    facts = m[1].split('||').map(s => s.trim()).filter(Boolean);
    clean = text.replace(MEM_RE, '');
  }
  clean = clean.replace(/<<MEM>>|<<END>>/g, '').trim();
  return { clean, facts };
}

const FREE_MODELS = ['openai-fast', 'gpt-oss-20b', 'openai'];
async function callPollinations(messages) {
  const sys = messages.filter(m => m.role === 'system').map(m => m.content).join('\n\n');
  const rest = messages.filter(m => m.role !== 'system').map(m => ({ role: m.role, content: m.content }));
  const payloadMsgs = sys ? [{ role: 'user', content: 'تعليمات للنظام:\n' + sys }].concat(rest) : rest;
  let last = { kind: 'net' };
  for (const model of FREE_MODELS) {
    let res;
    try {
      res = await fetch('https://text.pollinations.ai/openai?referrer=personal-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, messages: payloadMsgs, temperature: 0.6, private: true })
      });
    } catch (e) {
      throw { kind: 'net' };
    }
    const raw = await res.text().catch(() => '');
    let data = null;
    try { data = JSON.parse(raw); } catch (e) { data = null; }
    const apiErr = data && data.error;
    if (res.status === 402 || (apiErr && apiErr.code === 'FREE_LIMIT')) {
      const msg = (apiErr && apiErr.message) || '';
      const m = msg.match(/after (\d+)\s*s/i);
      throw { kind: 'rate', wait: m ? parseInt(m[1], 10) : 45 };
    }
    if (res.status === 400) { last = { kind: 'model' }; continue; }
    if (!res.ok) { last = { kind: 'net', status: res.status }; continue; }
    let out = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (Array.isArray(out)) out = out.map(p => (p && p.text) || '').join('');
    if (!out || !String(out).trim()) { last = { kind: 'empty' }; continue; }
    return String(out);
  }
  throw last;
}

const GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-2.5-flash', 'gemini-2.0-flash'];
async function callGemini(messages, key) {
  const sys = messages.filter(m => m.role === 'system').map(m => m.content).join('\n');
  const contents = messages.filter(m => m.role !== 'system')
    .map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
  let last = { kind: 'net' };
  for (const model of GEMINI_MODELS) {
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent?key=' + encodeURIComponent(key);
    let res;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sys }] },
          contents,
          generationConfig: { temperature: 0.65, maxOutputTokens: 1024 }
        })
      });
    } catch (e) { throw { kind: 'net' }; }
    if (res.status === 404) { last = { kind: 'model' }; continue; }
    if (res.status === 429) throw { kind: 'rate', wait: 20 };
    if (res.status === 400 || res.status === 403) {
      const txt = await res.text().catch(() => '');
      throw { kind: 'key', detail: txt.slice(0, 160) };
    }
    if (!res.ok) { last = { kind: 'net', status: res.status }; continue; }
    const j = await res.json();
    const cand = j && j.candidates && j.candidates[0];
    const out = ((cand && cand.content && cand.content.parts) || []).map(p => p.text || '').join('').trim();
    if (out) return out;
    last = { kind: 'empty' };
  }
  throw last;
}

async function complete(messages) {
  if (state.settings.geminiKey) return callGemini(messages, state.settings.geminiKey);
  return callPollinations(messages);
}

/* =========================================================
   chat
   ========================================================= */
function systemPrompt() {
  const mem = state.memories.slice(-40).map(m => '- ' + m.text).join('\n');
  const langRule = LANG === 'ar'
    ? 'رد بنفس لغة رسالة المستخدم، وبالعامية المصرية لو كتب عربي.'
    : 'Reply in the same language the user writes in.';
  return [
    'انت مساعد شخصي ذكي وودود ومباشر.',
    langRule,
    'خليك مختصر: من ٢ لـ ٦ أسطر إلا لو المستخدم طلب تفصيل أو شرح طويل.',
    'متخترعش معلومات. لو مش متأكد قول إنك مش متأكد.',
    mem ? 'حاجات المستخدم قالها قبل كده (ذاكرتك عنه):\n' + mem + '\nاستخدمها لو ليها علاقة بالسؤال، ومتعرضهاش كلها مرة واحدة.' : 'لسه مفيش حاجات محفوظة عن المستخدم.',
    'لو المستخدم قال معلومة دائمة عنه (اسمه، مكانه، شغله، تفضيلاته، مواعيد مهمة)، ضيف في آخر ردك سطر واحد بالشكل ده بالظبط:',
    '<<MEM>>المعلومة الأولى||المعلومة الثانية<<END>>',
    'ولو مفيش معلومة جديدة، متكتبش السطر ده خالص.'
  ].join('\n');
}

function buildMessages() {
  const recent = state.msgs.slice(-14).map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text }));
  return [{ role: 'system', content: systemPrompt() }].concat(recent);
}

let rateTimer = null;
function clearNotice() { $('#notice').hidden = true; $('#notice').innerHTML = ''; }
function noticeRetry(msgKey) {
  const n = $('#notice');
  n.hidden = false;
  n.innerHTML = '<span>' + esc(t(msgKey)) + '</span> <button id="retryBtn" class="btn tiny primary">' + esc(t('retry')) + '</button>';
  const b = $('#retryBtn');
  if (b) b.onclick = () => { clearNotice(); reply(); };
}
let autoRetries = 0;
function rateCountdown(sec) {
  clearInterval(rateTimer);
  let left = Math.max(1, Math.ceil(sec));
  const n = $('#notice');
  const paint = () => {
    n.hidden = false;
    if (left > 0) {
      n.innerHTML = '<span>' + esc(t('rateNotice').replace('{s}', left)) + '</span>';
    } else {
      clearInterval(rateTimer);
      if (autoRetries < 3) {
        autoRetries++;
        n.innerHTML = '<span>' + esc(t('retry')) + '…</span>';
        reply();
      } else {
        autoRetries = 0;
        noticeRetry('errModel');
      }
    }
  };
  paint();
  rateTimer = setInterval(() => { left--; paint(); }, 1000);
}

function setBusy(b) {
  state.busy = b;
  $('#sendBtn').disabled = b;
}

async function reply() {
  if (state.busy) return;
  const convId = state.activeId;
  if (!convId) return;
  setBusy(true);
  showTyping();
  try {
    const raw = await complete(buildMessages());
    const { clean, facts } = parseMem(raw);
    hideTyping();
    await addMessage(convId, 'assistant', clean || '…');
    await saveFacts(facts);
    setBusy(false);
  } catch (err) {
    hideTyping();
    setBusy(false);
    console.warn('chat error', err);
    if (err && err.kind === 'rate') { rateCountdown(err.wait || 45); return; }
    if (err && err.kind === 'key') { noticeRetry('errModel'); return; }
    if (err && (err.kind === 'empty' || err.kind === 'model')) { noticeRetry('errModel'); return; }
    noticeRetry('errNet');
  }
}

async function send() {
  const input = $('#input');
  const text = input.value.trim();
  if (!text || state.busy) return;
  input.value = '';
  autosize();
  clearNotice();
  clearInterval(rateTimer);
  autoRetries = 0;
  const conv = await ensureConv(text);
  await addMessage(conv.id, 'user', text);
  if (state.convs.find(c => c.id === conv.id) && state.convs.find(c => c.id === conv.id).title === t('newChatTitle')) {
    // keep
  }
  reply();
}

function autosize() {
  const el = $('#input');
  el.style.height = 'auto';
  el.style.height = Math.min(160, el.scrollHeight) + 'px';
}

/* =========================================================
   settings UI
   ========================================================= */
function renderKeyState() {
  const el = $('#keyState');
  if (!el) return;
  const on = !!(state.settings && state.settings.geminiKey);
  el.textContent = on ? t('keyOn') + ' · ' + t('geminiMode') : t('keyOff') + ' · ' + t('freeMode');
  el.classList.toggle('on', on);
  const rm = $('#removeKeyBtn');
  if (rm) rm.hidden = !on;
}
function renderUserLine() {
  const el = $('#userLine');
  if (!el || !state.user) return;
  el.textContent = state.user.name + ' · ' + state.user.email;
  el.title = state.user.email;
}
function openModal(id) { $('#' + id).hidden = false; }
function closeModal(id) { $('#' + id).hidden = true; }
function closeSidebar() { $('#sidebar').classList.remove('open'); $('#scrim').hidden = true; }

/* =========================================================
   wiring
   ========================================================= */
function wire() {
  $$('.tab').forEach(b => b.onclick = () => { state.authMode = b.dataset.tab; authError(''); renderAuthMode(); });
  $('#authForm').addEventListener('submit', doAuth);

  $('#newChatBtn').onclick = () => { state.activeId = null; state.msgs = []; renderConvs(); renderMessages(); closeSidebar(); $('#input').focus(); };
  $('#newChatBtn2').onclick = () => { state.activeId = null; state.msgs = []; renderConvs(); renderMessages(); closeSidebar(); $('#input').focus(); };
  $('#memoryBtn').onclick = () => { renderMemories(); openModal('memoryModal'); };
  $('#settingsBtn').onclick = () => { renderKeyState(); $('#keyInput').value = ''; openModal('settingsModal'); };
  $('#logoutBtn').onclick = logout;
  $('#menuBtn').onclick = () => { $('#sidebar').classList.add('open'); $('#scrim').hidden = false; };
  $('#scrim').onclick = closeSidebar;
  $$('[data-close]').forEach(b => b.onclick = () => closeModal(b.dataset.close));
  $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.hidden = true; }));

  $('#composer').addEventListener('submit', e => { e.preventDefault(); send(); });
  $('#input').addEventListener('input', autosize);
  $('#input').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(); }
  });

  $('#saveKeyBtn').onclick = () => {
    const v = $('#keyInput').value.trim();
    if (!v) return;
    state.settings.geminiKey = v;
    saveSettings();
    $('#keyInput').value = '';
    renderKeyState();
    clearNotice();
  };
  $('#removeKeyBtn').onclick = () => {
    delete state.settings.geminiKey;
    saveSettings();
    renderKeyState();
    clearNotice();
  };
  $$('.lang').forEach(b => b.onclick = () => {
    LANG = b.dataset.lang;
    localStorage.setItem('ap_lang', LANG);
    applyLang();
  });
  $('#deleteAccountBtn').onclick = async () => {
    if (!confirm(t('confirmDelAcc'))) return;
    const uidv = state.user.id;
    const convs = await dbByIndex('conversations', 'userId', uidv);
    for (const c of convs) {
      const msgs = await dbByIndex('messages', 'conversationId', c.id);
      for (const m of msgs) await dbDel('messages', m.id);
      await dbDel('conversations', c.id);
    }
    const mems = await dbByIndex('memories', 'userId', uidv);
    for (const m of mems) await dbDel('memories', m.id);
    const sess = await dbByIndex('sessions', 'userId', uidv);
    for (const s of sess) await dbDel('sessions', s.token);
    localStorage.removeItem(settingsKey());
    await dbDel('users', uidv);
    localStorage.removeItem('ap_session');
    closeModal('settingsModal');
    state.user = null; state.convs = []; state.msgs = []; state.memories = []; state.activeId = null;
    showAuth();
  };
}

/* =========================================================
   boot
   ========================================================= */
(async function boot() {
  wire();
  applyLang();
  try {
    const ok = await restoreSession();
    if (!ok) { showAuth(); renderAuthMode(); }
  } catch (e) {
    console.error(e);
    showAuth();
  }
})();
