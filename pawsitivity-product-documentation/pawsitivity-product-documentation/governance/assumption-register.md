# Assumption register

**Version 1.0 · 26 December 2026**

## Summary

The package rests on 24 assumptions. None has been tested with real people. The five marked **critical** could end or redirect the project, so test those first.

"Confidence" is analyst judgment. "If wrong" says what changes.

| ID | Assumption | Basis | Confidence | If wrong | How to test |
|---|---|---|---|---|---|
| A-01 | **Critical.** Pet parents have a repeated need for local pet contact that WhatsApp and Instagram do not meet | Hypothesis | Low | Stop the social idea | M0 interviews, G1 |
| A-02 | **Critical.** Enough owners can be recruited in one cluster | Hypothesis | Low | Discovery looks empty | M0 recruitment, G2 |
| A-03 | **Critical.** Members return after the first weeks | Hypothesis; precedents point the other way (E44, E45) | Low | Stop or pivot | Week-4 result, G2 |
| A-04 | **Critical.** Somebody will pay enough to cover moderation and running cost | Hypothesis; scenarios are negative | Low | Fund it as a community project, or stop | M2 letters, M3 test |
| A-05 | **Critical.** Reports can be covered day and night | Unknown staffing | Low | Do not open | Cover rota and drill |
| A-06 | Members accept an area name instead of a distance | Inferred from E31; preference untested | Medium | Explain better; do not add distance | Prototype test |
| A-07 | Members will switch visibility on once they understand it | Hypothesis | Low | Nearby stays empty; lean on the feed | Prototype, M1 opt-in rate |
| A-08 | Five accounts with seven days in the same area is a sensible minimum | Analyst choice | Medium | Raise it | Tracking attempt, M1 counts |
| A-09 | Areas can be drawn that residents recognize | Hypothesis | Medium | Redraw or merge | M0 mapping with residents |
| A-10 | Google-only sign-in is acceptable to Android users | Founder direction | Medium | Add another login | M0, M1 drop-off |
| A-11 | Android first reaches most of the launch group | Analyst belief; no source collected | Medium | Bring iOS forward | Ask phone type in M0 |
| A-12 | Clinics and shops will keep listings current | Hypothesis | Low | Staff-maintained or fewer listings | M0 provider interviews |
| A-13 | Vet registration can be checked by a person in reasonable time | Registers vary by state | Medium | Delay vet listings | Trial on 10 consenting vets |
| A-14 | One primary role per account is enough at first | Simplification | Medium | Bring SR-02.06 forward | Provider interviews |
| A-15 | Founding places encourage joining | Hypothesis | Low | Drop the offer, keep promises made | Compare sign-up reasons in M2 |
| A-16 | Founding members will value a modest, defined list | Hypothesis | Low | Rework the benefits before opening | Task 7 in user testing |
| A-17 | ₹79 a month, 15% store fee, 1–5% conversion | Placeholders | Low | Rerun `scenarios.py` | M3 |
| A-18 | ₹4 variable cost per member a month | Placeholder | Low | Rerun | M1 bills |
| A-19 | ₹25,000 a month buys part-time moderation, and ₹1,00,000 day-and-night cover | Placeholder | Low | Economics change | Quotes in M0 |
| A-20 | ₹90 per US dollar | Planning rate | Medium | Small effect | Current rate |
| A-21 | 5,000 monthly and 50 simultaneous users is a fair design load | Planning scenario, not a forecast | Medium | Resize the server | M1 load |
| A-22 | An adults-only rule by statement is acceptable | Not legally reviewed | Low | Stronger age check | Counsel |
| A-23 | A listings-only service carries lighter e-commerce duties | Unknown | Low | More disclosure work | Counsel |
| A-24 | Public prices and policies read on 26 December 2026 still hold at build | Observed that day | Medium | Update cost and policy | Recheck before M1 |
