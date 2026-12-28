"""説明書に使う画面写真を、本物の画面から撮る。使い方: python tools/screenshots.py"""
import pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'docs' / 'images'
URL = 'http://seal.test/'
TYPES = {'.mp3': 'audio/mpeg', '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png'}
MARK = """list => { document.querySelectorAll('.mk').forEach(e => e.remove());
  for (const [sel, n, side] of list) { const el = typeof sel === 'string' ? document.querySelector(sel) : null; const r = el.getBoundingClientRect();
    const right = Math.min(r.right, innerWidth - 4), left = Math.max(r.left, 4);
    const f = document.createElement('div'); f.className = 'mk';
    f.style.cssText = `position:fixed;left:${left-3}px;top:${r.top-3}px;width:${right-left+6}px;height:${r.height+6}px;border:3px solid #d6001c;border-radius:12px;z-index:98;pointer-events:none`;
    document.body.append(f); if (!n) continue;
    const b = document.createElement('div'); b.className = 'mk'; b.textContent = n;
    const high = r.top < 20, x = high ? left - 29 : side === 'r' ? right - 14 : left - 14; // 画面の いちばん上なら 左よこに 置く
    b.style.cssText = `position:fixed;left:${Math.max(1,x)}px;top:${high ? r.top : r.top-19}px;width:24px;height:24px;line-height:24px;border-radius:50%;background:#d6001c;color:#fff;font:bold 15px/24px sans-serif;text-align:center;z-index:99;pointer-events:none`;
    document.body.append(b); } }"""


def serve(route):
    p = ROOT / (route.request.url.split('seal.test/')[1].split('?')[0] or 'index.html')
    route.fulfill(body=p.read_bytes(), content_type=TYPES[p.suffix]) if p.is_file() else route.fulfill(status=404)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel='chrome')

        def new(w=390, h=760, touch=True):
            c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, has_touch=touch, is_mobile=touch, bypass_csp=True, reduced_motion='reduce')
            c.route('http://seal.test/**', serve)
            p = c.new_page(); p.goto(URL); p.on('dialog', lambda d: d.accept()); return p

        shot = lambda p, n, **k: p.screenshot(path=str(OUT / f'{n}.png'), **k)
        card = lambda p, n: p.locator('#tradeModal .card').screenshot(path=str(OUT / f'{n}.png'))
        item = lambda name: f'#tray button[aria-label^="{name} "]'
        spot = lambda p, i: p.locator('#page .seal').nth(i)

        def move(p, i, fx, fy):
            r, g = spot(p, i).bounding_box(), p.locator('#page').bounding_box()
            p.mouse.move(r['x'] + r['width'] / 2, r['y'] + r['height'] / 2); p.mouse.down()
            p.mouse.move(g['x'] + g['width'] * fx, g['y'] + g['height'] * fy, steps=8); p.mouse.up()

        # 飾った見本（もり）
        p = new()
        p.click('#tabs button[data-page="5"]')
        for i, (n, x, y) in enumerate([('りすの くるみ', .22, .78), ('うさぎの みみ', .5, .72), ('くまの はちみつ', .78, .8), ('パンダの ささまる', .34, .5), ('おほしさま', .8, .16), ('てんし ぽわたま', .2, .2), ('きつねの こんた', .66, .48)]):
            p.click(item(n)); move(p, i, x, y)
        shot(p, 'decorated')
        # 画面の見かた
        p = new()
        p.evaluate(MARK, [['#tabs', '1'], ['#page', '2'], ['#gacha', '3'], ['#peel', '4'], ['#trade', '5', 'r'], ['#filters', '6'], ['#tray', '7'], ['#music', '8']]); shot(p, 'screen'); p.evaluate(MARK, [])
        p.click('#music'); p.evaluate(MARK, [['#music', '1'], ['#musicSw', '2'], ['#volume', '3'], ['#boingSw', '4']]); shot(p, 'sound'); p.evaluate(MARK, []); p.click('#music')
        # 貼る → 動かす → はがす
        p.evaluate(MARK, [[item('ほしにゃん'), '1']]); shot(p, 'stick1')
        p.evaluate(MARK, []); p.click(item('ほしにゃん')); p.evaluate(MARK, [['#page .seal', '2']]); shot(p, 'stick2')
        p.evaluate(MARK, []); move(p, 0, .25, .25); p.evaluate(MARK, [['#page .seal', '3']]); shot(p, 'stick3')
        p.evaluate(MARK, []); p.click('#peel'); p.evaluate(MARK, [['#peel', '1'], ['#page .seal', '2']]); shot(p, 'peel')
        p.evaluate(MARK, []); spot(p, 0).click(); p.click('#peel')
        assert p.locator('#page .seal').count() == 0
        # たまご（出るシールは見本用に固定）
        for name, rolls in (('egg_normal', '[.5,.13]'), ('egg_ultra', '[.001,.1]')):
            q = new(); q.evaluate('r => { Math.random = () => r.length > 1 ? r.shift() : r[0] }', eval(rolls))
            if name == 'egg_normal':
                q.evaluate(MARK, [['#gacha', '1']]); shot(q, 'egg_button'); q.evaluate(MARK, [])
            q.click('#gacha'); q.wait_for_timeout(1700); shot(q, name)
            print(name, q.inner_text('#gotName'))
        # なかま分け
        p.click('#filters button[data-cat=animal]'); p.evaluate(MARK, [['#filters button[data-cat=animal]', '1'], ['#tray', '2']]); shot(p, 'filter'); p.evaluate(MARK, [])
        p.click('#filters button[data-cat=all]')
        # うすい色で 残る シール
        a = new(); a.click('#tabs button[data-page="13"]'); a.click(item('サンタさん')); a.click('#trade'); a.fill('#nick', 'みかん'); a.click('#nickOk'); a.select_option('#give', 'santa'); a.click('#make'); a.click('#tradeClose')
        a.click('#filters button[data-cat=friend]'); a.evaluate("document.querySelector('#tray [aria-label^=\"サンタさん\"]').scrollIntoView({ inline: 'end' })"); a.evaluate(MARK, [['#tray', '1']]); shot(a, 'away')
        # こうかん: A が作って B が受け取る
        p.click('#trade'); p.fill('#nick', 'みかん'); p.click('#nickOk'); p.select_option('#give', 'heart')
        p.evaluate(MARK, [['#nick', '1'], ['#give', '2'], ['#make', '3', 'r']]); card(p, 'give1'); p.evaluate(MARK, [])
        p.click('#make'); code = p.input_value('#code'); assert code
        p.evaluate(MARK, [['#code', ''], ['#copy', '4', 'r']]); card(p, 'give2')
        p.evaluate(MARK, []); p.click('#tradeModal summary'); p.evaluate(MARK, [['#tradeModal details', '1']]); card(p, 'sent')
        q = new(); q.click('#trade'); q.evaluate(MARK, [['#paste', '1']]); card(q, 'take1')
        q.evaluate(MARK, []); q.fill('#input', code); q.click('#take'); q.wait_for_timeout(400); q.evaluate(MARK, [['#tradeMsg', '2'], ['#friends', '3']]); card(q, 'take2'); print(q.inner_text('#tradeMsg'))
        # シート
        p = new()
        for i in range(16):
            p.click(f'#tabs button[data-page="{i}"]'); p.locator('#page').screenshot(path=str(OUT / f'sheet{i + 1}.png'))
        # ずかん
        p = new(700, 400, False)
        for cat in ('friend', 'animal', 'angeldevil', 'item', 'hero', 'ultra'):
            n = p.evaluate("""cat => { const s = SEALS.filter(s => cat === 'ultra' ? s.rare === 2 : s.rare < 2 && cat.includes(s.cat));
              document.body.style.cssText = 'background:#fff;height:auto'; document.body.innerHTML = '<div id="g"></div>'; const g = document.getElementById('g');
              g.style.cssText = `display:grid;grid-template-columns:repeat(${cat === 'ultra' ? 4 : 5},1fr);gap:14px 8px;padding:20px 12px;background:#fff`;
              for (const x of s) { const d = document.createElement('div'); d.style.cssText = 'text-align:center;font:bold 14px/1.35 "BIZ UDPGothic",Meiryo,sans-serif;color:#4a3348';
                d.innerHTML = `<div style="width:${cat === 'ultra' ? 100 : 84}px;margin:14px auto ${cat === 'ultra' ? 40 : 12}px">${x.art}</div>`; d.append(x.name + (x.rare === 1 ? ' ★' : '')); g.append(d); } return s.length }""", cat)
            p.locator('#g').screenshot(path=str(OUT / f'zukan_{cat}.png')); print(cat, n)
        # プリズム
        for name, ids in (('prism', "s.rare === 3"),):
            p = new(700, 400, False)
            p.evaluate("""() => { const s = SEALS.filter(s => COND); document.body.style.cssText = 'background:#fff;height:auto'; document.body.innerHTML = '<div id="g"></div>'; const g = document.getElementById('g');
              g.style.cssText = 'display:grid;grid-template-columns:repeat(5,1fr);gap:18px 8px;padding:20px 12px;background:#fff';
              for (const x of s) { const d = document.createElement('div'); d.style.cssText = 'text-align:center;font:bold 14px/1.35 "BIZ UDPGothic",Meiryo,sans-serif;color:#4a3348'; d.innerHTML = `<div style="width:84px;margin:14px auto 14px">${x.art}</div>`; d.append(x.name.replace(' ', '\\n')); d.style.whiteSpace = 'pre-line'; g.append(d); } }""".replace('COND', ids))
            p.locator('#g').screenshot(path=str(OUT / f'zukan_{name}.png'))
        p = new()
        old = "const s = JSON.parse(localStorage.getItem('tokimeki-seal-v1')); Object.assign(s, X); localStorage.setItem('tokimeki-seal-v1', JSON.stringify(s))"
        p.evaluate(old.replace('X', '{point: 7}')); p.reload(); p.evaluate(MARK, [['#goal', '1']]); shot(p, 'point')
        p.evaluate(old.replace('X', "{point: 9, seen: SEALS.filter(s => s.rare === 3 && s.id !== 'pr_cat').map(s => s.id)}")); p.reload()
        p.click('#gacha'); p.wait_for_timeout(1500); p.click('#close'); p.wait_for_timeout(1500); shot(p, 'prize'); p.click('#close')
        # こうかんの流れ図
        p = new(700, 400, False)
        p.evaluate("""() => { const a = id => BY_ID.get(id).art;
          const who = (id, t, c) => `<div style="width:150px;text-align:center;font-weight:bold;color:${c}"><div style="width:84px;margin:0 auto 6px">${a(id)}</div>${t}</div>`;
          const arrow = (n, t, id, back) => `<div style="flex:1;text-align:center"><div style="font-weight:bold;margin-bottom:2px">${n} ${t}</div><div style="display:flex;align-items:center;gap:6px;flex-direction:${back ? 'row-reverse' : 'row'}"><div style="width:46px">${a(id)}</div><div style="flex:1;height:5px;background:#d94f8a"></div><div style="border:11px solid transparent;border-${back ? 'right' : 'left'}-color:#d94f8a;margin-${back ? 'right' : 'left'}:-8px"></div></div></div>`;
          document.body.style.cssText = 'background:#fff;height:auto;font:15px/1.5 "BIZ UDPGothic",Meiryo,sans-serif;color:#4a3348';
          document.body.innerHTML = `<div id="g" style="display:flex;align-items:center;gap:8px;padding:22px 14px;background:#fff">${who('cat', 'あなた', '#7a4fb0')}<div style="flex:1;display:flex;flex-direction:column;gap:22px">${arrow('①', 'ハートの コードを おくる', 'heart')}${arrow('②', 'おつきさまの コードを おくる', 'moon', true)}</div>${who('chick', 'ともだち', '#b5651d')}</div>`; }""")
        p.locator('#g').screenshot(path=str(OUT / 'flow.png'))
        # パソコン
        p = new(1280, 760, False)
        for n in ('ぷりんぴよ', 'しずくん', 'いちごはり'): p.click(item(n))
        shot(p, 'pc')
        assert p.evaluate("[...document.querySelectorAll('#tabs button')].every(b => b.getBoundingClientRect().right <= document.querySelector('#tabs').getBoundingClientRect().right + 1)")
        b.close()


if __name__ == '__main__':
    main()
