'use strict';
/* ---- きろく（読みこむときに中身をチェック） ---- */
const KEY = 'tokimeki-seal-v1';
const clamp = v => Math.min(92, Math.max(8, Number(v) || 50));
const PAGE_NAMES = ['いちごミルク', 'ソーダ', 'ラベンダー', 'てんし', 'あくま', 'もり', 'うみ', 'さばく', 'しばふ', 'クリスマス', 'お正月', 'ハート', 'ソフト'];
const NEW_IN_V3 = ['santa_san', 'reindeer'];
const NEW_IN_V2 = SEALS.filter(s => ['angel', 'devil', 'animal'].includes(s.cat) && s.rare === 0 && s.id !== 'reindeer').map(s => s.id);
const COLORS = ['いちご', 'ソーダ', 'ラベンダー', 'みかん', 'メロン', 'ミルク', 'そら', 'さくら'];
const PETS = ['りす', 'パンダ', 'うさぎ', 'くま', 'ねこ', 'ぴよ', 'あざらし', 'はりねずみ'];
const rand = n => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const randomText = n => Array.from({ length: n }, () => rand(36).toString(36)).join('');
const word = v => (Number.isInteger(v) && v >= 0 && v < 8 ? v : 0);
const nameOf = p => `${COLORS[p.a]}${PETS[p.b]}ちゃん`;

/* ---- こうかんコード（名前は えらぶだけ。じゆうな文は 入れられない） ---- */
const checksum = text => {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h.toString(36).padStart(4, '0').slice(-4);
};
const makeCode = (me, sealId) => {
  const body = `tk-${me.a}${me.b}-${me.id}-${sealId}-${randomText(4)}`;
  return `${body}-${checksum(body)}`;
};
const GOAL = 10, TRADE_POINTS = 3; // 10まいで プリズム1まい。こうかんで かぞえるのは 1日3まいまで
function parseCode(text) {
  const m = String(text).toLowerCase().match(/(tk-([0-7])([0-7])-([a-z0-9]{6})-([a-z0-9_]{1,12})-[a-z0-9]{4})-([a-z0-9]{4})/);
  if (!m || checksum(m[1]) !== m[6] || !BY_ID.has(m[5])) return null;
  return { code: m[0], a: Number(m[2]), b: Number(m[3]), from: m[4], sealId: m[5] };
}
function load() {
  const fresh = {
    v: 3, own: { egg: 1, chick: 1, cat: 1, seal: 1, hog: 1, santa: 1, tree: 1, heart: 2, star: 2 },
    pages: PAGE_NAMES.map(() => []), last: '', seen: [],
    me: { a: rand(8), b: rand(8), id: randomText(6) }, friends: {}, used: [], sent: [], point: 0, bonus: { day: '', n: 0 },
  };
  for (const id of [...NEW_IN_V2, ...NEW_IN_V3]) fresh.own[id] = 1;
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (!d) return fresh;
    const own = {};
    for (const s of SEALS) {
      const n = Math.floor(Number(d.own[s.id]));
      if (n > 0) own[s.id] = Math.min(n, 999);
    }
    const gifts = [...(d.v >= 2 ? [] : NEW_IN_V2), ...(d.v >= 3 ? [] : NEW_IN_V3)]; // まえの版の人にも くばる
    for (const id of gifts) own[id] = (own[id] || 0) + 1;
    const pages = PAGE_NAMES.map((_, i) => (d.pages[i] || []).filter(p => BY_ID.has(p.id)).slice(0, 200)
      .map(p => ({ id: p.id, x: clamp(p.x), y: clamp(p.y) })));
    const me = d.me && /^[a-z0-9]{6}$/.test(d.me.id) ? { a: word(d.me.a), b: word(d.me.b), id: d.me.id } : fresh.me;
    const friends = {};
    for (const [id, f] of Object.entries(d.friends || {}).slice(0, 200)) {
      if (/^[a-z0-9]{6}$/.test(id)) friends[id] = { a: word(f.a), b: word(f.b), n: Math.min(999, Math.floor(Number(f.n)) || 1) };
    }
    const strings = v => (Array.isArray(v) ? v.filter(x => typeof x === 'string') : []);
    return { v: 3, own, pages, last: String(d.last), seen: strings(d.seen).filter(id => BY_ID.has(id)), me, friends,
      used: strings(d.used).slice(-500), sent: strings(d.sent).filter(c => parseCode(c)).slice(-5),
      point: Math.min(GOAL - 1, Math.max(0, Math.floor(Number(d.point)) || 0)), bonus: { day: String(d.bonus?.day || ''), n: Math.floor(Number(d.bonus?.n)) || 0 } };
  } catch { return fresh; }
}
const state = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { say('このブラウザでは きろくが のこせないみたい…'); } };

/* ---- 画面 ---- */
const $ = id => document.getElementById(id);
const pageEl = $('page');
let current = 0, peeling = false, filter = 'all';
const HELP = '下のシールを タッチすると はれるよ♪ はったシールは 指で うごかせるよ';

// いまあるシールから いちばん はなれた場所をえらぶ
function freeSpot(list) {
  const spots = [[50, 45], [25, 20], [75, 20], [25, 72], [75, 72], [50, 18], [50, 78], [22, 46], [78, 46]];
  const room = ([x, y]) => Math.min(999, ...list.map(p => Math.hypot(p.x - x, p.y - y)));
  const [x, y] = spots.reduce((best, s) => room(s) > room(best) ? s : best);
  return { x, y };
}
function stick(s) {
  if (!state.own[s.id]) return;
  setPeel(false);
  state.pages[current].push({ id: s.id, ...freeSpot(state.pages[current]) });
  if (--state.own[s.id] <= 0) delete state.own[s.id];
  save(); renderPage(); renderTray();
  puni(pageEl.lastElementChild);
  say(s.rare === 3 ? 'プリズムどうしを かさねると…？ なにかが おこるかも！' : 'ぺたっ！指で すきな場所に うごかしてね♡');
}

function say(text) { $('talk').textContent = text; }
function today() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
function puni(el) { el.classList.remove('puni'); void el.offsetWidth; el.classList.add('puni'); }
function place(el, p) { el.style.left = p.x + '%'; el.style.top = p.y + '%'; }

function renderPage() {
  pageEl.className = 'p' + current + (peeling ? ' peeling' : '');
  const bg = document.createElement('div');
  bg.className = 'bg';
  bg.innerHTML = SCENES[current] || '';
  pageEl.replaceChildren(bg, ...state.pages[current].map((p, i) => {
    const el = document.createElement('div');
    el.className = 'seal' + (BY_ID.get(p.id).rare >= 2 ? ' ur' : '');
    el.dataset.i = i;
    el.innerHTML = BY_ID.get(p.id).art; // 上で定義した固定の絵だけ
    place(el, p);
    return el;
  }));
  document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-current', Number(b.dataset.page) === current));
}
function renderTray() {
  const items = SEALS.filter(s => state.own[s.id] && (filter === 'all' || s.cat === filter)).map(s => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'item' + (s.rare >= 2 ? ' ur' : '');
    b.setAttribute('aria-label', `${s.name} ${state.own[s.id]}まい`);
    b.innerHTML = s.art;
    const n = document.createElement('b');
    n.textContent = state.own[s.id];
    b.append(n);
    b.onclick = () => stick(s);
    return b;
  });
  if (!items.length) {
    const p = document.createElement('p');
    p.className = 'empty';
    p.textContent = 'この なかまの シールは いま ないよ';
    items.push(p);
  }
  const tray = $('tray'), left = tray.scrollLeft;
  tray.replaceChildren(...items);
  tray.scrollLeft = left;
  const seen = new Set([...state.seen, ...Object.keys(state.own), ...state.pages.flat().map(p => p.id)]);
  if (seen.size !== state.seen.length) { state.seen = [...seen]; save(); }
  const book = SEALS.filter(s => s.rare < 4); // ハーフは おまけなので 数に 入れない
  $('count').textContent = `あつめた ${book.filter(s => seen.has(s.id)).length}/${book.length}　🎁あと${GOAL - state.point}`;
  const done = state.last === today();
  $('gacha').disabled = done;
  $('gacha').textContent = done ? 'また あした♪' : 'たまごをわる';
}
function setPeel(on) {
  peeling = on;
  $('peel').setAttribute('aria-pressed', on);
  pageEl.classList.toggle('peeling', on);
}

/* ---- ぺたっと はる・うごかす・はがす ---- */
let drag = null;
const pos = e => {
  const r = pageEl.getBoundingClientRect();
  return { x: clamp((e.clientX - r.left) / r.width * 100), y: clamp((e.clientY - r.top) / r.height * 100) };
};
pageEl.addEventListener('pointerdown', e => {
  if (drag) return;
  const el = e.target.closest('.seal');
  if (el) {
    const i = Number(el.dataset.i), p = state.pages[current][i];
    if (peeling) {
      state.pages[current].splice(i, 1);
      state.own[p.id] = (state.own[p.id] || 0) + 1;
      save(); renderPage(); renderTray();
      return;
    }
    drag = { el, p, id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
    pageEl.setPointerCapture(e.pointerId);
  }
});
pageEl.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
  if (drag.moved) { Object.assign(drag.p, pos(e)); place(drag.el, drag.p); }
});
const drop = e => {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag;
  drag = null;
  if (d.moved) { save(); fuse(d.p); } else { puni(d.el); say('ぷにっ♪'); }
};
pageEl.addEventListener('pointerup', drop);
pageEl.addEventListener('pointercancel', drop);

/* ---- がったい（プリズムどうしを かさねると ハーフに） ---- */
function fuse(p) {
  if (BY_ID.get(p.id).rare !== 3) return;
  const r = pageEl.getBoundingClientRect(), list = state.pages[current];
  const near = list.filter(q => q !== p && BY_ID.get(q.id).rare === 3 && Math.hypot((q.x - p.x) * r.width, (q.y - p.y) * r.height) / 100 < r.width * .14);
  if (!near.length) return;
  const q = near.find(o => o.id !== p.id);
  if (!q) return say('おなじ プリズムだね。ちがう プリズムと かさねてみて！');
  if (!confirm(`「${BY_ID.get(p.id).name}」と「${BY_ID.get(q.id).name}」を がったいする？（2まいが ハーフシール 1まいに なるよ）`)) return;
  const half = BY_ID.get(halfId(p.id, q.id));
  state.pages[current] = [...list.filter(o => o !== p && o !== q), { id: half.id, x: q.x, y: q.y }];
  save(); renderPage(); renderTray();
  reveal(half, 'がったい ちゅう…！');
  say('ハーフシール たんじょう！');
}

/* ---- たまごガチャ ---- */
let prize = null;
function addPoint(trade) {
  if (trade) {
    if (state.bonus.day !== today()) state.bonus = { day: today(), n: 0 };
    if (state.bonus.n >= TRADE_POINTS) return;
    state.bonus.n++;
  }
  if (++state.point < GOAL) return;
  state.point = 0;
  const all = SEALS.filter(s => s.rare === 3), fresh = all.filter(s => !state.seen.includes(s.id)); // まだ ないものから 出す
  const list = fresh.length ? fresh : all;
  prize = list[rand(list.length)];
  state.own[prize.id] = Math.min(999, (state.own[prize.id] || 0) + 1);
}
function showPrize() {
  if (!prize) return;
  const p = prize;
  prize = null;
  reveal(p, `${GOAL}まい あつまった！ なにかが くるよ…！`);
}
const eggArt = svg(puffy(EGG, '#fff0b8', '<path d="M17 56l12-9l11 10l11-10l11 10l11-10l10 9" fill="none" stroke="#ff9fc4" stroke-width="5"/>' + face(68)));
$('gacha').onclick = () => {
  if (state.last === today()) return renderTray();
  const roll = Math.random();
  const rare = roll < 0.02 ? 2 : roll < 0.14 ? 1 : 0; // ちょうレアは 2%
  const pool = SEALS.filter(s => s.rare === rare);
  const got = pool[Math.floor(Math.random() * pool.length)];
  state.own[got.id] = (state.own[got.id] || 0) + 1;
  state.last = today();
  addPoint(false);
  save(); renderTray();
  reveal(got, 'なにが でるかな…？');
};
function reveal(got, wait) {
  const egg = $('egg');
  egg.className = 'shake';
  egg.innerHTML = eggArt;
  $('gotName').textContent = wait;
  $('close').disabled = true;
  $('modal').hidden = false;
  setTimeout(() => {
    egg.className = 'pop';
    egg.innerHTML = got.art;
    $('gotName').textContent = ['', '✨キラキラ✨ ', '🌟ちょうレア🌟 ', '🌈グレードアップ🌈 ', '💞がったい💞 '][got.rare] + got.name;
    if (got.rare >= 2) egg.classList.add('ur');
    $('close').disabled = false;
    $('close').focus();
  }, 1300);
}
$('close').onclick = () => { $('modal').hidden = true; showPrize(); };
$('peel').onclick = () => { setPeel(!peeling); say(peeling ? 'はがしたい シールを タッチしてね' : 'はがすの おしまい！'); };
$('tabs').replaceChildren(...PAGE_NAMES.map((name, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.page = i;
  b.textContent = name;
  b.onclick = () => { current = i; renderPage(); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
  return b;
}));
document.querySelectorAll('#filters button').forEach(b => b.onclick = () => {
  filter = b.dataset.cat;
  document.querySelectorAll('#filters button').forEach(o => o.setAttribute('aria-pressed', o === b));
  $('tray').scrollLeft = 0;
  renderTray();
});

/* ---- こうかん ---- */
const option = (value, text) => Object.assign(document.createElement('option'), { value, textContent: text });
$('myColor').replaceChildren(...COLORS.map((c, i) => option(i, c)));
$('myPet').replaceChildren(...PETS.map((c, i) => option(i, c)));
function renderTrade() {
  $('myColor').value = state.me.a;
  $('myPet').value = state.me.b;
  const mine = SEALS.filter(s => state.own[s.id]);
  $('give').replaceChildren(...mine.map(s => option(s.id, `${s.name}（${state.own[s.id]}まい）`)));
  $('make').disabled = !mine.length;
  $('sent').replaceChildren(...[...state.sent].reverse().map(code => {
    const li = document.createElement('li');
    li.textContent = `${BY_ID.get(parseCode(code).sealId).name}： ${code}`;
    return li;
  }));
  const friends = Object.values(state.friends);
  $('friendCount').textContent = `ともだち ${friends.length}人`;
  $('friends').replaceChildren(...friends.map(f => {
    const li = document.createElement('li');
    li.textContent = `${nameOf(f)} … ${f.n}回 もらったよ`;
    return li;
  }));
}
const setName = () => { state.me.a = Number($('myColor').value); state.me.b = Number($('myPet').value); save(); };
$('myColor').onchange = setName;
$('myPet').onchange = setName;
$('trade').onclick = () => { $('code').value = ''; $('input').value = ''; $('tradeMsg').textContent = ''; renderTrade(); $('tradeModal').hidden = false; };
$('tradeClose').onclick = () => { $('tradeModal').hidden = true; };
$('make').onclick = () => {
  const s = BY_ID.get($('give').value);
  if (!s || !state.own[s.id] || !confirm(`「${s.name}」を 1まい あげる？（じぶんの シールは 1まい へるよ）`)) return;
  const code = makeCode(state.me, s.id);
  if (--state.own[s.id] <= 0) delete state.own[s.id];
  state.sent = [...state.sent, code].slice(-5);
  save(); renderTray(); renderTrade();
  $('code').value = code;
  $('tradeMsg').textContent = 'コードを 友だちに おくってね';
};
$('copy').onclick = async () => {
  const code = $('code').value;
  if (!code) return;
  try {
    if (navigator.share) await navigator.share({ text: code });
    else { await navigator.clipboard.writeText(code); $('tradeMsg').textContent = 'コピーしたよ'; }
  } catch { $('code').select(); $('tradeMsg').textContent = 'コードを 長おしして コピーしてね'; }
};
$('take').onclick = () => {
  const got = parseCode($('input').value);
  const fail = !got ? 'コードが ちがうみたい' : got.from === state.me.id ? 'じぶんの コードは つかえないよ'
    : state.used.includes(got.code) ? 'その コードは もう つかったよ' : '';
  if (fail) { $('tradeMsg').textContent = fail; return; }
  state.own[got.sealId] = Math.min(999, (state.own[got.sealId] || 0) + 1);
  state.used = [...state.used, got.code].slice(-500);
  const isNew = !state.friends[got.from];
  state.friends[got.from] = { a: got.a, b: got.b, n: (state.friends[got.from]?.n || 0) + 1 };
  addPoint(true);
  save(); renderTray(); renderTrade();
  $('input').value = '';
  $('tradeMsg').textContent = `${nameOf(got)}から「${BY_ID.get(got.sealId).name}」が とどいたよ！${isNew ? ' あたらしい ともだちだね♪' : ''}`;
  if (prize) { $('tradeModal').hidden = true; showPrize(); }
};

const FRIENDS = [buddy(shellHat), chick(false), seal(false), cat(false), hog(false)];
let friend = 0;
$('mascot').innerHTML = FRIENDS[0];
$('mascot').onclick = () => { friend = (friend + 1) % FRIENDS.length; $('mascot').innerHTML = FRIENDS[friend]; };
renderPage();
renderTray();
save();
say(HELP);
