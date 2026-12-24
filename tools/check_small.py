"""LINE の中のブラウザのように 背が低く 文字が 太めの 画面で、シール帳が 広く見えるか。使い方: python tools/check_small.py"""
from playwright.sync_api import sync_playwright
from screenshots import URL, serve
JS = """(() => { const $ = id => document.getElementById(id), one = e => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].map(x => Math.round(x.top / 8))).size <= 2 && e.scrollWidth <= e.clientWidth + 1 };
  return { page: $('page').clientHeight, tray: Math.round(innerHeight - $('tray').getBoundingClientRect().bottom), buttons: ['gacha', 'peel', 'trade'].every(i => $(i).offsetHeight < 46 && one($(i))), h2: document.querySelector('h2').offsetHeight < 24 && one(document.querySelector('h2')),
    tabs: [...$('tabs').children].every(t => t.scrollWidth <= t.clientWidth && t.getBoundingClientRect().right <= innerWidth), filters: $('filters').scrollWidth <= $('filters').clientWidth } })()"""
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome')
    for w, h, least in ((375, 613, 250), (390, 664, 290), (360, 600, 230), (320, 568, 200), (430, 740, 330), (390, 844, 330)):
        c = b.new_context(viewport={'width': w, 'height': h}, has_touch=True, is_mobile=True, device_scale_factor=2, bypass_csp=True, reduced_motion='reduce'); c.route('http://seal.test/**', serve); p = c.new_page(); p.goto(URL)
        p.add_style_tag(content='*{letter-spacing:.05em}'); p.click('#tabs button[data-page="10"]'); r = p.evaluate(JS); print(w, h, r)
        p.screenshot(path=f'dist/small_{w}_{h}.png')
        assert r['page'] >= least and r['tray'] >= 0 and all(r[k] for k in ('buttons', 'h2', 'tabs', 'filters')), (w, h)
    print('低い画面: 合格'); b.close()
