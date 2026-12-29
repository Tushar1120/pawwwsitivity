#!/usr/bin/env python3
"""Illustrative unit economics. EVERY input is an assumption, not evidence.
Run from anywhere: python3 scenarios.py  ->  writes ../financial-scenarios.csv and prints Markdown tables."""
import csv, math, pathlib
A = dict(price=79, gst=0.18, store=0.15, var=4, infra=6000, mod=25000, biz=499, gateway=0.0236, cover=100000)  # cover = four part-time people, day and night
net = A['price']/(1+A['gst'])*(1-A['store'])            # member plan: price includes GST, store fee on the pre-tax amount
biz = A['biz']/(1+A['gst']) - A['biz']*A['gateway']     # business plan: invoiced directly, gateway fee on the full amount
mods = lambda mau: max(1, math.ceil(mau/10000))         # one paid moderator per 10,000 MAU
rows = []
full = lambda mau: A['infra']*max(1, mau/5000) + max(A['cover'], A['mod']*mods(mau)) + A['var']*mau  # with day-and-night cover
for mau in (1000, 5000, 20000):
    cost = A['infra']*max(1, mau/5000) + A['mod']*mods(mau) + A['var']*mau
    for c in (.01, .03, .05):
        payers = mau*c; rev = payers*net
        rows.append(dict(mau=mau, conversion=c, payers=round(payers), revenue=round(rev), cost=round(cost), result=round(rev-cost),
            payers_needed=math.ceil(cost/net), conversion_needed=round(cost/net/mau, 4), business_plans_needed=math.ceil(cost/biz)))
if __name__ == '__main__':
    out = pathlib.Path(__file__).resolve().parent.parent/'financial-scenarios.csv'
    with open(out, 'w', newline='') as f:
        w = csv.DictWriter(f, rows[0].keys()); w.writeheader(); w.writerows(rows)
    print(f'net per member plan {net:.2f}; net per business plan {biz:.2f}; conversion to cover variable cost only {A["var"]/net:.2%}')
    for r in rows: print('| {mau:,} | {conversion:.0%} | {payers:,} | {revenue:,} | {cost:,} | {result:,} |'.format(**r))
    for r in rows[::3]: print('| {mau:,} | {cost:,} | {payers_needed:,} | {conversion_needed:.1%} | {business_plans_needed:,} |'.format(**r))
    for mau in (1000, 5000, 20000): c = full(mau); print(f'| {mau:,} | {c:,.0f} | {math.ceil(c/net):,} | {c/net/mau:.1%} | {math.ceil(c/biz):,} |')
    at_scale = A['infra']/5000 + A['mod']/10000 + A['var']; print(f'cost per member at scale {at_scale:.2f}; share needed {at_scale/net:.1%}')
    for cap in (50, 500):
        for c in (.05, 1): print(f'cap {cap}, {c:.0%} would have paid: {cap*c*net:,.0f} per month forgone')
    for p in (79, 149, 249): 
        n = p/(1+A['gst'])*(1-A['store']); print(p, round(n,2), f"{rows[3]['cost']/n/5000:.1%}")
