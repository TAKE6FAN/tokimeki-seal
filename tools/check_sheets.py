"""タブが画面に収まるか、前の版の記録が守られるかを確かめる。使い方: python tools/check_sheets.py"""
import json
from playwright.sync_api import sync_playwright
from screenshots import URL, serve
OLD = {'v': 2, 'own': {'cat': 1, 'heart': 1}, 'pages': [[{'id': 'egg', 'x': 20, 'y': 20}], [], [{'id': 'heart', 'x': 50, 'y': 50}, {'id': 'moon', 'x': 30, 'y': 30}], [], [], [{'id': 'bear', 'x': 40, 'y': 40}], [], [], [{'id': 'star', 'x': 60, 'y': 60}]],
       'last': '', 'seen': [], 'me': {'a': 2, 'b': 1, 'id': 'abc123'}, 'friends': {'zzzzzz': {'a': 1, 'b': 1, 'n': 3}}, 'used': [], 'sent': []}
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome')
    for w, h, touch in ((320, 568, 1), (360, 640, 1), (375, 667, 1), (390, 760, 1), (430, 860, 1), (1280, 760, 0)):
        c = b.new_context(viewport={'width': w, 'height': h}, has_touch=bool(touch), is_mobile=bool(touch)); c.route('http://seal.test/**', serve); p = c.new_page(); p.goto(URL)
        r = p.evaluate("(() => { const t = document.getElementById('tabs'), b = [...t.children]; return [b.length, t.scrollWidth <= t.clientWidth, new Set(b.map(x => x.offsetTop)).size, getComputedStyle(b[0]).fontSize, b.every(x => x.scrollWidth <= x.clientWidth && x.getBoundingClientRect().right <= innerWidth), document.getElementById('page').clientHeight] })()")
        print(w, r); assert p.evaluate("(() => { const f = document.getElementById('filters'); return f.scrollWidth <= f.clientWidth })()"), 'しぼりこみが はみ出し'; assert r[:3] == [16, True, 2] and r[4]
        if w in (360, 1280):
            p.click('#tabs button:text("クリスマス")')
            for i, (n, x, y) in enumerate((('サンタさん', .35, .4), ('トナカイの ベル', .68, .42))):
                p.click(f'#tray button[aria-label^="{n}"]'); r2, g = p.locator('#page .seal').nth(i).bounding_box(), p.locator('#page').bounding_box()
                p.mouse.move(r2['x'] + r2['width'] / 2, r2['y'] + r2['height'] / 2); p.mouse.down(); p.mouse.move(g['x'] + g['width'] * x, g['y'] + g['height'] * y, steps=5); p.mouse.up()
            p.screenshot(path=f'dist/tabs_{w}.png'); p.click('#tabs button:text("お正月")'); p.screenshot(path=f'dist/ny_{w}.png')
    c = b.new_context(); c.route('http://seal.test/**', serve); p = c.new_page(); p.goto(URL)
    p.evaluate("s => localStorage.setItem('tokimeki-seal-v1', s)", json.dumps(OLD))
    for _ in range(2):  # 2回開いても増えない
        p.reload(); s = json.loads(p.evaluate("localStorage.getItem('tokimeki-seal-v1')"))
        assert s['own'] == {'cat': 1, 'heart': 1, 'santa_san': 1, 'reindeer': 1, **{k: 1 for k in ('hero_star', 'hero_knight', 'hero_ninja', 'hero_robo', 'hero_dragon', 'kai_gao', 'kai_gotsu', 'kai_biri', 'kai_nyoro', 'kai_gyoro', 'sori')}}, s['own']
        assert [len(x) for x in s['pages']] == [1, 0, 2, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0] and s['friends'] == {'zzzzzz': {**OLD['friends']['zzzzzz'], 'nick': ''}} and s['me'] == {**OLD['me'], 'nick': ''}
    p.click('#tabs button:text("もり")'); assert p.locator('#page .seal').count() == 1 and 'p5' in p.get_attribute('#page', 'class')
    p.click('#tabs button:text("しばふ")'); assert p.locator('#page .seal').count() == 1 and 'p8' in p.get_attribute('#page', 'class')
    print('前の記録: 合格'); b.close()
