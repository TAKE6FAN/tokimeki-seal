"""手元にない シールが うすく残り、押すと 居場所が 分かるか。使い方: python tools/check_away.py"""
import json
from playwright.sync_api import sync_playwright
from screenshots import URL, serve
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome'); c = b.new_context(viewport={'width': 375, 'height': 613}, has_touch=True, is_mobile=True, device_scale_factor=2, reduced_motion='reduce'); c.route('http://seal.test/**', serve)
    p = c.new_page(); errs = []; p.on('pageerror', lambda e: errs.append(str(e))); p.on('dialog', lambda d: d.accept()); p.goto(URL)
    own = lambda: json.loads(p.evaluate("localStorage.getItem('tokimeki-seal-v1')"))['own']; it = lambda n: p.locator(f'#tray button[aria-label^="{n} "]'); talk = lambda: p.inner_text('#talk')
    total = p.locator('#tray .item').count(); assert p.locator('#tray .away').count() == 0 and total == 38
    p.click('#tabs button:text("まち")'); it('サンタさん').click(); assert 'away' in it('サンタさん').get_attribute('class') and it('サンタさん').inner_text() == 'まち' and 'santa_san' not in own()
    # あげる
    p.click('#trade'); p.fill('#nick', 'みかん'); p.click('#nickOk'); p.select_option('#give', 'santa'); p.click('#make'); p.click('#tradeClose'); assert it('サンタ ぽわたま').inner_text() == '🎁' and p.locator('#tray .item').count() == total
    p.click('#tabs button:text("うみ")'); p.screenshot(path='dist/away.png')
    it('サンタ ぽわたま').click(); print(talk()); assert 'プレゼントしたよ' in talk() and p.locator('#page .seal').count() == 0
    it('サンタさん').click(); print(talk()); assert '「まち」に いるよ' in talk() and p.get_attribute('#tabs [aria-current=true]', 'data-page') == '13' and p.locator('#page .seal').count() == 1 and 'santa_san' not in own(), '押しても 増えない'
    p.click('#peel'); p.click('#page .seal'); assert 'away' not in it('サンタさん').get_attribute('class') and own()['santa_san'] == 1
    p.reload(); assert it('サンタ ぽわたま').inner_text() == '🎁' and p.locator('#tray .item').count() == total and p.locator('#tray [aria-label^="プリズム"]').count() == 0
    assert not errs, errs; print('手元にないシール: 合格'); b.close()
