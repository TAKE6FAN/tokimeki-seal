'use strict';
/* ---- きろく（読みこむときに中身をチェック） ---- */
const KEY = 'tokimeki-seal-v1';
const clamp = v => Math.min(92, Math.max(8, Number(v) || 50));
const PAGE_NAMES = ['いちごミルク', 'ソーダ', 'ラベンダー', 'てんし', 'あくま', 'もり', 'うみ', 'さばく', 'しばふ', 'クリスマス', 'お正月', 'ハート', 'ソフト', 'まち', 'うちゅう', 'ユニコーン'];
const TAB_ORDER = [0, 2, 14, 1, 3, 4, 8, 6, 9, 15, 10, 11, 12, 7, 5, 13]; // 長い名前を 上下に そろえて、2段に おさめる
const NEW_IN_V3 = ['santa_san', 'reindeer'];
const NEW_IN_V4 = [...HEROES, ...KAIJUS].map(([id]) => id);
const NEW_IN_V5 = ['sori'];
const NEW_IN_V2 = SEALS.filter(s => ['angel', 'devil', 'animal'].includes(s.cat) && s.rare === 0 && s.id !== 'reindeer').map(s => s.id);
const COLORS = ['いちご', 'ソーダ', 'ラベンダー', 'みかん', 'メロン', 'ミルク', 'そら', 'さくら'];
const PETS = ['りす', 'パンダ', 'うさぎ', 'くま', 'ねこ', 'ぴよ', 'あざらし', 'はりねずみ'];
const rand = n => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const randomText = n => Array.from({ length: n }, () => rand(36).toString(36)).join('');
const word = v => (Number.isInteger(v) && v >= 0 && v < 8 ? v : 0);
// じぶんで 書く なまえ（8もじまで）。見えない文字や 改行は のぞく
const cleanNick = v => Array.from((typeof v === 'string' ? v : '').normalize('NFC').replace(/[\p{C}\p{Z}]+/gu, ' ').trim()).slice(0, 8).join('').trim();
const nameOf = p => p.nick || `${COLORS[p.a]}${PETS[p.b]}ちゃん`; // 名前を 書く前の 版の人は 2つの言葉の 名前

/* ---- こうかんコード（名前も コードの中に 入れて とどける） ---- */
const toHex = text => Array.from({ length: text.length }, (_, i) => text.charCodeAt(i).toString(16).padStart(4, '0')).join('');
const fromHex = hex => String.fromCharCode(...(hex.match(/.{4}/g) || []).map(h => parseInt(h, 16)));
const checksum = text => {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h.toString(36).padStart(4, '0').slice(-4);
};
const makeCode = (me, sealId) => {
  const body = `tk-${me.a}${me.b}-${me.id}-${sealId}-${randomText(4)}${me.nick ? `-n${toHex(me.nick)}` : ''}`;
  return `${body}-${checksum(body)}`;
};
const PAGE_MAX = 200; // 1まいの シートに はれる 数
const GOAL = 10, TRADE_POINTS = 3; // 10まいで プリズム1まい。こうかんで かぞえるのは 1日3まいまで
function parseCode(text) {
  const m = String(text).toLowerCase().match(/(tk-([0-7])([0-7])-([a-z0-9]{6})-([a-z0-9_]{1,12})-[a-z0-9]{4}(?:-n((?:[0-9a-f]{4}){1,16}))?)-([a-z0-9]{4})/);
  if (!m || checksum(m[1]) !== m[7] || !BY_ID.has(m[5])) return null;
  return { code: m[0], a: Number(m[2]), b: Number(m[3]), from: m[4], sealId: m[5], nick: cleanNick(fromHex(m[6] || '')) };
}
function load() {
  const fresh = {
    v: 5, own: { egg: 1, chick: 1, cat: 1, seal: 1, hog: 1, santa: 1, tree: 1, heart: 2, star: 2 },
    pages: PAGE_NAMES.map(() => []), last: '', seen: [],
    me: { a: rand(8), b: rand(8), id: randomText(6), nick: '' }, friends: {}, used: [], sent: [], point: 0, bonus: { day: '', n: 0 },
  };
  for (const id of [...NEW_IN_V2, ...NEW_IN_V3, ...NEW_IN_V4, ...NEW_IN_V5]) fresh.own[id] = 1;
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (!d) return fresh;
    const own = {};
    for (const s of SEALS) {
      const n = Math.floor(Number(d.own[s.id]));
      if (n > 0) own[s.id] = Math.min(n, 999);
    }
    const gifts = [...(d.v >= 2 ? [] : NEW_IN_V2), ...(d.v >= 3 ? [] : NEW_IN_V3), ...(d.v >= 4 ? [] : NEW_IN_V4), ...(d.v >= 5 ? [] : NEW_IN_V5)]; // まえの版の人にも くばる
    for (const id of gifts) own[id] = (own[id] || 0) + 1;
    const pages = PAGE_NAMES.map((_, i) => (d.pages[i] || []).filter(p => BY_ID.has(p.id))
      .map(p => ({ id: p.id, x: clamp(p.x), y: clamp(p.y) })));
    for (const list of pages) for (const p of list.splice(PAGE_MAX)) own[p.id] = (own[p.id] || 0) + 1; // あふれた ぶんは 手元に もどす
    const me = d.me && /^[a-z0-9]{6}$/.test(d.me.id) ? { a: word(d.me.a), b: word(d.me.b), id: d.me.id, nick: cleanNick(d.me.nick) } : fresh.me;
    const friends = {};
    for (const [id, f] of Object.entries(d.friends || {}).slice(0, 200)) {
      if (/^[a-z0-9]{6}$/.test(id)) friends[id] = { a: word(f.a), b: word(f.b), nick: cleanNick(f.nick), n: Math.min(999, Math.floor(Number(f.n)) || 1) };
    }
    const strings = v => (Array.isArray(v) ? v.filter(x => typeof x === 'string') : []);
    return { v: 5, own, pages, last: String(d.last), seen: strings(d.seen).filter(id => BY_ID.has(id)), me, friends,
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
const HELP = 'タッチで はれるよ♪ 指で うごかせるよ';

// いまあるシールから いちばん はなれた場所をえらぶ
function freeSpot(list) {
  const spots = [[50, 45], [25, 20], [75, 20], [25, 72], [75, 72], [50, 18], [50, 78], [22, 46], [78, 46]];
  const room = ([x, y]) => Math.min(999, ...list.map(p => Math.hypot(p.x - x, p.y - y)));
  const [x, y] = spots.reduce((best, s) => room(s) > room(best) ? s : best);
  return { x, y };
}
function stick(s) {
  if (!state.own[s.id]) return;
  if (state.pages[current].length >= PAGE_MAX) return say('この シートは いっぱいだよ。ほかの シートに はってね');
  setPeel(false);
  state.pages[current].push({ id: s.id, ...freeSpot(state.pages[current]) });
  if (--state.own[s.id] <= 0) delete state.own[s.id];
  save(); renderPage(); renderTray();
  puni(pageEl.lastElementChild); boing();
  say('ぺたっ！ 指で うごかしてね♡');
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
// 手元に ないシール: 貼ってあるシートの番号。どこにも なければ -1（プレゼントした）。いま 開いているシートを 先に見る
const whereIs = id => (state.pages[current].some(p => p.id === id) ? current : state.pages.findIndex(list => list.some(p => p.id === id)));
function findSeal(s) {
  const i = whereIs(s.id);
  if (i < 0) return say(`「${s.name}」は プレゼントしたよ🎁 たまごか こうかんで また 会えるかも`);
  current = i; renderPage(); renderTray();
  state.pages[i].forEach((p, k) => { if (p.id === s.id) puni(pageEl.querySelector(`[data-i="${k}"]`)); });
  say(`「${s.name}」は「${PAGE_NAMES[i]}」に いるよ！ もどすなら「はがす」を 押してね`);
}
function renderTray() {
  const seen = new Set([...state.seen, ...Object.keys(state.own), ...state.pages.flat().map(p => p.id)]);
  if (seen.size !== state.seen.length) { state.seen = [...seen]; save(); }
  const items = SEALS.filter(s => seen.has(s.id) && (filter === 'all' || s.cat === filter)).map(s => {
    const have = state.own[s.id], at = have ? 0 : whereIs(s.id), away = at < 0 ? 'プレゼントしたよ' : `${PAGE_NAMES[at]}に はってあるよ`;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'item' + (s.rare >= 2 ? ' ur' : '') + (have ? '' : ' away');
    b.setAttribute('aria-label', `${s.name} ${have ? `${have}まい` : away}`);
    b.innerHTML = s.art;
    const n = document.createElement('b');
    n.textContent = have || (at < 0 ? '🎁' : PAGE_NAMES[at]);
    b.append(n);
    b.onclick = () => (have ? stick(s) : findSeal(s));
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
  $('count').textContent = `あつめた ${seen.size}/${SEALS.length}`;
  $('goal').textContent = `🌈プリズムまで あと${GOAL - state.point}まい`;
  const done = state.last === today();
  $('gacha').disabled = done;
  $('gacha').textContent = done ? 'また あした♪' : 'たまごをわる';
}
$('goal').onclick = () => say(`あと${GOAL - state.point}まい もらうと、キラキラの プリズムシールが 出るよ！ たまごか こうかんで もらってね`);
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
  if (drag.moved) save(); else { puni(drag.el); boing(); say('ぼよ〜ん♪'); }
  drag = null;
};
pageEl.addEventListener('pointerup', drop);
pageEl.addEventListener('pointercancel', drop);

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
    $('gotName').textContent = ['', '✨キラキラ✨ ', '🌟ちょうレア🌟 ', '🌈グレードアップ🌈 '][got.rare] + got.name;
    if (got.rare >= 2) egg.classList.add('ur');
    $('close').disabled = false;
    $('close').focus();
  }, 1300);
}
$('close').onclick = () => { $('modal').hidden = true; showPrize(); };
$('peel').onclick = () => { setPeel(!peeling); say(peeling ? 'はがしたい シールを タッチしてね' : 'はがすの おしまい！'); };
$('tabs').replaceChildren(...TAB_ORDER.map(i => {
  const name = PAGE_NAMES[i];
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.page = i;
  b.textContent = name;
  b.onclick = () => { current = i; renderPage(); renderTray(); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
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
function renderTrade() {
  $('nick').value = state.me.nick;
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
$('nick').oninput = () => { state.me.nick = cleanNick($('nick').value); save(); };
$('nick').onchange = () => { $('nick').value = state.me.nick; };
$('trade').onclick = () => { $('code').value = ''; $('input').value = ''; $('tradeMsg').textContent = ''; renderTrade(); $('tradeModal').hidden = false; };
$('tradeClose').onclick = () => { $('tradeModal').hidden = true; };
$('make').onclick = () => {
  if (!state.me.nick) { $('tradeMsg').textContent = 'さきに「わたしの なまえ」を かいてね'; $('nick').focus(); return; }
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
  const done = 'コピーしたよ！ LINEなどに はりつけて おくってね';
  if (navigator.share) {
    try { await navigator.share({ text: code }); return; } catch (e) { if (e.name === 'AbortError') return; } // とじただけ
  }
  try { await navigator.clipboard.writeText(code); $('tradeMsg').textContent = done; return; } catch { /* つぎの 方法へ */ }
  $('code').focus(); $('code').setSelectionRange(0, code.length);
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { /* 長おしを おねがいする */ }
  $('tradeMsg').textContent = ok ? done : 'コードを 長おしして コピーしてね';
};
function receive() {
  const got = parseCode($('input').value);
  const fail = !got ? 'コードが ちがうみたい' : got.from === state.me.id ? 'じぶんの コードは つかえないよ'
    : state.used.includes(got.code) ? 'その コードは もう つかったよ' : '';
  $('input').blur(); // キーボードを しまう
  if (fail) { $('tradeMsg').textContent = fail; return; }
  state.own[got.sealId] = Math.min(999, (state.own[got.sealId] || 0) + 1);
  state.used = [...state.used, got.code].slice(-500);
  const isNew = !state.friends[got.from];
  state.friends[got.from] = { a: got.a, b: got.b, nick: got.nick, n: (state.friends[got.from]?.n || 0) + 1 };
  addPoint(true);
  save(); renderTray(); renderTrade();
  $('input').value = '';
  $('tradeMsg').textContent = `${nameOf(got)}から「${BY_ID.get(got.sealId).name}」が とどいたよ！${isNew ? ' あたらしい ともだちだね♪' : ''}`;
  if (prize) { $('tradeModal').hidden = true; showPrize(); }
}
const showMsg = () => $('tradeMsg').scrollIntoView({ block: 'nearest' });
$('take').onclick = () => { receive(); showMsg(); };
$('paste').onclick = async () => { // コピーした コードを よんで、そのまま うけとる
  let text = null;
  try { text = await navigator.clipboard.readText(); } catch { /* よめない ブラウザや、「ペースト」を 押さなかったとき */ }
  const code = text?.match(/tk-[a-z0-9_-]+/i);
  if (code) { $('input').value = code[0].slice(0, 300); receive(); }
  else $('tradeMsg').textContent = text === null ? 'うまく はりつけられなかったよ。上の らんを 長くおして「ペースト」を えらんでね'
    : 'コードが コピーされていないみたい。「tk-」から はじまる 文字を コピーしてね';
  showMsg();
};
$('nick').onkeydown = $('input').onkeydown = e => {
  if (e.key !== 'Enter' || e.isComposing) return;
  if (e.target.id === 'input') { receive(); showMsg(); } else e.target.blur();
};
$('nickOk').onclick = () => $('nick').blur();
$('tradeModal').onclick = e => { if (e.target === e.currentTarget) document.activeElement?.blur(); }; // まわりを 押すと キーボードを しまう
// スマホで らんを さわると、その らんだけを キーボードの 上に 大きく 見せる
function typing() {
  const box = $('tradeModal'), el = document.activeElement, vv = window.visualViewport;
  const now = matchMedia('(pointer: coarse)').matches && el?.matches('#nick, #input') ? el.closest('.part') : null;
  box.classList.toggle('typing', !!now);
  box.querySelectorAll('.part').forEach(p => p.classList.toggle('now', p === now));
  box.style.top = now && vv ? `${vv.offsetTop}px` : '';
  box.style.height = now && vv ? `${vv.height}px` : '';
}
$('tradeModal').addEventListener('focusin', e => { if (e.target.matches('#nick, #input')) typing(); });
$('tradeModal').addEventListener('focusout', () => setTimeout(typing, 250)); // すぐ もどすと、押した ボタンが 逃げてしまう
window.visualViewport?.addEventListener('resize', typing);
window.visualViewport?.addEventListener('scroll', typing);

/* ---- おんがく（4 Music Box Tracks より「cute tune」 作曲 Aureolus_Omicron・CC0） ---- */
const BGM_URL = 'bgm.mp3?v=3.63';
const BGM_PAD = .5, BGM_LEN = 6048006 / 44100; // 前後の のりしろを のぞいた まん中だけを くり返す
let audio = null, bgm = null, gain = null, tune = null, begun = 0, stale = false, musicOn = false, volume = 50;
try {
  musicOn = localStorage.getItem('tokimeki-seal-music') === 'on';
  const v = localStorage.getItem('tokimeki-seal-volume');
  if (v !== null && v >= 0 && v <= 100) volume = Number(v);
} catch { /* 保存できなくても 鳴らせる */ }
const loudness = () => 1.5 * (volume / 100) ** 1.5; // 耳には このくらいの 曲線が 自然に 聞こえる
function newCtx() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  ctx.onstatechange = () => { if (ctx.state === 'interrupted') stale = true; }; // 電話などで 止められた
  return ctx;
}
async function loadBgm(from = 0) { // オンにした 人だけが 読みこむ
  const ctx = audio;
  if (!tune) {
    const res = await fetch(BGM_URL);
    if (!res.ok) throw new Error('bgm');
    const data = await res.arrayBuffer();
    tune = await new Promise((ok, ng) => ctx.decodeAudioData(data, ok, ng));
  }
  const src = ctx.createBufferSource();
  gain = ctx.createGain();
  src.buffer = tune;
  src.loop = true; src.loopStart = BGM_PAD; src.loopEnd = BGM_PAD + BGM_LEN;
  gain.gain.value = loudness();
  src.connect(gain).connect(ctx.destination);
  src.start(0, BGM_PAD + from);
  begun = ctx.currentTime - from;
  return src;
}
function syncMusic(from) { // 画面を さわった あとでないと、スマホは 音を 出せない
  $('music').textContent = musicOn ? '♪ オン' : '♪ オフ';
  $('music').classList.toggle('on', musicOn);
  $('musicSw').textContent = musicOn ? 'オン' : 'オフ';
  $('musicSw').setAttribute('aria-checked', musicOn);
  if (!musicOn || document.hidden) { audio?.suspend(); return; }
  if (!audio) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return;
    audio = newCtx();
  }
  audio.resume();
  bgm ||= loadBgm(from).catch(() => {
    bgm = null; musicOn = false; syncMusic();
    say('おんがくを 読みこめなかったよ。電波の いいところで もういちど ためしてね');
  });
}
// iPhone は、ほかのアプリや 電話から もどると「鳴っている」と 言いながら 音が 出ないことがある。つぎに さわったときに 作りなおす
function wakeSound() {
  if (!stale || document.hidden) return;
  stale = false;
  fx?.close().catch(() => {}); fx = null;
  if (!tune || !audio) return; // 読みこみの とちゅうは そのまま
  const from = (audio.currentTime - begun) % BGM_LEN; // つづきから
  audio.close().catch(() => {}); audio = bgm = gain = null;
  syncMusic(from);
}
const remember = (key, value) => { try { localStorage.setItem(`tokimeki-seal-${key}`, value); } catch { /* つぎに 開いたときは はじめの 設定 */ } };
function openSound(open) {
  $('sound').hidden = !open;
  $('music').setAttribute('aria-expanded', open);
}
function setMusic(on) {
  musicOn = on;
  remember('music', on ? 'on' : 'off');
  syncMusic();
  say(on ? 'おんがく スタート♪ 聞こえないときは 音量と マナーモードを みてね' : 'おんがくを とめたよ');
}
$('volume').value = volume;
$('volNum').textContent = volume;
$('volume').oninput = () => {
  volume = Number($('volume').value);
  $('volNum').textContent = volume;
  gain?.gain.setTargetAtTime(loudness(), audio.currentTime, .03);
};
$('volume').onchange = () => remember('volume', volume);
$('music').onclick = () => openSound($('sound').hidden);
$('musicSw').onclick = () => setMusic(!musicOn);
document.addEventListener('pointerdown', e => { if (!e.target.closest('#sound, #music')) openSound(false); });
document.addEventListener('visibilitychange', () => { if (document.hidden) stale = true; syncMusic(); });
document.addEventListener('pointerup', wakeSound, true); // シールの 音より 先に
document.addEventListener('click', e => { if (musicOn && audio?.state !== 'running' && !e.target.closest('#music, #sound')) syncMusic(); });

/* ---- ぼよ〜ん（シールを さわったときの音。その場で つくる） ---- */
let fx = null, boingOn = true;
try { boingOn = localStorage.getItem('tokimeki-seal-boing') !== 'off'; } catch { /* はじめは オン */ }
const BOING = .62; // 長さ（秒）
function playBoing(ctx, out, t, rate) { // 音の高さが はずみながら おさまっていく
  const n = 48, curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1) * BOING;
    curve[i] = rate * (230 + 190 * Math.exp(-3.2 * x) * Math.sin(2 * Math.PI * 7.5 * x) + 60 * x);
  }
  for (const [type, k, v] of [['triangle', 1, .5], ['sine', 2, .16]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.detune.value = 1200 * Math.log2(k);
    o.frequency.setValueCurveAtTime(curve, t, BOING);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + .012);
    g.gain.exponentialRampToValueAtTime(.001, t + BOING);
    o.connect(g).connect(out);
    o.start(t); o.stop(t + BOING);
  }
}
function boing() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!boingOn || !Ctx) return;
  fx ||= newCtx();
  const go = () => playBoing(fx, fx.destination, fx.currentTime + .01, .85 + Math.random() * .4); // まいかい 少し ちがう高さ
  if (fx.state === 'running') go(); else fx.resume().then(go, () => {});
}
const showBoing = () => { $('boingSw').textContent = boingOn ? 'オン' : 'オフ'; $('boingSw').setAttribute('aria-checked', boingOn); };
$('boingSw').onclick = () => { boingOn = !boingOn; remember('boing', boingOn ? 'on' : 'off'); showBoing(); boing(); };
showBoing();

// アプリの中のブラウザは 高さを 大きめに 伝えることがあるので、本当に 見えている 高さに 合わせる
function fit() {
  if (document.activeElement?.matches('input:not([type=range]), select')) return; // キーボードが 出ている あいだは 変えない
  document.querySelector('main').style.height = `${Math.floor(Math.min(innerHeight, (window.visualViewport?.height || innerHeight) * (window.visualViewport?.scale || 1)))}px`;
}
addEventListener('resize', fit);
window.visualViewport?.addEventListener('resize', fit);
fit();

const FRIENDS = [buddy(shellHat), chick(false), seal(false), cat(false), hog(false)];
let friend = 0;
$('mascot').innerHTML = FRIENDS[0];
$('mascot').onclick = () => { friend = (friend + 1) % FRIENDS.length; $('mascot').innerHTML = FRIENDS[friend]; };
renderPage();
renderTray();
save();
say(HELP);
syncMusic();
