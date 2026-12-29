# Delivery and validation plan

**Pawsitivity · Version 1.0 · 26 December 2026 · Status: proposed plan. No stage has been authorized.**

## Executive summary

Learn first, then build a small thing for one neighborhood, then widen. The plan has four milestones. Each ends at a gate where the founder can continue, change direction or stop.

| Milestone | Purpose | Ends when |
|---|---|---|
| **M0 Learn** | Find out whether the problem is real, before writing code | Gate G1 |
| **M1 Closed social beta** | See whether invited neighbors return and talk to each other | Gate G2 |
| **M2 Directory and founding offer** | Add reviewed listings and open founding places | Gate G3 |
| **M3 Paid test** | Find out whether anyone pays | Continue, revise or stop |

M1 and M2 together are the MVP. Feeder discovery waits for its own gate, G4.

There are **no dates and no cost total**, because team size, budget and launch city are undecided. The work is sized small, medium or large so that a team can estimate it. The smallest useful next step is M0. It needs no software and could end the project cheaply if the answer is no.

![Delivery roadmap by gate](visuals/rendered/delivery-roadmap.svg)

*Figure 8.1. Milestones and gates.*

## 1. Milestones

### M0 — Learn

| Work | Output |
|---|---|
| Interview about 20 pet parents in each candidate city, including satisfied WhatsApp-group members | Notes, with counts of who had the problem recently |
| Talk to about 10 shops, clinics and caretakers per city | Would they keep a listing up to date? |
| Test a clickable prototype using invented people | Task results, points of confusion about location |
| Choose a launch city, one cluster and its area names | Decision OD-04 |
| Counsel's first review; brand search | Decisions OD-14, OD-15 |
| Three small technical trials: area matching on the phone, short-lived photo links, Indian-language search | Keep or change the choices in [05](05-system-architecture-and-data-design.md) |

The earlier [fieldwork kit](../founder/fieldwork.md) can be reused. It was written for care services, so replace its questions with the social ones in [01 §8](01-product-discovery-and-market-research.md#8-validation-and-stop-rules). **Contacting anyone needs founder authorization (OD-17).**

### M1 — Closed social beta

Invited adults in one cluster. Sign-in, profiles, pets, feed, comments, follows, nearby, reporting, blocking, moderation console, deletion and basic metrics. No listings, no payment, no public store launch. Other profile types can be saved as drafts only. Moderation cover is in place before the first invitation.

### M2 — Directory and founding offer

Reviewed shop, vet and caretaker listings, then the 50 founding places. Public Android release in the launch cluster if G2 passed.

### M3 — Paid test

One small, honest test of payment, as described in [06 §8](06-business-and-monetization-strategy.md#8-how-to-test-payment).

## 2. Gates

Thresholds are starting points agreed before the test, not industry norms. Write the final numbers down before looking at results.

| Gate | Continue if | If not |
|---|---|---|
| **G1 Problem** | At least 40% of the chosen segment describe the same recent, repeated need. At least 60% complete the discovery task without sharing unsafe details. Willingness to share an area name is clear. A launch cluster and budget limit are set | Narrow the group, or stop. The care-service idea can be retested |
| **G2 Repeat use** | At least 50 activated members. In their fourth week, at least 25% of the activated group write or receive a comment (the cohort rate in [02 §2](02-product-requirements-document.md#2-outcome-contract), counted from service records). More than half of nearby sessions show something relevant. All critical reports handled on time. No open serious privacy fault | Fix once and repeat with a new group. If it fails twice, stop or pivot |
| **G3 Trustworthy value** | G2 results hold with the larger group. All public listings reviewed and current. Shops report real enquiries. Costs per member are measured. Terms reviewed | Stay free, run small, or stop |
| **G4 Feeders** | All four conditions in [07 §6.3](07-security-privacy-and-trust.md#63-feeders) | Leave it off |

**Small numbers mislead.** With 50 people, 25% is 13 people, and the true rate could plausibly be anywhere from about 16% to 40% (95% Wilson interval for 13 of 50). Read results with the interviews, not alone.

## 3. Epics and order of work

| Epic | Requirements | Depends on | Milestone | Done when |
|---|---|---|---|---|
| EP-01 Identity and safe onboarding | PR-01, 02, 03, 09, 21 | Google setup, area shapes, terms | M1 | A new adult can join, add a pet, choose an area, hide and leave |
| EP-04 Trust operations | PR-17, 18, 19 | EP-01, policy text, staffing | M1 | A report is handled end to end by a trained person |
| EP-02 Community | PR-04, 05, 06, 15 | EP-01, EP-04 | M1 | Two neighbors can hold a conversation |
| EP-03 Discovery and listings | PR-07, 08, 10–14 | EP-01, EP-04 | M1 people; M2 listings; G4 feeders | Neighbors and reviewed listings can be found safely |
| EP-06 Metrics and readiness | PR-20 | All others | M1 | Gate numbers can be trusted |
| EP-05 Membership | PR-16 | EP-01, EP-04, OD-01 to OD-03 | M2; paid part M3 | Founding places are granted correctly |

Trust operations come *before* the community, because nothing should be public until it can be reported and removed.

**Order inside M1:** (1) accounts, policy layer, areas and test tools; (2) reporting, blocking, staff console; (3) pets, posts, photos, feed; (4) comments, follows, notices; (5) nearby, search, map; (6) deletion, restore, metrics; (7) hardening and rehearsal. Deletion is built in the same step as each new kind of data, and finished in step 6.

## 4. User stories

Sizes are relative: **S** small, **M** medium, **L** large. Full text of each acceptance test is in the [SRS](03-system-software-requirements.md#2-functional-requirements-and-tests); the machine-readable list is [user-stories.csv](governance/user-stories.csv). Stories are traced to every requirement in the [traceability matrix](governance/requirements-traceability-matrix.md).

<!-- stories:start -->

#### EP-01 Identity and safe onboarding

| Story | As a… | I want… | so that… | Release | Size | Acceptance tests |
|---|---|---|---|---|---|---|
| US-01.1 | new member | to sign in with Google | I get one account and no new password | M1 | M | AT-01.01, AT-01.02, AT-01.03 |
| US-01.2 | returning member | to resume where I stopped, and to sign out fully | my progress is kept and my phone can be lent | M1 | S | AT-01.04, AT-01.05 |
| US-01.3 | suspended member | to see why, and to appeal | I am not locked out of my rights | M1 | S | AT-01.06 |
| US-01.4 | new member | to confirm I am an adult and accept the terms | I know the rules before I post | M1 | S | AT-01.07, AT-01.08 |
| US-02.1 | new member | to pick one profile type and finish its setup | the app fits my reason for joining | M1 | M | AT-02.01, AT-02.02 |
| US-02.2 | member | to edit my own profile, and only mine | others see what I chose | M1 | S | AT-02.03, AT-02.05 |
| US-02.3 | pet parent | professional roles kept apart from approved listings | I am not misled by a self-chosen title | M1 | S | AT-02.04 |
| US-02.4 | vet who also has pets | to add a second role to one account | I do not need two logins | Later | L | AT-02.06 |
| US-02.5 | member | to have a wrong profile type corrected | I do not have to start again | M1 | S | AT-02.07 |
| US-03.1 | pet parent | to add each of my pets with little typing | each has its own identity | M1 | M | AT-03.01, AT-03.02, AT-03.03 |
| US-03.2 | pet parent | to edit or delete a pet safely | old posts do not break | M1 | S | AT-03.04, AT-03.05, AT-03.07 |
| US-03.3 | pet parent | to choose which pets neighbors can see | I share only what I want | M1 | S | AT-03.06, AT-03.08 |
| US-09.1 | member | to choose an area by hand or from my phone | I can browse without giving my address | M1 | M | AT-09.01, AT-09.02, AT-09.03 |
| US-09.2 | member | a separate switch for being found, off by default | browsing never exposes me | M1 | M | AT-09.04, AT-09.05, AT-09.07, AT-09.09 |
| US-09.3 | member | visibility to stop when permission or consent lapses | I am not shown by accident | M1 | M | AT-09.06, AT-09.08 |
| US-21.1 | member | to delete my account and have 14 days to change my mind | leaving is easy and mistakes can be undone | M1 | L | AT-21.01, AT-21.02, AT-21.08, AT-21.11 |
| US-21.2 | person without the app | to ask for deletion or my data on the web | I keep my rights after uninstalling | M1 | M | AT-21.06, AT-21.09 |
| US-21.3 | operator | deletion to finish and stay finished after a restore | we keep our promise | M1 | L | AT-21.03, AT-21.04, AT-21.05, AT-21.10 |

#### EP-02 Community publishing and interaction

| Story | As a… | I want… | so that… | Release | Size | Acceptance tests |
|---|---|---|---|---|---|---|
| US-04.1 | pet parent | a local feed in time order | I see what neighbors are talking about | M1 | M | AT-04.01, AT-04.03, AT-04.04, AT-04.08 |
| US-04.2 | pet parent | the feed and links to respect blocks and removals | hidden means hidden, and my area is not given away | M1 | L | AT-04.02, AT-04.05, AT-04.07, AT-04.09 |
| US-04.3 | pet parent | a Following view | I can keep up with people I chose | M1 | S | AT-04.06 |
| US-05.1 | pet parent | to publish a post about one of my pets | neighbors can respond | M1 | M | AT-05.01, AT-05.02, AT-05.05, AT-05.11 |
| US-05.2 | pet parent | photos cleaned and described | they do not reveal my home and everyone can follow them | M1 | L | AT-05.03, AT-05.04, AT-05.08, AT-05.09 |
| US-05.3 | author | to edit or delete my post | I stay in control | M1 | S | AT-05.06, AT-05.07 |
| US-05.4 | pet parent | limits on flooding | the feed stays readable | M1 | S | AT-05.10 |
| US-06.1 | pet parent | to like and comment | conversations start | M1 | M | AT-06.01, AT-06.02, AT-06.03, AT-06.04 |
| US-06.2 | pet parent | to follow people, and to stop blocked people reaching me | contact stays welcome | M1 | M | AT-06.05, AT-06.06, AT-06.07 |
| US-15.1 | member | a notice when someone replies | I come back to the conversation | M1 | M | AT-15.01, AT-15.02, AT-15.03, AT-15.04 |
| US-15.2 | member | to mute kinds of notices | the app stays quiet when I want | M1 | S | AT-15.06 |
| US-15.3 | member | optional phone alerts | I do not have to open the app to check | Later | M | AT-15.05 |

#### EP-03 Local discovery and listings

| Story | As a… | I want… | so that… | Release | Size | Acceptance tests |
|---|---|---|---|---|---|---|
| US-07.1 | pet parent | to see people and pets who chose to be found | I can meet relevant neighbors | M1 | L | AT-07.01, AT-07.02, AT-07.03, AT-07.06 |
| US-07.2 | visible member | protection from being tracked or singled out | I can take part safely | M1 | L | AT-07.04, AT-07.05, AT-07.07, AT-07.08 |
| US-08.1 | visible member | the map to show areas and never me | a map cannot lead to my door | M1 | M | AT-08.01, AT-08.05, AT-08.06 |
| US-08.2 | screen-reader user | a list with the same results as the map | I am not dependent on the map | M1 | M | AT-08.03, AT-08.04 |
| US-08.3 | shop owner | my approved address to be a pin | customers can find the shop | M2 | S | AT-08.02 |
| US-14.1 | pet parent | to search and filter | I find the right person or place quickly | M1 | M | AT-14.01, AT-14.02, AT-14.04 |
| US-14.3 | pet parent | to search and filter listings | I find the right kind of provider | M2 | S | AT-14.05 |
| US-14.2 | hidden member | searches and counts to leave me out | nobody can confirm I am here | M1 | S | AT-14.03 |
| US-10.1 | shop owner | to draft a listing and send it for review | parents nearby can find us | M2 | M | AT-10.01, AT-10.02 |
| US-10.2 | shop owner | to keep the listing current or take it down | details stay true | M2 | M | AT-10.03, AT-10.04, AT-10.05 |
| US-11.1 | vet | to submit registration details privately | my listing can be checked | M2 | M | AT-11.01, AT-11.04 |
| US-11.2 | pet parent | to see what was checked and when | I can judge the listing | M2 | M | AT-11.02, AT-11.03, AT-11.05 |
| US-12.1 | caretaker | to list my services and pause them | I get relevant calls only | M2 | M | AT-12.01, AT-12.02, AT-12.05 |
| US-12.2 | home-based caretaker | my home address kept private | strangers do not arrive | M2 | S | AT-12.03, AT-12.04 |
| US-13.1 | animal feeder | to choose to be shown as one, and to stop | I decide if it is worth the risk | M2 gated | M | AT-13.01, AT-13.04 |
| US-13.2 | animal feeder | places and routes never shown, and the feature off until reviewed | people and animals are not put at risk | M2 gated | M | AT-13.02, AT-13.03, AT-13.05 |

#### EP-04 Trust operations

| Story | As a… | I want… | so that… | Release | Size | Acceptance tests |
|---|---|---|---|---|---|---|
| US-17.1 | member | to report a problem and get a reference | I know it was received, even if I was blocked first | M1 | M | AT-17.01, AT-17.02, AT-17.06, AT-17.08 |
| US-17.2 | member | to block someone at once | I do not wait for a review | M1 | M | AT-17.03, AT-17.04, AT-17.07 |
| US-17.3 | moderator | a private copy of reported content | deleting it does not hide the harm | M1 | M | AT-17.05 |
| US-18.1 | moderator | a queue, clear actions and a record | decisions are consistent | M1 | L | AT-18.01, AT-18.02, AT-18.03, AT-18.08, AT-18.09 |
| US-18.2 | affected member | to know the reason and appeal to someone else | mistakes can be fixed | M1 | M | AT-18.04, AT-18.05, AT-18.06 |
| US-18.3 | on-call moderator | legally timed cases to alert me early | deadlines are met | M1 | S | AT-18.07 |
| US-19.1 | founder | staff access to be narrow, strong and logged | insiders cannot browse members | M1 | L | AT-19.01, AT-19.02, AT-19.04, AT-19.09 |
| US-19.2 | reviewer | to record what I checked and when it expires | badges mean something | M2 | M | AT-19.03 |
| US-19.3 | operator | to suspend, reinstate and see waiting work | harm stops quickly | M1 | M | AT-19.05, AT-19.06, AT-19.07 |
| US-19.4 | operator | to add, merge and retire areas | quiet areas can be fixed without exposing anyone | M1 | M | AT-19.08 |

#### EP-05 Membership

| Story | As a… | I want… | so that… | Release | Size | Acceptance tests |
|---|---|---|---|---|---|---|
| US-16.1 | founder | to set the approved cap, raise it once, and pause new grants | I control the promise | M2 | S | AT-16.01, AT-16.12, AT-16.16 |
| US-16.2 | eligible member | to claim one founding place fairly | the outcome is clear and final | M2 | L | AT-16.02, AT-16.03, AT-16.04, AT-16.05, AT-16.13, AT-16.15 |
| US-16.3 | founding member | my place kept if I return in time and never resold | the promise holds | M2 | M | AT-16.06, AT-16.11, AT-16.14, AT-21.07 |
| US-16.4 | operator | corrections to need two people | places cannot be handed out quietly | M2 | S | AT-16.07 |
| US-16.5 | any member | the community to stay free | nobody loses the basics or safety | M2 | S | AT-16.08 |
| US-16.6 | paying member | clear renewal and simple cancellation | I am never trapped | M3 | L | AT-16.09, AT-16.10 |

#### EP-06 Metrics and launch readiness

| Story | As a… | I want… | so that… | Release | Size | Acceptance tests |
|---|---|---|---|---|---|---|
| US-20.1 | product owner | a few reliable, private event records | decisions rest on facts | M1 | M | AT-20.01, AT-20.02, AT-20.03 |
| US-20.2 | product owner | reports that hide small groups | numbers cannot expose a person | M1 | S | AT-20.04, AT-20.05 |
| US-20.3 | member | to refuse optional analytics | using the app is not a trade for tracking me | M1 | S | AT-20.06 |

<!-- stories:end -->

**Ready to start** means: the screen exists in the UX document, the tests are agreed, and open decisions it relies on are closed. **Finished** means: acceptance tests pass, access and privacy tests pass, it works with a screen reader and at 200% text size, errors are handled, its data is covered by deletion, and it is behind a switch if gated.

## 5. Test strategy

| Level | Covers | Who | When |
|---|---|---|---|
| Rules and functions | Validation, eligibility, state changes | Developer | Every change |
| API contract | Shapes, error codes, forbidden fields such as coordinates | Developer, automatic | Every change |
| Database | Uniqueness, simultaneous claims, upgrades | Developer, automatic | Every change |
| Access matrix | Every object, wrong member, blocked, suspended, each staff role | Tester, automatic | Every change |
| Whole journeys | UF-01 to UF-17 on real low-cost Android phones | Tester | Each release |
| Poor conditions | Offline, slow, permission removed, app closed mid-upload | Tester | Each release |
| Accessibility | TalkBack, 200% text, contrast, map alternative | Tester with disabled participants | Before M1 and M2 |
| Load | 50 at once for 15 minutes (NFR-01, NFR-02) | Developer | Before M1 and M2 |
| Security and privacy | The nine tests in [07 §10](07-security-privacy-and-trust.md#10-security-and-privacy-testing) | Internal, then independent | Internal before M1; independent before public release |
| Recovery | Restore, journal replay, rollback | Developer | Before M1, then quarterly |
| Moderation | Timed drill, night alert, appeal | Trust lead | Before M1 |

All test accounts, people and places are invented. Production data is never copied into test.

### 5.1 Acceptance testing with users

Eight to ten invited pet parents, including someone new to smartphones, a screen-reader user and speakers of the local language. Tasks:

1. Join and add a pet.
2. Say who can see a post, and whether it names your area, before publishing it.
3. Explain what neighbors see when "Let neighbors find me" is on.
4. Hide yourself.
5. Report a post and block its author. Then report something you cannot open.
6. Find a vet and say what "Registration checked" means (M2).
7. Say what a founding place gives you and what it does not (M2).
8. Delete the account, then bring it back.

Pass: at least 8 of 10 finish each task unaided, and **everyone** can complete tasks 3, 4 and 5. Misunderstanding visibility is a release blocker, even if only one person does.

## 6. Analytics validation

A gate decided on wrong numbers is worse than no gate. Check the numbers before using them.

| Check | Method | Pass |
|---|---|---|
| Same event counted once | Send each test event twice | One counted |
| Matches the database | Compare comments and sign-ups in the event log with the database for 7 days | Within 1% (NFR-15) |
| North Star is right | Work out WLCP by hand for 20 invented members, including self-replies, blocked pairs, staff and removed comments | Exact match |
| Exclusions work | Add staff and test accounts | They never count |
| Week borders | Events around midnight in India | Right week |
| No private data | Search events for text, names, coordinates | None |
| Small groups hidden | Report with 9 people | Hidden (SR-20.05) |
| People who refuse analytics | Compare member count with event count | Share of missing members is reported beside every rate |

**Consent changes the denominator.** Members who refuse optional analytics must not silently vanish from the rates. Gate figures should come from database counts that the service needs anyway, with small groups hidden; optional events explain *why*, not *whether*. Counsel should confirm this use (OD-14).

**Watch for false growth:** a few heavy posters, the founder's friends, staff replies, or one viral post. Always show the number of distinct people and the median beside the average.

## 7. Readiness

### 7.1 Before the closed beta (M1)

| Area | Must be true |
|---|---|
| Decisions | OD-04, 08, 10, 11, 12, 13 closed; launch budget limit written |
| Legal | Counsel has reviewed terms, privacy notice, consent and age rule. Grievance officer named |
| Trust | Policies written; moderators trained; cover rota; night alert tested; a named second person for appeals and serious acts |
| Product | All acceptance tests tagged M1 pass; no open critical or high fault |
| Operations | Restore rehearsed; alerts reach a person; off-switches tested |
| Support | Contact address answered; draft replies ready |

### 7.2 Before public release (M2)

Everything above, plus: gate G2 signed; independent security test closed; Play Store forms, web deletion page and data-safety answers complete; listing review method approved (OD-16); founding terms approved (OD-01 to 03); name cleared (OD-15); at least three weeks of steady moderation times.

### 7.3 Day-to-day operations

| Rhythm | Task |
|---|---|
| Daily | Read critical cases, failed jobs, empty-area reports |
| Weekly | WLCP, new and returning members, report times, listing changes |
| Monthly | Staff access review, costs against limit, expired checks |
| Quarterly | Restore exercise, retention check, member notice on rules |

**Release and rollback.** Release to a small share first, watch for a day, then widen. The server can return to the previous version. A phone app cannot be recalled, so risky features have server switches.

**If it closes.** Tell members 60 days ahead, let them export, delete everything, and honor the founding wording. Decide this before the beta, while it is easy.

## 8. Team the plan assumes

| Role | Needed from | Can be combined with |
|---|---|---|
| Founder / product owner | M0 | Research |
| Researcher speaking the local language | M0 | — |
| Designer | M0, part time | — |
| Mobile and server developers | M1 | One full-stack person is possible but slow, with nobody to review the code |
| Tester | M1, part time | — |
| Moderator and backup | Before M1 opens | Listing reviewer |
| Counsel, security tester | M0 and before M2 | Outside help |

Nothing about the present team is known. One moderator cannot cover a two-hour deadline day and night. Either arrange a backup, use a hide-first rule for that category, or do not open.

## 9. Delivery risks

| Risk | Early sign | Response |
|---|---|---|
| Building before learning | Code starts during M0 | No M1 spending until G1 is signed |
| Scope growth | "Just add chat" | Compare with G2 needs; put it in Later |
| Too few people in one area | Many hidden areas | Merge areas; recruit locally; do not widen the city. Expect Nearby to be empty for the first 7 days, by design |
| Moderation falls behind | Rising report age | Pause invitations |
| Decisions left open | Stories not ready to start | Review [open questions](governance/open-questions.md) weekly |
| Store rejection | Review feedback | Submit a test build early in M1 |

The full list is in the [risk register](governance/risk-register.md).

## 10. First steps if approved

1. Decide OD-17: allow the M0 interviews.
2. Set a money and time limit for M0 (OD-10).
3. Book counsel for a first review (OD-14).
4. Adapt the fieldwork questions to social discovery.
5. Recruit in both cities in the same weeks, using the same questions.
6. Meet for G1 with counts, quotes given with consent, and counter-examples.

**Related:** [PRD](02-product-requirements-document.md), [SRS](03-system-software-requirements.md), [UX](04-ux-design-and-user-flows.md), [monetization](06-business-and-monetization-strategy.md).
