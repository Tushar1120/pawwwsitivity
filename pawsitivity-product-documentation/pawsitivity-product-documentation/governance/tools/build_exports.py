#!/usr/bin/env python3
"""Build exports/ from the Markdown originals: one browser file, one PDF per document, one combined PDF, Word files.
Usage: python3 build_exports.py [html] [pdf] [docx]   (nothing = all)"""
import base64, html, io, re, subprocess, sys, tempfile, pathlib, shutil, zipfile
from concurrent.futures import ThreadPoolExecutor
import markdown
from PIL import Image
from mdlib import ROOT, ORDER, slug
X = ROOT/'exports'; REN = ROOT/'visuals/rendered'
MAIN = ORDER[2:11]  # documents 00-08
key = lambda f: pathlib.Path(f).stem.lower()
def title(f): return re.search(r'^# (.+)$', (ROOT/f).read_text(), re.M)[1].replace('00 · ', '').replace('01 · ', '').replace('Pawsitivity — ', '')
def label(f): m = re.match(r'(\d\d)-', f); return (m[1]+' ' if m else '')+title(f)
def png(name, width=1500):  # small palette image, looks the same on every computer
    im = Image.open(REN/name).convert('RGB'); im.thumbnail((width, 4000)); b = io.BytesIO(); im.quantize(64, dither=0).save(b, 'PNG', optimize=True); return b.getvalue(), im.size
def render(f, mode, included):
    """mode: html | pdf | docx. Links to included documents become in-file links; local file links are dropped in pdf/docx so no private path leaks."""
    p = ROOT/f; seen = {}
    def sl(v, sep):
        s = slug(v); n = seen.get(s, 0); seen[s] = n+1; return f"{key(f)}--{s if not n else f'{s}-{n}'}"
    src = re.sub(r'<!--.*?-->\n?', '', p.read_text())
    src = re.sub(r'(?<!\n)\n(?=(?:- |\d+\. ).)', lambda m: m[0], src)
    t = markdown.markdown(src, extensions=['tables', 'fenced_code', 'sane_lists', 'toc'], extension_configs={'toc': {'slugify': sl}})
    def img(m):
        alt = re.search(r'alt="([^"]*)"', m[0])[1]; n = pathlib.Path(re.search(r'src="([^"]+)"', m[0])[1]).stem
        if mode == 'pdf': return f'<img alt="{alt}" src="data:image/svg+xml;base64,{base64.b64encode((REN/(n+".svg")).read_bytes()).decode()}">'
        d, (w, h) = png(n+'.png')
        if mode == 'docx':
            q = TMP/(n+'.png'); q.write_bytes(d); k = min(600/w, 760/h); return f'<img alt="{alt}" src="{n}.png" width="{int(w*k)}" height="{int(h*k)}">'
        return f'<img loading="lazy" alt="{alt}" src="data:image/png;base64,{base64.b64encode(d).decode()}">'
    t = re.sub(r'<img [^>]*>', img, t)
    def link(m):
        u, inner = html.unescape(m[1]), m[2]
        if re.match('https?:', u): return m[0]
        a, _, h = u.partition('#'); q = (p.parent/a).resolve() if a else p
        try: rel = str(q.relative_to(ROOT))
        except ValueError: return f'<span class="ref">{inner}</span>' if mode != 'html' else f'<a href="../../{html.escape(str(q.relative_to(ROOT.parent)))}">{inner}</a>'
        if rel in included: return f'<a href="#{key(rel)}{"--"+h if h else ""}">{inner}</a>'
        return f'<a href="../{rel}">{inner}</a>' if mode == 'html' else f'<span class="ref">{inner}</span>'
    t = re.sub(r'<a href="([^"]*)">(.*?)</a>', link, t, flags=re.S)
    t = re.sub(r'<td>((?:[A-Z]{1,3}-\d\d(?:\.\d+)?|E\d\d)(?:, )?)(?=[ <,])', r'<td><span class="id">\1</span>', t)
    t = re.sub(r'(?<![\w">-])((?:SR|AT|US|UF|SC|EP|PR|BO|MIT)-\d\d(?:\.\d+)?)(?=[,<])', r'<span class="id">\1</span>', t)
    t = re.sub(r'<table>', '<div class="tw"><table>', t).replace('</table>', '</table></div>')
    return f'<section id="{key(f)}">{t}</section>'
BASE = '''.id{white-space:nowrap}body{font-family:Ubuntu,"Segoe UI",Roboto,Arial,sans-serif;color:#173B38;line-height:1.55}h1,h2,h3,h4{line-height:1.25;color:#173B38}h2{border-bottom:2px solid #DDEEEA;padding-bottom:.25em}a{color:#176B61}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #C3CECC;padding:.45em .6em;text-align:left;vertical-align:top}th{background:#DDEEEA}img{max-width:100%;height:auto;display:block;margin:0 auto}code{background:#ECEEEB;padding:.1em .3em;border-radius:3px;font-size:.92em}pre{background:#ECEEEB;padding:.8em;overflow:auto}pre code{padding:0}blockquote{border-left:4px solid #8B4D13;background:#F7F5EF;margin:1em 0;padding:.6em 1em}'''
def viewer():
    inc = set(ORDER); secs = [render(f, 'html', inc) for f in ORDER]
    nav = ''.join(f'<a href="#{key(f)}">{html.escape("Start here" if f=="README.md" else label(f))}</a>' + ('<hr>' if f in ('FINAL-HANDOVER.md', ORDER[10]) else '') for f in ORDER)
    css = BASE + '''*{box-sizing:border-box}body{margin:0;display:grid;grid-template-columns:280px minmax(0,1fr)}nav{position:sticky;top:0;height:100vh;overflow:auto;background:#F7F5EF;border-right:1px solid #C3CECC;padding:20px 14px}nav b{font-size:19px;display:block;margin:0 8px 12px}nav a{display:block;padding:7px 8px;border-radius:7px;text-decoration:none;color:#173B38;font-size:14px;line-height:1.35}nav a:hover{background:#ECEEEB}nav a.on{background:#176B61;color:#fff}nav hr{border:0;border-top:1px solid #C3CECC;margin:8px}main{padding:28px 44px 90px;max-width:1120px}section{display:none}section.on{display:block}.js-off section{display:block}.tw{overflow-x:auto;margin:1em 0}table{font-size:14px}#sub a{padding-left:20px;font-size:13px;color:#4E6260}a:focus-visible{outline:3px solid #8B4D13;outline-offset:2px}.skip{position:absolute;left:-999px}.skip:focus{left:8px;top:8px;background:#fff;padding:8px;z-index:9}
@media(max-width:820px){body{display:block}nav{position:static;height:auto;border:0;border-bottom:1px solid #C3CECC;max-height:45vh}main{padding:18px 16px 60px}}@media print{nav{display:none}body{display:block}section{display:block}}'''
    js = '''document.body.classList.remove('js-off');const S=[...document.querySelectorAll('section')],L=[...document.querySelectorAll('nav>a')];
function go(){const id=decodeURIComponent(location.hash.slice(1))||S[0].id,el=document.getElementById(id)||S[0],s=el.closest('section')||S[0];S.forEach(x=>x.classList.toggle('on',x===s));document.getElementById('sub')?.remove();
L.forEach(a=>{const on=a.hash==='#'+s.id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(on){const d=document.createElement('div');d.id='sub';s.querySelectorAll('h2').forEach(h=>{const k=document.createElement('a');k.href='#'+h.id;k.textContent=h.textContent;d.append(k)});a.after(d)}});
el===s?scrollTo(0,0):el.scrollIntoView();document.title=s.querySelector('h1').textContent+' · Pawsitivity'}addEventListener('hashchange',go);go();'''
    (X/'pawsitivity-blueprint.html').write_text(f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pawsitivity product blueprint</title><style>{css}</style></head><body class="js-off"><a class="skip" href="#final-handover">Skip to handover</a><nav aria-label="Documents"><b>Pawsitivity blueprint</b>{nav}</nav><main>{"".join(secs)}</main><script>{js}</script></body></html>')
PCSS = BASE + '''@page{size:A4;margin:17mm 15mm 18mm;@bottom-left{content:"Pawsitivity · proposal for review";font:8pt Ubuntu,sans-serif;color:#4E6260}@bottom-right{content:counter(page) " / " counter(pages);font:8pt Ubuntu,sans-serif;color:#4E6260}}
body{font-size:10pt;margin:0}h1{font-size:21pt}h2{font-size:14.5pt;margin-top:1.4em}h3{font-size:12pt}h4{font-size:10.5pt}h1,h2,h3,h4{break-after:avoid}table{font-size:8.1pt;line-height:1.38}th,td{padding:.35em .45em;overflow-wrap:break-word}thead{display:table-header-group}tr,img,blockquote,pre{break-inside:avoid}img{max-height:205mm;margin:3mm auto 1mm}p:has(>img){break-after:avoid;margin-bottom:0}li{break-inside:avoid}pre{white-space:pre-wrap;font-size:8pt}
section+section{break-before:page}.cover{height:225mm;display:flex;flex-direction:column;justify-content:center}.cover h1{font-size:38pt;margin:0}.cover p{font-size:13pt;color:#4E6260}.toc a{display:block;padding:2.2mm 0;border-bottom:1px solid #DDEEEA;text-decoration:none;font-size:11.5pt}'''
def pdf(name, files, front=''):
    h = TMP/f'{name}.html'; inc = set(files); h.write_text(f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{html.escape("Pawsitivity product blueprint" if front else title(files[0])+" · Pawsitivity")}</title><style>{PCSS}</style></head><body>{front}{"".join(render(f, "pdf", inc) for f in files)}</body></html>')
    subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', f'--user-data-dir={TMP}/c-{name}', '--no-pdf-header-footer', '--generate-pdf-document-outline', f'--print-to-pdf={X}/pdf/{name}.pdf', h.as_uri()], capture_output=True, timeout=170)
    assert (X/f'pdf/{name}.pdf').exists(), name
def docx(files):
    out = []
    for f in files:
        b = render(f, 'docx', {f}).replace('<div class="tw">', '').replace('</div>', '').replace('<table>', '<table border="1" cellpadding="4" cellspacing="0" width="100%" bordercolor="#C3CECC">').replace('<th>', '<th bgcolor="#DDEEEA" align="left">')
        h = TMP/f'{key(f)}.html'; h.write_text(f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{html.escape(title(f))}</title><style>@page{{size:21cm 29.7cm;margin:1.8cm}}body{{font-family:Arial;font-size:10pt;color:#173B38}}td,th{{font-size:8pt}}td p,th p{{margin:0}}h1,h2,h3,h4{{font-family:Arial}}h1{{font-size:20pt}}h2{{font-size:14pt}}h3{{font-size:12pt}}h4{{font-size:11pt}}</style></head><body>{b}</body></html>'); out.append(str(h))
    # to ODT first: this embeds the pictures; then to Word
    lo = ['soffice', f'-env:UserInstallation=file://{TMP}/lo', '--headless']
    subprocess.run(lo+['--infilter=HTML (StarWriter)', '--convert-to', 'odt:writer8', '--outdir', str(TMP/'odt')]+out, capture_output=True, timeout=280)
    subprocess.run(lo+['--convert-to', 'docx:MS Word 2007 XML', '--outdir', str(X/'docx')]+[str(p) for p in (TMP/'odt').glob('*.odt')], capture_output=True, timeout=280)
    for f in files: embed(X/'docx'/f'{key(f)}.docx')
def embed(path):
    """LibreOffice links pictures from HTML by path. Put them inside the file and drop the private path."""
    z = zipfile.ZipFile(path); d = {n: z.read(n) for n in z.namelist()}; z.close()
    r = 'word/_rels/document.xml.rels'; t = d[r].decode()
    for u in set(re.findall(r'Target="(file:///[^"]+\.png)"', t)):
        n = pathlib.Path(u).name; d['word/media/'+n] = (TMP/n).read_bytes()
        t = re.sub(r'Target="'+re.escape(u)+r'"( TargetMode="External")?', f'Target="media/{n}"', t)
    assert 'file://' not in t, path; d[r] = t.encode()
    d['word/document.xml'] = d['word/document.xml'].replace(b'r:link=', b'r:embed=')
    c = d['[Content_Types].xml'].decode()
    if 'Extension="png"' not in c: c = re.sub(r'(<Types[^>]*>)', r'\1<Default Extension="png" ContentType="image/png"/>', c, count=1)
    d['[Content_Types].xml'] = c.encode()
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as o: [o.writestr(k, v) for k, v in d.items()]
if __name__ == '__main__':
    want = set(sys.argv[1:]) or {'html', 'pdf', 'docx'}; TMP = pathlib.Path(tempfile.mkdtemp())
    for d in ('pdf', 'docx'): (X/d).mkdir(parents=True, exist_ok=True)
    each = ORDER[1:11]
    if 'html' in want: viewer()
    if 'pdf' in want:
        allf = [f for f in ORDER if f != 'README.md']
        front = '<div class="cover"><h1>Pawsitivity</h1><h2 style="border:0">Product blueprint</h2><p>Research, requirements, design, architecture, business and delivery</p><p>Version 1.0 · 26 December 2026<br>Proposal for founder review. Nothing here is built, approved or legally reviewed.</p></div><section class="toc" style="break-before:page"><h1>Contents</h1>'+''.join(f'<a href="#{key(f)}">{html.escape(label(f))}</a>' for f in allf)+'</section>'
        with ThreadPoolExecutor(4) as ex: list(ex.map(lambda a: pdf(*a), [('pawsitivity-blueprint', allf, front)]+[(key(f), [f]) for f in each]))
    if 'docx' in want: docx(each)
    shutil.rmtree(TMP); print(sorted(str(p.relative_to(X)) for p in X.rglob('*') if p.is_file()))
