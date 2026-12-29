#!/usr/bin/env python3
"""Single source for user stories and traceability. Regenerates:
  ../user-stories.csv, ../requirements-traceability-matrix.csv/.md, ../ux-trace.csv and the story tables in ../../08-...md"""
import csv, re, pathlib
G = pathlib.Path(__file__).resolve().parent.parent; D = G.parent
# id | epic | as a | I want | so that | system requirements | flows | screens | size
S = '''
01.1|1|new member|to sign in with Google|I get one account and no new password|01.01 01.02 01.03|1|1 2|M
01.2|1|returning member|to resume where I stopped, and to sign out fully|my progress is kept and my phone can be lent|01.04 01.05|1|2 25|S
01.3|1|suspended member|to see why, and to appeal|I am not locked out of my rights|01.06|1|2 32|S
01.4|1|new member|to confirm I am an adult and accept the terms|I know the rules before I post|01.07 01.08|1|1|S
02.1|1|new member|to pick one profile type and finish its setup|the app fits my reason for joining|02.01 02.02|2 3|3 4|M
02.2|1|member|to edit my own profile, and only mine|others see what I chose|02.03 02.05|2|41|S
02.3|1|pet parent|professional roles kept apart from approved listings|I am not misled by a self-chosen title|02.04|11|22|S
02.4|1|vet who also has pets|to add a second role to one account|I do not need two logins|02.06|2|41|L
02.5|1|member|to have a wrong profile type corrected|I do not have to start again|02.07|2|41|S
03.1|1|pet parent|to add each of my pets with little typing|each has its own identity|03.01 03.02 03.03|3 4|5 6|M
03.2|1|pet parent|to edit or delete a pet safely|old posts do not break|03.04 03.05 03.07|4|6|S
03.3|1|pet parent|to choose which pets neighbors can see|I share only what I want|03.06 03.08|4 7|5 17|S
09.1|1|member|to choose an area by hand or from my phone|I can browse without giving my address|09.01 09.02 09.03|8|7|M
09.2|1|member|a separate switch for being found, off by default|browsing never exposes me|09.04 09.05 09.07 09.09|8|8|M
09.3|1|member|visibility to stop when permission or consent lapses|I am not shown by accident|09.06 09.08|8|8|M
21.1|1|member|to delete my account and have 14 days to change my mind|leaving is easy and mistakes can be undone|21.01 21.02 21.08 21.11|16|32 33|L
21.2|1|person without the app|to ask for deletion or my data on the web|I keep my rights after uninstalling|21.06 21.09|16|32|M
21.3|1|operator|deletion to finish and stay finished after a restore|we keep our promise|21.03 21.04 21.05 21.10|16|33 38|L
04.1|2|pet parent|a local feed in time order|I see what neighbors are talking about|04.01 04.03 04.04 04.08|6|9|M
04.2|2|pet parent|the feed and links to respect blocks and removals|hidden means hidden, and my area is not given away|04.02 04.05 04.07 04.09|6|9 11|L
04.3|2|pet parent|a Following view|I can keep up with people I chose|04.06|6|9|S
05.1|2|pet parent|to publish a post about one of my pets|neighbors can respond|05.01 05.02 05.05 05.11|5|10|M
05.2|2|pet parent|photos cleaned and described|they do not reveal my home and everyone can follow them|05.03 05.04 05.08 05.09|5|10 11|L
05.3|2|author|to edit or delete my post|I stay in control|05.06 05.07|5|11|S
05.4|2|pet parent|limits on flooding|the feed stays readable|05.10|5|10 12|S
06.1|2|pet parent|to like and comment|conversations start|06.01 06.02 06.03 06.04|6|11 12|M
06.2|2|pet parent|to follow people, and to stop blocked people reaching me|contact stays welcome|06.05 06.06 06.07|6 15|16 41|M
15.1|2|member|a notice when someone replies|I come back to the conversation|15.01 15.02 15.03 15.04|6|24|M
15.2|2|member|to mute kinds of notices|the app stays quiet when I want|15.06|6|40|S
15.3|2|member|optional phone alerts|I do not have to open the app to check|15.05|6|40|M
07.1|3|pet parent|to see people and pets who chose to be found|I can meet relevant neighbors|07.01 07.02 07.03 07.06|7|13 16 17|L
07.2|3|visible member|protection from being tracked or singled out|I can take part safely|07.04 07.05 07.07 07.08|7|13|L
08.1|3|visible member|the map to show areas and never me|a map cannot lead to my door|08.01 08.05 08.06|9|14|M
08.2|3|screen-reader user|a list with the same results as the map|I am not dependent on the map|08.03 08.04|9|13 14|M
08.3|3|shop owner|my approved address to be a pin|customers can find the shop|08.02|9 10|14 18|S
14.1|3|pet parent|to search and filter|I find the right person or place quickly|14.01 14.02 14.04|7|15|M
14.3|3|pet parent|to search and filter listings|I find the right kind of provider|14.05|10|15|S
14.2|3|hidden member|searches and counts to leave me out|nobody can confirm I am here|14.03|7|15|S
10.1|3|shop owner|to draft a listing and send it for review|parents nearby can find us|10.01 10.02|11|19 22|M
10.2|3|shop owner|to keep the listing current or take it down|details stay true|10.03 10.04 10.05|10 11|18 19 22|M
11.1|3|vet|to submit registration details privately|my listing can be checked|11.01 11.04|11|20|M
11.2|3|pet parent|to see what was checked and when|I can judge the listing|11.02 11.03 11.05|10|18|M
12.1|3|caretaker|to list my services and pause them|I get relevant calls only|12.01 12.02 12.05|11|21 22|M
12.2|3|home-based caretaker|my home address kept private|strangers do not arrive|12.03 12.04|10 11|18 21|S
13.1|3|animal feeder|to choose to be shown as one, and to stop|I decide if it is worth the risk|13.01 13.04|12|23|M
13.2|3|animal feeder|places and routes never shown, and the feature off until reviewed|people and animals are not put at risk|13.02 13.03 13.05|12|13 23|M
17.1|4|member|to report a problem and get a reference|I know it was received, even if I was blocked first|17.01 17.02 17.06 17.08|15|29 31|M
17.2|4|member|to block someone at once|I do not wait for a review|17.03 17.04 17.07|15|30 31|M
17.3|4|moderator|a private copy of reported content|deleting it does not hide the harm|17.05|17|36|M
18.1|4|moderator|a queue, clear actions and a record|decisions are consistent|18.01 18.02 18.03 18.08 18.09|17|35 36|L
18.2|4|affected member|to know the reason and appeal to someone else|mistakes can be fixed|18.04 18.05 18.06|17|24 36|M
18.3|4|on-call moderator|legally timed cases to alert me early|deadlines are met|18.07|17|35|S
19.1|4|founder|staff access to be narrow, strong and logged|insiders cannot browse members|19.01 19.02 19.04 19.09|17|34 38|L
19.2|4|reviewer|to record what I checked and when it expires|badges mean something|19.03|11|37|M
19.3|4|operator|to suspend, reinstate and see waiting work|harm stops quickly|19.05 19.06 19.07|17|35 36|M
19.4|4|operator|to add, merge and retire areas|quiet areas can be fixed without exposing anyone|19.08|17|38|M
16.1|5|founder|to set the approved cap, raise it once, and pause new grants|I control the promise|16.01 16.12 16.16|13|38|S
16.2|5|eligible member|to claim one founding place fairly|the outcome is clear and final|16.02 16.03 16.04 16.05 16.13 16.15|13|26|L
16.3|5|founding member|my place kept if I return in time and never resold|the promise holds|16.06 16.11 16.14 21.07|13 16|26 33|M
16.4|5|operator|corrections to need two people|places cannot be handed out quietly|16.07|13|38|S
16.5|5|any member|the community to stay free|nobody loses the basics or safety|16.08|13 14|26 28|S
16.6|5|paying member|clear renewal and simple cancellation|I am never trapped|16.09 16.10|14|27 28|L
20.1|6|product owner|a few reliable, private event records|decisions rest on facts|20.01 20.02 20.03|1 5 6 7|39|M
20.2|6|product owner|reports that hide small groups|numbers cannot expose a person|20.04 20.05|17|39|S
20.3|6|member|to refuse optional analytics|using the app is not a trade for tracking me|20.06|1|25 32|S
'''.strip().splitlines()
EP = {1:'Identity and safe onboarding',2:'Community publishing and interaction',3:'Local discovery and listings',4:'Trust operations',5:'Membership',6:'Metrics and launch readiness'}
srs_text = (D/'03-system-software-requirements.md').read_text()  # the specification is the original; the CSV is generated
sr = {f'SR-{m[1]}': dict(pr_id=f'PR-{m[1][:2]}', sr_id=f'SR-{m[1]}', release=m[2], requirement=m[3].strip(), test_id=f'AT-{m[1]}', acceptance=m[4].strip())
      for m in re.finditer(r'\*\*SR-(\d\d\.\d\d)\*\* · ([^.]+)\. (.+)\n\s+- \*\*AT-\1\*\* — (.+)', srs_text)}
prd = (D/'02-product-requirements-document.md').read_text()
prinfo = {}
for m in re.finditer(r'^### (PR-\d\d) — (.+?) \((.*?)\)$', prd, re.M):
    tail = m[3].split('BO-')[1]; bos = ['BO-'+b for b in re.split(r'[/]', tail)]
    if '–' in tail: a, b = tail.split('–'); bos = [f'BO-{i:02d}' for i in range(int(a), int(b)+1)]
    prinfo[m[1]] = (m[2], bos)
prinfo = {k: v for k, v in sorted(prinfo.items())}
stories = []
for l in S:
    i, e, who, want, why, srs, uf, sc, size = l.split('|')
    srs = ['SR-'+x for x in srs.split()]
    rel = sorted({sr[x]['release'] for x in srs}); assert len(rel) == 1, (i, rel)
    stories.append(dict(story='US-'+i, epic=f'EP-0{e}', role=who, want=want, benefit=why, requirements=' '.join(srs), tests=' '.join(x.replace('SR','AT') for x in srs),
        flows=' '.join(f'UF-{int(x):02d}' for x in uf.split()), screens=' '.join(f'SC-{int(x):02d}' for x in sc.split()), release=rel[0], size=size))
by = {}
for s in stories:
    for x in s['requirements'].split(): assert x not in by, x; by[x] = s
assert set(by) == set(sr), set(sr) ^ set(by)
def dump(name, rows):
    with open(G/name, 'w', newline='') as f: w = csv.DictWriter(f, rows[0].keys()); w.writeheader(); w.writerows(rows)
rtm = []
for x, r in sr.items():
    s = by[x]; name, bos = prinfo[r['pr_id']]
    rtm.append(dict(objective=' '.join(bos), product_requirement=r['pr_id'], system_requirement=x, release=r['release'], flow=s['flows'], screen=s['screens'], epic=s['epic'], story=s['story'], acceptance_test=r['test_id']))
if __name__ == '__main__':
    dump('system-requirements.csv', list(sr.values())); dump('user-stories.csv', stories); dump('requirements-traceability-matrix.csv', rtm)
    ux = (D/'04-ux-design-and-user-flows.md').read_text()
    screens = re.findall(r'^\| (SC-\d\d) ([^|]+?) \|', ux, re.M); t = []
    for sid, nm in screens:
        ss = [s for s in stories if sid in s['screens'].split()]; reqs = [q for s in ss for q in s['requirements'].split()]
        t.append(dict(screen=sid, name=nm, flows=' '.join(sorted({f for s in ss for f in s['flows'].split()})), product_requirements=' '.join(sorted({sr[q]['pr_id'] for q in reqs})), stories=' '.join(s['story'] for s in ss)))
    dump('ux-trace.csv', t)
    md = ['# Requirements traceability matrix', '', '**Version 1.0 · 26 December 2026 · Generated by `tools/traceability.py`; do not edit by hand**', '', '## Summary', '',
      f'Every one of the {len(sr)} system requirements is traced from a business objective to an acceptance test. The chain is: objective → product requirement → system requirement → user flow → screen → epic → story → test. The same rows are in [CSV](requirements-traceability-matrix.csv). Screen-level tracing is in [ux-trace.csv](ux-trace.csv). Tracing shows coverage of the *design*; no test has been run because nothing is built.', '',
      '| Product requirement | Objectives | System requirements | Flows | Screens | Epic |', '|---|---|---|---|---|---|']
    for p, (nm, bos) in prinfo.items():
        rr = [r for r in rtm if r['product_requirement'] == p]; u = lambda k: ', '.join(sorted({v for r in rr for v in r[k].split()}))
        md.append(f"| {p} {nm} | {', '.join(bos)} | {len(rr)} | {u('flow')} | {u('screen')} | {u('epic')} |")
    md += ['', '## Full matrix', '', '| Objective | Product | System | Release | Flow | Screen | Epic | Story | Test |', '|---|---|---|---|---|---|---|---|---|']
    md += ['| ' + ' | '.join(v.replace(' ', ', ') if k != 'release' else v for k, v in r.items()) + ' |' for r in rtm]
    (G/'requirements-traceability-matrix.md').write_text('\n'.join(md)+'\n')
    f = D/'08-delivery-and-validation-plan.md'
    if f.exists():
        out = []
        for e, nm in EP.items():
            out += [f'#### EP-0{e} {nm}', '', '| Story | As a… | I want… | so that… | Release | Size | Acceptance tests |', '|---|---|---|---|---|---|---|']
            out += [f"| {s['story']} | {s['role']} | {s['want']} | {s['benefit']} | {s['release']} | {s['size']} | {s['tests'].replace(' ', ', ')} |" for s in stories if s['epic'] == f'EP-0{e}'] + ['']
        x = f.read_text(); x = re.sub(r'(<!-- stories:start -->\n).*?(<!-- stories:end -->)', lambda m: m[1]+'\n'+'\n'.join(out)+'\n'+m[2], x, flags=re.S); f.write_text(x)
    used = {c for s in stories for c in s['screens'].split()}; print(len(stories), 'stories;', len(rtm), 'rows;', len(screens), 'screens; unused screens:', sorted({a for a, _ in screens}-used), '; unused flows:', sorted({f'UF-{i:02d}' for i in range(1,18)}-{c for s in stories for c in s['flows'].split()}))
    from collections import Counter; print(Counter(s['release'] for s in stories), Counter(s['size'] for s in stories), Counter(r['release'] for r in rtm))
