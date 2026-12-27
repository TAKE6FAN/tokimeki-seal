"""シートが いっぱい（200まい）のとき、知らせて 止まり、シールが 消えないか。使い方: python tools/check_full.py"""
import json
from playwright.sync_api import sync_playwright
from screenshots import URL, serve
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome'); c = b.new_context(viewport={'width': 375, 'height': 613}, has_touch=True, is_mobile=True, reduced_motion='reduce'); c.route('http://seal.test/**', serve)
    p = c.new_page(); errs = []; p.on('pageerror', lambda e: errs.append(str(e))); p.goto(URL)
    get = lambda: json.loads(p.evaluate("localStorage.getItem('tokimeki-seal-v1')"))
    def put(n, own):
        p.evaluate("([n, own]) => { const d = JSON.parse(localStorage.getItem('tokimeki-seal-v1')); d.pages = d.pages.map(() => []); d.pages[0] = Array.from({ length: n }, (_, i) => ({ id: 'moon', x: 10 + i % 80, y: 50 })); d.own = own; localStorage.setItem('tokimeki-seal-v1', JSON.stringify(d)); }", [n, own]); p.reload()
    size = lambda: (len(get()['pages'][0]), get()['own']); heart = p.locator('#tray button[aria-label^="ぷくぷくハート "]'); talk = lambda: p.inner_text('#talk')
    put(199, {'heart': 3}); heart.click(); assert size() == (200, {'heart': 2}) and 'ぺたっ' in talk(), '200まい目は はれる'
    heart.click(); print(talk()); assert 'いっぱい' in talk() and size() == (200, {'heart': 2}), '201まい目は はれず、手元も へらない'
    p.reload(); assert size() == (200, {'heart': 2}), '開きなおしても 消えない'
    p.click('#tabs button:text("ソーダ")'); heart.click(); assert get()['own'] == {'heart': 1} and len(get()['pages'][1]) == 1, 'ほかの シートには はれる'
    p.click('#tabs button:text("いちごミルク")'); p.click('#peel'); p.locator('#page .seal').last.click(); heart.click(); assert len(get()['pages'][0]) == 200, 'はがせば また はれる'
    put(203, {'heart': 1}); assert size() == (200, {'heart': 1, 'moon': 3}), 'まえに あふれた ぶんは 手元に もどる'
    p.reload(); assert size() == (200, {'heart': 1, 'moon': 3}), '2回目は ふえない'
    assert not errs, errs; print('いっぱいの シート: 合格'); b.close()
