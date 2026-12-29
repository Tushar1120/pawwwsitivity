# Security, privacy and trust

**Pawsitivity · Version 1.0 · 26 December 2026 · Status: proposed controls. Not legal advice and not a statement of compliance.**

## Executive summary

An app that shows who lives near whom can hurt people if it is built casually. The largest risk is not a hacker. It is an ordinary member using ordinary features to find out where someone lives, when they are out, or which animal is worth stealing.

The design answers with five rules:

1. **Areas, not positions.** The app never sends a member's coordinates. Photo location data is removed on the phone and again on the server.
2. **Hidden until you choose.** Browsing and being linked to an area are separate choices. The second starts off.
3. **No one stands alone.** Nearby lists people, and posts name an area, only when at least five settled members share it.
4. **Off means off within a minute**, for hiding, blocking, removal and deletion. Hiding also takes the area name off past posts.
5. **People look at reports.** If nobody can cover the reports, do not open to the public.

**Posting is not hidden.** A member who posts is visible to everyone in the launch cluster by name, pet and cluster. The app says so before the first post.

Three risks remain even when everything works. Members can still reveal their home in a photo or caption. A patient person with several accounts can defeat the group-size rule in one quiet area. A person who has been blocked can return with a new Google account. §9 is open about both.

Before any real member joins, Indian counsel must review the notices, consent, age rule, moderation deadlines and listing rules (OD-14).

## 1. What we protect

| Asset | Why it matters | Where it lives |
|---|---|---|
| Where a member lives and moves | Stalking, burglary, harassment | Phone only. The server holds an area name |
| Animals | Theft of pedigree pets; poisoning or attacks on street animals | Profiles and posts by choice |
| Identity and sign-in | Impersonation | Database, encrypted |
| Reports and case files | Retaliation against the person who reported | Restricted storage |
| Vet registration papers | Identity misuse | Restricted storage |
| Founding record | A promise that must stay true | Database and safety journal |
| Trust in badges | A false badge can harm an animal | Verification records |

## 2. How data moves

![Privacy data flow and trust boundaries](visuals/rendered/privacy-boundaries.svg)

*Figure 7.1. Where data crosses a boundary, and what must never cross.*

## 3. Location

![Why named areas defeat position tracking](visuals/rendered/area-model.svg)

*Figure 7.2. The same attacker against two designs.*

**The attack.** A researcher pretends to be in several places and notes the distance to a target each time. Three distances give one point. A peer-reviewed 2024 study tested 15 dating apps and found users to a near-exact position in 6. Hiding the number did not help where results were still *sorted* by distance (E31). Pet apps were not tested, but any app that sorts people by distance has the same weakness (inference).

| Rule | Setting | Requirement |
|---|---|---|
| Position is matched on the phone, then dropped | No latitude or longitude in any request | SR-09.03 |
| Results carry an area name only | No distance, no "nearest first" | SR-07.02, SR-07.07 |
| Posts carry the cluster name | The area name appears only if the author is visible and the area passes the minimum group | SR-04.07 |
| Times are coarse | Others see the day of a post, not the hour | SR-04.09 |
| Browsing area and visible area are separate | Looking around never moves you | SR-09.09 |
| Minimum group | 5 accounts that have each kept that visible area for 7 days. Moving restarts the wait | SR-07.04, SR-07.08 |
| Quiet and empty areas look the same | Counts shown in bands such as "10+" | SR-08.05, SR-08.06 |
| Area changes are limited | 5 a day | SR-07.05, NFR-09 |
| Permission is asked in context | Only after the member taps, with a reason | SR-09.01 |
| Refusing costs nothing | Choose the area by hand | SR-09.02 |
| Consent wears off | Ask again after 90 days | SR-09.08 |
| Permission withdrawn on the phone | Hidden until the area is confirmed again | SR-09.06 |

**A gap to know about.** The app can notice a withdrawn phone permission only when it next opens. Until then the member stays visible under the area name they had chosen. The "Hide me now" button works at once and is the control to teach. A one-time phone permission lapses by itself; after one tap to reconfirm, the area counts as chosen by hand and the member is not asked again.

**Differencing.** Someone could block one person and watch whether an area disappears. This tells them only that the group was at the minimum and included a person they had already seen. The check must not be exposed as a number anywhere.

## 4. Who might cause harm

| Threat | How it happens | Likelihood | Harm | Main controls |
|---|---|---|---|---|
| TH-01 Working out a home from distances | Fake positions, repeated queries | High if distances existed | Severe | MIT-01, MIT-02 |
| TH-02 Singling out one member in a quiet area | One or two visible people | High at launch | Severe | MIT-02 |
| TH-03 Fake accounts to beat the group minimum | Four extra Google accounts, a week's wait in *each* area targeted | Medium | High | MIT-02, MIT-06 |
| TH-04 Home shown in a photo or caption | House number, gate, "every day at 7" | High | Severe | MIT-03, MIT-08 |
| TH-05 Harassment through comments or follows | Unwanted repeated contact | High | High | MIT-07, MIT-08 |
| TH-06 Account takeover | Stolen phone or Google account | Medium | High | MIT-04 |
| TH-07 Reading another member's data by changing an ID | Missing access check | Medium | Severe | MIT-05 |
| TH-08 Fake or impersonating profile | Copied photos and names | High | High | MIT-06, MIT-08 |
| TH-09 Fraudulent shop or caretaker | Takes deposits outside the app, vanishes | Medium | High | MIT-09 |
| TH-10 Unqualified person listed as a vet | False or expired registration | Medium | Severe | MIT-09 |
| TH-11 Caretaker's home exposed | Address typed into the description | Medium | High | MIT-01, MIT-09 |
| TH-12 Feeder or feeding place targeted | Hostility, legal claims, harm to animals | High if launched | Severe | MIT-10 |
| TH-13 Pet targeted for theft | Breed, photo and routine in one place | Medium | High | MIT-03, MIT-08 |
| TH-14 Harmful file upload | Disguised or malformed image | Medium | High | MIT-03 |
| TH-15 Staff misuse | Browsing case files or members | Low | Severe | MIT-11 |
| TH-16 Retaliation against a reporter | Guessing who reported | Medium | High | MIT-08 |
| TH-17 False reports to silence someone | Coordinated reporting | Medium | Medium | MIT-08 |
| TH-18 Bulk copying of profiles | Scripted browsing | Medium | High | MIT-06, MIT-02 |
| TH-19 Founding places taken by duplicates | Several Google accounts | Medium | Low | MIT-12 |
| TH-20 Deleted data returns | Restored backup, stale cache | Medium | High | MIT-13 |
| TH-21 Under-18 member | False age statement | High | High | MIT-14 |
| TH-22 Data leaking to suppliers | Map, crash or analytics kits | Medium | High | MIT-15 |
| TH-23 Database breach | Stolen key, unpatched flaw | Low | Severe | MIT-04, MIT-16 |
| TH-24 Reports left unread | No one on duty | High without staffing | Severe | MIT-08, MIT-17 |
| TH-25 Manipulative payment or consent | Hard cancellation, false urgency | Low | Medium | MIT-18 |
| TH-26 Blocked or banned person returns | New Google account | High | High | MIT-19 |
| TH-27 Harasser blocks the victim so they cannot report | Posts the victim's gate, then blocks them | Medium | High | MIT-08 |
| TH-28 A known person follows someone's area over time | Former partner watches new posts | Medium | Severe | MIT-02, MIT-19 |

Likelihood and harm are analyst judgment. No penetration test or incident data exists.

## 5. Mitigation register

| ID | Control | Requirements | Owner (proposed) | Check before release |
|---|---|---|---|---|
| MIT-01 | Area-only location; server refuses coordinate fields | SR-07.02, SR-08.01, SR-09.03, SR-12.04, NFR-18 | Engineering | Capture app traffic with location on; look for coordinates |
| MIT-02 | Minimum group, 7 days in the same area, bands, change limits, no distance order, cluster label on posts, coarse times | SR-04.07, SR-04.09, SR-09.09, SR-07.04, SR-07.05, SR-07.07, SR-07.08, SR-08.05, SR-08.06, NFR-19 | Engineering | Scripted tracking attempt, including four old accounts moved from area to area |
| MIT-03 | Metadata removed twice, re-encoding, quarantine, "check for house numbers" reminder, breed hidden from non-followers | SR-03.08, SR-05.03, SR-05.11, SR-05.04, SR-05.08, NFR-20 | Engineering | Upload files with GPS data and malformed images |
| MIT-04 | Server-side token check, rotating sessions, fresh sign-in for risky actions | SR-01.01, SR-01.03, SR-01.04, NFR-21 | Engineering | Replay and stolen-token tests |
| MIT-05 | Policy layer on every read; random IDs; same answer for hidden and missing | SR-02.03, SR-03.04, SR-04.05, SR-15.04, NFR-08 | Engineering | Two-account test on every object type |
| MIT-06 | Rate limits, new-account limits, duplicate-photo review | SR-05.10, SR-07.05, NFR-09 | Engineering, trust | Scripted scraping and flooding |
| MIT-07 | Block works both ways at once; no direct messages | SR-06.06, SR-17.03, NFR-03 | Engineering | Time from block to effect |
| MIT-08 | Reporting everywhere, even for content you cannot open; private reporter; automatic hiding for three urgent reasons; limits on false reporters; appeal to a second person | SR-17.01, SR-17.02, SR-17.05, SR-17.06, SR-17.08, SR-18.01 to SR-18.09 | Trust lead | Timed drill with invented cases |
| MIT-09 | Human review of listings, dated scope, expiry, no guarantees | SR-10.02, SR-11.01 to SR-11.05, SR-12.02, SR-12.03, SR-19.03 | Trust lead | Try to publish without approval |
| MIT-10 | Feeder feature off until gate G4; no places, times or routes | SR-13.01 to SR-13.05 | Founder | Confirm the server refuses while off |
| MIT-11 | Separate staff login with MFA, narrow roles, every read of cases, evidence and member records logged, second person for serious acts | SR-19.01, SR-19.02, SR-19.04, SR-19.09, NFR-12 | Security owner | Attempt cross-role access; review the log |
| MIT-12 | One transaction, unique records, one grant per Google identity for good, two-person corrections | SR-16.03, SR-16.04, SR-16.07, SR-16.13, SR-16.14 | Engineering | 100 simultaneous claims for one place |
| MIT-13 | Repeatable deletion job; safety journal, including reversals, replayed after a restore | SR-21.03, SR-21.05, SR-21.10, NFR-14 | Engineering | Restore an old backup and look for a deleted member |
| MIT-14 | 18+ statement; report category for suspected minors; removal process | SR-01.07 | Trust lead, counsel | Walk through the process |
| MIT-15 | Short supplier list, no advertising kits, no member position given to the map | NFR-13, NFR-18, SR-20.03 | Engineering | Inspect outgoing traffic |
| MIT-16 | Encryption, separate evidence storage, secrets manager, patching, least access | NFR-07, NFR-12, NFR-20 | Engineering | Configuration review and external test |
| MIT-17 | No public opening without named cover; alerts; pause new sign-ups if behind | SR-18.07, NFR-17 | Founder | On-call drill at night |
| MIT-18 | Plain terms, no countdowns, cancellation as easy as purchase | SR-16.10, SR-20.06 | Product | Review against the dark-pattern list (E29) |
| MIT-19 | "Blocked person is back" report, linked-account review, approve followers, limit comments, no return after closure for severe harm, instant hide | SR-06.07, SR-17.07, SR-19.07, SR-21.11 | Engineering, trust | Role-play: block, return with a second account, report |

## 6. Specific policies

### 6.1 Listings and verification

| Listing | What a reviewer checks | What members see | Renewed |
|---|---|---|---|
| Pet shop | Business exists; caller has the right to publish the address | "Business details checked", date | Yearly, or on change |
| Veterinarian | Name and registration number against the state council or national register | "Registration checked", date | Yearly, or on expiry |
| Caretaker | Identity and phone contact. **Not** skill or safety | "Contact checked", date, and "we have not assessed care quality" | Every 6 months |

- The word "verified" is never used alone. It must say what was checked.
- Registers differ by state and may be out of date. If a record cannot be confirmed, the listing stays unpublished. The exact method is open (OD-16).
- Business addresses are public only for premises the public can visit, and only after approval. Home-based caretakers show an area.
- If two people claim one shop, neither is published until the dispute is resolved.

### 6.2 Moderation

| Class | Examples | Proposed deadline | First action |
|---|---|---|---|
| Intimate imagery | Non-consensual sexual images | 2 hours | Hidden automatically within 60 seconds, then reviewed |
| Lawful order | Court or authorized government order | 3 hours | Counsel checks it is genuine, then act |
| Critical | Someone's home shown, child at risk, threats, impersonation of a real person, animal cruelty in progress | Triaged within 24 hours | Home shown and child at risk: hidden automatically within 60 seconds. Others: a person decides |
| Standard | Spam, insults, animal sale, wrong listing | 7 days, acknowledged in 24 hours | Review |

The 3-hour figure follows a published summary (E46). The 2-hour figure comes from secondary summaries noted under E17 and is **not verified**. Counsel must confirm both, and whether impersonation has a faster legal deadline.

**Automatic hiding can be abused** to silence someone. So it applies to three reasons only, wrongly hidden content is reviewed within 24 hours, and an account with three rejected reports in 90 days loses the power to trigger it (SR-18.09). If a member reports immediate danger, the app points to local emergency services. It never suggests that Pawsitivity will respond.

Decisions follow a ladder: advise, remove content, limit posting, suspend, close account. Severe harm skips steps. Members are told the reason unless that would endanger someone or break the law. The person who decided does not hear the appeal. **A one-person team cannot do this**, so a named second person, inside or outside the company, is a condition for opening the beta.

**Staff care.** Moderators see distressing material. Blur images by default, limit exposure per shift, and offer support.

### 6.3 Feeders

The feature is designed but switched off. In August 2025 the Supreme Court limited public feeding to designated areas (E33, search excerpt only). In May 2026 it required campus groups that feed dogs to accept liability for harm (E32). A list of feeders could be used to pursue them. Gate G4 needs all of these:

- Written advice from Indian counsel on risk to feeders and to the company.
- Review by at least one animal-welfare organization.
- Interviews with feeders who understand the risk and still want the feature.
- Moderation cover for hostile reports.

If any is missing, do not launch it. Feeders can use the ordinary community meanwhile.

### 6.4 Children

The service is for adults. An 18+ statement is weak proof, and the team should not pretend otherwise. Indian law treats anyone under 18 as a child and asks for verifiable parental consent (E47). Admitting minors would need a separate design. Members are asked not to post children's faces.

### 6.5 Staff access

| Role | Can | Cannot |
|---|---|---|
| Moderator | See assigned cases, hide, restrict, propose suspension | Open vet papers; change founding records |
| Listing reviewer | See evidence for assigned listings; approve or reject | See reports |
| Membership operator | Propose a founding correction | Approve their own proposal |
| Support | See account status and open cases | Read reports or evidence |
| Trust lead | Approve suspensions and founding corrections; hear appeals; record gate G4; manage areas | Approve their own proposal |
| Engineer | Run and fix systems | Read member content, except through logged emergency access |

**Serious acts need two people:**

| Serious act | Proposed by | Approved by |
|---|---|---|
| Suspend an account (urgent cases may be done first and approved within 24 hours) | Moderator | Trust lead |
| Close an account | Trust lead | Founder or named outside person |
| Correct a founding grant | Membership operator | Trust lead |
| Activate or raise the cap, open gate G4 | Founder | Trust lead or named outside person |
| Merge or retire areas | Trust lead | No second approval; logged |

Access is reviewed monthly. Emergency access expires in one hour and is reviewed the next working day. In a very small team one person may hold several roles; the log then matters more, and someone outside the team should read it monthly.

## 7. Retention and deletion

![Account deletion timeline](visuals/rendered/account-deletion.svg)

*Figure 7.3. From request to erasure. Periods are proposals.*

| Data | Kept for | Why |
|---|---|---|
| Exact position | Never stored | Not needed |
| Profile, pets, posts, comments | Until deleted; erased by day 44 after an account deletion request | Service, plus a 14-day change of mind |
| Original photo before cleaning | 24 hours | Processing only |
| Member's comments on other people's posts | Text erased with the account; an empty placeholder keeps the thread readable | Fairness to others |
| Consent history | Life of the account plus 1 year | Show what was agreed |
| Case evidence | 180 days after closing, longer if law or an order requires | Appeals and repeat harm |
| Vet papers | Until checked, then deleted within 30 days. Number, result and date are kept | Do not hoard identity papers |
| Security logs | 1 year | Stated minimum under the DPDP Rules, as summarized (E47) |
| Usage events | 13 months, then totals only | Compare year on year |
| Founding number and state | Life of the offer, without name. A scrambled code of the Google identity is kept so the place cannot be claimed twice | Keep the cap honest |
| Accounts closed for severe harm | Scrambled code of the Google identity for 3 years (proposal) | Prevent return |
| Backups | Up to 90 days | Recovery |
| Safety journal | 90 days; founding entries for the life of the offer | Prevent deleted data returning |

A member can ask for a copy or a correction from the app or the web page. A legal hold can delay erasure of specific records; it is recorded, limited and reviewed. Every period here is OD-13.

**Copies we cannot recall.** Someone may have taken a screenshot. The privacy notice should say so.

## 8. Indian rules to review with counsel

This table lists questions, not conclusions.

| Rule | What it seems to ask | Design response | Question for counsel |
|---|---|---|---|
| Digital Personal Data Protection Act 2023 and Rules 2025 (E18, E19, E28, E47) | Clear notice and consent, purpose limits, safeguards, breach notices, rights, child protection. Main duties start May 2027 | Built in from the start, not later | Wording, lawful basis, Hindi and Telugu notices, retention, breach steps |
| IT Intermediary Rules 2021, as amended to February 2026 (E17, E46) | Grievance officer, 24-hour acknowledgement, 7-day resolution, faster takedown for some content, regular user notices, labels on AI-made media | Case deadlines, published contact, report categories | Exact duties at this size; whether an "AI-made" label tool is needed |
| Consumer Protection (E-Commerce) Rules 2020, amended 2026 (E20, E34) | Seller details, ranking disclosure, paid labels, yearly dark-pattern check from 1 January 2027 | Neutral order, labelled placement | Does a listings-only service count? Does a paid plan change that? |
| Dark-pattern guidelines 2023 (E29) | No false urgency, forced action or hard cancellation | §5 MIT-18 | Review of founding and plan screens |
| Veterinary council rules | Registration; limits on advertising and referral payment | Check registration; never charge per lead | Permitted listing wording by state |
| Street-animal rulings (E32, E33) | Possible liability for feeders | Feature off | See §6.3 |
| App-store rules (E35–E38) | Report, block, delete in app and on the web, billing | Included | — |

Someone must be named as **grievance officer**, with published contact details, before launch.

## 9. Risks that remain

| Remaining risk | Why it cannot be removed | What we do |
|---|---|---|
| A member shows their own home | We cannot read every photo with certainty | Reminder before posting, fast reporting, hide-first rule |
| Several patient fake accounts defeat the group minimum in one area | Google accounts are free | Seven-day wait that restarts on every move, pattern review, raise the minimum if abused |
| A blocked or banned person returns | A new Google account is free | Follower approval, comment limits, report reason, review. This slows people down; it does not stop them |
| A pet thief browses posts | Photos often show the breed anyway | Breed hidden by default, coarse area and time, tips against posting routines |
| People arrange to meet and something goes wrong | It happens outside the app | Safety tips, block, report; no meet-up feature |
| A checked vet or caretaker still does harm | Checking papers is not checking care | Honest badge wording, expiry, reports |
| Someone lies about their age | Statement only | Report category and removal |
| A member with a named area is recognized by neighbors | Being recognizable nearby is part of the product | Explained before the switch is turned on |

The founder should accept these in writing before the beta, or decide not to proceed.

## 10. Security and privacy testing

| Test | Passes when |
|---|---|
| Location capture | No coordinate or distance in any request, response, log or export |
| Tracking attempt | Five test accounts cannot place a volunteer more finely than the named area, and four old accounts moved into a quiet area cannot reveal its one real member within 7 days |
| Access matrix | Every object type refused to the wrong member, a blocked member and a suspended member |
| Timing | Hide, block, removal and deletion take effect everywhere within 60 seconds |
| Photos | GPS data never appears in a served image; malformed files never leave quarantine |
| Founding race | 100 simultaneous claims for one place give exactly one grant |
| Restore | A deleted member stays deleted after an old backup is restored |
| Staff | Each role is refused everything outside its row in §6.5 |
| External review | No open critical or high finding from an independent tester |

## 11. If something goes wrong

1. **Notice** — alert, member report or staff concern. Acknowledge within 30 minutes during staffed hours (NFR-17).
2. **Contain** — turn off the affected feature on the server. Hide first where a person is at risk.
3. **Assess** — what data, how many people, still happening? Start a written timeline.
4. **Tell** — founder and counsel at once. Published summaries describe notice to affected people without delay and a detailed report to the Data Protection Board within 72 hours (E47); counsel confirms what applies.
5. **Repair and learn** — fix, test, write a blame-free review, update this register.

Prepare in advance: contact list, draft member message, kill-switch instructions and one rehearsal before the beta.

## 12. Limits

This is a desk design. No lawyer, security tester, welfare group or vet council has reviewed it. Several legal points rest on summaries rather than the original text; the [evidence register](research/evidence-register.md) marks which.

**Related:** [architecture](05-system-architecture-and-data-design.md), [SRS](03-system-software-requirements.md), [risk register](governance/risk-register.md), [open questions](governance/open-questions.md).
