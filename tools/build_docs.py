"""docs/*.md から Word・PDF・HTML を dist/ に作る（PDF は Word で書き出す）。使い方: python tools/build_docs.py 20261224"""
import base64, html, pathlib, re, sys
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH as AL
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Mm, Pt, RGBColor

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONT, PINK, INK = 'BIZ UDPGothic', 'D94F8A', RGBColor(0x4A, 0x33, 0x48)
IMG = re.compile(r'!\[(.*?)\]\((.*?)\)\{w=(\d+)\}')


def shade(props, color):
    e = OxmlElement('w:shd')
    for k, v in (('val', 'clear'), ('color', 'auto'), ('fill', color)): e.set(qn('w:' + k), v)
    props.append(e)


def field(p, code, hint=''):
    for kind, text in (('begin', ''), (None, code), ('separate', ''), ('t', hint), ('end', '')):
        r = p.add_run()
        if kind in ('begin', 'separate', 'end'):
            e = OxmlElement('w:fldChar'); e.set(qn('w:fldCharType'), kind)
        elif kind is None:
            e = OxmlElement('w:instrText'); e.set(qn('xml:space'), 'preserve'); e.text = text
        else:
            e = OxmlElement('w:t'); e.text = text
        r._r.append(e)


def rich(p, text):
    for i, part in enumerate(re.split(r'\*\*(.+?)\*\*', text)):
        if part: p.add_run(part).bold = True if i % 2 else None
    return p


def blocks(text):
    """原稿を (種類, 中身) の並びにする"""
    out = []
    for line in text.splitlines():
        s = line.strip()
        if not s: out.append(('blank', '')); continue
        for kind, pat in (('h1', r'# (.+)'), ('h2', r'## (.+)'), ('h3', r'### (.+)'), ('note', r'> (.+)'), ('ul', r'- (.+)'), ('ol', r'\d+\. (.+)'), ('break', r'(\\pagebreak)'), ('cols', r'\{cols=([\d,]+)\}'), ('img', r'(!\[.+)'), ('img', r'(!\[\].+)'), ('row', r'(\|.+\|)')):
            m = re.fullmatch(pat, s)
            if m: break
        else: kind, m = 'p', None
        body = m.group(1) if m else s
        if kind == 'row':
            cells = [c.strip() for c in body.strip('|').split('|')]
            if set(''.join(cells)) <= set('-'): continue
            if out and out[-1][0] == 'table': out[-1][1].append(cells)
            else: out.append(('table', [cells]))
        elif kind == 'p' and out and out[-1][0] == 'p': out[-1] = ('p', out[-1][1] + body)
        else: out.append((kind, body))
    return [b for b in out if b[0] != 'blank']


def make_docx(items, path):
    d = Document(); sec = d.sections[0]
    sec.page_width, sec.page_height = Mm(210), Mm(297)
    sec.left_margin = sec.right_margin = sec.top_margin = sec.bottom_margin = Mm(25)
    sec.different_first_page_header_footer = True
    for name, size, before, after in (('Normal', 12, 0, 6), ('Heading 1', 18, 14, 10), ('Heading 2', 14, 12, 6), ('List Bullet', 12, 0, 4), ('List Number', 12, 0, 4), ('Caption', 12, 2, 8)):
        st = d.styles[name]; st.font.name, st.font.size = FONT, Pt(size)
        rf = st.element.get_or_add_rPr().get_or_add_rFonts()
        for a in list(rf.attrib):
            if 'Theme' in a: del rf.attrib[a]
        for a in ('ascii', 'hAnsi', 'eastAsia', 'cs'): rf.set(qn('w:' + a), FONT)
        st.font.color.rgb, st.font.italic = INK, False
        st.paragraph_format.space_before, st.paragraph_format.space_after, st.paragraph_format.line_spacing = Pt(before), Pt(after), 1.25
    h = d.styles['Heading 1']; h.font.color.rgb = RGBColor(255, 255, 255); shade(h.element.get_or_add_pPr(), PINK)
    d.styles['Heading 2'].font.color.rgb = RGBColor(0xB0, 0x2E, 0x68)
    f = sec.footer.paragraphs[0]; f.alignment = AL.CENTER; field(f, 'PAGE', '1')
    title, cover, brk, num, cols = '', True, False, None, None
    for i, (kind, body) in enumerate(items):
        if kind == 'break': brk = True; continue
        if kind == 'cols': cols = [int(x) for x in body.split(',')]; continue  # 次の表の 列の はば（mm）
        if kind != 'ol': num = None
        if kind == 'h1':
            title = body; p = d.add_paragraph(); p.paragraph_format.space_before = Pt(70); p.alignment = AL.CENTER
            r = p.add_run(body); r.bold = True; r.font.size = Pt(34); r.font.color.rgb = RGBColor(0xD9, 0x4F, 0x8A)
        elif cover and kind == 'note':
            p = d.add_paragraph(); p.alignment = AL.CENTER; p.paragraph_format.space_after = Pt(24); r = p.add_run(body); r.font.size = Pt(16); r.bold = True
        elif kind == 'h2':
            if cover:
                cover = False; p = d.add_paragraph(); p.paragraph_format.page_break_before = True
                r = p.add_run('もくじ'); r.bold = True; r.font.size = Pt(18); r.font.color.rgb = RGBColor(0xB0, 0x2E, 0x68)
                field(d.add_paragraph(), 'TOC \\o "1-2" \\h \\z \\u'); brk = True
            p = d.add_heading(body, 1); p.paragraph_format.page_break_before = brk; brk = False
        elif kind == 'h3':
            p = d.add_heading(body, 2); p.paragraph_format.page_break_before = brk; brk = False
        elif kind == 'img':
            ims = IMG.findall(body); caps = any(c for c, _, _ in ims)
            t = d.add_table(rows=1, cols=len(ims)); t.alignment = WD_TABLE_ALIGNMENT.CENTER
            t.rows[0]._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
            for c, (cap, src, w) in zip(t.rows[0].cells, ims):
                p = c.paragraphs[0]; p.alignment = AL.CENTER; p.paragraph_format.space_after = Pt(2); p.paragraph_format.line_spacing = 1
                pic = p.add_run().add_picture(str(ROOT / 'docs' / src), width=Mm(int(w)))
                pic._inline.docPr.set('descr', cap or '画面の写真')
                if caps:
                    p.paragraph_format.keep_with_next = True
                    q = c.add_paragraph(cap, 'Caption'); q.alignment = AL.CENTER
            q = d.add_paragraph(); q.paragraph_format.space_after = Pt(0); q.paragraph_format.line_spacing = Pt(6)
        elif kind == 'table':
            n = len(body[0]); widths = cols or {2: (45, 115), 3: (16, 50, 94)}[n]
            if n == 3 and not cols: widths = (50, 48, 62) if len(body[0][0]) > 5 else (30, 32, 98) if body[0][0] != '番号' else (16, 50, 94)
            cols = None; assert len(widths) == n and {len(c) for c in body} == {n}, body[0]
            t = d.add_table(rows=0, cols=n); t.style = 'Table Grid'; t.alignment = WD_TABLE_ALIGNMENT.CENTER; t.autofit = False
            for ri, cells in enumerate(body):
                row = t.add_row(); pr = row._tr.get_or_add_trPr(); pr.append(OxmlElement('w:cantSplit'))
                if ri == 0: pr.append(OxmlElement('w:tblHeader'))
                for c, text, w in zip(row.cells, cells, widths):
                    c.width = Mm(w); p = rich(c.paragraphs[0], text); p.paragraph_format.space_before = p.paragraph_format.space_after = Pt(3); p.paragraph_format.line_spacing = 1.1
                    if ri < (len(body) - 1 if len(body) < 13 else 2): p.paragraph_format.keep_with_next = True
                    if ri == 0:
                        shade(c._tc.get_or_add_tcPr(), 'FCE1EC')
                        for r in p.runs: r.bold = True
            d.add_paragraph().paragraph_format.space_after = Pt(0)
        elif kind == 'note':
            p = rich(d.add_paragraph(), body); shade(p._p.get_or_add_pPr(), 'FFF4CC'); p.paragraph_format.space_before = Pt(6)
        elif kind == 'ol':
            # 番号は手順のまとまりごとに 1 から
            num = (num or 0) + 1; p = d.add_paragraph(); p.paragraph_format.left_indent, p.paragraph_format.first_line_indent = Mm(9), Mm(-9)
            p.paragraph_format.tab_stops.add_tab_stop(Mm(9)); r = p.add_run(f'{num}.\t'); r.bold = True; rich(p, body)
        else:
            p = rich(d.add_paragraph(style='List Bullet' if kind == 'ul' else None), body)
            if kind == 'p' and body.startswith('**http'): p.alignment = AL.CENTER
            elif kind == 'p' and re.fullmatch(r'\*\*[^*]+\*\*', body): p.paragraph_format.keep_with_next = True
    c = d.core_properties; c.title, c.author, c.last_modified_by, c.comments = f'{title} {path.stem.split("_")[1]}', title, title, ''
    d.save(path); return title


def make_html(items, path):
    esc = lambda s: re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', html.escape(s))
    out, lst = [], None
    for kind, body in items:
        if kind in ('break', 'cols'): continue
        if lst and kind != lst: out.append(f'</{lst}>'); lst = None
        if kind in ('ul', 'ol'):
            if not lst: out.append(f'<{kind}>'); lst = kind
            out.append(f'<li>{esc(body)}</li>')
        elif kind == 'img':
            fig = lambda c, s, w: f'<figure style="width:{int(w) / 1.6:.0f}%"><img alt="{html.escape(c) or "画面の写真"}" src="data:image/png;base64,{base64.b64encode((ROOT / "docs" / s).read_bytes()).decode()}"><figcaption>{html.escape(c)}</figcaption></figure>'
            out.append('<div class="f">' + ''.join(fig(*m) for m in IMG.findall(body)) + '</div>')
        elif kind == 'table':
            out.append('<table>' + ''.join('<tr>' + ''.join(f'<{t}>{esc(c)}</{t}>' for c in r) + '</tr>' for i, r in enumerate(body) for t in ['td' if i else 'th']) + '</table>')
        elif kind == 'note': out.append(f'<p class="n">{esc(body)}</p>')
        else: out.append(f'<{kind}>{esc(body)}</{kind}>')
    if lst: out.append(f'</{lst}>')
    css = 'body{max-width:760px;margin:auto;padding:16px;font:17px/1.8 "BIZ UDPGothic",Meiryo,sans-serif;color:#4a3348}h1{text-align:center;color:#d94f8a}h2{background:#d94f8a;color:#fff;padding:6px 14px;border-radius:8px;margin-top:2em}h3{color:#b02e68}table{border-collapse:collapse;width:100%}td,th{border:1px solid #c9a9bb;padding:6px 10px;text-align:left}th{background:#fce1ec}.n{background:#fff4cc;padding:10px 14px;border-radius:8px}.f{display:flex;gap:2%;justify-content:center;margin:12px 0}figure{margin:0;text-align:center}img{width:100%}'
    path.write_text(f'<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{path.stem}</title><style>{css}</style>' + '\n'.join(out) + '</html>', encoding='utf-8')


def main():
    import win32com.client
    date = sys.argv[1]; dist = ROOT / 'dist'; dist.mkdir(exist_ok=True)
    word = win32com.client.DispatchEx('Word.Application'); word.Visible = False; word.DisplayAlerts = 0
    try:
        for name in ('機能紹介', '簡単操作説明'):
            src = (ROOT / 'docs' / f'{name}.md').read_text(encoding='utf-8'); items = blocks(src)
            base = dist / f'ときめきシール帳_{name}_{date}'; docx = base.with_suffix('.docx')
            title = make_docx(items, docx); make_html(items, base.with_suffix('.html')); base.with_suffix('.md').write_text(src, encoding='utf-8')
            w = word.Documents.Open(str(docx)); w.TablesOfContents(1).Update()
            for lv in (1, 2): w.Styles(-19 - lv).Font.Size = 12  # -20, -21 = 目次 1, 2
            w.TablesOfContents(1).Range.Font.Name = FONT
            w.Save(); w.ExportAsFixedFormat(str(base.with_suffix('.pdf')), 17, CreateBookmarks=1); pages = w.ComputeStatistics(2); w.Close(False)
            d = Document(docx); d.core_properties.last_modified_by = title; d.save(docx)  # Word が書き込む利用者名を消す
            print(name, pages, 'ページ')
    finally:
        word.Quit()


if __name__ == '__main__':
    main()
