"""BGM の オン・オフ、つなぎ目、1ファイル版でも 鳴るかを 確かめる。使い方: python tools/check_music.py [1ファイル版のhtml]"""
import pathlib, sys
from playwright.sync_api import sync_playwright
from screenshots import URL, serve
def until(page, js):  # アプリの 安全設定（CSP）で wait_for_function が 使えないため
    for _ in range(60):
        if page.evaluate(js): return
        page.wait_for_timeout(100)
    raise AssertionError('時間切れ: ' + js)


with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome', args=['--mute-audio'])
    c = b.new_context(viewport={'width': 320, 'height': 568}, has_touch=True, is_mobile=True, device_scale_factor=2, accept_downloads=False); c.route('http://seal.test/**', serve)
    p = c.new_page(); errs, got = [], []; p.on('pageerror', lambda e: errs.append(str(e))); p.on('console', lambda m: m.type == 'error' and errs.append(m.text)); p.on('request', lambda r: 'bgm' in r.url and got.append(r.url)); p.goto(URL)
    st = lambda: p.evaluate("[musicOn, audio && audio.state, !!bgm]")
    assert st() == [False, None, False] and not got, '最初は オフで、読みこまない'
    box = p.evaluate("(() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('h1')); const a = r.getBoundingClientRect(), b = document.getElementById('music').getBoundingClientRect(), t = document.getElementById('talk').getBoundingClientRect(); return [a.right, b.left, b.right, innerWidth, b.bottom, t.top] })()"); print('題名の右端・ボタン', box); assert box[0] <= box[1] and box[2] <= box[3] and box[4] <= box[5] + 1
    p.click('#music'); assert p.is_visible('#sound'); p.click('#musicSw'); until(p, "audio && audio.state === 'running'"); src = p.evaluate("bgm.then(s => [s.loop, s.buffer.duration, s.loopStart, s.loopEnd])"); print('オン', src); assert src[0] and src[3] < src[1] and len(got) == 1
    p.screenshot(path='dist/music.png')
    # 音量
    assert p.is_visible('#sound'); g = lambda: p.evaluate("bgm.then(() => new Promise(r => setTimeout(() => r(gain.gain.value), 300)))"); v = [g()]
    s = p.locator('#volume').bounding_box(); q = p.locator('#sound').bounding_box(); assert q['x'] >= 0 and q['x'] + q['width'] <= 320
    for r in (.98, .02, .3): p.mouse.click(s['x'] + s['width'] * r, s['y'] + s['height'] / 2); v.append(g())
    print('音量 はじめ・大・小・中', [round(x, 3) for x in v], p.inner_text('#volNum')); assert v[1] > v[0] > v[3] > v[2] and v[2] < .02
    keep = p.inner_text('#volNum'); p.mouse.click(60, 320); assert p.is_hidden('#sound') and st()[0]
    p.click('#music'); p.click('#musicSw'); until(p, "audio.state === 'suspended'"); p.click('#musicSw'); until(p, "audio.state === 'running'"); assert len(got) == 1, '2回目は 読みこまない'
    # つなぎ目: 終わりと頭を 続けて 鳴らした波形が、のりしろの 本来の続きと 同じか
    j = p.evaluate("""bgm.then(async s => { const sr = 44100, x = new OfflineAudioContext(1, sr, sr), n = x.createBufferSource(); n.buffer = s.buffer; n.loop = true; n.loopStart = s.loopStart; n.loopEnd = s.loopEnd; n.connect(x.destination); n.start(0, s.loopEnd - .5);
      const y = new OfflineAudioContext(1, sr, sr), m = y.createBufferSource(); m.buffer = s.buffer; m.connect(y.destination); m.start(0, s.loopEnd - .5);
      const a = (await x.startRendering()).getChannelData(0), z = (await y.startRendering()).getChannelData(0); let e = 0, t = 0; for (let i = sr * .5 | 0; i < sr * .9; i++) { e += (a[i] - z[i]) ** 2; t += z[i] ** 2; } return [Math.sqrt(e / t), Math.sqrt(t / (sr * .4))] })"""); print('つなぎ目の ずれ（0に近いほど よい）・音の大きさ', j); assert j[0] < .1 and j[1] > .005
    p.reload(); assert st()[:2] == [True, None], 'さわるまでは 鳴らない'; assert p.inner_text('#volNum') == keep or p.text_content('#volNum') == keep
    p.click('#talk'); until(p, "audio && audio.state === 'running'"); assert not errs, errs
    # ぼよ〜ん: 貼る・押すで 鳴り、オフで 鳴らない
    p.evaluate("window.hits = 0; const keep = playBoing; playBoing = (...a) => { hits++; keep(...a) }; 0"); hits = lambda: (p.wait_for_timeout(250), p.evaluate('hits'))[1]
    p.click('#tray button'); assert hits() == 1, '貼ったとき'; p.click('#page .seal'); assert hits() == 2 and 'ぼよ' in p.inner_text('#talk'), '押したとき'
    p.click('#music'); p.click('#boingSw'); p.mouse.click(60, 500 - 140); n = hits(); p.click('#page .seal'); assert hits() == n == 2, 'オフ'
    p.reload(); assert p.evaluate('boingOn') is False
    f = p.evaluate("""async () => { const x = new OfflineAudioContext(1, 44100, 44100); playBoing(x, x.destination, 0, 1); const d = (await x.startRendering()).getChannelData(0); let k = 0; for (const v of d) k = Math.max(k, Math.abs(v));
      const hz = []; for (let s = 0; s < .5; s += .04) { let c = 0; const a = s * 44100 | 0; for (let i = a + 1; i < a + 1764; i++) if (d[i - 1] < 0 && d[i] >= 0) c++; hz.push(Math.round(c / .04)); } return [k, hz] }"""); print('ぼよ〜ん 最大音量・高さの うつりかわり', f); assert .2 < f[0] < .9 and max(f[1]) > 1.5 * min(f[1])
    assert not errs, errs
    # ほかのアプリから もどったあと: さわると 音を 作りなおし、曲は つづきから、読みこみは しない
    assert 'マナーモード' in p.text_content('#sound')
    hide = lambda v: p.evaluate("v => { Object.defineProperty(document, 'hidden', { value: v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')) }", v)
    p.evaluate("boingOn = true; 0"); p.click('#page .seal'); until(p, "audio && audio.state === 'running' && fx && fx.state === 'running' && !!tune"); p.wait_for_timeout(1500)
    p.evaluate("window.old = [audio, fx]; 0"); n = len(got); p.click('#page .seal'); assert p.evaluate("old[0] === audio && old[1] === fx"), 'ふだんは 作りなおさない'
    hide(True); until(p, "audio.state === 'suspended'"); at = p.evaluate("audio.currentTime - begun"); hide(False); p.click('#page .seal')
    until(p, "old[0] !== audio && old[1] !== fx && old[0].state === 'closed' && old[1].state === 'closed' && audio.state === 'running' && fx.state === 'running'")
    now = p.evaluate("audio.currentTime - begun"); print('もどったあとの 曲の位置（秒）', round(at, 2), '→', round(now, 2)); assert at > 1 and at <= now < at + 3 and len(got) == n and p.evaluate("bgm.then(s => s.loop && s.context === audio)")
    p.click('#music'); p.click('#musicSw'); until(p, "audio.state === 'suspended'"); hide(True); hide(False); p.click('#page .seal'); p.wait_for_timeout(300); assert p.evaluate("!musicOn && !audio && fx.state === 'running'"), '音楽オフなら ぼよ〜んだけ'; hide(True); hide(False); p.click('#page .seal'); assert not errs, errs
    p.click('#music'); p.click('#musicSw'); until(p, "audio && audio.state === 'running'"); assert len(got) == n and not errs, errs
    # 読みこめないとき
    p2 = c.new_page(); p2.goto(URL); p2.evaluate("localStorage.removeItem('tokimeki-seal-music')"); p2.reload(); p2.route('**/bgm.mp3*', lambda r: r.abort()); p2.click('#music'); p2.click('#musicSw'); until(p2, "document.getElementById('talk').textContent.includes('読みこめなかった')"); assert p2.inner_text('#music') == '♪ オフ'
    if len(sys.argv) > 1:
        q = c.new_page(); q.on('pageerror', lambda e: errs.append(str(e))); q.goto(pathlib.Path(sys.argv[1]).resolve().as_uri()); q.click('#music'); q.click('#musicSw'); print('1ファイル版', q.evaluate("bgm.then(s => s.buffer.duration)")); assert q.evaluate("musicOn && audio.state === 'running'") and not errs, errs
    print('BGM: 合格'); b.close()
