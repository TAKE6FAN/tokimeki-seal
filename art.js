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
const R = 1; // キラキラ（レア） 2 は ちょうレア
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
].map(([id, name, art, rare]) => ({ id, name, art, rare: rare || 0 }));

/* ---- てんし・あくま ---- */
const inner = s => s.replace(/^<svg[^>]*>|<\/svg>$/g, '');
const mirror = s => s + `<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;
const wing = mirror(PA('M24 46C4 24-12 44 2 56c-8 6 2 18 11 13c-1 10 12 12 17 3z', '#ffffff'));
const halo = '<ellipse cx="50" cy="3" rx="19" ry="6" fill="none" stroke="#8a6079" stroke-width="7"/><ellipse cx="50" cy="3" rx="19" ry="6" fill="none" stroke="#ffe066" stroke-width="4"/>';
const batWing = mirror(PA('M26 46C14 24 0 28-8 44c9-2 12 4 10 11c8-4 13 1 12 9c6-5 12-4 16 1z', '#9b79c9'));
const horns = mirror(PA('M30 30Q14 22 20 4q6 14 22 16z', '#8a63b8'));
const tail = '<path d="M72 80q24 12 20-14" fill="none" stroke="#8a63b8" stroke-width="4" stroke-linecap="round"/>' + PA('M92 56l8 12l-16 0z', '#8a63b8');
const angel = base => svg(wing + inner(base) + halo);
const devil = base => svg(batWing + tail + inner(base) + horns);

SEALS.push(...[
  ['angel1', 'てんし ぽわたま',   angel(buddy('', '#fffdf3'))],
  ['angel2', 'てんし ぷりんぴよ', angel(chick(false))],
  ['angel3', 'てんし しずくん',   angel(seal(true))],
  ['devil1', 'こあくま ほしにゃん', devil(cat(false))],
  ['devil2', 'こあくま いちごはり', devil(hog(false))],
  ['devil3', 'こあくま ぽわたま',   devil(buddy('', '#e4d6fb'))],
].map(([id, name, a]) => ({ id, name, art: a, rare: 0 })));

/* ---- ちょうレア ---- */
const spark = (x, y, r, c, d) => `<path class="twinkle t${d}" d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}z" fill="${c}" stroke="#fff" stroke-width="1"/>`;
const rays = Array.from({ length: 12 }, (_, i) =>
  `<path d="M50 50L38 -18h24z" fill="${['#ff8fb8', '#ffb56b', '#ffe45c', '#8fe38a', '#76d6ff', '#c79bff'][i % 6]}" transform="rotate(${i * 30} 50 50)"/>`).join('');
const crown = PA('M34 24l-3-20l12 10l7-14l7 14l12-10l-3 20z', '#ffd93b') + '<circle cx="50" cy="16" r="3.500" fill="#ff5c93"/>';
const ultraAngel = svg(rays + mirror(PA('M28 40C6 2-22 26-4 44c-14 2-6 22 8 18c-8 12 8 20 16 10c2 10 16 8 16-2z', '#fff3ff')) +
  inner(buddy('', '#fffdf3')) + crown + spark(6, 14, 11, '#ffe45c', 1) + spark(94, 20, 9, '#76d6ff', 2) + spark(12, 88, 8, '#ff8fb8', 3) + spark(90, 84, 11, '#c79bff', 1) + spark(74, 2, 7, '#fff', 2));
const flame = 'M50 -10c6 18 22 14 24 2c6 12 4 20 0 24c10-2 16-8 16-16c14 20 16 42 6 62c-10 24-30 34-46 34s-36-10-46-34C-6 42-4 20 10 2c0 8 6 14 16 16c-4-4-6-12 0-24c2 12 18 16 24-4z';
const ultraDevil = svg(PA(flame, '#5b2a86') + mirror(PA('M28 44C16 8-6 14-14 40c12-4 16 4 13 14c10-6 17 1 15 12c8-8 16-6 20 2z', '#2f1b47')) +
  tail + puffy(BODY, '#4a3360') + mirror(PA('M30 34Q4 30 6-6q10 24 36 24z', '#e23b5a')) +
  mirror('<path d="M30 48l18 8q-4 10-12 7q-6-2-6-15z" fill="#ff3b5c" stroke="#fff" stroke-width="1.500"/><circle cx="40" cy="57" r="2.500" fill="#2f1b47"/>') +
  '<path d="M36 70q14 14 28 0z" fill="#fff" stroke="#e23b5a" stroke-width="2.500"/><path d="M41 72l3 7l3-5zM59 72l-3 7l-3-5z" fill="#fff" stroke="#2f1b47"/>' +
  PA('M50 28l8 10l-8 10l-8-10z', '#ff3b5c') + spark(4, 80, 8, '#ff3b5c', 2) + spark(96, 78, 8, '#ffb000', 3));
SEALS.push({ id: 'ur_angel', name: 'にじいろ だいてんし', art: ultraAngel, rare: 2 },
           { id: 'ur_devil', name: 'やみの だいまおう', art: ultraDevil, rare: 2 });

/* ---- もりの むらの なかま ---- */
const HEAD = 'M50 18c22 0 36 14 36 32S72 80 50 80S14 68 14 50s14-32 36-32z';
const shirt = c => PA('M28 74q22-10 44 0l8 22q-30 8-60 0z', c) + '<path d="M44 90q0-9 12-8q0 10-12 8z" fill="#fff" opacity=".85"/>';
const animal = (fur, color, { back = '', mid = '', front = '', y = 52 } = {}) => svg(back + shirt(color) + puffy(HEAD, fur, mid + face(y) + front));
const nose = (y, c = LINE) => `<ellipse cx="50" cy="${y}" rx="4.500" ry="3" fill="${c}"/>`;
const round = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${LINE}" stroke-width="2.500"/>`;
SEALS.push(...[
  ['squirrel', 'りすの くるみ', animal('#e9a86b', '#a9dc9a', {
    back: PA('M70 88c40 0 34-44 18-52c14-20-8-36-18-20c12 6 8 18 0 28z', '#c9824d') + mirror(PA('M22 36L20 6l24 16z', '#e9a86b')),
    mid: '<path d="M44 20q6 16 12 0" fill="#c9824d"/>', front: nose(56) })],
  ['panda', 'パンダの ささまる', animal('#ffffff', '#ffb3c6', {
    back: mirror(round(23, 24, 13, '#5b4a57')),
    front: mirror('<ellipse cx="38" cy="51" rx="10" ry="12" fill="#5b4a57" transform="rotate(35 38 51)"/><circle cx="39" cy="51" r="4.500" fill="#fff"/><circle cx="40" cy="52" r="2.500" fill="#2e222c"/>') + nose(56) })],
  ['rabbit', 'うさぎの みみ', animal('#fff6fa', '#c9b3f5', {
    back: mirror('<ellipse cx="34" cy="10" rx="10" ry="24" fill="#fff6fa" stroke="#8a6079" stroke-width="2.500" transform="rotate(-10 34 10)"/><ellipse cx="34" cy="10" rx="4" ry="16" fill="#ffc2d9" transform="rotate(-10 34 10)"/>'),
    front: round(74, 28, 7, '#ff9fc4') + '<circle cx="74" cy="28" r="2.500" fill="#fff0a8"/>' })],
  ['bear', 'くまの はちみつ', animal('#d9a877', '#ffe58a', {
    back: mirror(round(23, 25, 12, '#d9a877') + '<circle cx="23" cy="25" r="5" fill="#f3cfa8"/>'),
    mid: '<ellipse cx="50" cy="62" rx="15" ry="11" fill="#fbe6cd"/>', front: nose(56) })],
  ['fox', 'きつねの こんた', animal('#ffb066', '#bfe6f7', {
    back: mirror(PA('M18 46L14 2l34 22z', '#ffb066') + '<path d="M21 34l-2-22l17 12z" fill="#fff6e8"/>'),
    mid: '<path d="M16 56q20 0 34 12q14-12 34-12q-6 22-34 22t-34-22z" fill="#fff6e8"/>', front: nose(56) })],
  ['tanuki', 'たぬきの ぽんた', animal('#c8a58a', '#ffcf8f', {
    back: mirror(round(24, 26, 11, '#a07a62')),
    mid: mirror('<ellipse cx="37" cy="53" rx="13" ry="10" fill="#e8d3c2" transform="rotate(-20 37 53)"/>'),
    front: nose(56) + PA('M50 26q-16-4-12-22q20 0 12 22z', '#8fd07a') })],
  ['frog', 'かえるの けろ', animal('#b8e6a3', '#ff9fc4', {
    back: mirror(round(30, 24, 14, '#b8e6a3')), y: 50,
    front: mirror('<circle cx="30" cy="20" r="6" fill="#fff"/>') })],
  ['elephant', 'ぞうの ぱお', animal('#c3d4ee', '#a9dcb0', {
    back: mirror(PA('M26 30C-6 10-12 66 22 68z', '#c3d4ee') + '<path d="M22 36C2 26 0 56 20 60z" fill="#ffd0e3"/>'), y: 44,
    front: PA('M43 52h14v20q0 8 9 6l1 8q-24 8-24-12z', '#c3d4ee') })],
  ['sheep', 'ひつじの もこ', svg(shirt('#d8c6fa') + puffy(BODY, '#fffdf6') +
    mirror(PA('M26 44q-20-4-20 10q10 8 22-2z', '#f3cfa8')) + '<ellipse cx="50" cy="57" rx="25" ry="21" fill="#ffe4cc" stroke="#8a6079" stroke-width="2.500"/>' + face(54))],
  ['koala', 'コアラの ゆーか', animal('#c9c3d3', '#a8e6dc', {
    back: mirror(round(19, 32, 18, '#c9c3d3') + '<circle cx="19" cy="32" r="9" fill="#fff"/>'),
    y: 50, front: '<ellipse cx="50" cy="55" rx="7" ry="9" fill="#5b4a57"/>' })],
].map(([id, name, a]) => ({ id, name, art: a, rare: 0 })));

/* ---- クリスマス ---- */
const santaSan = svg(shirt('#f0687c') + puffy(HEAD, '#ffe6d6',
  PA('M15 55q10 8 20 7q8-6 15 0q7-6 15 0q10 1 20-7q5 30-17 34q-7 6-18 5q-11 1-18-5q-22-4-17-34z', '#ffffff') + face(50)) +
  `<g transform="translate(-15 -15) scale(1.300)">${santaHat}</g>`);
const antler = mirror(['M32 24Q28 8 14-2M25 9Q17 11 9 8M21 4Q24-4 22-10'].map(d =>
  `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#b98a63" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`).join(''));
const reindeer = animal('#d3a078', '#a9dcb0', {
  back: antler + mirror(PA('M24 34Q4 22-2 34Q4 48 20 46z', '#d3a078')),
  mid: '<ellipse cx="50" cy="63" rx="18" ry="13" fill="#fbe6cd"/>', y: 53,
  front: '<circle cx="50" cy="54" r="6" fill="#ff5c6f" stroke="#8a6079" stroke-width="2.500"/><circle cx="48" cy="52" r="1.800" fill="#fff"/>' });
// トナカイが ひく ソリ（左が トナカイ、右が プレゼントを のせた ソリ）
const SORI_BODY = 'M46 52Q50 62 60 61H78Q88 60 88 44Q89 36 97 38Q101 40 98 45Q97 66 86 76H56Q44 74 41 58Q40 50 46 52z';
const DEER_BODY = 'M12 50Q8 44 8 37Q8 25 20 25Q32 25 32 37Q32 42 30 46Q40 48 41 58Q42 66 39 70V82H33V72H21V82H15V68Q11 60 12 50z';
const sori = svg(
  `<g fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><path d="M44 80Q38 88 48 88H92Q99 88 98 81M58 76v12M82 76v12"/><path d="${SORI_BODY}M52 54V38h18v18M68 56V30h18v26"/><path d="${DEER_BODY}M13 27Q6 20 7 10M27 27Q34 20 33 10"/></g>` +
  '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M44 80Q38 88 48 88H92Q99 88 98 81M58 76v12M82 76v12" stroke="#8a6079" stroke-width="6"/><path d="M44 80Q38 88 48 88H92Q99 88 98 81M58 76v12M82 76v12" stroke="#ffd166" stroke-width="2.600"/></g>' +
  PA('M68 30h18v32H68z', '#a9dcf0') + '<path d="M77 30v30M68 40h18" stroke="#fff" stroke-width="3.500"/>' + PA('M77 30Q68 27 70 21Q76 20 77 30Q78 20 84 21Q86 27 77 30z', '#fff3b8') +
  PA('M51 40h19v24H51z', '#ffe58a') + '<path d="M60.500 40v22M51 49h19" stroke="#ff8fa8" stroke-width="3.500"/>' + PA('M60.500 40Q51 37 53 31Q59 30 60.500 40Q62 30 68 31Q70 37 60.500 40z', '#ff8fa8') +
  PA(SORI_BODY, '#f0596c') + '<path d="M50 63Q56 68 64 67.500H80Q88 66 91 57" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>' +
  '<path d="M38 57Q42 60 45 58" fill="none" stroke="#c0392b" stroke-width="2.600" stroke-linecap="round"/>' +
  ['M13 27Q6 20 7 10M8 18L1 14', 'M27 27Q34 20 33 10M32 18L39 14'].map(d => `<path d="${d}" fill="none" stroke="#8a6079" stroke-width="4.500" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c08a5a" stroke-width="1.800" stroke-linecap="round"/>`).join('') +
  PA(DEER_BODY, '#d3a078') + PA('M9 31Q2 27 1 32Q3 38 9 36z', '#d3a078') + PA('M31 31Q38 27 39 32Q37 38 31 36z', '#d3a078') +
  '<path d="M12 48Q21 54 30 47L30 52Q21 58 12 53z" fill="#7cc98d" stroke="#8a6079" stroke-width="1.800" stroke-linejoin="round"/><circle cx="21" cy="56" r="3.200" fill="#ffd166" stroke="#8a6079" stroke-width="1.600"/>' +
  '<g fill="#4d3a49"><circle cx="15" cy="36" r="2.200"/><circle cx="25" cy="36" r="2.200"/></g><g fill="#fff"><circle cx="15.700" cy="35.200" r=".8"/><circle cx="25.700" cy="35.200" r=".8"/></g><circle cx="20" cy="41" r="3.600" fill="#ff5c6f" stroke="#8a6079" stroke-width="1.500"/><g fill="#ffa9b8" opacity=".8"><circle cx="11.500" cy="40.500" r="2"/><circle cx="28.500" cy="40.500" r="2"/></g>');
SEALS.push({ id: 'santa_san', name: 'サンタさん', art: santaSan, rare: 0 }, { id: 'reindeer', name: 'トナカイの ベル', art: reindeer, rare: 0 }, { id: 'sori', name: 'トナカイの ソリ', art: sori, rare: 0 });

/* ---- ヒーローと かいじゅう ---- */
const brows = (y, c = LINE) => mirror(`<path d="M30 ${y - 11}l15 5" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`);
const glare = (y, c = LINE) => mirror(`<circle cx="39" cy="${y}" r="4.500" fill="${c}"/>`) + `<circle cx="40.500" cy="${y - 1.5}" r="1.500" fill="#fff"/><circle cx="62.500" cy="${y - 1.5}" r="1.500" fill="#fff"/>` + brows(y, c);
const smirk = y => `<path d="M42 ${y}q9 6 17-2" fill="none" stroke="${LINE}" stroke-width="2.600" stroke-linecap="round"/>`;
const fangs = (y, w = 14) => `<path d="M${50 - w} ${y}q${w} ${w} ${w * 2} 0z" fill="#7a2f45" stroke="${LINE}" stroke-width="2.200" stroke-linejoin="round"/>` + mirror(`<path d="M${50 - w + 4} ${y + .5}l2.500 5.500l2.500-5.500z" fill="#fff"/>`);
const starAt = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-50 -52)"><path d="${STAR}" fill="${c}" stroke="${LINE}" stroke-width="7" stroke-linejoin="round"/></g>`;
const bolt = (x, y, s, c, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M3-14L-8 2h6l-3 12L8-3H2z" fill="${c}" stroke="${LINE}" stroke-width="2.200" stroke-linejoin="round"/>`;
const fire = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${PA('M0 12Q-13 8-10-4Q-7 0-5-2Q-6-12 2-18Q2-9 8-6Q13 8 0 12z', '#ff7a45')}<path d="M0 9Q-6 6-3-1Q0-3 1-7Q7 2 4 6Q2 9 0 9z" fill="#ffe066"/></g>`;
const HERO_ART = {
  hero_star: svg(PA('M24 60L0 92q8 0 12 6q8-5 18-2h40q10-3 18 2q4-6 12-6L76 60z', '#f0485e') + shirt('#3f6fd8') + puffy(HEAD, '#ffe6d6',
    PA('M14 48q0-31 36-31t36 31q-8-7-17-6q-9 1-19 7q-10-6-19-7q-9-1-17 6z', '#3f6fd8') + PA('M19 47q16-8 31 2q15-10 31-2q0 14-11 16q-12 1-20-8q-8 9-20 8q-11-2-11-16z', '#f0485e') +
    mirror('<path d="M29 50l15 5q-2 5-8 4q-6-2-7-9z" fill="#fff"/><circle cx="38" cy="55.500" r="2.200" fill="#2e222c"/>') + smirk(70)) + starAt(50, 28, .24, '#ffe45c') + starAt(50, 90, .16, '#ffe45c')),
  hero_knight: svg(PA('M50 18Q46-10 70-8Q92-4 86 16Q78 4 66 8Q56 10 54 20z', '#f0485e') + shirt('#5b86dd') + puffy(HEAD, '#ccd6e8',
    PA('M17 46q33-9 66 0v12q-33 12-66 0z', '#37405f') + mirror('<path d="M30 49l15 4q-3 6-9 4q-5-2-6-8z" fill="#ffe45c"/>') + '<path d="M50 18v26M50 64v15" stroke="#8a93ad" stroke-width="3"/>' + mirror('<g fill="#8a93ad"><circle cx="36" cy="70" r="1.700"/><circle cx="43" cy="72" r="1.700"/><circle cx="29" cy="67" r="1.700"/></g>')) +
    PA('M-4 62q14 0 17-6q4 6 17 6q2 24-17 34q-19-10-17-34z', '#5b86dd') + starAt(13, 76, .2, '#ffe45c') + PA('M84 74V24l5-10l5 10v50z', '#eef3fb') + PA('M77 73h24v6H77zM86 79h6v13h-6z', '#d9a03f')),
  hero_ninja: svg(PA('M78 34q14-12 22-6q-6 4-4 9q-10 1-16 3zM80 40q14 0 18 8q-8 0-11 4q-6-6-10-6z', '#f0485e') + shirt('#33406e') + puffy(HEAD, '#43528a',
    PA('M17 47q33-8 66 0q2 8-2 15q-31 8-62 0q-4-7-2-15z', '#ffe6d6') + glare(55) + PA('M15 40q35-12 70 0v-9q-35-12-70 0z', '#f0485e') + PA('M36 24h28v12H36z', '#dfe6f2')) + starAt(50, 30, .1, '#ffe45c') +
    `<g transform="translate(8 80) rotate(15)">${PA('M0-17L4-4L17 0L4 4L0 17L-4 4L-17 0L-4-4z', '#c3cde0')}<circle r="3" fill="#fff" stroke="${LINE}" stroke-width="2"/></g>`),
  hero_robo: svg(`<path d="M50 20V4" stroke="${LINE}" stroke-width="4"/>` + round(50, 2, 6, '#ff5c6f') + mirror(PA('M16 40H4v20h12z', '#f7b733')) + shirt('#4f97c9') + puffy('M26 18h48q12 0 12 12v38q0 12-12 12H26q-12 0-12-12V30q0-12 12-12z', '#8fd3ee',
    PA('M24 32h52q4 0 4 4v18q0 4-4 4H24q-4 0-4-4V36q0-4 4-4z', '#2f3a5c') + mirror('<path d="M31 40l14 5v6H34q-3-4-3-11z" fill="#7dffe1"/>') + '<path d="M36 68h28M43 64v8M50 64v8M57 64v8" stroke="#3b6f8f" stroke-width="2.500" stroke-linecap="round"/>') + round(50, 89, 5, '#ffe45c')),
  hero_dragon: svg(mirror(PA('M24 50Q8 20-14 30Q-4 36-8 46Q0 44 2 54Q8 50 12 60Q18 56 24 64z', '#e0484f')) + shirt('#ffd07a') + mirror(PA('M30 30Q14 18 20-4Q30 10 44 20z', '#ffe066')) + puffy(HEAD, '#ff7f62',
    PA('M26 62q24-10 48 0q4 16-24 17q-28-1-24-17z', '#ffe0b8') + glare(48) + mirror('<ellipse cx="44" cy="63" rx="1.800" ry="1.300" fill="#8a6079"/>') + '<path d="M36 69q14 7 28 0" fill="none" stroke="#8a6079" stroke-width="2.400" stroke-linecap="round"/>' + mirror('<path d="M38 70l2 5l3-4z" fill="#fff" stroke="#8a6079" stroke-width="1"/>')) + fire(92, 80, .9, 14)),
};
const KAIJU_BODY = 'M50 14c20 0 31 13 31 28c0 9-3 13 3 22c10 16 0 28-14 28H30c-14 0-24-12-14-28c6-9 3-13 3-22c0-15 11-28 31-28z';
const kaiju = (c, belly, back, front) => svg(back + puffy(KAIJU_BODY, c, `<path d="M50 64c14 0 20 9 19 17q-1 9-19 9t-19-9c-1-8 5-17 19-17z" fill="${belly}"/><path d="M34 76h32M36 84h28" stroke="${LINE}" stroke-width="1.300" opacity=".35"/>` + front) + mirror(PA('M22 62Q8 60 6 70l4 1l-1 5l5-1l2 4Q24 78 26 72z', c)));
const KAIJU_ART = {
  kai_gao: kaiju('#7fcf8a', '#e8f7c8', PA('M74 84q26 6 28-16q6 26-12 28q-14 2-20-4z', '#7fcf8a') + PA('M28 26L18 10l16 4l4-18l12 14L62-4l4 18l16-4l-10 16z', '#ffb347'), glare(38) + fangs(49)),
  kai_gotsu: kaiju('#b3a89d', '#d8cfc4', mirror(PA('M26 24L8 22l6-16l18 4z', '#8f8378')) + PA('M36 18l4-20l16-4l10 22z', '#9d9187'), glare(38, '#c0392b') + '<path d="M36 52h28v7H36z" fill="#fff" stroke="#8a6079" stroke-width="2.200"/><path d="M43 52v7M50 52v7M57 52v7" stroke="#8a6079" stroke-width="1.600"/><path d="M28 24l7 5l-3 6M70 62l-6 4l4 5M26 66l6 3" fill="none" stroke="#7a6f66" stroke-width="2"/>'),
  kai_biri: kaiju('#ffdc4a', '#fff6c4', bolt(18, 14, 1.1, '#ffb020', -28) + bolt(82, 14, 1.1, '#ffb020', 28) + bolt(96, 74, 1, '#6fd0ff', 20) + bolt(2, 46, .8, '#6fd0ff', -20), glare(38) + fangs(49, 12) + mirror('<path d="M20 50l8 2l-7 5zM14 72l9 0l-7 6z" fill="#5b4a57"/>')),
  kai_nyoro: svg([[-10, 14], [12, 6], [34, 2], [56, 2], [78, 6]].map(([x]) => PA(`M${x + 14} 66q-12 14-4 26q6 6 11 0q-6-2-4-8q3-10 10-18z`, '#a77be0')).join('') + PA('M88 66q14 10 16 22q-2 8-9 6q2-10-16-22z', '#a77be0') + puffy('M50 4c26 0 38 18 36 38c-1 12-8 28-36 28S15 54 14 42C12 22 24 4 50 4z', '#b98cf0', glare(38) + `<ellipse cx="50" cy="55" rx="7" ry="6" fill="#7a2f45" stroke="${LINE}" stroke-width="2.200"/><g fill="#d9bdfb"><circle cx="64" cy="16" r="4"/><circle cx="54" cy="12" r="2.500"/><circle cx="74" cy="25" r="3"/></g>`)),
  kai_gyoro: kaiju('#5fc7c9', '#d5f5ef', mirror(PA('M32 22Q22 8 28-6Q34 6 46 14z', '#ffe066')) + PA('M74 84q22 8 26-10q6 20-8 24q-14 4-22-4z', '#5fc7c9'), `<circle cx="50" cy="36" r="14" fill="#fff" stroke="${LINE}" stroke-width="2.500"/><circle cx="50" cy="37" r="7.500" fill="#f0485e"/><circle cx="50" cy="37" r="3.800" fill="#2e222c"/><circle cx="52.500" cy="34" r="1.800" fill="#fff"/><path d="M32 22l16 5l20-7" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + fangs(54, 11)),
};
const goldRays = Array.from({ length: 16 }, (_, i) => `<path d="M50 50L42-22h16z" fill="${i % 2 ? '#ffe98a' : '#ffb938'}" transform="rotate(${i * 22.5} 50 50)"/>`).join('');
const ultraHero = svg(goldRays + PA('M24 56L-8 90q10 0 15 8q10-7 22-4h42q12-3 22 4q5-8 15-8L76 56z', '#e0263f') + shirt('#ffd23f') + mirror(PA('M20 40L-4 14l6 22l-8 0l22 18z', '#fff3b8')) + puffy(HEAD, '#ffd23f',
  PA('M18 44q16-6 32 4q16-10 32-4q4 18-12 19q-12 0-20-8q-8 8-20 8q-16-1-12-19z', '#26346b') + mirror('<path d="M27 47l18 7q-3 7-10 5q-7-3-8-12z" fill="#7df2ff"/>') + PA('M34 66h32l-5 12q-11 4-22 0z', '#f6f1e4') + '<path d="M42 68v9M50 68v10M58 68v9" stroke="#8a6079" stroke-width="1.800"/>') +
  PA('M50-14l8 24l-3 26H45l-3-26z', '#e0263f') + starAt(50, 90, .2, '#e0263f') + spark(4, 8, 11, '#fff', 1) + spark(96, 10, 9, '#fff', 2) + spark(8, 74, 8, '#fff', 3) + spark(94, 72, 10, '#fff', 1));
const ultraKaiju = svg(PA(flame, '#2b6fd6') + PA('M50-2c6 16 18 12 20 4c6 12 2 18 0 22c8-2 12-6 12-12c12 18 12 38 4 54c-8 20-24 26-36 26s-28-6-36-26c-8-16-8-36 4-54c0 6 4 10 12 12c-2-4-6-10 0-22c2 8 14 12 20-4z', '#7fe0ff') +
  mirror(PA('M24 60Q4 24-20 34Q-10 40-14 52Q-4 50-4 62Q6 58 10 70z', '#5a2a4f')) + PA('M26 30L12 8l18 6L36-10l14 16L64-10l6 24l18-6L74 30z', '#ffc93d') + puffy(KAIJU_BODY, '#3b2f56',
  '<path d="M50 62c14 0 20 10 19 18q-1 10-19 10t-19-10c-1-8 5-18 19-18z" fill="#ffc93d"/><path d="M33 72h34M32 80h36" stroke="#b07a1c" stroke-width="2"/>' + mirror('<path d="M27 32l19 9q-4 8-12 5q-7-4-7-14z" fill="#ff3b5c" stroke="#fff" stroke-width="1.300"/>') +
  '<path d="M32 50q18 16 36 0q-3 13-18 13T32 50z" fill="#ff5c7a" stroke="#fff" stroke-width="1.500"/>' + mirror('<path d="M36 52.500l3 7l4-4.500z" fill="#fff"/>')) + mirror(PA('M22 62Q4 58 2 72l5 0l0 6l6-2l3 5Q24 78 26 72z', '#3b2f56')) + spark(0, 88, 9, '#7fe0ff', 1) + spark(100, 86, 10, '#ffe45c', 2) + spark(50, -16, 8, '#fff', 3));
const HEROES = [['hero_star', 'スターヒーロー'], ['hero_knight', 'ひかりの きし'], ['hero_ninja', 'かげの にんじゃ'], ['hero_robo', 'ロボ ガチャン'], ['hero_dragon', 'ほのおの ドラゴン']];
const KAIJUS = [['kai_gao', 'かいじゅう ガオ'], ['kai_gotsu', 'かいじゅう ゴツ'], ['kai_biri', 'かいじゅう ビリ'], ['kai_nyoro', 'かいじゅう ニョロ'], ['kai_gyoro', 'かいじゅう ギョロ']];
SEALS.push(...[...HEROES, ...KAIJUS].map(([id, name]) => ({ id, name, art: HERO_ART[id] || KAIJU_ART[id], rare: 0 })),
  { id: 'ur_hero', name: 'おうごんの スーパーヒーロー', art: ultraHero, rare: 2 }, { id: 'ur_kaiju', name: 'でんせつの かいじゅうおう', art: ultraKaiju, rare: 2 });

/* ---- プリズム（10まい あつめると 出る） ---- */
const PRISM = [['egg', 'ぽわたま'], ['chick', 'ぷりんぴよ'], ['seal', 'しずくん'], ['cat', 'ほしにゃん'], ['hog', 'いちごはり'], ['rabbit', 'みみ'], ['panda', 'ささまる'], ['squirrel', 'くるみ'], ['bear', 'はちみつ'], ['heart', 'ハート']];
const prismDefs = '<defs><linearGradient id="prism" gradientUnits="userSpaceOnUse" x1="5" y1="5" x2="95" y2="95">' +
  ['#ff7eb6', '#ffc65c', '#fff27a', '#86ecb0', '#79cfff', '#c79bff', '#ff7eb6'].map((c, i) => `<stop offset="${i / 6}" stop-color="${c}"/>`).join('') +
  '</linearGradient></defs>';
const prismArt = id => inner(SEALS.find(s => s.id === id).art).replaceAll('fill="#fff" stroke="#fff" stroke-width="12"', 'fill="url(#prism)" stroke="url(#prism)" stroke-width="17"');
const prismStars = spark(8, 18, 10, '#ffe45c', 1) + spark(93, 26, 8, '#8fdcff', 2) + spark(10, 84, 7, '#ff9fd0', 3) + spark(91, 82, 10, '#ffe45c', 2);
SEALS.push(...PRISM.map(([id, name]) => ({ id: `pr_${id}`, name: `プリズム ${name}`, art: svg(prismDefs + prismArt(id) + prismStars), rare: 3 })));

const ANIMALS = ['reindeer', 'squirrel', 'panda', 'rabbit', 'bear', 'fox', 'tanuki', 'frog', 'elephant', 'sheep', 'koala'];
const FRIEND_RE = /^(egg|sprout|berry|sleep|santa|santa_san|gold|chick|cat|seal|hog)2?$/;
for (const s of SEALS) {
  s.cat = /hero|^kai|kaiju/.test(s.id) ? 'hero' : s.rare > 2 ? (s.id === 'pr_heart' ? 'item' : ANIMALS.includes(s.id.slice(3)) ? 'animal' : 'friend') : ANIMALS.includes(s.id) ? 'animal' : /angel/.test(s.id) ? 'angel' : /devil/.test(s.id) ? 'devil'
    : FRIEND_RE.test(s.id) && s.id !== 'berry2' ? 'friend' : 'item';
}
const BY_ID = new Map(SEALS.map(s => [s.id, s]));

/* ---- シートの はいけい ---- */
const scene = body => `<svg viewBox="0 0 100 125" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${body}</svg>`;
const puff = (x, y, s, c = '#fff') => `<g fill="${c}" transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="0" r="8"/><circle cx="9" cy="-4" r="9"/><circle cx="19" cy="0" r="7"/><rect x="0" y="-2" width="19" height="10"/></g>`;
const star4 = (x, y, r, c) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}z" fill="${c}"/>`;
const pine = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="14" width="6" height="10" fill="#b98a63"/><path d="M0-22L12-2H6L16 16H-16L-6-2h-6z" fill="${c}"/></g>`;
const bat = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q4-6 10-4q-2 2-1 5q-3-2-5 1q-2-3-4 0q-2-3-4 0q-2-3-5-1q1-3-1-5q6-2 10 4z" fill="#a98bd6"/>`;
const flakes = [[8, 12], [24, 30], [40, 8], [58, 24], [70, 44], [90, 34], [12, 52], [34, 56], [52, 44], [94, 60], [66, 8], [46, 72], [4, 76]]
  .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${[1.6, 1, 1.3][i % 3]}" fill="#fff" opacity=".9"/>`).join('');
const xmasTree = `<g transform="translate(24 98)"><rect x="-3" y="14" width="6" height="9" fill="#a87a55"/><path d="M0-36L13-14H7L18 1H10L22 17H-22L-10 1H-18L-7-14H-13z" fill="#4f9f6e"/>` +
  `<path d="M-9-11q9 6 19-1M-13 5q13 8 27-1" fill="none" stroke="#ffe58a" stroke-width="1.500"/><g fill="#ff8fa8"><circle cx="-4" cy="-18" r="1.900"/><circle cx="8" cy="0" r="1.900"/><circle cx="-13" cy="12" r="1.900"/></g><g fill="#a8dcf5"><circle cx="4" cy="-8" r="1.900"/><circle cx="-7" cy="2" r="1.900"/><circle cx="12" cy="12" r="1.900"/></g></g>` + star4(24, 62, 7, '#ffe066');
const house = '<g transform="translate(76 101)"><path d="M9-20h6v12H9z" fill="#b5705f"/><rect x="-14" y="-4" width="28" height="20" fill="#d98f78"/><path d="M-19-3L0-21L19-3z" fill="#fff"/><rect x="-10" y="1" width="8" height="8" rx="1" fill="#ffe58a"/><path d="M-6 1v8M-10 5h8" stroke="#a86450" stroke-width="1"/><path d="M3 16V5q4-4 8 0v11z" fill="#8a5a4a"/></g>';
// 門松（竹3本・松・こも）と 鏡もち
const bamboo = (x, top, c) => `<path d="M${x - 2.8} 0V${top + 4}l5.600-4V0z" fill="${c}" stroke="#4f8a5b" stroke-width=".7"/><ellipse cx="${x}" cy="${top + 2}" rx="3.200" ry="1.300" fill="#f3f7d0" transform="rotate(-35 ${x} ${top + 2})"/><path d="M${x - 2.8} ${top / 2}h5.600" stroke="#4f8a5b" stroke-width=".8"/>`;
const kadomatsu = x => `<g transform="translate(${x} 110)">${bamboo(-5.500, -21, '#8ccf86')}${bamboo(5.500, -17, '#8ccf86')}${bamboo(0, -30, '#a3dc97')}` +
  '<path d="M-11-2q-3-6 2-9l3 4l3-6l3 6l3-6l3 5l4-2q3 4 0 8z" fill="#4f9f6e"/><rect x="-9" y="-3" width="18" height="13" rx="2" fill="#e3bd7c"/><path d="M-9 1h18M-9 6h18" stroke="#c08f4d" stroke-width="1.400"/><g fill="#ff6f86"><circle cx="-6" cy="-5" r="1.900"/><circle cx="7" cy="-4" r="1.900"/></g></g>';
const kagami = '<g transform="translate(50 110)"><path d="M-13 3h26l-3 8h-20z" fill="#e8604f"/><path d="M-15 1h30v3h-30z" fill="#fff"/><ellipse cx="0" cy="-3" rx="12" ry="5.500" fill="#fff" stroke="#e5d3bd" stroke-width=".8"/><ellipse cx="0" cy="-10" rx="8.500" ry="4.500" fill="#fff" stroke="#e5d3bd" stroke-width=".8"/><circle cx="0" cy="-17" r="4.200" fill="#ffa53d"/><path d="M0-21q5-5 8-1q-4 3-8 1z" fill="#5fae6a"/></g>';
// ソーダ（炭酸ジュースの中）
const ice = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-9" y="-9" width="18" height="18" rx="4" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-width="1.200"/><path d="M-5 2V-5h7" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const bubbles = [[10, 100, 2.4], [18, 84, 1.5], [7, 72, 1.8], [28, 112, 3], [36, 96, 1.6], [44, 116, 2], [52, 102, 2.6], [60, 86, 1.4], [66, 114, 2.8], [74, 100, 1.6], [90, 112, 2.2], [94, 88, 1.6], [47, 76, 1.8], [30, 64, 1.4], [70, 70, 2], [14, 52, 1.6], [56, 54, 1.4], [88, 48, 1.8], [38, 40, 1.4], [76, 34, 1.6], [22, 26, 1.8], [58, 20, 1.4], [92, 14, 1.4]]
  .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width=".7"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .25}" fill="#fff"/>`).join('');
const lemon = '<g transform="translate(83 76) rotate(-15)"><circle r="12" fill="#ffd94a"/><circle r="10.300" fill="#fffbe0"/><g fill="#ffe873">' + Array.from({ length: 8 }, (_, i) => `<path d="M0-1.500L3.200-8.500Q0-10.500-3.200-8.500z" transform="rotate(${i * 45})"/>`).join('') + '</g></g>';
const cherry = '<path d="M22 110Q24 98 34 92M38 113Q38 100 34 92" fill="none" stroke="#5d9c57" stroke-width="1.500" stroke-linecap="round"/><path d="M34 92q7-6 12-1q-6 5-12 1z" fill="#7cc36f"/><g fill="#ff5d7a"><circle cx="21" cy="113" r="6"/><circle cx="38" cy="115" r="6"/></g><g fill="#fff" opacity=".8"><circle cx="19" cy="111" r="1.500"/><circle cx="36" cy="113" r="1.500"/></g>';
const straw = '<g transform="rotate(14 60 70)" opacity=".75"><rect x="59" y="-30" width="6" height="150" fill="#fff"/><g fill="#ff9fc4">' + Array.from({ length: 13 }, (_, i) => `<path d="M59 ${-28 + i * 12}l6-5v5l-6 5z"/>`).join('') + '</g></g>';
// ラベンダー畑
const sprig = (x, y, s, r, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0V-34M0-6q-6-2-8-8M0-10q6-2 8-8" fill="none" stroke="#7fa886" stroke-width="1.200" stroke-linecap="round"/><g fill="${c}">` +
  Array.from({ length: 6 }, (_, i) => `<ellipse cx="-2.500" cy="${-18 - i * 3.6}" rx="${2.9 - i * .25}" ry="2" transform="rotate(30 -2.500 ${-18 - i * 3.6})"/><ellipse cx="2.500" cy="${-18 - i * 3.6}" rx="${2.9 - i * .25}" ry="2" transform="rotate(-30 2.500 ${-18 - i * 3.6})"/>`).join('') + '<ellipse cx="0" cy="-41" rx="1.500" ry="2.500"/></g></g>';
const butterfly = (x, y, s, r, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g fill="${c}" stroke="#fff" stroke-width=".6"><path d="M0 0Q-9-10-10-2Q-10 3 0 1zM0 0Q9-10 10-2Q10 3 0 1z"/><path d="M0 1Q-8 3-5 8Q-2 9 0 2zM0 1Q8 3 5 8Q2 9 0 2z"/></g><path d="M0-3v8M0-3l-2-3M0-3l2-3" stroke="#7b5aa6" stroke-width=".9" stroke-linecap="round"/></g>`;
// ハート
const heart = (x, y, s, c, r = 0, o = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-50 -52)" opacity="${o}"><path d="${HEART}" fill="${c}"/><ellipse cx="30" cy="36" rx="7" ry="4.500" fill="#fff" opacity=".7" transform="rotate(-40 30 36)"/></g>`;
const balloon = (x, y, s, c, r) => `<path d="M${x} ${y + 36 * s}q${5 * s * 4} 9-1 18t2 16" fill="none" stroke="#c98fb0" stroke-width=".7"/>` + heart(x, y, s, c, r);
const bow = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-16-13-17-1Q-16 11 0 1Q16 11 17-1Q16-13 0 0zM-2 2l-8 14l6-2l4 5l4-5l6 2l-8-14z" fill="${c}" stroke="#fff" stroke-width="1"/><circle r="3.600" fill="#fff" fill-opacity=".9"/></g>`;
const lace = Array.from({ length: 11 }, (_, i) => `<circle cx="${i * 10}" cy="112" r="6" fill="#fff"/><circle cx="${i * 10}" cy="111" r="1.500" fill="#ffc4da"/>`).join('');
// ソフトクリーム
const softCream = (x, y, s, r, c, d) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-11 2L0 37L11 2z" fill="#f0be78"/><path d="M-8 11L6 18M-5 20L3 27M8 11L-6 18M5 20L-3 27" stroke="#d49a50" stroke-width="1.100"/><rect x="-13" y="-1" width="26" height="6" rx="3" fill="#e2a75f"/>` +
  `<g fill="${c}" stroke="${d}" stroke-width=".9"><path d="M-13 0q-4-9 5-10h16q9 1 5 10q-13 5-26 0z"/><path d="M-10-8q-3-8 4-9h12q7 1 4 9q-10 4-20 0z"/><path d="M-7-15q-2-7 3-8q4-2 3-8q9 4 8 12q0 3-2 4q-6 3-12 0z"/></g><path d="M-9-4q9 3 17 0M-6-12q6 2 12 0" fill="none" stroke="#fff" stroke-width="1.300" stroke-linecap="round" opacity=".8"/></g>`;
const sprinkles = [[8, 40, 20], [22, 58, 70], [40, 46, -30], [56, 60, 40], [72, 42, -60], [90, 56, 10], [14, 74, -40], [34, 66, 15], [66, 72, 80], [88, 76, -20], [48, 30, 60], [80, 24, 30], [20, 22, -15], [62, 10, 45], [36, 10, 0], [6, 10, 60]]
  .map(([x, y, r], i) => `<rect x="${x - 2.5}" y="${y - .9}" width="5" height="1.800" rx=".9" fill="${['#ff9fc4', '#ffd45c', '#8fd3f2', '#c4a6f0'][i % 4]}" transform="rotate(${r} ${x} ${y})"/>`).join('');
const waffle = '<path d="M0 113h100v12H0z" fill="#f3c98b"/><path d="' + Array.from({ length: 15 }, (_, i) => `M${i * 8 - 8} 125l12-12M${i * 8 - 8} 113l12 12`).join('') + '" stroke="#dba45c" stroke-width="1"/><path d="M0 113h100" stroke="#dba45c" stroke-width="1.500"/>';
const building = (x, w, h, c, seed) => `<rect x="${x}" y="${125 - h}" width="${w}" height="${h}" fill="${c}"/><g fill="#ffe58a">` + Array.from({ length: Math.floor(h / 8) * Math.floor(w / 5) }, (_, i) => {
  const n = Math.floor(w / 5), cx = x + 1.8 + (i % n) * 5, cy = 125 - h + 4 + Math.floor(i / n) * 8;
  return (i * 7 + seed) % 5 < 3 ? `<rect x="${cx}" y="${cy}" width="2.600" height="3.800" rx=".5"/>` : ''; }).join('') + '</g>';
const planet = (x, y, r, c, d) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * .8} ${y - r * .2}q${r * .8} ${r * .35} ${r * 1.7} 0M${x - r * .7} ${y + r * .4}q${r * .7} ${r * .3} ${r * 1.4} 0" fill="none" stroke="${d}" stroke-width="${r * .16}" stroke-linecap="round"/>`;
const rainbow = (x, y, r, w) => ['#ffb3cf', '#ffd6a8', '#fff3b0', '#c3efcf', '#b5e0fa', '#d3c0f7'].map((c, i) => `<circle cx="${x}" cy="${y}" r="${r - i * w}" fill="none" stroke="${c}" stroke-width="${w + .2}"/>`).join('');
// 雲から 顔を出す ユニコーン
const unicorn = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke-linecap="round" stroke-linejoin="round">` +
  '<g stroke="#a98bc4" stroke-width=".9"><path d="M-13-11Q-25-7-21 5Q-27 12-19 20Q-8 22-7 8z" fill="#ffb8d6"/><path d="M-14-8Q-21 0-17 8Q-20 14-15 19Q-8 16-8 4z" fill="#cdb8f5"/><path d="M13-11Q25-7 21 5Q27 12 19 20Q8 22 7 8z" fill="#a9e0f5"/><path d="M14-8Q21 0 17 8Q20 14 15 19Q8 16 8 4z" fill="#c5f0d6"/>' +
  '<path d="M-12-11Q-16-20-11-24Q-5-21-5-14zM12-11Q16-20 11-24Q5-21 5-14z" fill="#fff"/><path d="M0-15C12-15 17-7 16 3C15 13 8 17 0 17S-15 13-16 3C-17-7-12-15 0-15z" fill="#fff"/></g>' +
  '<path d="M-11-14Q-13-19-10.500-21Q-7-19-7-15zM11-14Q13-19 10.500-21Q7-19 7-15z" fill="#ffc9de"/><path d="M0-34L4-13H-4z" fill="#ffe08a" stroke="#d9a441" stroke-width=".9"/><path d="M-2.400-20l4-2M-3.200-16l6-2.800M-1.400-25l2.400-1.300" stroke="#fff" stroke-width="1.300"/>' +
  '<g stroke="#a98bc4" stroke-width=".9"><path d="M0-15Q-13-17-14-3Q-6-3-2-11Q0-6 6-5Q9-13 0-15z" fill="#ffb8d6"/></g><path d="M-10-7Q-6-9-4-12" stroke="#fff" stroke-width="1.200" fill="none"/>' +
  '<ellipse cy="10" rx="8.500" ry="5.800" fill="#ffe6f0"/><g fill="none" stroke="#6b4a78" stroke-width="1.300"><path d="M-11 2.500q3 3.200 6 0M5 2.500q3 3.200 6 0M-11.300 4.600l-1.500 1M11.300 4.600l1.500 1"/><path d="M-2.200 11.500q1.100 1.500 2.200 0q1.100 1.500 2.200 0" stroke-width="1.100"/></g><g fill="#6b4a78"><circle cx="-3" cy="8" r=".7"/><circle cx="3" cy="8" r=".7"/></g><g fill="#ff9fc4" opacity=".75"><ellipse cx="-12" cy="8" rx="2.600" ry="1.700"/><ellipse cx="12" cy="8" rx="2.600" ry="1.700"/></g></g>';
const SCENES = {
  15: scene(rainbow(50, 112, 47, 3.800) + [[12, 40, 3, '#fff'], [30, 24, 2.400, '#ffe58a'], [70, 32, 3, '#fff'], [90, 48, 2.400, '#ffe58a'], [50, 46, 2.200, '#fff'], [48, 8, 2.600, '#fff'], [16, 68, 2, '#fff'], [36, 88, 1.800, '#fff'], [66, 86, 2, '#fff']].map(a => star4(...a)).join('') +
    heart(22, 52, .06, '#ffb3d1', -14) + heart(82, 64, .05, '#cdb8f5', 14) + heart(84, 16, .06, '#ffb3d1', 12) + starAt(10, 14, .1, '#ffe58a') + puff(2, 26, .6) + puff(70, 50, .5) +
    puff(-12, 118, 1.400) + puff(80, 117, 1.400) + unicorn(50, 96, .8) + '<g opacity=".95">' + puff(8, 128, 1.300) + puff(38, 131, 1.400) + puff(66, 128, 1.300) + '</g><path d="M-60 122h220v60H-60z" fill="#fff"/><g fill="none" stroke="#e3d3f7" stroke-width="1.300" stroke-linecap="round"><path d="M4 114q4-4 8 0M88 113q4-4 8 0M22 121q4-4 8 0M70 121q4-4 8 0"/></g>'),
  13: scene(Array.from({ length: 9 }, (_, i) => `<path d="M50 128L${-60 + i * 26}-20h13z" fill="#fff" opacity=".16"/>`).join('') + '<circle cx="50" cy="74" r="15" fill="#fff2b0"/>' + starAt(50, 75, .22, '#ff9d3c') + puff(4, 70, .8) + puff(76, 62, .9) +
    building(0, 13, 38, '#8c74c9', 1) + building(27, 14, 34, '#8c74c9', 3) + building(58, 12, 36, '#8c74c9', 2) + building(86, 15, 42, '#8c74c9', 0) + building(11, 18, 27, '#5a4a9c', 4) + building(40, 20, 21, '#5a4a9c', 1) + building(69, 18, 29, '#5a4a9c', 2) + '<path d="M0 119h100v6H0z" fill="#3d3370"/><path d="M2 122h96" stroke="#ffe58a" stroke-width="1" stroke-dasharray="6 5"/>'),
  14: scene([[8, 14], [22, 40], [36, 20], [50, 58], [64, 30], [78, 12], [92, 46], [12, 66], [34, 74], [66, 66], [94, 78], [46, 8], [58, 88], [6, 90]].map(([x, y], i) => i % 3 ? `<circle cx="${x}" cy="${y}" r="${i % 2 ? .8 : 1.200}" fill="#fff"/>` : star4(x, y, 2.600, '#ffe58a')).join('') +
    planet(80, 72, 10, '#ffb36b', '#f08a45') + '<ellipse cx="80" cy="72" rx="17" ry="4" fill="none" stroke="#ffe3b0" stroke-width="2" transform="rotate(-18 80 72)"/><path d="M71.500 67a10 10 0 0 1 17-2z" fill="#ffb36b"/>' + planet(17, 78, 6.500, '#7fd0ee', '#4fa9d3') + planet(38, 34, 4, '#ff9fc4', '#e5709f') +
    '<g transform="translate(47 82) rotate(24)"><path d="M-4 14L0 27L4 14z" fill="#ffb938"/><path d="M-7 4l-6 10l6-1zM7 4l6 10l-6-1z" fill="#f0485e"/><path d="M0-19Q9-9 7 14H-7Q-9-9 0-19z" fill="#f4f7ff"/><path d="M0-19Q5-13 6.300-7H-6.300Q-5-13 0-19z" fill="#f0485e"/><circle cy="0" r="3.600" fill="#7fd0ee" stroke="#4a5a96" stroke-width="1.300"/></g>' +
    '<path d="M0 115q50-15 100 0v10H0z" fill="#c9cde6"/><g fill="#a9aed0"><ellipse cx="22" cy="116" rx="7" ry="2.200"/><ellipse cx="62" cy="113" rx="5" ry="1.700"/><ellipse cx="84" cy="119" rx="8" ry="2.400"/><ellipse cx="44" cy="121" rx="4" ry="1.300"/></g>'),
  11: scene([[10, 60, .1, '#fff', -15], [30, 48, .07, '#ffb3d1', 12], [52, 66, .09, '#fff', 10], [92, 52, .08, '#ffb3d1', -10], [70, 40, .06, '#d9b8f5', 15], [14, 30, .09, '#ffb3d1', 20], [44, 22, .1, '#fff', -12], [84, 18, .09, '#fff', 14], [62, 6, .07, '#ffb3d1', 0], [40, 92, .07, '#ff9fc4', -14], [60, 84, .06, '#d9b8f5', 12], [50, 102, .08, '#fff', 0]].map(a => heart(...a)).join('') +
    balloon(20, 78, .24, '#ff8fb8', -8) + balloon(80, 74, .27, '#ff9fc4', 8) + balloon(66, 92, .15, '#cda9f2', -6) + balloon(35, 95, .13, '#ffc2d9', 6) +
    '<path d="M0 112h100v13H0z" fill="#ffc4da"/>' + lace + '<path d="M0 119h100" stroke="#fff" stroke-width="1" stroke-dasharray="3 2"/>' + bow(50, 113, .62, '#ff7fae')),
  12: scene(sprinkles + softCream(21, 90, .82, -7, '#fff8ea', '#ecd9b8') + softCream(79, 90, .82, 7, '#c9a184', '#a87f62') + softCream(50, 88, .9, 0, '#ffc2d9', '#f09abf') + waffle),
  1: scene(straw + ice(26, 74, 1.100, -14) + ice(48, 88, .95, 18) + ice(12, 92, .7, 24) + lemon + cherry + bubbles),
  2: scene('<circle cx="74" cy="70" r="10" fill="#fff6df" opacity=".9"/>' + star4(14, 20, 3, '#fff') + star4(60, 12, 2.200, '#fff') + star4(88, 44, 2.600, '#fff') + star4(34, 48, 2, '#fff') +
    '<path d="M0 90q24-16 50-6t50-6v47H0z" fill="#c4b0ea"/><path d="M0 100q30-12 56-3t44-5v33H0z" fill="#ab93dc"/><g fill="none" stroke="#c9b8ef" stroke-width="1.500" stroke-dasharray="2 1.500"><path d="M46 97L6 125M50 97L34 125M54 97L64 125M58 97L96 125"/></g>' +
    [[5, 126, 1.05, -6, 0], [15, 128, .85, 4, 1], [24, 127, .65, -3, 2], [96, 126, 1.100, 5, 0], [86, 128, .9, -4, 1], [77, 127, .65, 4, 2], [35, 129, .5, 3, 0], [66, 129, .5, -4, 1]].map(([x, y, s, r, c]) => sprig(x, y, s, r, ['#8a68cf', '#a583e0', '#b99bea'][c])).join('') +
    butterfly(40, 82, .8, 18, '#ffc4e0') + butterfly(60, 92, .5, -20, '#fff0b8') + butterfly(22, 66, .55, -12, '#d9c8ff')),
  10: scene('<circle cx="80" cy="66" r="11" fill="#ff6a5b"/>' + puff(8, 26, .9) + puff(62, 14, .8) + '<path d="M0 108L38 64q6-3 12 0L92 108z" fill="#8ea9de"/><path d="M38 64q6-3 12 0l10 10.500l-5 2l-5-4l-6 5l-6-5l-5 4l-4-2z" fill="#fff"/>' +
    puff(76, 86, .7) + puff(0, 82, .6) + '<path d="M0 106q50-9 100 0v19H0z" fill="#c3e3a6"/>' + kadomatsu(14) + kadomatsu(86) + kagami),
  9: scene('<circle cx="80" cy="17" r="9" fill="#fff3b8"/>' + flakes + '<path d="M0 103q28-14 56-4t44-6v45H0z" fill="#e6eefc"/>' + pine(50, 92, .7, '#5f93a0') + pine(95, 90, .6, '#5f93a0') + xmasTree + house + '<path d="M0 119q40-8 100 0v8H0z" fill="#fff"/>'),
  3: scene(star4(20, 18, 6, '#ffdc6b') + star4(80, 40, 4, '#ffdc6b') + star4(45, 70, 3, '#ffdc6b') + puff(6, 30, .8) + puff(68, 16, .9) + puff(55, 60, .6) + puff(-6, 118, 2) + puff(36, 124, 2.2) + puff(78, 116, 1.8)),
  4: scene('<path d="M76 8a14 14 0 1 0 14 20a11 11 0 1 1-14-20z" fill="#ffe58a"/>' + bat(22, 22, 1.2) + bat(52, 40, .8) + bat(84, 62, 1) + star4(12, 55, 3, '#ff8fc8') + star4(62, 14, 2.500, '#fff') + star4(38, 75, 2, '#fff') + '<path d="M0 125V104l8-12l4 10h8v-16l6-10l6 10v18l12-4l8 8l10-6h8V84l7-12l7 12v20l8-6l8 8v19z" fill="#3b2457"/>'),
  5: scene(puff(10, 20, .7) + puff(64, 32, .9) + '<path d="M0 96q50-22 100 0v29H0z" fill="#a8d99a"/>' + pine(14, 84, 1.200, '#6fbf82') + pine(34, 92, .8, '#8fd094') + pine(84, 82, 1.300, '#6fbf82') + pine(66, 93, .7, '#8fd094') + '<path d="M0 112q50-12 100 0v13H0z" fill="#87c877"/>'),
  6: scene('<circle cx="82" cy="14" r="8" fill="#fff0a0"/>' + puff(16, 18, .7) + '<path d="M0 50q12-7 25 0t25 0t25 0t25 0v75H0z" fill="#9fdcef"/><path d="M0 74q12-7 25 0t25 0t25 0t25 0v51H0z" fill="#7fcbe8"/><path d="M0 112q30-10 60 0t40-4v17H0z" fill="#ffe7b8"/><g fill="#ff9fc4"><path d="M20 90q8-8 16 0q-8 8-16 0l-6 6V84z"/></g><g fill="#ffd36b"><path d="M70 98q7-7 14 0q-7 7-14 0l-5 5V93z"/></g><g fill="none" stroke="#fff" stroke-width="1"><circle cx="44" cy="86" r="2.500"/><circle cx="48" cy="78" r="1.500"/><circle cx="62" cy="66" r="2"/></g>'),
  7: scene('<circle cx="20" cy="18" r="10" fill="#ffb86b"/><path d="M0 86q30-24 62 0t38-4v43H0z" fill="#f6d38f"/><path d="M0 108q40-24 100 4v13H0z" fill="#ecbf72"/><g stroke="#77b77a" stroke-linecap="round" fill="none"><path d="M82 100V70" stroke-width="8"/><path d="M82 86H73V76M82 82h9V72" stroke-width="5"/></g>'),
  8: scene(puff(12, 22, .8) + puff(60, 14, 1) + '<path d="M0 72q50-10 100 0v53H0z" fill="#b7e39b"/><path d="M0 94q50-8 100 0v31H0z" fill="#a3d886"/>' +
    [[12, 86], [34, 104], [58, 84], [80, 100], [20, 116], [70, 118], [90, 80]].map(([x, y]) => `<g fill="#fff"><circle cx="${x - 2.500}" cy="${y}" r="2.500"/><circle cx="${x + 2.500}" cy="${y}" r="2.500"/><circle cx="${x}" cy="${y - 2.500}" r="2.500"/><circle cx="${x}" cy="${y + 2.500}" r="2.500"/></g><circle cx="${x}" cy="${y}" r="1.800" fill="#ffd84d"/>`).join('')),
};
