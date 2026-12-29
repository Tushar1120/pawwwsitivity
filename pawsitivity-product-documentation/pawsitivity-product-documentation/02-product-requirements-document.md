# Product requirements document

**Pawsitivity · Version 1.0 · 26 December 2026 · Proposed baseline for founder review**

## Executive summary

Pawsitivity is a mobile-first, location-led community for pet parents. Its hypothesized value is helping owners find relevant, trustworthy neighbors and useful pet-related information within a reachable area. Discovery and repeat interaction are the initial product, while businesses and professionals contribute accurate opt-in directory listings. The founder has confirmed the direction, roles, Google sign-in, multiple pets and founding-member offer concept. The precise experience, launch cluster and commercial terms in this document are proposed. The earlier marketplace business case had a conditional board verdict and a weak simulated response. A community-first proposition needs a new validation cycle before investment.

Read the [source audit](00-source-audit.md) for precedence, [research](01-product-discovery-and-market-research.md) for evidence, [SRS](03-system-software-requirements.md) for testable system contracts, [UX specification](04-ux-design-and-user-flows.md) for journeys and [delivery plan](08-delivery-and-validation-plan.md) for release gates.

## 1. Product mandate and scope

**Vision.** Make the immediate neighborhood a more helpful, safer place for people caring for animals.

**Mission.** Enable pet parents to share ordinary pet life, discover relevant nearby people and find reliable local information with consent and control.

**Hypothesis.** A relevant local feed and safe opt-in discovery create repeat value beyond incidental service searches. The product must demonstrate a sufficient concentration of active households and useful interactions to overcome established messaging groups and directories.

| Status | Direction |
|---|---|
| Confirmed | Google authentication, four profile types, role-specific onboarding, multiple pet profiles, pet-centric social features, nearby people/pets/posts, professional/business listings, opt-in feeder discovery, pet-parent-first release, lifetime-benefit offer for an initial cohort of 50 or 500, monetization thereafter |
| Proposed MVP | Account with one primary role at first, one launch cluster, feed and public pet posts, follow/like/comment, coarse opt-in people discovery, map/list of privacy-safe areas and authorized businesses, lightweight reviewed provider directory, manual moderation, founding allocation ledger |
| Gated | Live paid subscriptions and featured placement await pricing, benefits, cancellation, policy and operational review. Entitlement display and model can be tested with synthetic plans before commerce. Feeder visibility requires a separate welfare/safety gate. |
| Deferred | Booking, fulfillment, payments for care, product inventory, delivery, real-time chat, direct messaging, playdate coordination, health records/reminders, advanced ranking, multiple concurrent professional roles and full commerce |
| Excluded | Breeding matchmaking, animal sales, veterinary diagnosis, exact private residential pins, live movement tracking, targeted feeding-site coordinates, scraping personal contact data |

MVP means a controlled launch candidate after evidence, safety and operational gates. M0 is research and prototype testing. M1 is the closed social-core beta. M2 adds public-safe directories and a founder offer after review. M3 is a paid-benefit experiment only after terms and willingness-to-pay evidence. Capability specifications below cover all requested modules, including those gated or later.

## 2. Outcome contract

The baseline for every usage metric is unknown. A unique eligible account is a verified, active, non-test pet-parent account in the study cohort. Measure by cluster, cohort and time window, suppress small cohorts and avoid telemetry that contains exact location or content.

| Objective | Measure and denominator | Proposed floor / target / stretch, conditional on evidence | Countermeasure |
|---|---|---|---|
| BO-01 — Activation | Completed parent onboarding + first pet within 24h / verified eligible sign-ins | 50% / 65% / 80%; seven-day rolling cohort | Consent refusal, abandoned onboarding, forced profile exposure |
| BO-02 — Local value | North Star: weekly locally connected pet parents (WLCP): distinct eligible parents who wrote or received at least one comment or reply with another eligible parent in the same cluster in 7 days. One-way contact counts both people. Report the count, and the count divided by weekly active (WA) eligible parents | 20% / 35% / 50% local-interaction participation rate, four cohorts; count is North Star | Blocks/reports per 1,000 interactive users, duplicate/self interactions excluded |
| BO-03 — Useful discovery | Distinct discovery sessions with meaningful profile/listing detail action / discovery sessions. Sample verified useful outcomes separately. | 20% / 35% / 50% | Empty result rate, stale listings, unwanted contact |
| BO-04 — Safety and trust | Confirmed high-severity privacy or safety leakage events; moderation queue aging | Zero known critical leaks at release; 100% critical-report triage within 24h at beta (staffing gate) | False-positive decisions and appeal handling |
| BO-05 — Sustainable value | Paid conversion among eligible non-founder accounts offered tested plan, incremental contribution after variable cost | Unknown baseline; gate is positive paid-user contribution and tested demand; no conversion forecast | Core activation/retention, refund requests, support cost |
| BO-06 — Reliability | Eligible successful critical requests / attempted; accessible task completion in moderated usability test | 99.0% / 99.5% / 99.9% over beta 30 days for critical API availability; proposed usability 80% task completion across test sample | Failed requests, accessibility defects, excessive battery/network cost |

All percentages are planning thresholds, not market estimates. Review before test registration. WA = weekly active: an eligible parent with at least one signed-in session that week, taken from service records, so members who refuse optional analytics are still counted. Two rates use the same numerator: the **weekly rate** (÷ WA) for this table, and the **cohort rate** (÷ members activated in the test group, in their fourth week) for gate G2. They are not interchangeable. Meaningful local interaction requires both people to belong to the same cluster at event time, deduplicated per parent/week. Likes, follows and views are excluded and tracked as supporting signals; reports, own accounts, blocked/suspended actors and synthetic tests excluded. No exact location in analytics. Supporting funnel includes sign-in, role selected, onboarding complete, first pet, first feed view, first discovery action, publish, first reciprocal interaction, D7/D30 cohort retention, opted-in area coverage, provider listing freshness, and report resolution. Define retention as proportion of activated cohort returning for a core action during days 7–13 or 30–36.

## 3. Users and jobs

| Primary segment / hypothesis | Job | Current alternatives | Activation outcome |
|---|---|---|---|
| Newly moved parent with dog or cat | Learn local routines, find relevant owners safely | Park conversations, housing groups, Maps, referrals | First pet created, relevant feed and privacy-safe nearby result |
| Established pet parent with existing circle | Share daily moments and ask for local recommendations | Instagram, messaging groups | Publishes or responds to relevant post, receives meaningful interaction |
| Parent with several pets | Manage distinct identities and share per-pet updates | Device albums, general social account | Creates second pet, chooses correct pet on post |
| Shop owner / clinic / caretaker | Be discoverable to relevant local customers with clear information | Search listings, referrals, social pages | Reviewed listing appears within appropriate area and category |
| Animal feeder | Share community-relevant welfare activity where safe | Informal local networks | Explicit opt-in with coarse area, ability to turn visibility off |
| Moderator / operator | Handle harmful content and inaccurate listings quickly | Manual inbox and spreadsheets | Report triaged, reason recorded, appropriate access enforced |

Prioritize the first two parent segments. The feeder can be a capability on any eligible account; it is not a fifth primary role. An owner who is also a provider is a real case documented earlier; one primary role for first release is a simplifying proposal and requires founder review. Admin is an internal privilege, never a self-selected public role.

![Feature architecture](visuals/rendered/feature-architecture.svg)

*Figure 2.1. Capabilities by release. Safety foundations sit under every public surface; gated items need a separate founder decision.*

## 4. Shared invariants and business vocabulary

- INV-01. Every public discovery result shall be authorized against viewer visibility, consent, block and moderation status at response time.
- INV-02. Precise residential or live location, feeding sites and private pet medical data shall never be published. Only coarse approved areas and opted-in business addresses may be shown.
- INV-03. One verified Google identity maps to one account; pets belong to accounts; a role change cannot silently detach a pet or transfer its data.
- INV-04. A block shall prevent mutual discovery and social interactions immediately on subsequent server requests; stale client displays refresh or clear.
- INV-05. No listing implies confirmed availability, safety certification or a clinical outcome. Verification badges state the reviewed credential and scope only.
- INV-06. Founding benefit policy is versioned and separately audited. Allocation occurs atomically against a founder-approved cap on eligible, verified accounts that have completed onboarding and accepted the founding terms while the offer is active. Retries do not grant twice.
- INV-07. Core community access shall be free under the recommended freemium proposal. Safety, privacy, account deletion and access to required data are never paywalled. Commercial terms and benefit bundle require approval.
- INV-08. Reporting, moderation and entitlement actions are auditable and least-privilege controlled. Sensitive reports and credential files are visible only to authorized operators.
- INV-09. Consent and visibility revocation shall prevent future processing or disclosure for that purpose as soon as committed. Delivery plans include removal of stale derived indexes/caches.
- INV-10. A user may delete their account with clear confirmation and restoration/retention terms. Founder allocations are non-transferable, never automatically recycled, and subject to approved deletion/restoration policy.

| Shared noun | Meaning / major states |
|---|---|
| Account | Human identity; life stage: pending, active, deletion pending, deleted. Separately, restriction: none, limited, suspended, closed |
| Primary profile | Account's elected role: parent/shop/vet/caretaker; draft, active, hidden |
| Pet | Owner-controlled individual profile; draft/visible/archived; optional post attribution |
| Area | One named neighborhood, chosen by the member; not a residential marker. The area a member browses and the area where they are visible are separate |
| Cluster | The group of adjoining areas where the product launches |
| Post | Author-owned media/text item; draft/uploading/published/hidden/deleted |
| Listing | Role-specific business/service record; draft/review/published/suspended/expired |
| Feeder opt-in | Purpose-specific visibility setting and broad area; off by default |
| Report | Private case for policy concern; open/triaged/actioned/closed/appealed where applicable |
| Entitlement | Versioned feature grant with source, status and expiry or lifetime semantics |
| Founder allocation | Immutable award history linked to one eligible account and offer version |

## 5. Prioritization

Use MoSCoW and dependency sequencing without fabricated reach or effort scores. Must-have capabilities are necessary to test the social hypothesis safely. Should-have capabilities improve utility after a successful closed beta. Could-have work follows measurable demand. Excluded scope above is Won't-have for this initiative.

| Priority | Modules | Reason |
|---|---|---|
| Must M1 | PR-01–09, PR-14–15 (core), PR-17–21 | Complete activation, core social/discovery loop and safety/privacy/operations |
| Should M2 | PR-10–12, PR-16 founder allocation | Complementary directory value and confirmed founding-offer direction; both require verified processes/terms |
| Gated M2 | PR-13 | Safety conditions and feeder-group feedback must be met |
| Could M3 | PR-16 paid plans, PR-14 advanced filters, PR-15 digests | Test willingness to pay and demand, avoid friction at cold start |

The founding offer must be configured and approved before any eligible public enrollment begins. If M1 is an invitation research beta, beta onboarding does not consume founder slots unless the founder explicitly activates eligibility for that cohort.

## 6. Module product requirements

Each numbered PR is a capability contract. Status C = core direction confirmed in directive; P = acceptance behavior or scope recommendation awaiting approval. Acceptance examples describe representative product outcomes; granular testable cases are in the SRS. Metrics are denominated where appropriate, and read only after an appropriate cohort exists.

### PR-01 — Authentication and account management (C/P · M1 · BO-01/04/06)

- **Objective and actors:** A prospective user uses Google sign-in to establish a recoverable identity; an existing user returns to their account. Operator handles restrictions.
- **Behavior/rules:** Confirm an 18+ declaration and record acceptance of the current terms before activation. Use consented Google identity, verified subject as identity key, create account once, return existing user to correct onboarding/resume state, provide sign-out and session expiry. Show terms/privacy before profile activation. No email-based account merging without verified authority. Restriction and deletion state take precedence over returning login.
- **Dependencies and edge cases:** Identity provider cancellation, timeout, account unavailable, duplicate callback, provider email changed, expired session, restricted user, connectivity loss. Preserve safe partial state and surface retry.
- **Acceptance:** Given one verified subject with completed account, when it signs in again successfully, then return that account without duplicate pets or founder award. Given invalid credentials/session, protected content is denied and retry/sign-in is offered.
- **Metric:** Successful sign-ins / valid sign-in attempts; 24h activation (BO-01). Boundary: Google-only sign-in at launch on Android; no passwords or SMS. An iOS release probably needs an equivalent login under Apple guideline 4.8 (OD-05).

### PR-02 — Role selection and profile management (C/P · M1 · BO-01/04)

- **Objective/actors:** Parent, shop, vet, caretaker complete an appropriate profile under the same account model.
- **Behavior/rules:** Present four roles, plain-language purpose and onboarding inputs. Allow draft-save and confirmation. Parent display name and consent settings; business/professional roles collect listing-specific information. Internal operator privileges inaccessible through role selection. Role-change request reviewed if published listing or entitlement depends on it; one primary role at launch.
- **Dependencies/edge cases:** PR-01, PR-09, provider review PR-18/19. Incomplete role, abandoned draft, duplicate profile, invalid field, parent-to-provider change with pets. Preserve pets and deny unintended listing publication.
- **Acceptance:** Given a newly authenticated account, when a role is selected and required fields validated, then resume its relevant onboarding; public visibility stays subject to consent and publication rules.
- **Metric:** Onboarding completion / role-selected accounts segmented by role. Boundary: additional roles later; no automatic admin privileges.

### PR-03 — Multiple pet profiles (C/P · M1 · BO-01/02/04)

- **Objective/actors:** Parent creates, edits, archives and selects multiple pet identities.
- **Behavior/rules:** Minimum pet name and species; optional breed, age band, photo, short bio, sex if wished. Visibility per pet and owner. No medical records or exact birth date required. Attribute each post to zero or one owned pet (multiple tags later). Archive removes discovery and picker eligibility; old posts keep the pet's name. Breed is hidden from non-followers unless the owner shows it, because it can attract thieves.
- **Dependencies/edge cases:** PR-01/02/05/09. Failed upload, duplicate names (permitted), unsupported species (Other), concurrent edits, deleted pet, hidden profile.
- **Acceptance:** Given two pets, when editing or archiving one, then the second remains unchanged; given another account, attempts to edit either pet are denied.
- **Metric:** First-pet completion / activated parents; multi-pet feature use / parents who self-report multiple pets. Boundary: optional profile facts, no clinical recommendations.

### PR-04 — Social feed (C/P · M1 · BO-02/04/06)

- **Objective/actors:** Parents see relevant recent posts and interactions from the community.
- **Behavior/rules:** Chronological local feed plus followed accounts, selected permitted area; paginated feed with refresh and empty suggestions; filter visibility, blocks and content moderation at read. Area fallback manually selected if no device permission. A post carries only the cluster name unless its author has nearby visibility on and the area has enough visible members; then it carries the area name. Others see the day of a post, not the time.
- **Dependencies/edge cases:** PR-05–07/09/17/18. Zero posts, stale cursor, suspended author, offline refresh, expired media. No infinite-spinner state.
- **Acceptance:** Given an eligible visible post, when the viewer requests their area's feed, then it appears within the applicable bounded sequence. After an author block, subsequent requests omit the post.
- **Metric:** WA eligible parents with feed engagement; empty feed sessions / feed sessions. Boundary: no paid ranking or opaque engagement optimization in MVP.

### PR-05 — Post creation and media management (C/P · M1 · BO-02/04/06)

- **Objective/actors:** Parents (and approved permitted profiles if enabled) share text/photos of pet life safely.
- **Behavior/rules:** Compose, choose permitted pet, caption, image preview and broad-area audience, save local draft, upload, publish once, edit/delete. Sanitize metadata before public media, validate file type/size, rate limit and moderation checks. No user-controlled exact map coordinates; clear warnings on visible image landmarks and addresses.
- **Dependencies/edge cases:** PR-03/04/09/18, media processing. Retry after upload failure, duplicate publish requests, unsupported or oversized file, interrupted connectivity, moderation rejection, pet archived during compose.
- **Acceptance:** Given valid text and permitted image, publish creates one post and sanitized readable media; given interrupted upload, retain safe draft and no broken public post.
- **Metric:** Published / initiated posts; median time to publish for valid upload. Boundary: photo/text first, defer video, stories, livestream.

### PR-06 — Social interactions (C/P · M1 · BO-02/04)

- **Objective/actors:** Users create lightweight meaningful connections through follows, likes and comments.
- **Behavior/rules:** Follow/unfollow eligible profile, with optional approval of followers, like/unlike idempotently, comment/delete own comment. Logged-in audience under policy, author controls/reporting. Block prohibits cross-account interactions including notification. Counts update consistently; removed content no longer actionable.
- **Dependencies/edge cases:** PR-04/05/15/17/18. Double tap, stale state, suspended author, comment removed, rate-limit abuse.
- **Acceptance:** Given permitted published post, a duplicate like creates one reaction. Given blocked viewer, a comment attempt is denied even via stale link.
- **Metric:** Weekly meaningful local interaction participants (BO-02), abuse rate. Boundary: no DMs, group messaging or meet-up scheduling.

### PR-07 — Nearby discovery (C/P · M1 · BO-02/03/04)

- **Objective/actors:** Parents identify opt-in local peers, pets and community content.
- **Behavior/rules:** Area-based queries return consented eligible profiles/posts in approved coarse bands; manual locality supported. Show a privacy-safe profile preview and detail; broaden to adjacent approved areas if sparse and user chooses. No exact distance, no distance ordering, continuous tracking, arbitrary-origin probing or home pins. Rate limits and low-density suppression apply.
- **Dependencies/edge cases:** PR-09/14/17/18. Denied/revoked permission, sparse area, blocked user, stale consent, area boundary, no results.
- **Acceptance:** Given viewer selects permitted area and another parent opted in, qualifying result may appear only if suppression and access rules pass; given opt-out, future requests exclude it.
- **Metric:** Discovery sessions producing useful action / all discovery sessions; no-results rate. Boundary: proximity is approximate, not navigation to people.

### PR-08 — Map and list exploration (P · M1/M2 · BO-03/04)

- **Objective/actors:** Explore broad locality and authorized providers using equivalent accessible views.
- **Behavior/rules:** Synchronized category/filter selection; list is always available. Map shows approved aggregate locality zones, never individual parent/pet/feeder pins; authorized public premises may be pinned. Detail cards indicate source freshness and scope of verification.
- **Dependencies/edge cases:** PR-07/09/10–14, map availability. Permission denied, map tiles unavailable, zoom abuse, no listings, hidden private address. Preserve filters on switch, cap zoom detail.
- **Acceptance:** Given selected area and filter, map/list share appropriate category and results policy; a private caretaker residence is represented by area and no exact pin.
- **Metric:** Useful action rate by view, list alternative completion. Boundary: no turn-by-turn or exact person routing.

### PR-09 — Location permissions and privacy (C/P · M1 · BO-04/03)

- **Objective/actors:** Give users comprehensible and reversible choices about area and visibility.
- **Behavior/rules:** Explain purpose before OS prompt; approximate permission where supported; manual broad locality alternative; separate consent for discoverability with default off. Change visibility and revoke at any time. Process precise signal only transiently if unavoidable and authorized; convert to coarse area, discard; no location in logs or media metadata.
- **Dependencies/edge cases:** Platform permission events, area resolution, privacy filters. Denied, restricted OS, revoked after grant, stale device signal, unsupported area, consent version change.
- **Acceptance:** Given denial, manual discovery works and profile remains hidden by default. Given opt-out recorded, subsequent reads cannot return that account in discovery.
- **Metric:** Consent comprehension in usability sample; revocation latency and unauthorized disclosure incidents. Boundary: no background location.

### PR-10 — Pet shop listing (C/P · M2 · BO-03/04/05)

- **Objective/actors:** Shop operator creates an accurate public business listing for nearby parents.
- **Behavior/rules:** Business name/category, authorized public address/area, contact channel consent, services/products summary, hours, update time; draft and submit for review. Public listing after approval; flag outdated information and permit owner edits/re-review of material changes. Display contact link, not transaction or stock claim.
- **Dependencies/edge cases:** PR-02/08/14/18/19. Duplicate shop, invalid contact, private address, stale hours, changes ownership, rejected listing.
- **Acceptance:** Given reviewed listing with authorized public address, publish and show in matching search; given suspension or expiry, hide until restored.
- **Metric:** Published fresh listings / approved listings; valid contact actions / detail views. Boundary: no catalog inventory, goods sales or order fulfillment.

### PR-11 — Veterinarian listing (C/P · M2 · BO-03/04)

- **Objective/actors:** Vet/practice provides scoped credentials and accurate public contact information.
- **Behavior/rules:** Name, practice and authorized premises, species/service summary, hours, public contact; credential evidence private to permitted reviewer. Verify relevant registration with competent authority using authorized process, record review date/scope; prevent unverified clinical listing publication under proposed safety policy; re-review expiry/material changes.
- **Dependencies/edge cases:** PR-02/08/14/18/19; professional/legal review; mismatched name, unverifiable or expired credential, multiple clinics, home address, urgent inquiry.
- **Acceptance:** Given credential review fails, listing is not searchable; given valid scoped approval, listing shows credential-check date/scope and contact, never guaranteed availability.
- **Metric:** Current reviewed vetted listings / submitted eligible listings. Boundary: no diagnosis, emergency dispatch, referral commissions or bookings.

### PR-12 — Caretaker listing (C/P · M2 · BO-03/04)

- **Objective/actors:** Caretaker explains supported services and broad service area to nearby owners.
- **Behavior/rules:** Services, species, area, rate indication optional with unit/date, public contact, identity/business review status; private residence hidden even if care is provided there. Do not display unverified safety or availability assurances.
- **Dependencies/edge cases:** PR-02/08/14/18/19. Conflicting addresses, claims of certification, outdated details, complaint, owner hides listing.
- **Acceptance:** Given home-based caretaker, published data contains broad area and consented contact, no residential coordinate. Given later suspension, search excludes listing.
- **Metric:** Reviewed current listings / submitted; relevant detail-to-contact rate. Boundary: no custody handoff, availability, booking or payment.

### PR-13 — Animal feeder discovery (C/P · gated M2 · BO-03/04)

- **Objective/actors:** Eligible adults who feed animals may make a safe, explicitly opted-in community profile discoverable.
- **Behavior/rules:** Feature switched off in every environment until the feeder gate (G4) passes, because public feeding now carries legal exposure ([01 §9](01-product-discovery-and-market-research.md#9-india-legal-and-trust-research)). Feeder flag independent of primary role; default off; display generic broad locality, minimal permitted profile and welfare interest, no feeding schedule, colony site, precise coordinate or vulnerable animal location. Apply higher caution for low-density areas and incident response. Withdraw instantly for future reads.
- **Dependencies/edge cases:** PR-07/09/17/18, welfare consultation. Attempts to reveal feeding sites in text/media, small group, impersonation, opt-out, abuse report.
- **Acceptance:** Given no specific opt-in, feeder is excluded; given enabled and eligible result with policy checks passing, display only coarse and consented fields. Given targeted harassment, report/block and hide are available.
- **Metric:** Safe opt-in retention and harassment cases / opted-in feeders. Boundary: no food delivery, feeding-site maps, tagging individual street animals, or rescue dispatch.

### PR-14 — Search and filters (P · M1/M2 · BO-03/04/06)

- **Objective/actors:** Users narrow visible people/pets/posts and published provider categories.
- **Behavior/rules:** Search safe display fields, category, species and permitted locality; apply consent and moderation before ranking/pagination. Keyboard accessible clear/reset, filter chips, normalized query, empty state and manual area switch. No searching for hidden profiles via email, phone, exact address or coordinate.
- **Dependencies/edge cases:** PR-07/09, directory. Misspelling, malicious input, sparse results, hidden accounts, index delay.
- **Acceptance:** Given hidden profile matching query, results and counts omit it; given permitted category and area, matching results show; no matches yields clear reset option.
- **Metric:** Search detail actions / search sessions, empty-query result rate. Boundary: no unrestricted people directory, location reverse lookup or advanced ranking initially.

### PR-15 — Notifications (P · M1 · BO-02/04)

- **Objective/actors:** Participants receive relevant interactions and service/account reminders with control.
- **Behavior/rules:** In-app notification center for valid follows/comments and moderation/account events; mark read, mute categories. Optional push requires explicit OS consent and safe previews; deduplicate events; verify access on opening. No notification reveals sensitive location or report identity.
- **Dependencies/edge cases:** PR-06/17/18; push provider if enabled. Denied push, deleted post, blocked actor, stale token, duplicate event.
- **Acceptance:** Given denied push, in-app messages remain available. Given block or removed post, open target safely resolves to unavailable and prohibited notifications cease.
- **Metric:** Relevant notification opens / delivered, opt-out rate. Boundary: no marketing broadcast without specific approval.

### PR-16 — Subscription and founding entitlements (C/P · M2/M3 · BO-05/01/04)

- **Objective/actors:** Eligible completed accounts may receive a defined founder benefit; later paid users access approved enhancements.
- **Behavior/rules:** Versioned policy with configurable 50/500 cap that can be raised once but never lowered, activation time, eligible role/cohort and exact benefit bundle. Allocate server-side once, when an eligible account with completed onboarding accepts the founding terms while the offer is active, in committed order, with an atomic cap and idempotency. Beta members who onboarded before activation may therefore claim on equal terms. New allocation can be paused without touching existing grants. Repeated identity cannot claim again. Award ledger immutable; no automatic transfer/reallocation. Incomplete onboarding does not reserve a slot. Deleted accounts do not automatically free slots; restoration/override controlled and audited only after approved terms. Separate plan entitlement source from founding benefit. Payment/cancellation and billing features gated until approval; free core unaffected under proposal.
- **Dependencies/edge cases:** PR-01/02/03/19/21, founder policy, billing terms later. Last-slot concurrency, retries, duplicates, outage, refund/expired plan, founder switches plan, restoration, unauthorized override.
- **Acceptance:** Given one slot left and two simultaneous eligible claims, exactly one committed claim succeeds under server allocation order, both receive clear outcome. Given duplicate claim, prior award returned unchanged. No paid action is possible before approved payment activation.
- **Metric:** Awards <= configured cap at all times, duplicate awards = 0; plan conversion / eligible offers after test. Boundary: first 50/500 and benefits/pricing unsettled; no automatic billing in M1/M2.

### PR-17 — Reporting and blocking (P · M1 · BO-04)

- **Objective/actors:** Affected users protect themselves and report concerning actors, posts or listings.
- **Behavior/rules:** Contextual block/unblock and report action; categories plus optional note/evidence. Block is immediate for subsequent authorized reads and interactions both ways; no alert to blocked account. A person can report content they cannot open, and report that a blocked person is back under another account. Report content privately tracks status and receipt without revealing reporter to target.
- **Dependencies/edge cases:** PR-04–15/18/19. Deleted content, repeated report, malicious reporting, block followed user, offline action pending.
- **Acceptance:** Given block success, subsequent feed/search/detail and interaction requests exclude both directions. Given report submit, reporter receives case receipt while target cannot view identity.
- **Metric:** Block enforcement defects; report acknowledgement / successful submissions. Boundary: no claim of emergency response.

### PR-18 — Content moderation (P · M1 · BO-04/06)

- **Objective/actors:** Authorized moderators review potentially harmful content, listing and conduct reports.
- **Behavior/rules:** Policy categories (harassment, impersonation, precise location, animal harm, sale/breeding, fraud, unsafe advice, spam), severity queue, automatic hiding for three urgent reasons with limits on false reporters, evidence access minimization, documented decision/reason, hide/remove/restrict, notification where safe, appeal/review path and escalation to appropriate authority where reviewed and required. Critical safety triage requires staffed coverage. Legally timed categories (intimate imagery, lawful orders) carry their own shorter deadlines.
- **Dependencies/edge cases:** PR-17/19, policy and legal advice. Content deleted after report, duplicate cases, conflicts, abuse of admin power, appeal upheld, severe imminent threat.
- **Acceptance:** Given reported prohibited coordinate content, authorized moderator can hide it; subsequent access fails, reason/action timestamp recorded and controlled audit evidence preserved.
- **Metric:** Critical triage within proposed 24h and queue age; appeal overturn rate. Boundary: moderator does not provide veterinary advice or guarantee safety.

### PR-19 — Administration (P · M1/M2 · BO-04/05/06)

- **Objective/actors:** Internal operator executes least-privilege review and configuration.
- **Behavior/rules:** Staff roles and scoped access to queue, listing credential review, account restriction/reinstatement, approved area config, founder policy and audit. High-risk changes require controlled approval and reason. No routine raw location access; export/redact minimal case data.
- **Dependencies/edge cases:** PR-01/16/18/20/21. Unauthorized role, missing reason, conflicting review, audit subsystem failure, support request, policy version conflict.
- **Acceptance:** Given reviewer without entitlement-admin privilege, award override is denied and logged. Given authorized action, actor, action, scope and reason are recorded.
- **Metric:** Unauthorized admin actions prevented; complete audit records / privileged actions. Boundary: no bulk public data download.

### PR-20 — Analytics (P · M1 · BO-01–06)

- **Objective/actors:** Product/operator measure activation, density, retention, discovery, trust and reliability with minimization.
- **Behavior/rules:** Versioned event contract, pseudonymous account/event key, coarse area only when consented and required, timestamp, event type, result and cohort; exclude precise coordinates, credentials, private text, payment data and sensitive reports. Apply deletion/retention and suppress small cells. Instrument funnel and synthetic traffic exclusion.
- **Dependencies/edge cases:** All observable PRs, privacy consent, event delivery. Duplicate events, out-of-order timing, declined analytics where optional, test accounts, partial ingestion.
- **Acceptance:** Given duplicated event key, count once; given declined optional analytics, no optional event; aggregate metrics exclude test users and small disclosive groups.
- **Metric:** Expected core event coverage and reconciliation vs source-of-truth counts; privacy audit. Boundary: no ad targeting or user surveillance.

### PR-21 — Account deletion and data management (P · M1 · BO-04/06)

- **Objective/actors:** Account owner understands data controls, removes personal data and can request access/correction.
- **Behavior/rules:** Settings with privacy, consent, data request and deletion. Re-authenticate before deletion; explain effect on pets, posts, listings, subscriptions, founder benefit and narrow retention. Hide public profile immediately on committed request; revoke sessions; track asynchronous deletion of primary/derived data and media, backups age out under approved schedule. Restrict residual legally required records; no automatic entitlement recycling. Proposed 14-day recovery window: the owner can cancel deletion by signing in again; after it, deletion is irreversible. A web page also accepts deletion requests for people who no longer have the app.
- **Dependencies/edge cases:** PR-01/03/05/09/16/19/20, retention policy, billing provider later. Network interruption, duplicate request, active subscription, report evidence hold, backup restore, pending case.
- **Acceptance:** Given verified deletion request, subsequent public reads exclude account and associated private content; deletion status/receipt and policy-bound completion recorded. Unauthorized deletion requests fail.
- **Metric:** Deletion completion within approved policy target; residual exposure and failed jobs. Boundary: retention deadlines, restoration terms and legal exceptions require approval.

## 7. Capability-to-epic map

| Epic | Capability IDs | Outcome | Dependencies |
|---|---|---|---|
| EP-01 Identity and safe onboarding | PR-01, PR-02, PR-03, PR-09, PR-21 | Activated parents control profiles and consent | Identity/area policy, deletion |
| EP-02 Community publishing and interaction | PR-04, PR-05, PR-06, PR-15 | Useful feed and reciprocal interaction | EP-01, EP-04 |
| EP-03 Local discovery and listings | PR-07, PR-08, PR-10–14 | Useful safe local results and accurate contacts | EP-01, EP-04 |
| EP-04 Trust operations | PR-17, PR-18, PR-19 | Enforce safety, triage reports, safe review | EP-01, applies to all public exposure |
| EP-05 Membership | PR-16 | Accurate rights, controlled founder allocation, later value | EP-01, EP-04, founder terms |
| EP-06 Metrics and launch readiness | PR-20 | Evidence, reliability and release checks | Every epic |

Build safety foundations concurrently with identity and before any public exposure. End-to-end acceptance inventory and dependencies are in the [delivery plan](08-delivery-and-validation-plan.md).

## 8. Deferred decisions and dependencies

- Founder to approve one launch cluster, role-change/dual-role strategy, feeder policy, eligibility/benefits/cap, pricing, social visibility rules, age policy, staffing and spend before launch.
- User research to confirm repeated social value, ability to recruit concentrated parents, reason to switch from existing networks, willingness to share coarse location, and provider interest. Actual demand remains unknown.
- Legal/privacy review of notices, age, processing, obligations, data rights, retention, intermediary and consumer rules. Professional credential verification and feeder welfare review required.
- Architecture decisions remain candidates until source prototype audit, requirements acceptance and cost/operational review. Existing prototype mentioned in prior brief has not been inspected or certified.
- Decision path: continue low-cost discovery; iterate/pivot if local interaction and retention fail, or stop if privacy and operations cannot be managed. See [assumptions](governance/assumption-register.md) and [open questions](governance/open-questions.md).
