import base64,hashlib
h=open('index.html').read(); css=open('style.css').read(); js=open('app.js').read(); art=open('art.js').read().replace("'use strict';\n",'',1)
js="'use strict';\n"+art+js.replace("'use strict';\n",'',1)
old="'bgm.mp3?v=3.40'"; assert old in js; js=js.replace(old,"'data:audio/mpeg;base64,"+base64.b64encode(open('bgm.mp3','rb').read()).decode()+"'")
sha=lambda s:"'sha256-"+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode()+"'"
for old,new in [("script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'",f"script-src {sha(js)}; style-src {sha(css)}; img-src data:; connect-src data:"),
 ('<link rel="stylesheet" href="style.css?v=3.40">',f'<style>{css}</style>'),
 ('<script src="art.js?v=3.40"></script>\n<script src="app.js?v=3.40"></script>',f'<script>{js}</script>'),
 ('<link rel="apple-touch-icon" href="icon.png">\n',''),
 ('href="icon.png"','href="data:image/png;base64,'+base64.b64encode(open('icon.png','rb').read()).decode()+'"')]:
    assert old in h,old; h=h.replace(old,new,1)
open('tokimeki-seal.html','w').write(h)
