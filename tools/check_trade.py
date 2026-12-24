"""2人で シールを こうかんして、だれから 届いたかが 分かるかを 確かめる。使い方: python tools/check_trade.py"""
import json
from playwright.sync_api import sync_playwright
from screenshots import URL, serve
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome')
    def person(**k):
        c = b.new_context(viewport={'width': 375, 'height': 613}, has_touch=True, is_mobile=True, device_scale_factor=2, reduced_motion='reduce', **k); c.route('http://seal.test/**', serve)
        p = c.new_page(); p.errs = []; p.on('pageerror', lambda e: p.errs.append(str(e))); p.on('dialog', lambda d: d.accept()); p.goto(URL); p.click('#trade'); return p
    get = lambda p: json.loads(p.evaluate("localStorage.getItem('tokimeki-seal-v1')")); msg = lambda p: p.inner_text('#tradeMsg')
    A, B = person(), person()
    A.select_option('#give', 'heart'); A.click('#make'); assert 'なまえ' in msg(A) and get(A)['own']['heart'] == 2, '名前が空なら 作らない'
    A.fill('#nick', '  みかん🍊\u202e姫  '); A.select_option('#give', 'heart'); A.click('#make'); code = A.input_value('#code'); print(code, get(A)['me']['nick']); assert get(A)['me']['nick'] == 'みかん🍊 姫' and get(A)['own']['heart'] == 1
    A.screenshot(path='dist/trade_a.png')
    B.fill('#input', f'シールあげる！ {code.upper()} だよ'); B.click('#take'); print(msg(B)); assert 'みかん🍊 姫から「ぷくぷくハート」' in msg(B) and 'みかん🍊 姫 … 1回' in B.inner_text('#friends') and get(B)['own']['heart'] == 3
    B.fill('#input', code); B.click('#take'); assert 'もう つかった' in msg(B); A.fill('#input', code); A.click('#take'); assert 'じぶんの' in msg(A)
    B.fill('#input', code[:-6] + ('0' if code[-6] != '0' else '1') + code[-5:]); B.click('#take'); assert 'ちがうみたい' in msg(B)
    B.screenshot(path='dist/trade_b.png'); B.reload(); B.click('#trade'); assert 'みかん🍊 姫 … 1回' in B.inner_text('#friends')
    # 前の版の コードと 記録
    old = B.evaluate("(() => { const x = 'tk-14-svu8d7-santa-ab12'; return `${x}-${checksum(x)}` })()"); B.fill('#input', old); B.click('#take'); print(msg(B)); assert 'ソーダねこちゃんから' in msg(B)
    # あやしい 名前
    r = B.evaluate("[cleanNick('<b>x</b>aaaaaaaa'), cleanNick('あ\\n\\u0000い'), cleanNick({}), cleanNick('🍊'.repeat(20)), cleanNick('\\ud83c')]"); print(r); assert r[1:3] == ['あ い', ''] and r[3] == '🍊' * 8 and r[4] == ''
    B.fill('#input', B.evaluate("makeCode({a:1,b:1,id:'hhhhhh',nick:'<b>x</b>'},'moon')")); B.click('#take'); assert '<b>x</b>から' in msg(B) and B.locator('#tradeMsg b, #friends b').count() == 0
    # おくる: 送る画面が ない・コピーも ことわられる ブラウザ
    A.evaluate("Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }); Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('x')) }, configurable: true }); 0"); A.fill('#input', ''); A.click('#copy'); A.wait_for_timeout(200); print(msg(A)); assert 'コピーしたよ' in msg(A)
    A.focus('#input'); A.keyboard.press('Control+V'); assert A.input_value('#input') == code, '本当に コピーできている'
    A.click('#tradeClose'); A.click('#goal'); assert 'プリズムシールが 出るよ' in A.inner_text('#talk') and 'あと10まい' in A.inner_text('#goal')
    assert not A.errs + B.errs, A.errs + B.errs; print('こうかん: 合格'); b.close()
