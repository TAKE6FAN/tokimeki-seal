'use strict';
/* ---- 絵（すべてオリジナルのSVG） ---- */
const LINE = '#8a6079';
const svg = body => `<svg viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
// 白いふち + 本体 + つや で、ぷっくりシール風にする
const puffy = (d, fill, extra = '') =>
  `<path d="${d}" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="${fill}" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>${extra}` +
  `<ellipse cx="34" cy="36" rx="7" ry="4" fill="#fff" opacity=".75" transform="rotate(-35 34 36)"/>`;
const face = (y = 60, sleepy = false) =>
  (sleepy
    ? `<path d="M34 ${y}q5 4 10 0M56 ${y}q5 4 10 0" fill="none" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="39" cy="${y}" r="4" fill="${LINE}"/><circle cx="61" cy="${y}" r="4" fill="${LINE}"/>` +
      `<circle cx="40.5" cy="${y - 1.5}" r="1.4" fill="#fff"/><circle cx="62.5" cy="${y - 1.5}" r="1.4" fill="#fff"/>`) +
  `<path d="M45 ${y + 6}q2.500 4 5 0q2.500 4 5 0" fill="none" stroke="${LINE}" stroke-width="2.2" stroke-linecap="round"/>` +
  `<ellipse cx="29" cy="${y + 7}" rx="6" ry="3.500" fill="#ff9fbd" opacity=".75"/><ellipse cx="71" cy="${y + 7}" rx="6" ry="3.500" fill="#ff9fbd" opacity=".75"/>`;

// オリジナルキャラ「ぽわたま」: くもみたいな体に、たまごのから
const BODY = 'M50 26c14 0 22 7 25 16c10 2 14 11 11 19c6 8 2 19-8 21c-4 8-18 10-28 8c-10 2-24 0-28-8c-10-2-14-13-8-21c-3-8 1-17 11-19c3-9 11-16 25-16z';
const SHELL = 'M31 31c2-16 11-23 19-23s17 7 19 23l-7-5l-6 7l-6-7l-6 7l-6-7z';
const buddy = (hat, color = '#fffdf3', sleepy = false) => svg(puffy(BODY, color, face(58, sleepy)) + hat);
const shellHat = `<path d="${SHELL}" fill="#fff0b8" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>`;
const santaHat = `<path d="M30 32q6-26 34-22q12 3 14 18q-8-10-14-7l5 11z" fill="#ff8fa8" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/><rect x="27" y="28" width="46" height="10" rx="5" fill="#fff" stroke="${LINE}" stroke-width="2.5"/><circle cx="79" cy="30" r="6" fill="#fff" stroke="${LINE}" stroke-width="2.5"/>`;
const berryHat = `<path d="M32 27q0-14 18-14t18 14q-5 9-18 9t-18-9z" fill="#ff8fa8" stroke="${LINE}" stroke-width="2.5"/><path d="M40 14l10 5l10-5l-5-6l-5 4l-5-4z" fill="#a9dc9a" stroke="${LINE}" stroke-width="2"/><g fill="#fff"><circle cx="42" cy="24" r="1.8"/><circle cx="52" cy="29" r="1.8"/><circle cx="60" cy="23" r="1.8"/></g>`;
const sprout = `<path d="M50 26v-9" stroke="${LINE}" stroke-width="3"/><path d="M50 18q-15 1-16-12q15-2 16 12q1-14 16-12q-1 13-16 12z" fill="#b8e6a3" stroke="${LINE}" stroke-width="2.5"/>`;

const PA = (d, fill) => `<path d="${d}" fill="${fill}" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>`;
const chick = sleepy => svg(puffy('M50 20c24 0 36 20 36 40s-12 30-36 30s-36-10-36-30s12-40 36-40z', '#ffe98f',
  PA('M28 30q0-16 22-16t22 16q-5 8-9 1q-6 12-13 1q-6 9-12 0q-5 6-10-2z', '#d99a6c') + face(57, sleepy)));
const cat = sleepy => svg(puffy('M22 16l18 14q10-4 20 0l18-14l4 30c8 14 8 32-8 40c-12 7-36 7-48 0c-16-8-16-26-8-40z', '#e4d6fb',
  face(58, sleepy) + PA('M50 29l4 8l9 1l-7 6l2 9l-8-5l-8 5l2-9l-7-6l9-1z', '#ffe58a')));
const seal = sleepy => svg(puffy('M50 10C62 28 86 44 86 62c0 20-16 28-36 28S14 82 14 62c0-18 24-34 36-52z', '#d5effc',
  face(58, sleepy) + `<path d="M20 66l-9 2M20 72l-8 6M80 66l9 2M80 72l8 6" stroke="${LINE}" stroke-width="2" stroke-linecap="round"/>` +
  PA('M32 84q-12 12-22 4q10-2 12-12zM68 84q12 12 22 4q-10-2-12-12z', '#d5effc')));
const hog = sleepy => svg(puffy('M50 12l10 10l14-4l2 14l14 6l-7 13l9 12l-13 7v16l-15-2l-14 8l-14-8l-15 2V68L8 61l9-12l-7-13l14-6l2-14l14 4z', '#ff9db4',
  PA('M50 36c18 0 30 14 30 28s-12 22-30 22s-30-8-30-22s12-28 30-28z', '#fff1e4') + face(60, sleepy) + PA('M50 26l-10-6l7-2l3-8l3 8l7 2z', '#a9dc9a')));
const HEART = 'M50 85C22 66 12 50 14 37c2-16 24-22 36-4c12-18 34-12 36 4c2 13-8 29-36 48z';
const STAR = 'M50 12l11 23l26 4l-19 18l5 26l-23-13l-23 13l5-26l-19-18l26-4z';
const EGG = 'M50 10c20 0 34 30 34 50c0 18-15 29-34 29S16 78 16 60c0-20 14-50 34-50z';
const R = true; // キラキラ（レア）
const SEALS = [
  ['egg',   'から ぼうしの ぽわたま', buddy(shellHat)],
  ['sprout','め が でた ぽわたま',   buddy(sprout)],
  ['berry', 'いちご ぽわたま',       buddy(berryHat, '#ffe1ea')],
  ['sleep', 'ねむねむ ぽわたま',     buddy(shellHat, '#e3f3ff', true)],
  ['santa', 'サンタ ぽわたま',       buddy(santaHat), R],
  ['chick', 'ぷりんぴよ',           chick(false)],
  ['chick2','ねむねむ ぷりんぴよ',   chick(true)],
  ['cat',   'ほしにゃん',           cat(false)],
  ['cat2',  'ねむねむ ほしにゃん',   cat(true)],
  ['seal',  'しずくん',             seal(false)],
  ['seal2', 'ねむねむ しずくん',     seal(true)],
  ['hog',   'いちごはり',           hog(false)],
  ['hog2',  'ねむねむ いちごはり',   hog(true)],
  ['heart', 'ぷくぷくハート',        svg(puffy(HEART, '#ff9fc4'))],
  ['star',  'おほしさま',            svg(puffy(STAR, '#ffe58a', face(52)))],
  ['ribbon','りぼん',                svg(puffy('M50 44C36 26 14 22 13 40s6 30 37 16c31 14 38 2 37-16S64 26 50 44zM46 56L32 84l13-4l7 9l5-31z', '#c9b3f5', '<circle cx="50" cy="50" r="9" fill="#e2d4ff" stroke="#8a6079" stroke-width="2.5"/>'))],
  ['cloud', 'ふわふわぐも',          svg(puffy('M26 74c-20 0-20-28 1-29c1-22 33-27 42-7c23-5 30 36 3 36z', '#e3f3ff', face(56)))],
  ['moon',  'おつきさま',            svg(puffy('M62 12C36 14 18 32 18 52s18 36 40 36c14 0 24-7 29-17c-27 7-47-9-47-29c0-14 8-24 22-30z', '#fff0a8'))],
  ['berry2','いちご',                svg(puffy('M50 88C26 76 12 54 18 40s22-14 32-8c10-6 26-6 32 8s-8 36-32 48z', '#ff8fa8', face(55) + '<path d="M50 33l-18-9l13-2l5-12l5 12l13 2z" fill="#a9dc9a" stroke="#8a6079" stroke-width="2.5"/>'))],
  ['pudding','プリン',               svg(puffy('M30 30h40l12 50q-32 14-64 0z', '#ffe59a', '<path d="M30 30h40l4 16q-6 8-10 0q-6 12-13 0q-5 7-11 0q-8 9-14 0z" fill="#d99a6c" stroke="#8a6079" stroke-width="2.5"/>' + face(64)))],
  ['donut', 'ドーナツ',              svg(puffy('M50 14a36 36 0 1 1-.1 0z', '#f6cf9b', '<circle cx="50" cy="50" r="28" fill="#ffb3d1"/><circle cx="50" cy="50" r="11" fill="#fff" stroke="#8a6079" stroke-width="2.5"/><path d="M34 40l5 3M62 31l3 5M70 55l-6 2M40 69l5-3M60 68l2 4" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'))],
  ['soft',  'ソフトクリーム',        svg(puffy('M50 8c4 12 20 12 18 25c14 4 14 22 0 25L50 92L32 58c-14-3-14-21 0-25c0-12 16-12 18-25z', '#fff6fb', '<path d="M32 58h36L50 92z" fill="#f3c98b" stroke="#8a6079" stroke-width="2.5"/>' + face(42)))],
  ['candy', 'キャンディ',            svg(puffy('M32 50c0-24 36-24 36 0l20-15v30L68 50c0 24-36 24-36 0L12 65V35z', '#a8e6dc', '<path d="M41 36q14 12 6 29M54 34q13 13 6 28" fill="none" stroke="#fff" stroke-width="5"/>'))],
  ['flower','おはな',                svg(puffy('M50 14c12 0 16 10 14 17c10-7 26 3 21 16c-3 8-10 9-14 9c9 7 9 24-4 28c-9 2-15-4-17-10c-2 6-8 12-17 10c-13-4-13-21-4-28c-4 0-11-1-14-9c-5-13 11-23 21-16c-2-7 2-17 14-17z', '#ffc2d9', '<circle cx="50" cy="52" r="17" fill="#fff0a8" stroke="#8a6079" stroke-width="2.5"/>'))],
  ['rainbow','にじ',                 svg(puffy('M10 74a40 40 0 0 1 80 0H70a20 20 0 0 0-40 0z', '#ffb3c6', '<path d="M17 74a33 33 0 0 1 66 0" fill="none" stroke="#fff0a8" stroke-width="7"/><path d="M24 74a26 26 0 0 1 52 0" fill="none" stroke="#b5e3f7" stroke-width="7"/>')), R],
  ['tree',  'クリスマスツリー',      svg(puffy('M50 10l22 28H62l20 26H66l18 18H16l18-18H18l20-26H28z', '#a9dcb0', '<rect x="43" y="82" width="14" height="10" fill="#d9a47a" stroke="#8a6079" stroke-width="2.5"/><g fill="#ff8fa8"><circle cx="45" cy="34" r="4"/><circle cx="60" cy="56" r="4"/><circle cx="38" cy="72" r="4"/></g><circle cx="50" cy="11" r="6" fill="#ffe58a" stroke="#8a6079" stroke-width="2"/>'))],
  ['snow',  'ゆきだるま',            svg(puffy('M50 12c24 0 26 28 14 36c24 12 18 42-14 42s-38-30-14-42c-12-8-10-36 14-36z', '#fbfdff', face(30) + '<path d="M34 47q16 9 32 0l2 9q-18 9-36 0z" fill="#ff8fa8" stroke="#8a6079" stroke-width="2.5"/><g fill="#8a6079"><circle cx="50" cy="66" r="3"/><circle cx="50" cy="77" r="3"/></g>'))],
  ['gift',  'プレゼント',            svg(puffy('M18 36h64v16h-5v34H23V52h-5z', '#bfe6f7', '<path d="M44 36h12v50H44z" fill="#ff9fc4"/><path d="M50 36C28 34 30 14 50 34C70 14 72 34 50 36z" fill="#ff9fc4" stroke="#8a6079" stroke-width="2.5"/>'))],
  ['gold',  'きらきら ぽわたま',     buddy(shellHat, '#ffe9a8'), R],
].map(([id, name, art, rare]) => ({ id, name, art, rare: !!rare }));
const BY_ID = new Map(SEALS.map(s => [s.id, s]));

/* ---- きろく（読みこむときに中身をチェック） ---- */
const KEY = 'tokimeki-seal-v1';
const clamp = v => Math.min(92, Math.max(8, Number(v) || 50));
function load() {
  const fresh = { own: { egg: 1, chick: 1, cat: 1, seal: 1, hog: 1, santa: 1, tree: 1, heart: 2, star: 2 }, pages: [[], [], []], last: '' };
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (!d) return fresh;
    const own = {};
    for (const s of SEALS) {
      const n = Math.floor(Number(d.own[s.id]));
      if (n > 0) own[s.id] = Math.min(n, 999);
    }
    const pages = [0, 1, 2].map(i => d.pages[i].filter(p => BY_ID.has(p.id)).slice(0, 200)
      .map(p => ({ id: p.id, x: clamp(p.x), y: clamp(p.y) })));
    return { own, pages, last: String(d.last) };
  } catch { return fresh; }
}
const state = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { say('このブラウザでは きろくが のこせないみたい…'); } };

/* ---- 画面 ---- */
const $ = id => document.getElementById(id);
const pageEl = $('page');
let current = 0, peeling = false;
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
  say('ぺたっ！指で すきな場所に うごかしてね♡');
}

function say(text) { $('talk').textContent = text; }
function today() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
function puni(el) { el.classList.remove('puni'); void el.offsetWidth; el.classList.add('puni'); }
function place(el, p) { el.style.left = p.x + '%'; el.style.top = p.y + '%'; }

function renderPage() {
  pageEl.className = 'p' + current + (peeling ? ' peeling' : '');
  pageEl.replaceChildren(...state.pages[current].map((p, i) => {
    const el = document.createElement('div');
    el.className = 'seal';
    el.dataset.i = i;
    el.innerHTML = BY_ID.get(p.id).art; // 上で定義した固定の絵だけ
    place(el, p);
    return el;
  }));
  document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-current', Number(b.dataset.page) === current));
}
function renderTray() {
  const items = SEALS.filter(s => state.own[s.id]).map(s => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'item';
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
    p.textContent = 'ぜんぶ はったよ！「はがす」で もどせるよ';
    items.push(p);
  }
  const tray = $('tray'), left = tray.scrollLeft;
  tray.replaceChildren(...items);
  tray.scrollLeft = left;
  const seen = new Set([...Object.keys(state.own), ...state.pages.flat().map(p => p.id)]);
  $('count').textContent = `あつめた しゅるい ${seen.size}/${SEALS.length}`;
  const done = state.last === today();
  $('gacha').disabled = done;
  $('gacha').textContent = done ? 'また あした♪' : 'たまごをわる（1日1回）';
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
  if (drag.moved) save(); else { puni(drag.el); say('ぷにっ♪'); }
  drag = null;
};
pageEl.addEventListener('pointerup', drop);
pageEl.addEventListener('pointercancel', drop);

/* ---- たまごガチャ ---- */
const eggArt = svg(puffy(EGG, '#fff0b8', '<path d="M17 56l12-9l11 10l11-10l11 10l11-10l10 9" fill="none" stroke="#ff9fc4" stroke-width="5"/>' + face(68)));
$('gacha').onclick = () => {
  if (state.last === today()) return renderTray();
  const rare = Math.random() < 0.12;
  const pool = SEALS.filter(s => s.rare === rare);
  const got = pool[Math.floor(Math.random() * pool.length)];
  state.own[got.id] = (state.own[got.id] || 0) + 1;
  state.last = today();
  save(); renderTray();
  const egg = $('egg');
  egg.className = 'shake';
  egg.innerHTML = eggArt;
  $('gotName').textContent = 'なにが でるかな…？';
  $('close').disabled = true;
  $('modal').hidden = false;
  setTimeout(() => {
    egg.className = 'pop';
    egg.innerHTML = got.art;
    $('gotName').textContent = (got.rare ? '✨キラキラ✨ ' : '') + got.name;
    $('close').disabled = false;
    $('close').focus();
  }, 1300);
};
$('close').onclick = () => { $('modal').hidden = true; };
$('peel').onclick = () => { setPeel(!peeling); say(peeling ? 'はがしたい シールを タッチしてね' : 'はがすの おしまい！'); };
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => { current = Number(b.dataset.page); renderPage(); });

const FRIENDS = [buddy(shellHat), chick(false), seal(false), cat(false), hog(false)];
let friend = 0;
$('mascot').innerHTML = FRIENDS[0];
$('mascot').onclick = () => { friend = (friend + 1) % FRIENDS.length; $('mascot').innerHTML = FRIENDS[friend]; };
renderPage();
renderTray();
say(HELP);
