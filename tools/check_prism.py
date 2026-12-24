"""10まいで プリズムが出るか、がったいで ハーフになるかを、画面を押して確かめる。使い方: python tools/check_prism.py"""
import json
from playwright.sync_api import sync_playwright
from screenshots import URL, serve
KEY = 'tokimeki-seal-v1'
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome'); c = b.new_context(viewport={'width': 320, 'height': 640}, has_touch=True, is_mobile=True, device_scale_factor=2, reduced_motion='reduce')
    c.route('http://seal.test/**', serve); p = c.new_page(); errs = []; p.on('pageerror', lambda e: errs.append(str(e))); ans = {'ok': True}
    p.on('dialog', lambda d: d.accept() if ans['ok'] else d.dismiss()); p.goto(URL)
    get = lambda: json.loads(p.evaluate(f"localStorage.getItem('{KEY}')"))
    def put(**k): s = get(); s.update(k); p.evaluate(f"s => localStorage.setItem('{KEY}', s)", json.dumps(s)); p.reload()
    print(p.inner_text('#count'), '見出し1行:', p.evaluate("document.querySelector('h2').offsetHeight < 26"))
    assert p.locator('#tray button[aria-label^="プリズム"]').count() == 0 and get()['point'] == 0
    # たまごで10まい目
    put(point=9); p.click('#gacha'); p.wait_for_timeout(1500); assert 'グレードアップ' not in p.inner_text('#gotName')
    p.click('#close'); p.wait_for_timeout(1500); t = p.inner_text('#gotName'); print(t); assert 'グレードアップ' in t; p.screenshot(path='dist/prize.png'); p.click('#close')
    assert p.is_hidden('#modal') and get()['point'] == 0 and p.locator('#tray button[aria-label^="プリズム"]').count() == 1
    # こうかんは 1日3まいまで
    put(point=0); p.click('#trade')
    for _ in range(5):
        p.fill('#input', p.evaluate("makeCode({a:1,b:1,id:'zzzzzz'},'moon')")); p.click('#take')
    assert get()['point'] == 3 and get()['own']['moon'] >= 5
    put(point=9, bonus={'day': '', 'n': 0}); p.click('#trade'); p.fill('#input', p.evaluate("makeCode({a:1,b:1,id:'zzzzzz'},'moon')")); p.click('#take'); p.wait_for_timeout(1500)
    assert 'グレードアップ' in p.inner_text('#gotName') and p.is_hidden('#tradeModal'); p.click('#close')
    # がったい
    def drag(i, j):
        r, q = p.locator('#page .seal').nth(i).bounding_box(), p.locator('#page .seal').nth(j).bounding_box(); m = lambda k: (k['x'] + k['width'] / 2, k['y'] + k['height'] / 2)
        p.mouse.move(*m(r)); p.mouse.down(); p.mouse.move(*m(q), steps=6); p.mouse.up(); p.wait_for_timeout(200)
    pages = lambda *ids: [[{'id': x, 'x': 25 + 50 * k, 'y': 40} for k, x in enumerate(ids)]] + [[] for _ in range(12)]
    ids = lambda: [x['id'] for x in get()['pages'][0]]
    put(pages=pages('pr_cat', 'pr_cat')); drag(0, 1); assert ids() == ['pr_cat', 'pr_cat'] and 'おなじ' in p.inner_text('#talk')
    put(pages=pages('pr_cat', 'heart')); drag(0, 1); assert ids() == ['pr_cat', 'heart']
    ans['ok'] = False; put(pages=pages('pr_cat', 'pr_egg')); drag(0, 1); assert ids() == ['pr_cat', 'pr_egg']
    ans['ok'] = True; put(pages=pages('pr_cat', 'pr_egg')); drag(0, 1); p.wait_for_timeout(1500); print(p.inner_text('#gotName')); assert ids() == ['h_03']; p.screenshot(path='dist/half.png'); p.click('#close')
    p.reload(); assert ids() == ['h_03'] and not errs, errs
    p.click('#peel'); p.click('#page .seal'); assert get()['own']['h_03'] == 1
    code = p.evaluate("makeCode({a:1,b:1,id:'zzzzzz'},'h_03')"); assert p.evaluate('c => parseCode(c).sealId', code) == 'h_03'
    n = p.evaluate("[SEALS.filter(s=>s.rare===3).length, SEALS.filter(s=>s.rare===4).length, new Set(SEALS.map(s=>s.id)).size === SEALS.length, SEALS.filter(s=>s.rare<3).length]"); print(n); assert n == [10, 45, True, 49]
    # 一覧の見本
    p.set_viewport_size({'width': 1000, 'height': 700}); p.evaluate("""() => { document.body.innerHTML = '<div id=g></div>'; const g = document.getElementById('g'); g.style.cssText = 'display:grid;grid-template-columns:repeat(10,1fr);gap:30px 16px;padding:24px;background:#fff';
      for (const s of SEALS.filter(s => s.rare === 3 || s.rare === 4).slice(0, 30)) { const d = document.createElement('div'); d.innerHTML = s.art; g.append(d) } }"""); p.locator('#g').screenshot(path='dist/prisms.png')
    print('プリズムとハーフ: 合格'); b.close()
