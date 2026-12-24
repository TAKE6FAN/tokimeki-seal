"""10まいで プリズムが出るかを、画面を押して確かめる。使い方: python tools/check_prism.py"""
import json
from playwright.sync_api import sync_playwright
from screenshots import URL, serve
KEY = 'tokimeki-seal-v1'
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome'); c = b.new_context(viewport={'width': 320, 'height': 640}, has_touch=True, is_mobile=True, device_scale_factor=2, reduced_motion='reduce')
    c.route('http://seal.test/**', serve); p = c.new_page(); errs = []; p.on('pageerror', lambda e: errs.append(str(e)))
    p.goto(URL)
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
    assert not errs, errs
    n = p.evaluate("[SEALS.filter(s=>s.rare===3).length, SEALS.length]"); print(n); assert n == [10, 59]
    print('プリズム: 合格'); b.close()
