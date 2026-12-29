# System architecture and data design

**Pawsitivity · Version 1.0 · 26 December 2026 · Status: proposal for founder and engineering review. Nothing here is built or approved.**

## Executive summary

Build one backend, not many. The recommendation is a **modular monolith**: a single TypeScript server on a managed PostgreSQL database in the Mumbai region, an Android-first React Native app, and a separate staff console. Every read and write passes one policy layer that checks consent, blocks, account status and role. That layer is the reason for the choice. The product's main promise is that a hidden, blocked or deleted member disappears within 60 seconds, and one checkpoint is easier to get right and to test than many.

Three design points matter most:

1. **The server never receives a member's coordinates.** The phone matches its position to a named area and sends only the area's ID.
2. **Founding places are allocated inside one database transaction**, so the cap cannot be exceeded and a retry cannot take a second place.
3. **A small safety journal is kept outside the database.** Without it, restoring yesterday's backup would bring back deleted members and could reissue founding numbers.

The estimated starting infrastructure bill is about ₹6,000 a month (assumption, §13). Moderation time will probably cost more than servers.

## 1. What exists today

| Item | Status | Evidence |
|---|---|---|
| Node.js / React / MongoDB college prototype | Mentioned in the earlier brief. **No code was found** in the audited project folder | [Source audit §2–3](00-source-audit.md#2-requirements-reconciliation) |
| Production infrastructure, accounts, domains | None found | Source audit |
| Technology decision | Not made. The directive lists it as open (OD-11) | [Open questions](governance/open-questions.md) |

So there is nothing to migrate and no technical decision to preserve. If the prototype turns up, review it for ideas and screens. Do not adopt its database by default: the reasons are in §3.

## 2. What drives the design

| Driver | Source | Consequence |
|---|---|---|
| Access is rechecked on every read; changes apply within 60 s | INV-01, NFR-03, NFR-08 | One policy layer. No direct app-to-database access |
| No coordinates or distances leave the phone | INV-02, SR-09.03, NFR-18 | Area matching on the phone |
| The cap holds under simultaneous claims | SR-16.02, SR-16.03 | A relational database with row locks |
| Deletion survives a restore | SR-21.05 | Safety journal outside the database |
| Small load: 5,000 monthly, 500 daily, 50 at once (planning scenario, not a forecast) | [SRS §3](03-system-software-requirements.md#3-non-functional-requirements-and-verification) | One small server is enough. Scaling work can wait |
| Team size and budget unknown | OD-10 | Few moving parts, managed services, common skills |

## 3. Options compared

| | A. Firebase | B. Supabase, app talks to the database directly | **C. One server on managed PostgreSQL** | D. Microservices |
|---|---|---|---|---|
| Speed to first beta | Fastest | Fast | Moderate | Slow |
| Single place for access rules | No. Rules are split between security rules and functions | Partly. Row-level policies become complex when suppression counts and blocks interact | **Yes** | No. Each service must repeat them |
| Group-size check before showing people | Awkward: needs maintained counters | Possible, through database functions | **Simple query in the policy layer** | Possible, across services |
| Founding allocation | Transactions exist; relational constraints do not | Good | **Good** | Needs coordination between services |
| Moving away later | Hard | Moderate | **Easier: standard PostgreSQL and a container** | Moderate |
| Running effort | Low | Low | Moderate | High |
| Verdict | Good for a throwaway prototype | Reasonable fallback if the team is one person | **Recommended** | Rejected: no load or team size justifies it |

**What C costs.** More server code than A or B, and someone must own deployments. If only one developer is available, B with every people-related read forced through server functions is an acceptable fallback, provided the privacy tests in [07 §10](07-security-privacy-and-trust.md#10-security-and-privacy-testing) still pass.

**Why not keep MongoDB.** The data is mostly relationships: who follows, blocks, owns, reports. Uniqueness and foreign keys do much of the safety work for free in PostgreSQL. MongoDB can do transactions too, so this is a preference on fit, not a claim that it could not work.

## 4. Recommended architecture

![Proposed MVP architecture](visuals/rendered/system-architecture.svg)

*Figure 5.1. One deployable server with internal modules. The policy layer sits in front of all of them.*

| Part | Proposal | Reason | Alternative considered |
|---|---|---|---|
| Mobile app | React Native with Expo, TypeScript, **Android first** | One codebase for both platforms, one language across the stack. Android avoids the open Apple login question (OD-05) | Flutter: equally capable; choose it if the hired team knows it |
| Staff console | Small web app on its own address, separate login, MFA | Staff power never exists inside the member app (SR-19.02) | Admin screens in the app: rejected |
| Public web pages | Static pages for terms, support and deletion requests | Google Play requires a web deletion route (E37) | — |
| Server | Node.js, TypeScript, HTTP API described with OpenAPI | Same language as the app; the API description generates client types and contract tests | Python or Go: fine; less sharing with the app |
| Database | PostgreSQL with PostGIS, managed, Mumbai region | Transactions, text search, job queue and area shapes in one system | Separate queue and search products: later, if measured |
| Files | Private object storage, two buckets: community media, restricted evidence | Different keys and access lists for vet papers and case files | One bucket: rejected |
| Hosting | A container platform in an Indian region, one production and one test environment | Portable. Vendor to be chosen on quotes | Self-managed virtual machine: cheaper, more upkeep |

Supabase is a reasonable *supplier* for the database and files: it offers a Mumbai region and publishes prices (E41). Used this way, its automatic public data API stays switched off.

### 4.1 Who is responsible for what

| Layer | Does | Must never do |
|---|---|---|
| Phone app | Draws screens, matches location to an area, keeps drafts, resizes photos | Decide who may see something, or decide who gets a founding place |
| Policy layer | Checks session, account status, role, consent, block and group size on every request | Trust a role, price, area count or eligibility value sent by the app |
| Modules | Business rules for identity, community, places, trust, membership | Read another module's tables except through its functions |
| Database | Uniqueness, references, transactions | Hold member coordinates or home addresses |
| Background jobs | Photo cleaning, notices, deletion, consent expiry, metrics | Publish anything without the same policy check |

Module boundaries are enforced by an automated import check in the build. That keeps the option to split later without paying for it now.

## 5. Sign-in and sessions

![Sign-in sequence](visuals/rendered/seq-auth.svg)

*Figure 5.2. Sign-in. The server checks Google's token itself; the app's word is never enough.*

- The server verifies the token's signature, issuer, audience, expiry and one-time nonce (SR-01.01, SR-01.03).
- The account key is Google's issuer plus subject, never the email address, which can change (SR-01.02). Only the subject, email and display name are requested.
- Access tokens last 15 minutes. Refresh tokens rotate and last up to 30 days (NFR-21). If a used refresh token appears again, the whole session family is revoked.
- **Account status is read on every request, not from the token.** Otherwise a suspended member would keep access for up to 15 minutes, breaking the 60-second rule.
- Deleting an account needs a fresh Google sign-in within the last 10 minutes.
- Staff use separate accounts with MFA. A member account can never be promoted to staff.

**iOS.** Apple's guideline 4.8 probably requires an equivalent privacy-preserving login beside Google (E35, read in summary only). The account model allows several identities per account so that one can be added later without migration.

## 6. Data model

![Community data](visuals/rendered/er-community.svg)

*Figure 5.3. Community data. One account owns its profile, pets and posts. A post carries one area and at most one pet.*

![Trust and membership data](visuals/rendered/er-trust.svg)

*Figure 5.4. Consent, listing review, moderation, founding and deletion records.*

| Entity | Key fields | Rules held by the database |
|---|---|---|
| ACCOUNT | id, life_stage, restriction, primary_role, onboarding_step, adult_declared_at, terms_version, analytics_consent, created_at | Life stage: pending, active, deletion pending, deleted. Restriction: none, limited, suspended, closed. **Two fields**, so deleting and returning cannot clear a suspension |
| SESSION | account_id, token family, last_used, revoked_at | A reused token revokes its family |
| IDENTITY | account_id, issuer, subject | (issuer, subject) unique. A keyed hash of the pair is kept after deletion only for founding members and accounts closed for severe harm |
| PROFILE | account_id, display_name, bio, avatar_media_id, approve_followers, comments_from | One per account; avatar must be a clean image |
| AREA / AREA_NEIGHBOR | id, city, name, shape, active | Neighbor pairs are curated by staff, not computed from distance |
| MEMBER_AREA | account_id, browse_area_id; visible_area_id, source (manual or phone), visible_since, discoverable, consent_expires_at | Browsing and visible area are separate. Changing the visible one needs new consent and resets visible_since. **No latitude or longitude column exists** |
| FEEDER_OPT_IN (gated) | account_id, state, consent_expires_at | Cannot be written while gate G4 is closed |
| CONSENT_EVENT | account_id, purpose, version, state, at | Add-only |
| PET | id, account_id, name, species, breed, show_breed, age_band, sex, description, photo_media_id, visible, archived_at | Owner required; photo must be a clean image |
| POST | id, author_id, area_id, pet_id (optional), body, state, idempotency_key | (author, idempotency_key) unique; pet must belong to the author |
| MEDIA | id, owner_id, post_id, state, alt_text, object_key | Only state "clean" can appear anywhere public: post, pet or avatar |
| COMMENT, REACTION, FOLLOW, BLOCK | actor, target, at | One reaction per person per post; one block per pair and direction |
| LISTING | id, account_id, kind, state, public fields, premises_point (optional), confirmed_at | A point is allowed only when premises are approved |
| VERIFICATION | listing_id, scope, reviewer_id, outcome, evidence_ref, expires_at | Reviewer cannot be the listing's owner |
| REPORT, MOD_CASE, MOD_ACTION, APPEAL | target, category, due_at, evidence_ref; actor, before, after, reason; decided_by | Actions are add-only; the appeal decider cannot be the first decider |
| NOTIFICATION, NOTICE_MUTE | recipient, kind, target, read_at; kind muted | One notice per event and recipient |
| STAFF_PROPOSAL | action, proposer, approver, reason | Approver cannot be the proposer |
| FOUNDING_OFFER | id, cap (50 or 500), next_number, state, terms_version | next_number ≤ cap + 1; cap can rise, never fall |
| FOUNDING_GRANT | id, offer_id, account_ref, number, terms_version, state, granted_at | (offer, number) unique; (offer, account_ref) unique. account_ref is a keyed hash of the Google identity, so a deleted founder cannot claim twice |
| PLAN_PERIOD (M3) | account_id, plan, starts, ends, provider_event_id | provider_event_id unique |
| DELETION_REQUEST | account_id, requested_at, recover_until, purged_at | One open request per account |
| AUDIT_EVENT | actor, action, object, reason, at | Add-only; the application role cannot update or delete |

IDs are random, so they cannot be guessed or counted. Times are stored in UTC. Retention for each group is in [07 §7](07-security-privacy-and-trust.md#7-retention-and-deletion).

## 7. Location and nearby discovery

![Nearby discovery sequence](visuals/rendered/seq-discovery.svg)

*Figure 5.5. Nearby discovery. Position stays on the phone. The server works with area names only.*

**How it works.** The app downloads the named shapes for the launch city, about the size of one photo (assumption). When a member taps "Suggest from my phone", the app takes one reading, finds the shape that contains it, suggests the name and discards the reading. The member confirms or picks another.

**How "nearby" is decided.** Members in the chosen area, then members in neighboring areas from the curated list, if the viewer widens the search. No distance is calculated anywhere in the system. Results are ordered by recent public activity rounded to the day, then by a random order that changes daily for each viewer. A finer activity time would show when someone is awake, so it is not used.

**Group-size check.** An area shows people only when at least 5 eligible accounts have had that area as their visible area for 7 days, counted after the viewer's own blocks are removed (NFR-19). Moving restarts the wait, so a set of old fake accounts cannot be rotated through areas. Below that, the answer is identical to an empty area.

**Posts follow the same rule.** Everyone in the launch cluster can see a post. It carries the author's area name only while the author is visible *and* the area passes the check; otherwise it carries the cluster name (SR-04.07). The label is worked out when the post is read, so turning visibility off changes old posts too.

**Where PostGIS is used.** Drawing and checking area shapes, and approved shop premises. Not for people.

**Trade-off.** This is less precise than rivals that sort by distance (E01). It is a deliberate choice: sorting by distance leaks position even when the distance is hidden (E31). Someone near an area's edge may miss a neighbor across the street until they widen the search.

**Drawing areas.** Each area should be easy to name, big enough to pass the group-size check and small enough to feel local. Aim for a walkable neighborhood; settle the size in M0 with residents. Area shapes are the only new geographic data the project must create.

## 8. Feed, search and notices

| Topic | MVP approach | Change when… |
|---|---|---|
| Feed | Read on request: newest first in the cluster, narrowed to one area or to followed accounts if the member chooses, 20 per page with a cursor. No copying of posts into per-member feeds | The 95th-percentile read passes 500 ms after indexing (NFR-01) |
| Ranking | None beyond time order. Easy to explain and hard to game | Members in an active area report missing useful posts |
| Search | PostgreSQL text and trigram search over public names, pets and listings, in the chosen area | Spelling or language needs exceed it. Hindi and Telugu quality must be tested first |
| Counts | Shown only as bands for people (SR-08.06) | Never for people |
| Notices | A row is written with the comment, in the same transaction; the inbox checks access again when opened | — |
| Phone push | Later (SR-15.05), with generic wording and no names on the lock screen | Replies arrive but members do not return to see them |

## 9. Photos

1. The app shrinks the photo, removes its metadata, and asks for an upload slot.
2. The file goes to a private quarantine area. It has no public address.
3. A job checks the real file type, limits size (10 MB, four per post), re-encodes the image and **removes all metadata again on the server**, because an altered app could skip step 1.
4. Known-abuse image matching is a pre-launch decision that needs counsel and a suitable service (OD-14).
5. The clean copy is linked to the post. The original is deleted within 24 hours.
6. Viewers receive a link that lasts 60 seconds or less, after a policy check (NFR-20).

**Trade-off.** Short links make shared caching harder and raise data-transfer cost. The app caches images it has already shown, keyed by image ID, and clears an image when the server says it is unavailable.

## 10. API

Style: HTTPS and JSON under `/v1`, described in OpenAPI. Every state-changing request that could be retried carries an idempotency key. Errors use stable codes. A blocked, hidden and missing item all return the same "not available" answer (SRS §5).

| Area | Representative calls | Note |
|---|---|---|
| Session | `POST /session`, `POST /session/refresh`, `DELETE /session` | Nonce required |
| Me | `GET/PATCH /me`, `PUT /me/browse-area`, `PUT /me/visibility` | Area ID only. Unknown fields such as latitude are rejected, not ignored |
| Pets | `GET/POST /pets`, `PATCH/DELETE /pets/{id}` | Owner only |
| Posts | `GET /feed` (local or following), `POST /posts`, `PATCH/DELETE /posts/{id}` | Cursor paging |
| Interactions | `PUT/DELETE /posts/{id}/like`, `POST /posts/{id}/comments`, `PUT/DELETE /follows/{id}`, `PUT/DELETE /blocks/{id}` | Repeats are harmless |
| Discovery | `GET /areas`, `GET /nearby?area=&kind=`, `GET /search` | 30 requests a minute. Each new area queried counts towards 5 a day |
| Listings | `POST /listings`, `POST /listings/{id}/submit`, `POST /listings/{id}/pause` | M2 |
| Founding | `GET /founding`, `POST /founding/claim` | M2 |
| Safety | `POST /reports`, `POST /appeals`, `GET /me/cases` | — |
| Data rights | `POST /me/deletion`, `DELETE /me/deletion`, `POST /me/data-requests` | Fresh sign-in required |
| Staff | `/staff/...` on a separate host | MFA and role |

Older app versions stay in use for months. The API therefore changes by addition, and the app can be told to update when a version is no longer safe.

## 11. Founding places and paid plans

![Founding claim under contention](visuals/rendered/seq-founding.svg)

*Figure 5.6. Two members claim the last place. The row lock puts them in order; one receives it, and a retry returns the same grant.*

The claim runs as one transaction:

1. Lock the offer row.
2. Look for an existing grant under this Google identity. If this account holds it, return it unchanged. If it belonged to a deleted account, refuse.
3. Check that the offer is active, the account is eligible, and `next_number` is within the cap.
4. Insert the grant with that number, increase the number, write the audit event, commit.

The lock must come first. If the check for an existing grant came before it, two taps at the same moment could both pass. At 50 or 500 places a row lock is ample. Queues or distributed locks would add risk without benefit.

**What a member can use** is worked out on each request: free core, plus a valid founding grant, plus an active paid period. The three are separate records, so a cancelled plan cannot remove a founding grant (SR-16.10). Paid plans arrive only at M3. The app store tells the *server* about payment; the app's claim of payment is never enough (SR-16.09).

## 12. Running it

### 12.1 Environments and release

Three environments: developer, test and production. Test uses invented data only. Each change runs type checks, unit tests, contract tests and the privacy tests before it can be released. Database changes are made in two steps, add first and remove later, so the previous version can be restored (NFR-16). Feeder discovery, founding claims and paid plans are server-side switches, off by default.

### 12.2 Monitoring

| Watch | Alert when (proposed) | Goes to |
|---|---|---|
| Availability and errors on sign-in, feed, nearby, settings | 3 failed checks in a row, or errors above 2% for 10 minutes | On-call engineer |
| Time for a hide, block or deletion to take effect | Any result over 60 s in the 5-minute test | On-call engineer, privacy owner |
| Legally timed cases | At once when the case is created; again at half the time if unopened | On-call moderator, then the escalation contact |
| Photo jobs | Oldest waiting over 5 minutes | On-call engineer |
| Founding grants | Count above cap, or duplicate account. Should be impossible | Founder and engineer; claims pause automatically |
| Restricted files | Any read without a linked case or review | Security owner |
| Spend | 70% and 100% of monthly budget | Founder |

Logs carry request IDs, codes and timings. They never contain names, message text, area plus account together, tokens or file links (NFR-13).

### 12.3 Backup and recovery

- **Target:** lose at most 24 hours of data, and be running again within 8 hours (NFR-06). Daily managed backups meet the first. Point-in-time recovery cuts the loss to minutes for about US$100 a month more (E41). Buy it before the founding offer opens if money allows.
- **The gap daily backups leave.** Restoring yesterday's copy forgets today's deletions, blocks, hides and founding grants. People who left would reappear.
- **The safety journal closes it.** Every deletion, withdrawal of visibility, block, account restriction, content removal and founding grant is also written, as opaque IDs in order, to separate add-only storage. **Reversals are written too**: if a member cancels a deletion and that is not recorded, the replay would delete them again. The entry is queued in the same database transaction and sent within seconds; anything unsent after 5 minutes raises an alert. After a restore, traffic stays closed until the journal is replayed, the founding counter is reset to match, and the checks pass (SR-21.05, SR-21.10). The journal is kept for 90 days, matching the longest-lived backup. Founding entries are kept for the life of the offer.
- **Practice.** One full restore before launch, then one each quarter. A backup that has never been restored does not count as a backup.

### 12.4 Growing

| Sign | Next step | Not yet |
|---|---|---|
| Reads slow after indexing | Larger database, then a read replica for feed reads. Block, hide and founding reads stay on the primary | Splitting the database |
| Photo jobs delay requests | Run jobs as a separate process from the same code | A message broker |
| Search quality complaints | A dedicated search service, filtered again by the policy layer | — |
| A second city | New areas in the same system | A second deployment |

## 13. Cost

All figures are planning assumptions except the quoted list prices. Rate assumed: ₹90 per US dollar.

| Item | Monthly | Basis |
|---|---|---|
| Database and files | ₹2,250 | US$25 list price: 8 GB database, 100 GB files, 250 GB transfer (E41) |
| Server hosting, two environments | ₹1,500–3,000 | Assumption; get quotes |
| Email, domain, error tracking | ₹500–1,000 | Assumption |
| Map | ₹0 | Google's mobile map SDK is listed free for India (E40). OpenFreeMap is also free, with no service guarantee (E42) |
| **Working figure** | **₹6,000** | Rounded near the top of the range, ₹4,250–6,250 |
| Point-in-time recovery (optional) | +₹9,000 | US$100 (E41) |
| Part-time moderation | ₹25,000 | Assumption; see [06 §6](06-business-and-monetization-strategy.md#6-illustrative-economics) |

Development cost is not estimated. It depends on team, rates and scope that are not decided.

**Map choice.** Start with the option whose data collection is easiest to explain in the privacy notice. The map only shows areas and shops, so the app must not hand the map SDK the member's position, and its "my location" layer stays off.

## 14. Decisions proposed

| ID | Proposal | Main cost | Reverse it by |
|---|---|---|---|
| AD-01 | One modular server | Discipline needed at module borders | Splitting a module out |
| AD-02 | PostgreSQL with PostGIS | Less flexible documents than MongoDB | Standard export |
| AD-03 | Area matching on the phone | Area shapes must be drawn and kept current | Not recommended to reverse |
| AD-04 | React Native, Android first | iPhone users wait | Adding iOS after OD-05 |
| AD-05 | Own sessions after Google check | Session code to maintain | Managed login product |
| AD-06 | Database-backed jobs and search | Limited at large scale | Dedicated services |
| AD-07 | Safety journal outside backups | One more store to protect | Only if point-in-time recovery *and* a tested replay exist |
| AD-08 | Separate staff console and evidence bucket | Extra app to build | Not recommended to reverse |

All are recorded as *proposed* in the [decision register](governance/decision-register.md).

## 15. Limits of this document

No load test, prototype or vendor trial was run. Prices were read from public pages on 26 December 2026 and will change. The device-side area match, the 60-second media links and Indian-language search are the three choices most worth a small technical trial before committing.

**Sources:** E31, E35, E37, E40, E41, E42 in the [evidence register](research/evidence-register.md). **Related:** [SRS](03-system-software-requirements.md), [security and privacy](07-security-privacy-and-trust.md), [delivery plan](08-delivery-and-validation-plan.md).
