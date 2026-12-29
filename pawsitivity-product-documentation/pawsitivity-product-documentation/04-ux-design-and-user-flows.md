# Pawsitivity — UX architecture and experience specification

**Version 1.0 · 26 December 2026 · Status: proposed for founder review**

## Executive summary

The proposed mobile experience establishes a local pet-parent community before introducing commercial complexity. It makes the community useful through a readable local feed, meaningful interaction and discovery of consenting nearby members. The person controls visibility independently of browsing. A map presents broad community areas and authorized public business locations, with the list as a fully equivalent accessible route. Four role-specific entry paths share an account, safety settings and moderation rules. Commercial and founding-member experiences are deliberately policy-gated.

The UI is a conceptual design, pending usability research, identity/brand clearance and approval of the product and monetization rules. The [business brief, §§4–5 and 10–11](../Pawsitivity_Business_Discovery_v0.1.md) provides the original journeys, coarse-location principle and animal-welfare constraints. The current founder request supersedes its earlier deferral of a social feed for the purpose of this proposal. See the [PRD](02-product-requirements-document.md), [system requirements](03-system-software-requirements.md), [privacy specification](07-security-privacy-and-trust.md) and [monetization strategy](06-business-and-monetization-strategy.md) for authoritative proposed behavior. The screen illustrations use entirely invented names and fictional places.

## 1. Design foundation

| Product intent | Experience commitment | Observable usability outcome (provisional) |
|---|---|---|
| BO-01 Activation | Establish account, role and first useful action with progressive disclosure | 8 of 10 recruited novice participants complete first-role setup without intervention in a moderated task |
| BO-02 Local interactions | Low-effort, meaningful posts and responses in a real local cluster | Participants understand who can see a post and can publish a text post after one attempt |
| BO-03 Discovery | Compare broad-area community profiles and contact listings | Participants can identify one relevant nearby result and explain why location is approximate |
| BO-04 Safety | Immediate visibility, block, report, deletion and revocation controls | All recruited test participants can hide their discovery profile and locate reporting after a prompted task |
| BO-05 Sustainable value | Founding-member status and plan terms understandable before commitment | Participants explain the benefit, renewal status and eligibility outcome in their own words |
| BO-06 Reliability | Clear freshness, retries, recoverable drafts and readable errors | Interrupted publishing/sign-in can recover without unintended duplicates |

Metrics in this table are proposed usability acceptance hypotheses, not measured results. Include different language preferences, screen-reader users, unfamiliar smartphone users and users on slow or intermittent connections in subsequent testing. Avoid a layout dependent on an English-only fixed-width string.

### Hypothetical personas and trigger map

| Persona (synthetic) | Trigger / job | Friction and risk | Desired response | Evidence needed |
|---|---|---|---|---|
| Asha, new dog parent | Find a relevant local conversation, meet other caregivers safely | Empty neighborhood, stalking concerns, unfamiliar app | Understand local visibility, see relevant content, participate at own pace | Recent actual socialization/search episodes and group substitutes |
| Dev, time-constrained cat parent | Seek occasional local advice or contact a clinic | Inaccurate hours, repetitive posts, low attention | Scan trusted sources, contact a relevant listing directly | Recent journey diaries and outcome comparison |
| Meera, pet shop owner | Make public store discoverable | Uncertain incremental leads, verification cost | Create accurate listing, see status and contact information | Evidence of willingness to maintain listing |
| Ritu, veterinarian | Be found for appropriate services | Misleading badges, credential exposure, unsuitable inquiries | Credential submission through private channel and accurate public status | Professional verification protocol and interviews |
| Noor, caretaker | Publish services safely | Home address exposure, spam, false inquiries | Service-area card and contact preference | Operational safety/response research |
| Kiran, animal feeder | Opt into community support without exposing feeding sites | Harassment, animal-directed harm | Explicit separate opt-in, coarse broad-area display and rapid hide | Welfare partner review and research |
| Farah, established dog parent | Share milestones with a circle she already has | Existing park and WhatsApp group already works | One-tap posting, replies from people she knows | Whether any reason to switch exists |
| Arjun, moderator | Resolve a reported harm within restricted responsibilities | Sensitive records, uncertainty, abusive material | Queue with reason, evidence safeguards, action and audit trail | Operational workflow and incident tabletop |

These personas are fictional hypotheses inspired by the source brief and project direction. No actual interview has been conducted here.

![Figure UX-01. Product ecosystem](visuals/rendered/ux-ecosystem.svg)

*Figure UX-01. Social interactions and the local directory converge on the pet parent's local experience. Moderation, consent and membership span roles.*

## 2. Information architecture and navigation

Proposed information architecture for the mobile consumer surface supports four persistent destinations. **Home** (local feed), **Nearby** (people, pets and service directory, integrated search), **Activity** (notification inbox), **You** (profile, pets, listing, location visibility, account, membership). A prominent labelled Create button is available from Home and relevant profile surfaces. Back retains local filters and scroll where appropriate. Provider users see the same navigation and their conditional listing management in You; a separate restricted admin web surface handles verification and reports. At cold start, unauthenticated users see welcome then Google sign-in; returning authenticated users resume at Home or the unfinished onboarding step. Back, search, deep-link and notification navigation must recheck authorization and visibility each time.

No public profile route contains coordinates, no exact residential pin is plotted. The list is the primary accessible equivalent to any community map layer. A provider can set a public storefront address only by attesting authorization, and can otherwise show a broad service area. Feeder opt-in is a capability on the account, separate from the four primary roles and independently revocable. Role switching or adding further professional capabilities is a later decision; support-assisted role correction is provisional.

![Figure UX-02. Information architecture and feature tree](visuals/rendered/ux-ia.svg)

*Figure UX-02. Top-level mobile destinations and conditional account surfaces. The administrative workbench is outside the consumer navigation.*

### Screen inventory and screen-level requirements

Screen IDs are durable and reused in the [UX trace mapping](governance/ux-trace.csv). Shared state rules in §4 apply to every screen. Proposed field minimums and public visibility need founder review where policy remains open.

| Screen | Entry and principal elements | Critical state and action |
|---|---|---|
| SC-01 Welcome | App cold start; concise reason to join, privacy notice, 18+ declaration, Google sign-in, policies | Session check; offline retry; accessible legal links before authentication |
| SC-02 Google return / existing account | Native/system Google consent and callback handoff; account error/retry | Cancel restores welcome; mismatch or invalid callback offers safe retry; no credentials typed in app |
| SC-03 Choose profile type | Four clearly named role cards and example purpose; one selection; Continue | No default role preselected; wrong choice recoverable through support; eligibility notice where configured |
| SC-04 Pet-parent profile | Display name, optional photo and bio, broad area optional at separate consent step | Field-level validation, upload progress, retry; no exact residential address requested |
| SC-05 Add/edit pet | Name, species, optional breed (hidden from non-followers unless shown by choice), age band, optional photo and description, visibility preview | Add another; private/draft where supported; missing required data inline; discard/delete confirm |
| SC-06 My pets | List of owned profile cards, add/edit/archive/restore/delete actions | Empty add prompt, partial load retry; deleted pet referenced by old post remains unattributed unless removed |
| SC-07 Location choice | Explain search versus visibility, choose broad area manually or device-assisted while in use | Denied or unavailable → manual selection; no blocked onboarding; review visible label before confirm |
| SC-08 Location settings | Selected viewing area, discovery on/off, feeder visibility link, system permission status | Turning visibility off hides presence at once and changes past posts to the cluster name. If the phone permission has gone, one tap reconfirms the area, which then counts as chosen by hand |
| SC-09 Local Home | Area label, community feed, post cards, create, filters for followed/local if enabled | First-use empty prompt, cached timestamp with offline banner, restricted posts removed/obscured |
| SC-10 Composer | Caption, optional selected pet and media attachment, audience summary and Publish | Draft preservation in safe local storage when interrupted; media preview and metadata stripping; upload progress/cancel |
| SC-11 Post detail | Author, permitted media/text, comments, reaction, overflow menu | Removed/private/blocked/missing post shows neutral unavailable message with a "Report a problem" link, avoids owner-only clues |
| SC-12 Comments | Thread, comment form, report, like controls if applicable | Keyboard focus, duplicate prevention, failed send keeps draft, removed comment placeholder |
| SC-13 Nearby list | Current broad area, category/type filter and search, results and Map toggle | No result suggestions limited by consent; offline avoids fresh claims; blocked profiles excluded |
| SC-14 Map | Broad aggregate community areas, authorized public business pins; List toggle | Hide low-density community layer; never infer home coordinates from pin; tile errors fall back to list |
| SC-15 Search/filter | Text, category, area and optional pet species; apply/reset results | Empty / restricted category; invalid input recovery; no unsupported precise radius/distance |
| SC-16 Person profile | Name, permitted pet cards, broad area label, permitted posts, follow action, block/report menu | Private/blocked profile unavailable; no residential contact; follow pending/retry states |
| SC-17 Public pet profile | Permitted pet fields/photo, parent-linked profile, post list | No precise birth date/health record required; deleted/nonpublic pet unavailable |
| SC-18 Provider details | Public identity/category, services, verified status scope, hours/contact, authorized address/service area | Unverified or suspended listing labelled/unavailable as policy dictates; direct contact only, no guaranteed fulfillment |
| SC-19 Shop onboarding/listing edit | Business name, category, contact, hours, public address authorization, service list | Draft/pending/changes required/published/suspended; preview outward contact |
| SC-20 Vet onboarding/listing edit | Practitioner name, clinic/service info, credential submission via private channel, contact | Distinguish pending/unverified vs approved, private document preview, rejected resubmission |
| SC-21 Caretaker onboarding/listing edit | Service types, experience description, public contact preference, broad service area | Private residence never mandatory/public; pending/review/suspension; verified claims only when approved |
| SC-22 Listing status and preview | My listing, visibility, last updated, change request reason, preview | Verification expires/review required; update or unpublish; explicit public/private field distinction |
| SC-23 Feeder opt-in | Purpose and safety warning, consent, permissible coarse visibility preview; hide action | Off default; separate consent and easy withdrawal; no feeding site, route, schedule or map pin |
| SC-24 Activity | In-app notifications with grouped categories, timestamps and read state | Empty; privacy-sensitive push preview generalized; target reauthorized, stale item unavailable |
| SC-25 You / settings | Profile, pets/listing, location, notifications, safety, membership and account | Role-specific sections; session expired returns through secure sign-in; no upsell friction for safety settings |
| SC-26 Founding member status | Eligibility outcome, defined benefits/version, cap status without misleading urgency | Pending/check error retry; recipient recorded entitlement; ineligible/allocated out support explanation; separate launch activation |
| SC-27 Plan comparison (gated) | Free core and approved paid plan definitions, benefit terms, price, renewal/cancellation | Unavailable while payments disabled; no fake checkout; no countdown, prechecked opt-in, or surprise charge |
| SC-28 Manage entitlements (gated) | Founder grant, paid/free status, entitlement history, billing channel and cancellation link if enabled | Active/pending/expired/cancelled/failure; no irrevocable loss on cancel, validate entitlement server-side |
| SC-29 Report action | Target summary, reason options (home shown, sexual images without consent, child at risk, harassment or blocked person back, cruelty, animal sale, scam or fake, other), optional detail, submit, block shortcut | Safety report confirmation and reference, duplicate submit handled; emergency copy avoids dispatch promise |
| SC-30 Block confirmation | Consequences in plain language, confirm/cancel | Block state success with unavailable target, failed request remains clearly actionable; undo via settings |
| SC-31 Safety settings | Blocked accounts, unblock confirmation, report status where supported, policy/help | Unblock does not restore old follows automatically; offline state cannot falsely claim blocking success |
| SC-32 Account and data | Sign out, data access/correction/deletion, notices, contact | Data request status and re-auth protection; accessible data controls irrespective of subscription |
| SC-33 Delete account | Effects and retention exceptions, re-auth, final confirmation, request status | Subscription handled separately where applicable; failed request retry; sign-out on deletion initiation and immediate access revocation |
| SC-34 Admin sign-in/authorization | Separate staff surface, strong auth and role checking | Unauthorized/step-up denied; no consumer account elevation; log access |
| SC-35 Moderation queue | Filters for new/assigned/escalated/appealed, minimal summary, SLA cues | Loading/error; no items message; field redaction and pagination |
| SC-36 Moderation case | Permitted evidence, prior actions, policy, disposition/reason, escalation | Concurrent update conflict, restricted fields, evidence expiry, outcome audit; no public reporter exposure |
| SC-37 Verification queue/case | Role-specific checklists, credential evidence restricted, approve/request edits/reject with reason | Review expiration and appeals; evidence access logged; cannot self-approve unauthorized listing |
| SC-38 Admin audit/entitlement console | Filtered audit trail, membership rules and allocation outcome, area management, restricted exception request | RBAC, step-up, approval and audit for overrides; no hidden grant or automatic reallocation |
| SC-39 Admin operational analytics | Aggregated activation, local interactions, search usefulness and safety queue health | Exclude exact locations/content; suppress low-count groups; no individual level tracking by default |
| SC-40 Notification preferences | In-app categories and optional push permissions, essential security/service notice information | Off/denied state remains functional; OS revocation reflected on next launch |
| SC-41 Edit account profile | Display name, photo, bio, allowed public preview, approve followers, limit comments to followers | Server validation, upload failure, draft retention; support-assisted role correction gate |

## 3. Proposed visual design system

Brand direction is **warm, calm and neighborly**, with a bright paper-like canvas, tactile cards, friendly language and an obvious privacy boundary. Avoid copying another social platform's exact interface or relying on decorative social statistics. Conceptual palette and mark have no clearance status. Start with a small organic design-system layer. Screen layouts are mobile-first; administrative review uses a responsive two-pane queue/case layout on desktop.

| Token | Proposed value / semantic role | Use |
|---|---|---|
| surface.canvas | #F7F5EF | Main background |
| surface.card | #FFFFFF | Raised content, selected panels |
| ink.primary | #173B38 | Title, primary text |
| ink.secondary | #4E6260 | Supporting text, metadata |
| action.primary | #176B61 | Primary button, active tab on light backgrounds |
| accent.warm | #F7DEC0 | Non-essential tinted illustration/secondary highlight with dark text |
| state.error | #A32232 | Error text and destructive confirmation, paired with label |
| state.caution | #8B4D13 | Caution text and verification pending label |
| state.success | #176B61 | Success message with verbal confirmation |
| border.control | #7B8C89 | Distinguishable control outlines |
| spacing | 4, 8, 12, 16, 24, 32 logical units | Consistent rhythm, 16–20 unit outer margin |
| radius | 8 controls, 12 cards, 20 modal sheet | Clear affordance hierarchy |
| typography | Platform sans; title 24/32, section 18/24, body 16/24, meta 14/20 | System type scaling and local script support |
| touch target | 48×48 logical units minimum | Controls and tab targets, invisible padding where needed |

Component behavior: App bar with short heading and back label; tabs include icons and text; account/pet or provider card names visible at all times; post card supports accessible media description and labelled action count; chips are explicit select/deselect controls with state labels; confirmation sheets return focus to invoking control. Form fields keep visible persistent labels and instructions. Cards have explicit independent action buttons; destructive actions require an intermediate confirmation. On mobile only one modal layer is open; long forms use separate screens. Success toasts supplement durable status and never carry sole confirmation for critical actions. On narrow display, controls stack, line-wrap, and remain keyboard-accessible.

![Figure UX-03. Onboarding wireframes](visuals/rendered/ux-wire-onboarding.svg)

*Figure UX-03. Conceptual onboarding hierarchy — SC-01, SC-03, SC-05 and SC-07. No system consent appears until context is clear.*

![Figure UX-04. Styled consumer concept](visuals/rendered/ux-wire-community.svg)

*Figure UX-04. Selected higher-fidelity screen treatments — SC-09, SC-13, SC-14 and SC-16. The map is schematic and fictional. Text and button labels establish the essential behavior.*

## 4. Shared state, interaction, and accessibility contract

| State | Treatment / microcopy | Recovery or outcome |
|---|---|---|
| Loading | Skeletons shaped to content, accessible status announcement, progress for uploads | Keep existing safe content on refresh; avoid flashing repeated announcements |
| Empty community | “No posts in this area yet.” Show first-post prompt, optional area switch | No fabricated activity or auto-expanding location without user choice |
| Empty filtered search | “No results match these filters.” | Reset filters; select another broad area manually |
| Pending visibility or verification | Durable status label + review explanation; no verified badge while pending | Edit or check status; avoid promises on timings unless documented |
| Network error | “We couldn't load this right now.” Retry, preserved inputs | Distinguish failure from zero results; no duplicate posting |
| Offline read | Banner with last-updated time where safe cached data exists; sensitive discovery absent rather than stale | Reconnect or retry; clear cached restricted data when authorization changes, fail closed on revocation uncertainty |
| Offline mutation | Show “Draft saved” only if local save succeeded; block critical visibility, billing, deletion or moderation requests until confirmed | Explain actions awaiting connection; no claim of successful publish or state change before receipt |
| Permission denied | Explain currently unavailable capability and offer manual broad area | Never nag repeatedly or trap user; request again only after user action |
| Revoked | Stop location acquisition and display discovery hidden/status reconciliation | Hide search presence when detected; provide a fresh opt-in path instead of automatic re-enable |
| Restricted content | “This content is unavailable.” | Return to safe surface; suppress whether block, removal or privacy caused it when disclosure unsafe |
| Session expired | Sign in again; preserve non-sensitive local draft if possible | Recheck role, consent and permissions upon return |
| Concurrent update | “This was updated elsewhere. Refresh to continue.” | Preserve entered reason/draft as safe; confirm before reapply |
| Success | Specific durable outcome — “Post published”, “Visibility off”, “Report submitted” | Show next logical step, avoid engagement-pressure copy |
| Destructive error | “We couldn't confirm that action. Check status or retry.” | Keep safety guidance visible; use idempotent requests and current server state |

Interaction primitives: tap/focus to activate, no long-press-only actions, no swipe-only deletion, labelled menu actions, back retains list filters but refreshes authorization; keyboard next/previous traversal logical; screen changes move accessibility focus to heading. Copy uses direct verbs and plain-language privacy explanations. Example consent: “Use your approximate location to find a community area. You choose separately whether your profile appears to others.” Example person result: “In Willow Ward” and “Location shared broadly” rather than a numeric distance, last-seen time, or moving pin. Example moderation acknowledgement: “Report submitted. You can block this profile now.” Notifications use generic lock-screen text when sensitive.

Accessibility target is provisional WCAG 2.2 AA for supported surfaces, subject to actual test and professional review. Test color contrast (4.5:1 regular text, 3:1 large and non-text control boundaries), screen-reader names, semantic roles/states, focus visibility and reading order, minimum touch target, up to 200% text scaling/reflow, orientation changes, text alternatives, captions for video when enabled, reduced motion, keyboard navigation on staff UI, and list-equivalent map exploration. Decorative visual assets excluded from assistive traversal. Meaning conveyed by text and shape in addition to color. Preserve user-controlled media playback; avoid autoplay with sound. Language, literacy and translation feasibility remain validation questions.

![Figure UX-13. State treatments](visuals/rendered/ux-wire-states.svg)

*Figure UX-13. Loading, empty, offline, permission-denied and restricted treatments on the feed and Nearby screens.*

## 5. Complete journeys and task flows

Each UF-ID links the user task to screens and modules. The successful exit is an observable state. Recovery explicitly covers rejected or unavailable actions. A stage-gated capability remains represented for conceptual planning.

### UF-01 — First Google sign-in (PR-01, PR-20)

**Actor/trigger:** Asha opens app for first time. **Path:** SC-01 → Google system account choice → SC-02 → SC-03 if new, or resume SC-09/last valid onboarding route if account exists. Show minimal use of Google identity and policy links before sign-in. Establish a single internal account on verified successful return, never link by a typed email alone. **Alternate paths:** canceled consent returns to SC-01; network error supports retry; invalid callback/session revocation requires new sign-in; conflicting legacy identity goes to support with no account information leak. **Success:** authenticated user can securely continue; analytics record outcome with no token or email.

### UF-02 — Primary profile type selection (PR-02)

**Actor/trigger:** a newly authenticated person or a resumed draft. **Path:** SC-03 offers Pet Parent, Pet Shop, Veterinarian, Pet Caretaker; explains intended public experience for each, displays no locked commitment without rationale, and confirms choice. Route pet parent to SC-04; other roles to SC-19/20/21. **Alternate paths:** selection absent shows inline prompt, invalid role rejected; back before submit preserves draft; authenticated duplicate selection resumes existing role; later correction through SC-41/support. **Success:** selected role persisted and only allowed actions shown.

### UF-03 — Pet-parent onboarding (PR-02, PR-03, PR-09, PR-16, PR-20)

**Actor/trigger:** Pet Parent selected. **Path:** SC-04 minimal account → SC-05 first pet where desired (skip if provisional eligibility policy permits) → SC-07 broad-area manual/device-assisted choice or skip → explicit discovery consent preview → complete required onboarding, inspect SC-26 status if enabled → SC-09. **Alternate paths:** optional photo error leaves form usable; no area shows the cluster feed and explains that Nearby needs an area; permission denied/revoked never blocks core access; incomplete required profile resumes; founder eligibility check pending is retryable. **Success:** account active, public visibility matches separate chosen consent, no founding promise before allocation outcome. A first pet can be skipped here, but it is required to count as activated (BO-01) and is the proposed condition for founding eligibility (OD-02); the screen says so before the member skips.

### UF-04 — Create and manage multiple pets (PR-03)

**Actor/trigger:** Asha adds a second fictional pet. **Path:** SC-25 → SC-06 → SC-05 new or existing → privacy preview → Save → SC-06 with multiple cards; optionally inspect SC-17 public view. **Alternate paths:** invalid name/species inline errors, photo failure separate retry/skip, offline draft not presented as saved to server, duplicate save idempotent; delete requires consequence preview, pet-linked old posts handled through disclosed policy. **Success:** two profiles owned by same account, each editable and only authorized data visible.

### UF-05 — Create and publish post (PR-05, PR-04, PR-20)

**Actor/trigger:** Asha shares a daily activity. **Path:** SC-09 Create → SC-10 select optional pet, caption, supported media with an optional image description, review audience and location note, Publish → SC-11 then SC-09. **Alternate paths:** media permission denied allows text; upload validation error explains supported type/size; network failure retains safe draft, cancel removes temporary uploads; duplicate retry does not duplicate post; blocked/moderated material receives status and route to policy/appeal. **Success:** confirmed post appears once for eligible audience with no precise location metadata. Edit/delete permission in SC-11 overflow restricted to author/moderator.

![Figure UX-14. Pets, composer, post and activity](visuals/rendered/ux-wire-posting.svg)

*Figure UX-14. SC-06, SC-10, SC-11/12 and SC-24. The audience is stated before publishing, and a failed reply keeps its text.*

### UF-06 — Browse local social feed and interact (PR-04, PR-06, PR-15, PR-20)

**Actor/trigger:** Dev opens Home for current local conversations. **Path:** SC-09 → SC-11 → SC-12 comment, react or follow from SC-16, return to list; relevant interactions appear in SC-24 and settings SC-40. **Alternate paths:** empty local feed first-post prompt, offline safe cache with last update, failed comment retains draft, removed post unavailable, blocked accounts excluded, follow/reaction repeat idempotent. **Success:** one genuine social response or viewed relevant post; notification deep-link checks permission. No direct messages in MVP.

![Figure UX-05. Feed and social interaction](visuals/rendered/ux-social-flow.svg)

*Figure UX-05. Publishing, viewing, interacting and reporting converge on authorization-checked detail surfaces.*

### UF-07 — Discover nearby people and pets (PR-07, PR-09, PR-14, PR-17, PR-20)

**Actor/trigger:** Asha wants nearby dog parents. **Path:** SC-13 choose People/Pets, broad area and category; SC-15 refine text/species; permitted results → SC-16 or SC-17, optional follow. **Alternate paths:** visibility off still permits browsing opted-in profiles in selected broad area; low-density results suppressed or empty; never show nearby exact distance or location change; blocked/reported content availability rechecked; manual area without OS permission. **Success:** relevant broad-area result viewed or useful empty state with safe next action.

### UF-08 — Location permissions granted, denied and revoked (PR-09)

**Actor/trigger:** Asha visits Nearby or changes location. **Path:** SC-07 explain separate browsing area and presence → choose manual area or device-assisted coarse location → system permission if needed → preview broad label → Save; separately switch discovery on in SC-07 or later in SC-08, only after the visibility explanation. The member appears after 7 days in the same area, and the screen says so. Browsing another area never moves the visible area. **Alternate paths:** denial → manual area or skip; OS revocation → disable location acquisition, hide discovery on reconciliation, replace location-derived selection with neutral/manual choice if invalid. Manual area does not itself re-enable visibility. User may hide profile in SC-08 at any time. Offline confirmation is uncertain until server acknowledgment. **Success:** browsing available with chosen area; presence visible only under currently valid consent and safe density rule.

![Figure UX-06. Location decision and revocation](visuals/rendered/ux-location-decision.svg)

*Figure UX-06. Permission and opt-in are distinct decisions. Device consent never automatically publishes a location.*

### UF-09 — Map/list discovery (PR-08, PR-07, PR-09, PR-14)

**Actor/trigger:** user starts in SC-13. **Path:** choose filters and broad area (SC-15), toggle SC-14 then inspect aggregate community area or authorized public business marker; open equivalent result list/detail. **Alternate paths:** map tiles error → list; low-density aggregate unavailable → no hidden counts or exact markers; unsupported location or offline → manual selection and safe retry; zoom cannot reveal individuals; filters persist switching views; no map-based feeder sites. **Success:** both presentations yield the same eligible results without increasing location disclosure.

### UF-10 — Nearby shops, veterinarians and caretakers (PR-10, PR-11, PR-12, PR-14, PR-08)

**Actor/trigger:** Dev searches for a veterinarian. **Path:** SC-13 choose provider category → SC-15 service/area filter → SC-18 read public category, service list, review/verification status, hours and contact → explicit external contact user action. **Alternate paths:** no listings explains local coverage unknown; stale or unverified listing labelled according to approved rules; suspended unavailable; offline displays stale label if cached and safe; direct link cannot publish private contact; no confirmed appointment/medical advice/payment. **Success:** informed contact intent, not a verified fulfilled service.

### UF-11 — Professional/business onboarding (PR-02, PR-10, PR-11, PR-12, PR-19)

**Actors/trigger:** Meera (shop), Ritu (vet), Noor (caretaker) choose respective primary role. **Path:** SC-03 → SC-19, SC-20 or SC-21 role-specific form → private credential submission where applicable → SC-22 status/preview → staff SC-37 reviews → publish eligible listing → SC-18. Public address attestation separated from service area; documents stay private. **Alternate paths:** saving incomplete draft is allowed; file/type/upload errors recover; pending listing won't claim verification, rejected request shows reason/resubmit; credentials expire → review state; suspension → reason and appeal route, edit permission restricted. **Success:** permitted, accurate listing is published with scoped verification status; listing owner can unpublish.

![Figure UX-07. Shared entry and role-specific branching](visuals/rendered/ux-role-flow.svg)

*Figure UX-07. Account identity and privacy controls are shared across all four routes. Listing review is separate from account activation.*

### UF-12 — Feeder discovery and opt-in (PR-13, PR-07, PR-09)

**Actor/trigger:** Kiran voluntarily chooses feeder visibility. **Path:** SC-25 → SC-23 read purpose/risk, confirm broad label and consent → SC-08 status; consenting eligible users discover a coarse feeder-category profile from SC-13/SC-15 → SC-16. **Alternate paths:** opt-out by default, community density below threshold means no display, disabled feature hides entry, revoked consent removes visibility on reconciliation, abusive search throttled, no schedules/sites displayed. **Success:** intentionally opted-in eligible member appears only as a broad-area profile, fully revocable. Welfare review gates launch.

### UF-13 — Founding-member eligibility (PR-16, PR-19)

**Actor/trigger:** any adult pet parent in the launch cluster with completed onboarding and at least one pet, while the founding offer is active, including earlier beta members. **Path:** SC-26 shows the terms, the member accepts, then the screen queries server allocation result under configured 50/500 cap → granted, pending, ineligible or cap exhausted explanation; SC-28 displays recorded entitlement and version. **Alternate paths:** concurrent final registrations decided atomically server-side; duplicate account/onboarding cannot earn multiple grants; incomplete onboarding not allocated; verification failure/pending remains pending; deletion has no automatic reissue; restore/overrides only via approved policy and audited SC-38. **Success:** one immutable recorded outcome, benefit scope displayed as defined, no unapproved lifetime claim.

### UF-14 — Subscription selection and entitlement management (PR-16, PR-19)

**Actor/trigger:** Dev inspects membership from SC-25. **Path:** SC-26 current outcome → SC-27 approved benefit and price comparison → explicit confirmation through approved billing channel when enabled → SC-28 server-confirmed entitlements/cancellation/renewal. **Alternate paths:** feature flag off shows free core and no checkout; pending purchase or failed renewal shows status/retry; duplicate callbacks do not double grant; founder benefit remains separately recorded; downgrade retains free social/safety controls; subscription changes show effective date. **Success:** accurate terms and entitlement status, no charge or premium promise before approval.

![Figure UX-08. Trust and membership wireframes](visuals/rendered/ux-wire-safety.svg)

*Figure UX-08. SC-08, SC-26, SC-29 and SC-33: visibility control, founding status, report and account deletion. Benefits shown are placeholders.*

### UF-15 — Report and block a user (PR-17, PR-18)

**Actor/trigger:** Asha encounters unwanted content. **Path:** SC-11/12/16 overflow → SC-29 choose reason/details, confirm → reference and status; optionally SC-30 confirm block → SC-31 manage blocked accounts. **Alternate paths:** network errors retain minimal report draft locally as permitted; don't say blocked until confirmed; duplicate reports de-duplicated; unavailable target can still use safe known ID route where permitted; no reporter identity exposure; immediate-threat guidance links appropriate external support without implying platform emergency response. **Success:** authorized report enters queue, block restricts visibility and contact according to policy, target cannot infer reporter.

### UF-16 — Account deletion (PR-01, PR-21, PR-16)

**Actor/trigger:** user wants to leave. **Path:** SC-25 → SC-32 → SC-33 show effects on profile/pets/posts, subscriptions, applicable retained safety/legal records and data request options → secure re-auth → explicit request → status and sign-out. **Alternate paths:** cancel before confirmation; failed re-auth no deletion; active paid plan explains any external cancellation channel, no forced payment; failed request can be checked/retried idempotently; legal-hold exceptions disclosed in policy; signing in again within 14 days offers to cancel deletion and restores the account with nearby visibility off; after 14 days it cannot be recovered. People without the app use the web deletion page. **Success:** deletion initiation confirmation, revoked session and removal from public discovery; completion reported after approved purge/retention process. Deletion and safety remain available to free/paid accounts.

![Figure UX-15. Account deletion timeline](visuals/rendered/account-deletion.svg)

*Figure UX-15. What the member is told: hidden within a minute, 14 days to change their mind, erased by day 44. Backups expire within 90 days.*

### UF-17 — Administrative moderation (PR-18, PR-19, PR-17, PR-20)

**Actor/trigger:** Arjun receives queue item. **Path:** SC-34 RBAC sign-in → SC-35 triage → SC-36 inspect permitted evidence and policy, select action/reason → confirmation & audit record → authorized status notification/appeal workflow → SC-38 audit and SC-39 aggregate metrics. **Alternate paths:** no pending queue, case stale/conflict requires refresh, sensitive evidence denied without role, serious risk escalate per incident policy, appeals handled independently where feasible, failed mutation not shown as completed. **Success:** documented consistent decision and public restrictions applied; reporter identity protected; aggregate review metrics update without leaking underlying content.

![Figure UX-09. Moderation review and escalation](visuals/rendered/ux-moderation.svg)

*Figure UX-09. Reports reach a restricted case review; resolution and escalation produce audited outcomes. Blocking is independently available.*

![Figure UX-10. Listing, feeder and plan screens](visuals/rendered/ux-wire-providers.svg)

*Figure UX-10. SC-20, SC-18, SC-23 and SC-27: vet listing form, provider details, feeder opt-in and plans. The last two are designed but off at launch.*

![Figure UX-11. Desktop moderation workbench](visuals/rendered/ux-wire-admin.svg)

*Figure UX-11. SC-35/36, queue and case action with minimal synthetic evidence.*

## 6. Journey maps and cross-surface interaction

![Figure UX-12. Pet-parent journey map](visuals/rendered/ux-journey.svg)

*Figure UX-12. New resident experience from motivation to return. Pain points are hypotheses; qualitative validation is required.*

| Journey | Motivating situation | Trust point / emotion to test | Key task outcome | Possible follow-up |
|---|---|---|---|---|
| First-time Asha | New puppy and neighbors unknown | Privacy concern at opt-in | Local feed opened or broad area selected | Give useful prompt, optional follow |
| Returning Dev | Quick local question | Uncertain results, stale provider | Find current listing or safe empty state | Direct contact, optional feedback research |
| Meera/Ritu/Noor | Need discoverability | Worried about credentials/addresses | Preview and submit permitted listing | Status, update or unpublish |
| Kiran | Needs local welfare support | Exposure or animal harm concern | Understand opt-in and hide control | Independent review before release |
| Arjun | Reported harmful post | Evidence ambiguity, action risk | Audited action and/or escalation | Appeal queue, operational metrics |

Experience acceptance testing uses scenarios from all UF-01–17, covering fresh accounts, returning and incomplete accounts, multiple pets, profile privacy off, permission grant/denial/revocation, sparse neighborhoods, blocks, expired sessions, duplicate actions, credentials pending/rejected, founder cap races, billing disabled, and moderation conflict. Use synthetic data for testing, and do not run a real pilot without founder authorization.

## 7. Open questions and provisional decisions

| Question | Provisional choice for concept | Validation / owner |
|---|---|---|
| Launch location, community scope, distance bands? | Broad fictional community area in designs. Density/precision policy provisional | Founder + research; real neighborhood study and abuse review |
| Name, imagery, localization? | Warm paper-green design, neutral illustrative imagery, English copy ready for localization | Founder/design review, language tests and brand clearance |
| Mandatory first pet / minimum onboarding? | Optional pet creation in concept, required field policy provisional | Product + founder before cap activation |
| Role correction or additional roles? | Single primary role with support-assisted correction; further capabilities future | Product; provider interviews and policy approval |
| Social audience, follow mode, post formats? | Authorized local audience; follow/react/comment; text and optional permitted media | Product, safety and discovery tests before launch |
| Location consent expiry, thresholds? | Coarse preview, off-by-default, low-density suppression, manual selection independent | Security and privacy validation, legal review |
| Feeder category and visibility? | Separate opt-in capability with only broad role display | Founder, welfare partners and safety review |
| Verification criteria, review SLA and appeals? | Private submission, server status, auditable review without numerical promises | Trust operations and professional review |
| Founding cap, benefits, terms, pricing, restoration? | Policy-gated, configurable 50/500, separate grants from payments | Founder and legal/finance approval |
| Accessibility proof? | WCAG AA target with real devices and screen readers | UX and engineering validation |

## 8. Assets and handoff

Editable diagram sources (Mermaid and Python) are in [visuals/source/](visuals/source/), rendered SVG and PNG assets in [visuals/rendered/](visuals/rendered/) and wireframes (SVG and PNG) in [wireframes/](wireframes/). The SVGs contain vector components and text and can be edited with any SVG-aware design tool. They are conceptual, with schematic media placeholders representing pet photos. UX screen and behavior requirements in this file govern over illustration details. See [UX trace mapping](governance/ux-trace.csv) for screen/module/flow associations and [delivery plan](08-delivery-and-validation-plan.md) for epic and acceptance coverage.

**Methodology and limitations:** BMAD installed UX designer's experience spine, visual token discipline, shared component/state patterns, trigger map and ux-system/ux-epic templates informed this combined deliverable. The headless path was adapted to the requested single canonical UX document and local SVG outputs. The standard facilitator runtime requires unavailable uv/project scripts; interactive aesthetic elicitation was explicitly waived. All design values remain provisional. Accessibility targets refer to [WCAG 2.2](https://www.w3.org/TR/WCAG22/) as guidance; no accessibility certification or live usability test is claimed.
