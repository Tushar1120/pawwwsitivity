#!/usr/bin/env python3
"""Package checks. Exit code 1 if any fails. Usage: python3 validate.py"""
import csv, re, sys, subprocess, pathlib
from collections import Counter
from mdlib import ROOT, ORDER, body, headings
G = ROOT/'governance'; docs = sorted(ROOT.rglob('*.md')); text = {p: body(p) for p in docs}; allt = '\n'.join(text.values()); res = []
def check(name, bad, n): res.append((name, n, list(bad)))
rd = lambda f: list(csv.DictReader(open(f)))
req = 'README.md 00-source-audit.md 01-product-discovery-and-market-research.md 02-product-requirements-document.md 03-system-software-requirements.md 04-ux-design-and-user-flows.md 05-system-architecture-and-data-design.md 06-business-and-monetization-strategy.md 07-security-privacy-and-trust.md 08-delivery-and-validation-plan.md FINAL-HANDOVER.md'.split()+['governance/'+x for x in 'assumption-register.md decision-register.md open-questions.md risk-register.md requirements-traceability-matrix.md requirements-traceability-matrix.csv execution-status.md quality-assurance-report.md'.split()]
check('Required files exist and are not empty', [f for f in req if not (ROOT/f).exists() or (ROOT/f).stat().st_size < 500], len(req))
check('No empty files', [str(p.relative_to(ROOT)) for p in ROOT.rglob('*') if p.is_file() and p.stat().st_size == 0], sum(p.is_file() for p in ROOT.rglob('*')))
anch = {p.resolve(): {h[2] for h in headings(p)} for p in docs}; bad = []; n = 0
for p, t in text.items():
    for m in re.finditer(r'(!?)\[[^\]]*\]\(([^)\s]+)\)', t):
        u = m[2]
        if re.match(r'https?:|mailto:', u): continue
        n += 1; f, _, a = u.partition('#'); q = (p.parent/f).resolve() if f else p.resolve()
        if not q.exists(): bad.append(f'{p.name}: missing {u}')
        elif a and q.suffix == '.md' and q in anch and a not in anch[q]: bad.append(f'{p.name}: no anchor {u}')
check('Internal links, anchors and images resolve', bad, n)
imgs = {pathlib.Path(m).name for m in re.findall(r'!\[[^\]]*\]\(([^)]+)\)', allt)}; ren = {p.name for p in (ROOT/'visuals/rendered').glob('*.svg')}
check('Every rendered figure is embedded in a document', ren-imgs, len(ren))
check('Every SVG has a PNG', [s for s in ren if not (ROOT/'visuals/rendered'/s.replace('.svg', '.png')).exists()], len(ren))
check('Images have alt text and a caption below', [f'{p.name}: {m[2]}' for p, t in text.items() for m in re.finditer(r'!\[([^\]]*)\]\(([^)]+)\)\n*(\*Figure)?', t) if not m[1] or not m[3]], len(imgs))
caps = Counter(re.findall(r'^\*(Figure [\w.-]+?)\.? ', allt, re.M)); check('Figure numbers are unique', [k for k, v in caps.items() if v > 1], len(caps))
# identifiers: definition pattern per family
srs = text[ROOT/'03-system-software-requirements.md']; prd = text[ROOT/'02-product-requirements-document.md']; ux = text[ROOT/'04-ux-design-and-user-flows.md']; sec = text[ROOT/'07-security-privacy-and-trust.md']; dl = text[ROOT/'08-delivery-and-validation-plan.md']
gov = {k: text[G/f'{k}.md'] for k in ('open-questions', 'decision-register', 'assumption-register', 'risk-register')}; ev = text[ROOT/'research/evidence-register.md']
D = {'SR': (srs, r'\*\*(SR-\d\d\.\d\d)\*\* ·'), 'AT': (srs, r'\*\*(AT-\d\d\.\d\d)\*\* —'), 'NFR': (srs, r'^\| (NFR-\d+)'), 'BR': (srs, r'^\| (BR-\d+)'), 'PR': (prd, r'^### (PR-\d\d)'), 'BO': (prd, r'^\| (BO-\d\d)'), 'INV': (prd, r'^- (INV-\d\d)'), 'UF': (ux, r'^### (UF-\d\d)'), 'SC': (ux, r'^\| (SC-\d\d)'), 'EP': (prd, r'^\| (EP-\d\d)'),
 'US': (dl, r'^\| (US-\d\d\.\d)'), 'TH': (sec, r'^\| (TH-\d\d)'), 'MIT': (sec, r'^\| (MIT-\d\d)'), 'OD': (gov['open-questions'], r'^\| (OD-\d\d)'), 'E': (ev, r'^\| (E\d\d) '), 'R': (gov['risk-register'], r'^\| (R-\d\d)'), 'A': (gov['assumption-register'], r'^\| (A-\d\d)'), 'SRC': (text[ROOT/'00-source-audit.md'], r'^\| (SRC-\d\d)')}
ids = {}; dup = []
for k, (t, r) in D.items():
    c = Counter(re.findall(r, t, re.M)); ids[k] = set(c); dup += [i for i, v in c.items() if v > 1]
    if not c: dup.append(f'no {k} definitions')
check('Identifiers are defined once', dup, sum(map(len, ids.values())))
bad = []; n = 0
for k in D:
    pat = r'(?<![\w-])E\d\d(?!\w)' if k == 'E' else rf'(?<![\w-]){k}-\d\d(?:\.\d+)?(?![\w])'
    for p, t in text.items():
        for i in re.findall(pat, t):
            n += 1
            if i not in ids[k] and not (k in ('SR', 'AT') and '.' not in i): bad.append(f'{p.name}: {i}')
check('Every identifier used is defined', sorted(set(bad)), n)
bad = []; n = 0
for p, t in text.items():
    if p.name.startswith(('decision',)): continue
    for i in re.findall(r'(?<![\w-])(?:PD|CD|AD|WD)-\d\d', t):
        n += 1
        if not re.search(rf'^\| {i} ', gov['decision-register'] + '\n' + text[ROOT/'05-system-architecture-and-data-design.md'], re.M): bad.append(f'{p.name}: {i}')
check('Decision references resolve', bad, n)
rtm = rd(G/'requirements-traceability-matrix.csv'); got = Counter(r['system_requirement'] for r in rtm)
bad = [i for i in ids['SR'] if got[i] != 1]+[r['system_requirement'] for r in rtm if not all(r.values())]
for r in rtm:
    for col, k in (('objective', 'BO'), ('product_requirement', 'PR'), ('system_requirement', 'SR'), ('flow', 'UF'), ('screen', 'SC'), ('epic', 'EP'), ('story', 'US'), ('acceptance_test', 'AT')):
        bad += [f"{r['system_requirement']}->{v}" for v in r[col].split() if v not in ids[k]]
check('Traceability is complete, objective to test', bad, len(rtm))
cs = {r['sr_id']: r for r in rd(G/'system-requirements.csv')}; doc = {m[1]: (m[2], m[3], m[4]) for m in re.finditer(r'\*\*(SR-\d\d\.\d\d)\*\* · ([^.]+)\. (.+)\n\s+- \*\*AT-\d\d\.\d\d\*\* — (.+)', srs)}
check('Requirements CSV matches the specification text', [k for k in set(cs) | set(doc) if k not in cs or k not in doc or (cs[k]['release'], cs[k]['requirement'].strip(), cs[k]['acceptance'].strip()) != tuple(x.strip() for x in doc[k])], len(cs))
used = {v for r in rtm for c in ('flow', 'screen') for v in r[c].split()}; check('Every flow and screen is reached by a requirement', (ids['UF'] | ids['SC'])-used, len(ids['UF'])+len(ids['SC']))
u = set(re.findall(r'MIT-\d\d', '\n'.join(l for l in sec.split('\n') if l.startswith('| TH-')))); check('Every threat has a mitigation and each mitigation is used', (ids['MIT']-u) | {l[:9] for l in sec.split('\n') if l.startswith('| TH-') and 'MIT-' not in l}, len(ids['TH'])+len(ids['MIT']))
evc = {r[0] for r in csv.reader(open(ROOT/'research/evidence-register.csv'))}; check('Evidence table and CSV agree', ids['E'] ^ {x for x in evc if re.fullmatch(r'E\d\d', x)}, len(ids['E']))
check('No placeholder text', [f'{p.name}: {m}' for p, t in text.items() if p.name != 'quality-assurance-report.md' for m in re.findall(r'\b(?:TODO|TBD|FIXME|lorem ipsum|XXX)\b', t, re.I)], len(docs))
own = [p for p in docs if p.name in req or p.parent == G]; check('Title, version and summary present', [p.name for p in own if p.name != 'README.md' and not (text[p].startswith('# ') and re.search('version|v0', text[p][:500], re.I) and re.search(r'^## .*summary', text[p], re.I | re.M))], len(own))
bad = []
for p, t in text.items():
    for blk in re.findall(r'(?:^\|.*\n?)+', t, re.M):
        c = {len(re.findall(r'(?<!\\)\|', l)) for l in blk.strip().split('\n')}
        if len(c) > 1: bad.append(f"{p.name}: {blk[:50]}")
check('Table rows have equal columns', bad, sum(len(re.findall(r'^\|[-| :]+\|$', t, re.M)) for t in text.values()))
priv = [str(p.relative_to(ROOT)) for p in ROOT.rglob('*') if p.is_file() and p.suffix in ('.md', '.csv', '.svg', '.html', '.py', '.mmd', '.toml', '.sh') and re.search(rb'/home/[a-z]+/|[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.(com|in|org|net)\b', p.read_bytes()) and p.name != 'validate.py']; check('No personal paths or email in files', priv, 1)
fails = 0; md = ['| Check | Items | Result |', '|---|---|---|']
for a, b, c in res:
    fails += bool(c); print(f"{'FAIL' if c else 'pass'}  {a} ({b})"); [print('      ', x) for x in c[:15]]; md.append(f"| {a} | {b:,} | {'Failed: '+str(len(c)) if c else 'Passed'} |")
if '--table' in sys.argv: print('\n'.join(md))
sys.exit(bool(fails))
