# System and software requirements specification

**Pawsitivity · Version 1.0 · 26 December 2026 · Status: provisional design for founder review**

## Executive summary

This unified SRD/SRS describes externally testable system obligations supporting the pet-parent-first community and contact directory in the current founder directive. Release planning remains conditional on real local adoption and safety evidence. The old marketplace hypothesis and prototype description are research context. The following is a specification for evaluation, with no application implementation or approved architecture.

Requirements are written in the spirit of ISO/IEC/IEEE 29148: clear subject, behavior, conditions, atomic outcome, identifier, traceability and verification. This is not a formal conformance declaration. Each requirement carries a release tag that matches the [PRD §5](02-product-requirements-document.md#5-prioritization): **M1** closed social beta; **M2** directory and founding offer; **M2 gated** feeder discovery, off until gate G4 passes; **M3** paid benefits; **Later** deferred. M1 and M2 together form the MVP. A milestone gate tests only the requirements tagged for it or earlier. The M1 beta invites pet parents only: the other three profile types can be chosen and saved as private drafts, marked "Listings open later". Normative statements describe the proposed behavior if approved. Numeric limits are provisional and shall be ratified before implementation.

## 1. Scope and actors

- Boundary: mobile-first member interface, administrative interface, protected application services, data stores, and integration adapters. Google authentication, mapping/tiles and eventually payment and push services are external integrations. The system is not a care provider, clinical adviser, emergency responder, booking broker, financial marketplace or breeding exchange.
- **Area** is one named neighborhood. **Cluster** is the group of adjoining areas where the product launches. A cluster name says far less about a home than an area name.
- Member is one person with immutable external identity, one primary role, potentially multiple pets and one optional feeder attribute. Provider roles may draft a contact listing. Additional role capabilities are later.
- Anonymous actors can reach sign-in and published legal/support pages; community discovery requires sign-in. A Google sign-in verifies control of an identity and does not verify veterinary qualifications or personhood.
- Administrative actors have distinct privileges for trust review, verification, entitlement correction and support. Infrastructure operators access only operational functions or audited break-glass procedures.
- Data subjects include users and individuals incidentally depicted in media. The proposed initial cohort is adults only pending legally reviewed age/consent design. Do not infer age from Google sign-in.
- Product dependencies: selected launch cluster, seed community, accessible onboarding and media, reviewed consent, provider verification staffing, policy and retention schedule, actual Google configuration, map agreement, incident readiness, founder allocation and benefit definition.

![System context](visuals/rendered/system-context.svg)

*Figure 3.1. System boundary, actors and external dependencies. Dashed items are off at launch.*

## 2. Functional requirements and tests

Every system ID maps by prefix to a corresponding product requirement, PR-01 through PR-21. AT identifiers identify its acceptance test. Given/When/Then are behavioral black-box tests. Validate API responses and persisted state where the specified result requires it. No live billing exists before M3 is approved.


### 2.1 Authentication and accounts — PR-01


- **SR-01.01** · M1. The system shall verify the Google identity assertion issuer, audience, expiry and signature before creating a session.
  - **AT-01.01** — Given a valid assertion for the configured application, when a sign-in is completed, then the system issues a session linked to the Google subject.

- **SR-01.02** · M1. The system shall key each account to one unique immutable external identity (issuer, subject).
  - **AT-01.02** — Given an existing subject signs in with a changed email, when sign-in succeeds, then the existing account is returned with its existing onboarding state.

- **SR-01.03** · M1. The system shall reject invalid or replayed authentication callbacks without creating an account.
  - **AT-01.03** — Given an expired or replayed callback, when it is submitted, then no session or account is created.

- **SR-01.04** · M1. The system shall invalidate refresh credentials on sign-out and prevent subsequent authenticated calls using them.
  - **AT-01.04** — Given an active signed-in session, when the owner signs out, then refresh and authenticated access are refused after the revocation window.

- **SR-01.05** · M1. The system shall resume incomplete onboarding after a subsequent verified sign-in.
  - **AT-01.05** — Given a user exited during pet profile setup, when they sign in again, then the unfinished onboarding step is presented.

- **SR-01.06** · M1. The system shall reject sign-in to a suspended account except for access to appeals and applicable data rights.
  - **AT-01.06** — Given a suspended account, when the owner signs in, then the restriction and permitted appeal/data actions are shown.

- **SR-01.07** · M1. The system shall require an 18-or-over declaration before activating an account.
  - **AT-01.07** — Given the 18-or-over box is not ticked, when the person tries to continue, then sign-in does not start and no account or profile data is created.

- **SR-01.08** · M1. The system shall record acceptance of the current terms and privacy notice version before the account can publish content.
  - **AT-01.08** — Given the terms version has changed, when a member tries to publish, then publishing waits until the new version is accepted and recorded.

### 2.2 Roles and profiles — PR-02


- **SR-02.01** · M1. The system shall require one primary role selected from Pet Parent, Pet Shop, Veterinarian and Pet Caretaker before onboarding is complete.
  - **AT-02.01** — Given a verified new account, when it tries to finish onboarding without a supported role, then completion is rejected with the role validation error.

- **SR-02.02** · M1. The system shall persist completion status for the onboarding requirements of the selected role.
  - **AT-02.02** — Given a caretaker with missing required service fields, when completion is requested, then incomplete status is retained and missing fields are identified.

- **SR-02.03** · M1. The system shall authorize profile updates only for the owner or explicitly authorized administrator.
  - **AT-02.03** — Given a signed-in account and another user's profile ID, when an update is attempted, then the foreign profile remains unchanged.

- **SR-02.04** · M1. The system shall separate selected identity role from approved public listing status.
  - **AT-02.04** — Given a veterinary role whose review is pending, when the profile is accessed by another user, then professional listing is absent from public discovery.

- **SR-02.05** · M1. The system shall allow an owner to edit display name, avatar and profile description within validation limits.
  - **AT-02.05** — Given an owner submits a permitted edit, when the update succeeds, then the updated public fields appear and no identity keys are changed.

- **SR-02.06** · Later. The system shall support additional role capabilities for an existing account through explicit, reviewed role additions.
  - **AT-02.06** — Given a pet parent requests veterinarian capability, when verification remains incomplete, then the new capability cannot publish a listing and the existing identity is retained.

- **SR-02.07** · M1. The system shall allow staff to correct a member's primary role on request without detaching pets or publishing a listing.
  - **AT-02.07** — Given a member chose the wrong role, when support applies a reasoned correction, then the role changes, pets and posts stay, and the change is audited.

### 2.3 Multiple pet profiles — PR-03


- **SR-03.01** · M1. The system shall permit a Pet Parent account to create multiple distinct pet profiles.
  - **AT-03.01** — Given an owner already has one active pet, when they save another with valid name and species, then two separately addressable pets appear under the owner.

- **SR-03.02** · M1. The system shall require a pet display name and supported species before persisting a profile.
  - **AT-03.02** — Given a new pet form with missing species, when save is requested, then no pet is created and required fields are indicated.

- **SR-03.03** · M1. The system shall allow pet owners to optionally record breed, age range, sex, photo and short description.
  - **AT-03.03** — Given a valid pet profile, when optional fields are omitted, then save succeeds without inferred values.

- **SR-03.04** · M1. The system shall authorize pet edit and deletion only to the pet's owner or authorized moderator action.
  - **AT-03.04** — Given a pet owned by A, when B attempts to edit it, then the edit is denied and the pet remains unchanged.

- **SR-03.05** · M1. The system shall, on pet deletion, remove the discovery card and preserve prior posts without the deleted pet association.
  - **AT-03.05** — Given a pet linked to a visible post, when the owner deletes the pet, then the pet disappears from discovery and posts remain with neutral attribution to the parent unless individually deleted.

- **SR-03.06** · M1. The system shall make a pet's discovery eligibility conditional on the parent's active consent and the pet's visibility preference.
  - **AT-03.06** — Given a pet's parent turns discovery off, when a nearby query runs, then that pet is absent.

- **SR-03.07** · M1. The system shall allow an owner to archive and restore a pet.
  - **AT-03.07** — Given a pet with old posts, when the owner archives it, then it leaves discovery and the post picker, old posts keep its name, and restoring returns it as hidden.

- **SR-03.08** · M1. The system shall hide a pet's breed from people who do not follow the owner unless the owner chooses to show it.
  - **AT-03.08** — Given an owner has not changed the setting, when a non-follower opens the pet card, then species and name appear and breed does not.

### 2.4 Social feed — PR-04


- **SR-04.01** · M1. The system shall return a bounded, cursor-paginated feed of eligible posts in the launch cluster, optionally narrowed to one area, ordered by publication time and stable tie-breaker.
  - **AT-04.01** — Given more than one page of eligible content, when the viewer requests successive pages, then no unchanged item appears twice and the order is deterministic.

- **SR-04.02** · M1. The system shall exclude blocked relationships, removed content, private content and suspended authors from all feed responses.
  - **AT-04.02** — Given an otherwise eligible blocked author, when the viewer refreshes the feed, then none of that author's posts are returned.

- **SR-04.03** · M1. The system shall return a distinct no-content result when no eligible local posts exist.
  - **AT-04.03** — Given an area with no eligible posts, when the feed is opened, then the client can show a create-post or choose-area action.

- **SR-04.04** · M1. The system shall preserve the user's selected area when GPS permission is subsequently denied.
  - **AT-04.04** — Given a user has chosen a public area manually, when OS permission is denied, then the feed remains usable for the selected area.

- **SR-04.05** · M1. The system shall apply access rules again when reading a post via direct link.
  - **AT-04.05** — Given a cached shared post becomes hidden, when the link is opened, then the restricted content and identifying media are not returned.

- **SR-04.06** · M1. The system shall offer a Following view limited to eligible posts from accounts the viewer follows.
  - **AT-04.06** — Given a viewer follows A but not B, when the Following view loads, then eligible posts by A appear and posts by B do not.

- **SR-04.07** · M1. The system shall label a post with the cluster name instead of the area name unless the author has nearby visibility on and the area meets the publication threshold.
  - **AT-04.07** — Given an author turns visibility off, when other members load the author's posts and profile after the SLA, then only the cluster name appears and the posts no longer match an area filter.

- **SR-04.08** · M1. The system shall show the cluster feed to a member who has not chosen an area.
  - **AT-04.08** — Given a member skipped the area step, when Home opens, then cluster posts load, posting works under the cluster name, and Nearby asks for an area.

- **SR-04.09** · M1. The system shall show other members only the day of a post or comment, not the time.
  - **AT-04.09** — Given a post was published at 07:12 today, when another member views it, then it reads "today" and no response field holds the exact time.

### 2.5 Posts and media — PR-05


- **SR-05.01** · M1. The system shall create posts attributed to the author, with text, approved images and an optional association to one owned pet.
  - **AT-05.01** — Given a signed-in author submits text and a valid owned pet tag, when publish succeeds, then one post is attributable to that author and contains the permitted tag.

- **SR-05.02** · M1. The system shall reject foreign pet tags at publication.
  - **AT-05.02** — Given author A submits a tag for B's pet ID, when publish is requested, then the request is rejected.

- **SR-05.03** · M1. The system shall enforce provisional image type and size limits before making media accessible.
  - **AT-05.03** — Given an oversized or unsupported upload, when the post is submitted, then media remains private and the error identifies the accepted limits.

- **SR-05.04** · M1. The system shall strip location metadata and generate safe display derivatives before making uploaded images public.
  - **AT-05.04** — Given a valid image carries GPS EXIF, when processing completes, then only a sanitized derivative is available to viewers.

- **SR-05.05** · M1. The system shall deduplicate post creation retries using an actor-scoped idempotency key.
  - **AT-05.05** — Given the first publish succeeds but the response is lost, when the same key and payload are retried, then the original post is returned without creating another.

- **SR-05.06** · M1. The system shall allow the post author to edit permitted text and pet association.
  - **AT-05.06** — Given a published post owned by the editor, when a valid edit is submitted, then the revised content replaces the earlier public fields.

- **SR-05.07** · M1. The system shall remove a deleted post from feed, search and direct access within the visibility SLA.
  - **AT-05.07** — Given an author deletes their post, when a different viewer requests the post after the SLA, then the post is inaccessible.

- **SR-05.08** · M1. The system shall reject publish requests for a media object that has not passed validation.
  - **AT-05.08** — Given a post references quarantined media, when the client publishes, then no publicly accessible post containing that file is created.

- **SR-05.09** · M1. The system shall allow the author to add a text description to each image.
  - **AT-05.09** — Given an author enters an image description, when another member views the post with a screen reader, then the description is exposed as the image's text alternative.

- **SR-05.10** · M1. The system shall limit the rate at which one account can publish posts and comments.
  - **AT-05.10** — Given an account has reached its publishing limit, when it submits another post, then the request is refused with the time it can retry.

- **SR-05.11** · M1. The system shall tell the author, before the first post, who will see it and that posting is separate from nearby visibility.
  - **AT-05.11** — Given a member with visibility off writes a first post, when they tap Publish, then they must confirm that name, chosen pet and cluster will be visible, and the confirmation is recorded.

### 2.6 Social interactions — PR-06


- **SR-06.01** · M1. The system shall represent each like as a unique user-post relationship.
  - **AT-06.01** — Given a viewer already liked a post, when a duplicate like request is retried, then one like exists and the count is unchanged.

- **SR-06.02** · M1. The system shall allow the liker to remove their own like.
  - **AT-06.02** — Given a viewer has liked a post, when unlike succeeds, then their like is removed and the aggregate reflects it.

- **SR-06.03** · M1. The system shall allow eligible signed-in users to add comments to visible posts within content limits.
  - **AT-06.03** — Given an eligible user writes a valid comment, when submission succeeds, then one comment appears with attributable author and timestamp.

- **SR-06.04** · M1. The system shall allow a comment author to delete their own comment.
  - **AT-06.04** — Given a comment exists, when its author deletes it, then the comment body is not available in subsequent reads.

- **SR-06.05** · M1. The system shall allow users to follow and unfollow other eligible profiles without creating a messaging channel.
  - **AT-06.05** — Given a discoverable profile B is eligible for A, when A follows and then unfollows B, then the relationship is created then removed without an outstanding DM capability.

- **SR-06.06** · M1. The system shall refuse interactions in either direction when an active block relationship exists.
  - **AT-06.06** — Given A blocks B, when B attempts to like, comment or follow A, then the operation is rejected.

- **SR-06.07** · M1. The system shall allow a member to approve followers and to limit comments to followers.
  - **AT-06.07** — Given a member requires approval, when a new account follows or comments, then the follow waits for approval and the comment is refused.

### 2.7 Nearby discovery — PR-07


- **SR-07.01** · M1. The system shall return eligible pet-parent and pet cards within the selected area, and within its listed neighbors only when the viewer chooses to widen the search.
  - **AT-07.01** — Given a user selects a supported locality, when a discovery query runs, then only eligible cards in that area are returned; when the viewer widens the search, cards from listed neighboring areas are added.

- **SR-07.02** · M1. The system shall omit precise individual coordinates and exact individual distances from response fields.
  - **AT-07.02** — Given a nearby response contains parent or feeder cards, when the response is serialized, then only coarse area descriptors are present.

- **SR-07.03** · M1. The system shall exclude users without discovery consent from people and pet discovery.
  - **AT-07.03** — Given a parent has consent disabled, when another user searches their locality, then the parent and their pets are absent.

- **SR-07.04** · M1. The system shall suppress personal discovery in a coarse bucket below the provisional minimum eligible population threshold.
  - **AT-07.04** — Given an area contains four eligible distinct people and threshold is five, when a nearby query runs, then no individual cards or count from that bucket are revealed.

- **SR-07.05** · M1. The system shall cap locality changes and discovery pagination using abuse-prevention limits.
  - **AT-07.05** — Given an account repeatedly shifts areas beyond its limit, when a new discovery request is made, then the service denies the request with retry guidance.

- **SR-07.06** · M1. The system shall recalculate eligibility at response time after visibility or block changes.
  - **AT-07.06** — Given a discovered member disables visibility, when a new nearby request runs after the SLA, then that member is excluded.

- **SR-07.07** · M1. The system shall order personal discovery results without using distance or any position finer than the named area.
  - **AT-07.07** — Given two eligible members in the same area, when either changes device position inside that area, then result order and content are unchanged.

- **SR-07.08** · M1. The system shall show, and count towards the publication threshold, only accounts that have kept the same visible area for at least 7 days.
  - **AT-07.08** — Given an area has four established members and three accounts that moved into it today, when a query runs, then the three are not shown, the area stays suppressed, and the three see when they will appear.

### 2.8 Map and list exploration — PR-08


- **SR-08.01** · M1. The system shall present personal discoveries as approved coarse locality overlays, never as individual home or feeder map pins.
  - **AT-08.01** — Given a user opens map mode, when personal records would be eligible, then only coarse locality geometry and eligible area-level display are provided.

- **SR-08.02** · M2. The system shall display exact business points only for approved public premises addresses.
  - **AT-08.02** — Given an independently approved shop has authorized public coordinates, when its marker is requested, then the approved premises point and business identity are returned.

- **SR-08.03** · M1. The system shall use the same visibility and category eligibility rules for map and list requests.
  - **AT-08.03** — Given a category filter and locality are set, when the view switches from list to map, then the same eligible entities are represented subject to aggregation.

- **SR-08.04** · M1. The system shall offer list mode when map tiles or map service are unavailable.
  - **AT-08.04** — Given the map provider times out, when discovery is opened, then the user can continue with the eligible list results.

- **SR-08.05** · M1. The system shall not expose counts or marker differences for suppressed personal buckets.
  - **AT-08.05** — Given a bucket becomes suppressed, when the map is refreshed, then no detail disclosing an isolated person is returned.

- **SR-08.06** · M1. The system shall show personal member counts only as bands and shall render suppressed and empty areas identically.
  - **AT-08.06** — Given areas with 12, 6, 3 and no visible members, when the map loads, then the first shows "10+", the second "5+", and the last two are indistinguishable.

### 2.9 Location and privacy controls — PR-09


- **SR-09.01** · M1. The system shall ask for OS location access only after a user initiates an area-related action and sees a purpose explanation.
  - **AT-09.01** — Given a first-time account has not requested discovery, when onboarding loads, then no OS location prompt occurs before the action and explanation.

- **SR-09.02** · M1. The system shall offer manual locality selection after permission denial.
  - **AT-09.02** — Given a device denies OS location, when nearby setup continues, then the locality picker is available without requiring GPS.

- **SR-09.03** · M1. The system shall derive the public coarse locality from one-time location use before sending the area identifier.
  - **AT-09.03** — Given a device grants one-time permission, when a location is selected, then no raw residential latitude or longitude is transmitted to application servers.

- **SR-09.04** · M1. The system shall default account and pet visibility off until the owner explicitly consents to nearby disclosure.
  - **AT-09.04** — Given a newly completed account, when another person searches, then no personal discovery card is returned.

- **SR-09.05** · M1. The system shall record content version, purpose, scope and timestamp for each location visibility consent change.
  - **AT-09.05** — Given a user grants or withdraws discoverability, when the preference update commits, then a consent event exists with the new state.

- **SR-09.06** · M1. The system shall, on detected OS revocation, turn off GPS-derived personal visibility until the member reconfirms the area, and treat a reconfirmed area as manual from then on.
  - **AT-09.06** — Given a discoverable account previously used GPS and the foreground app detects revocation, when the app reconnects, then discovery stays off until the owner reconfirms with one tap; after that, a later permission change or a lapsed one-time permission does not hide them again.

- **SR-09.07** · M1. The system shall permit immediate server-side withdrawal through settings even when the OS grant remains.
  - **AT-09.07** — Given a discoverable account, when the user disables nearby visibility online, then new responses exclude the account and retain the manual browsing area.

- **SR-09.08** · M1. The system shall expire personal discovery consent after the proposed renewal interval without reconfirmation.
  - **AT-09.08** — Given a visibility grant is older than 90 days, when discovery is evaluated, then the account is excluded pending reconfirmation.

- **SR-09.09** · M1. The system shall keep the area a member browses separate from the area under which they are visible.
  - **AT-09.09** — Given a visible member browses another area, when neighbors search either area, then the member appears only under the visible area; changing the visible area needs a new confirmation and restarts the 7-day wait.

### 2.10 Pet shop listings — PR-10


- **SR-10.01** · M2. The system shall allow a Pet Shop account to draft a listing containing business name, service/product categories, locality and an authorized contact method.
  - **AT-10.01** — Given a shop owner submits valid required fields, when the draft saves, then the listing belongs to that account and stays unpublished.

- **SR-10.02** · M2. The system shall require approved business identity and premises authorization before an exact point becomes public.
  - **AT-10.02** — Given a shop draft has unreviewed premises, when discovery is requested, then no exact point or public listing is returned.

- **SR-10.03** · M2. The system shall allow listing owners to update hours, service description and approved contact information.
  - **AT-10.03** — Given an approved owner submits changes, when the update commits, then review-required identity/address changes remain unpublished until reapproved.

- **SR-10.04** · M2. The system shall label shop availability and contact details as owner-provided and display freshness date.
  - **AT-10.04** — Given a user opens a published shop, when listing details render, then last-confirmed date and the absence of booking or inventory guarantees are available.

- **SR-10.05** · M2. The system shall allow a shop owner to unpublish the listing.
  - **AT-10.05** — Given a published listing, when the owner unpublishes it, then public list and map results exclude it within the SLA.

### 2.11 Veterinarian listings — PR-11


- **SR-11.01** · M2. The system shall require a veterinarian applicant to submit credential identity, registration reference and jurisdiction through a restricted verification channel.
  - **AT-11.01** — Given a vet role has no registration reference, when publication is requested, then publication is refused and the missing review prerequisites are shown.

- **SR-11.02** · M2. The system shall expose veterinarian listing only after an authorized human reviewer records a successful credential check.
  - **AT-11.02** — Given a credential review is pending or rejected, when a nearby veterinarian search runs, then the listing is excluded.

- **SR-11.03** · M2. The system shall show the veterinarian registration verification state and date without exposing private documents.
  - **AT-11.03** — Given a listing has an approved check, when a user opens its details, then public evidence summary is visible but identity scans are inaccessible.

- **SR-11.04** · M2. The system shall require an approved listing to publish declared services, locality and an authorized contact method.
  - **AT-11.04** — Given a vetted owner submits missing contact data, when publication is attempted, then the system rejects publication.

- **SR-11.05** · M2. The system shall suspend public listing when credential approval is withdrawn or expires.
  - **AT-11.05** — Given an approved vet check is marked expired, when a search is performed, then the listing is absent until renewed approval.

### 2.12 Caretaker listings — PR-12


- **SR-12.01** · M2. The system shall allow a caretaker to submit supported services, supported species, locality, contact and short service description.
  - **AT-12.01** — Given a caretaker completes valid required fields, when their draft saves, then the listing remains associated with the account.

- **SR-12.02** · M2. The system shall require an approved basic identity and contact review before public caretaker discovery.
  - **AT-12.02** — Given a caretaker has pending review, when discovery is requested, then their listing is excluded.

- **SR-12.03** · M2. The system shall display caretaker review scope and owner-provided limitations without claiming service safety or availability.
  - **AT-12.03** — Given an approved caretaker opens to a viewer, when details render, then the review type, date and non-guaranteed availability are distinguishable.

- **SR-12.04** · M2. The system shall suppress precise caretaker home addresses unless separately authorized as a public business premises.
  - **AT-12.04** — Given a home-based caretaker has no public premises approval, when the listing is returned, then only locality and authorized business contact are visible.

- **SR-12.05** · M2. The system shall allow a caretaker to pause or unpublish the listing.
  - **AT-12.05** — Given a caretaker stops offering services, when unpublish commits, then the listing is absent from discovery within the SLA.

### 2.13 Animal feeder discovery — PR-13


- **SR-13.01** · M2 gated. The system shall allow an eligible signed-in adult to opt into feeder visibility through a separate consent setting independent of primary role.
  - **AT-13.01** — Given an existing user chooses feeder visibility, when consent commits, then the feeder attribute is active without changing the role.

- **SR-13.02** · M2 gated. The system shall expose a feeder card only in approved coarse areas satisfying personal discovery eligibility and population safeguards.
  - **AT-13.02** — Given an opted-in feeder appears in a suppressed area, when a query runs, then the card remains absent.

- **SR-13.03** · M2 gated. The system shall exclude feeding sites, schedules, routes and personal contact details from feeder discovery payloads.
  - **AT-13.03** — Given a viewer requests a feeder card, when the response is serialized, then none of these fields is present.

- **SR-13.04** · M2 gated. The system shall allow a feeder to revoke the attribute without removing other account capabilities.
  - **AT-13.04** — Given an active feeder changes its setting to off, when the change commits, then feeder cards are excluded within the visibility SLA while the primary role is unchanged.

- **SR-13.05** · M2 gated. The system shall keep feeder opt-in and feeder results unavailable until an authorized administrator records gate approval.
  - **AT-13.05** — Given gate approval is not recorded, when any client requests feeder opt-in or feeder results, then the request is refused and no entry point is shown.

### 2.14 Search and filtering — PR-14


- **SR-14.01** · M1. The system shall search visible people and pets by bounded normalized public terms in the selected area.
  - **AT-14.01** — Given a viewer searches a visible pet's name, when the query executes, then only eligible matches are returned.

- **SR-14.02** · M1. The system shall filter discovery by people or pets and by supported pet species.
  - **AT-14.02** — Given a user filters to pets and cats, when the results load, then no dog or person card is returned.

- **SR-14.03** · M1. The system shall apply block, visibility, suspension and suppression rules before returning search matches or count information.
  - **AT-14.03** — Given a blocked author matches the search, when results are returned, then no identity or count contribution from that blocked author appears.

- **SR-14.04** · M1. The system shall return validation feedback for unsupported or excessively broad search queries.
  - **AT-14.04** — Given an oversized query is submitted, when search validates the input, then the system returns a bounded validation error.

- **SR-14.05** · M2. The system shall search and filter published listings by name, category and species served.
  - **AT-14.05** — Given a viewer filters to veterinarians, when results load, then only published vet listings appear.

### 2.15 Notifications — PR-15


- **SR-15.01** · M1. The system shall create in-app notifications for eligible comments, likes, follows and listing review outcomes.
  - **AT-15.01** — Given an eligible person comments on another owner's post, when the interaction commits, then the owner receives one corresponding permitted notification.

- **SR-15.02** · M1. The system shall exclude self-actions and blocked relationships from social notifications.
  - **AT-15.02** — Given an owner likes their own post or receives a blocked interaction, when events are processed, then no social notification is generated.

- **SR-15.03** · M1. The system shall allow the user to mark a notification read and preserve that state.
  - **AT-15.03** — Given an unread notification exists, when the owner marks it read, then a subsequent notification list shows it as read.

- **SR-15.04** · M1. The system shall authorize notification detail only to the intended recipient.
  - **AT-15.04** — Given A requests B's notification ID, when authorization runs, then no notification details are returned.

- **SR-15.05** · Later. The system shall send push notifications only for enabled preferences and valid device tokens.
  - **AT-15.05** — Given push is disabled for social activity, when a supported event occurs, then the service does not send that push.

- **SR-15.06** · M1. The system shall allow a member to mute each optional in-app notification category.
  - **AT-15.06** — Given a member mutes likes, when another member likes their post, then no like notification is created and safety notices still arrive.

### 2.16 Subscription and founding members — PR-16


- **SR-16.01** · M2. The system shall keep founding allocation disabled until an authorized launch configuration activates a cap of either 50 or 500.
  - **AT-16.01** — Given the cap has not been selected, when an eligible account finishes onboarding, then no founding award is granted.

- **SR-16.02** · M2. The system shall allocate one founding entitlement per eligible account, in database-committed order, when an account with completed onboarding accepts the founding terms while the offer is active.
  - **AT-16.02** — Given an active offer with a free slot and an eligible account with completed onboarding, when the account accepts the terms and the atomic allocation transaction commits, then the account holds one entitlement and the slot count advances once.

- **SR-16.03** · M2. The system shall enforce a unique allocation per account and per slot under concurrent completion attempts.
  - **AT-16.03** — Given the final slot is requested by two eligible accounts concurrently, when transactions resolve, then only one award consumes the final slot and the other receives cap-reached state.

- **SR-16.04** · M2. The system shall exclude incomplete, suspected duplicate or fraud-held accounts from eligibility until review resolves and qualifying completion occurs.
  - **AT-16.04** — Given an incomplete or fraud-held account requests allocation, when eligibility is checked, then no slot is consumed.

- **SR-16.05** · M2. The system shall persist the immutable founding entitlement grant version and allocation sequence with audit metadata.
  - **AT-16.05** — Given an award is granted, when the transaction commits, then the entitlement history records account reference, policy version, sequence and grant time.

- **SR-16.06** · M2. The system shall prevent automatic transfer or reallocation of a founding slot after account deletion or suspension.
  - **AT-16.06** — Given a founding recipient deletes their account, when deletion completes, then the recorded consumed slot remains consumed and no replacement grant is made.

- **SR-16.07** · M2. The system shall permit only logged, reasoned and independently authorized entitlement corrections without exceeding the original cap.
  - **AT-16.07** — Given an operator requests an override, when second approval is absent or the cap is exceeded, then no new award is made.

- **SR-16.08** · M2. The system shall derive feature access from the current approved entitlement policy and keep core social features free.
  - **AT-16.08** — Given a standard account and a founding account access the feed, when authorization is evaluated, then both can use approved free core features and no unapproved benefit is promised.

- **SR-16.09** · M3. The system shall apply a paid subscription change only after an authenticated, deduplicated provider event has been reconciled.
  - **AT-16.09** — Given a proposed paid renewal event is duplicated, when it is processed, then one effective paid-period change is recorded.

- **SR-16.10** · M3. The system shall make cancellation and end-of-period access explicit, preserving separately granted founding benefits.
  - **AT-16.10** — Given a paid subscriber cancels, when the paid period expires, then paid-only access changes according to terms and separate founding rights remain.

- **SR-16.11** · M2. The system shall return the original founding entitlement when an account is recovered within the recovery window.
  - **AT-16.11** — Given a founding member cancels deletion on day 10, when the account is recovered, then the same allocation number and terms version are active and the slot count is unchanged.

- **SR-16.12** · M2. The system shall allow an authorized administrator to pause new founding allocations without changing existing grants.
  - **AT-16.12** — Given 50 grants exist and allocation is paused, when an eligible account claims, then no grant is made, a paused message is shown and the 50 grants remain active.

- **SR-16.13** · M2. The system shall return the existing grant unchanged for repeated or simultaneous claims by one account.
  - **AT-16.13** — Given one account sends two claims at the same moment for the last place, when both finish, then both answers show the same grant number and one place is used.

- **SR-16.14** · M2. The system shall refuse a second founding grant to a Google identity that has already held one, including after final deletion.
  - **AT-16.14** — Given a founding member deleted their account and the 44 days have passed, when the same Google identity joins and claims, then no grant is made and the reason is shown.

- **SR-16.15** · M2. The system shall limit founding claims to adult Pet Parent accounts with at least one pet that belong to the launch cluster.
  - **AT-16.15** — Given a shop account, a parent with no pet, and a parent who has chosen no area in the launch cluster, when each claims, then each is refused with the missing condition and no place is used.

- **SR-16.16** · M2. The system shall allow the cap to be raised from 50 to 500 with two approvals and refuse any reduction.
  - **AT-16.16** — Given 50 grants exist under a cap of 50, when an approved raise is recorded, then claim 51 can succeed; when a reduction is requested, then it is refused.

### 2.17 Reporting and blocking — PR-17


- **SR-17.01** · M1. The system shall allow an eligible user to report a public profile, pet, post, comment or listing with reason and optional details.
  - **AT-17.01** — Given a viewer selects a reportable object, when they submit a valid report, then a private report ID is issued and the moderation queue receives the case.

- **SR-17.02** · M1. The system shall limit report content visibility to the reporter's acknowledgement and authorized reviewers.
  - **AT-17.02** — Given a reported subject requests the private report, when authorization runs, then reporter identity and evidence are not disclosed.

- **SR-17.03** · M1. The system shall create a directional block record that enforces mutual visibility and interaction restriction.
  - **AT-17.03** — Given A blocks B, when either party requests the other's content or interaction, then the system denies or omits it.

- **SR-17.04** · M1. The system shall allow the block creator to remove their block without automatically restoring follows.
  - **AT-17.04** — Given A unblocks B, when the change is committed, then the block is removed and prior follow relationships are not recreated.

- **SR-17.05** · M1. The system shall preserve evidence of report targets privately when content is subsequently deleted.
  - **AT-17.05** — Given a report was submitted before its target was deleted, when a moderator opens the case, then a restricted evidence snapshot is available subject to retention policy.

- **SR-17.06** · M1. The system shall acknowledge each grievance within 24 hours and show its resolution due date.
  - **AT-17.06** — Given a member submits a grievance, when 24 hours have passed, then the member has an acknowledgement with a case reference and a due date no later than 7 days after receipt.

- **SR-17.07** · M1. The system shall provide a report reason for a blocked person who has returned under another account.
  - **AT-17.07** — Given a member reports that someone they blocked is back, when the case opens, then both accounts are linked for review and the new account cannot contact the member meanwhile.

- **SR-17.08** · M1. The system shall accept a report about content or a person the reporter cannot open.
  - **AT-17.08** — Given B posted about A and then blocked A, when A reports from the "not available" screen or the web page with a name, link or screenshot, then a case opens and B is not told who reported.

### 2.18 Content moderation — PR-18


- **SR-18.01** · M1. The system shall route incoming reports to a moderation case with status, a class and deadline derived from the chosen reason, and submission time.
  - **AT-18.01** — Given a report is accepted, when the queue is queried, then one case references the report and an auditable status.

- **SR-18.02** · M1. The system shall permit authorized moderators to hide, restore or remove content within assigned privileges.
  - **AT-18.02** — Given a moderator hides a reported post, when the action commits, then public reads omit that post within the visibility SLA.

- **SR-18.03** · M1. The system shall record reason, actor, previous state, next state and timestamp for moderation actions.
  - **AT-18.03** — Given a reviewer changes a case or content status, when the transaction commits, then the audit event is durably stored.

- **SR-18.04** · M1. The system shall notify affected account holders of the action and appeal mechanism when disclosure is safe and lawful.
  - **AT-18.04** — Given a moderator removes an account's post, when the decision commits, then the owner receives a permitted decision notice.

- **SR-18.05** · M1. The system shall allow an affected user to submit an appeal referencing a moderation decision.
  - **AT-18.05** — Given a user has an appealable action, when a valid appeal is submitted, then a distinct appeal case enters review.

- **SR-18.06** · M1. The system shall prevent the original decision maker from resolving an appeal against their own decision.
  - **AT-18.06** — Given an appeal is opened by its original reviewer, when they try to resolve it, then the system refuses and routes it to the named second person.

- **SR-18.07** · M1. The system shall assign a category-specific deadline to legally timed cases, alert on-call staff at creation, and escalate at half the time if the case is unopened.
  - **AT-18.07** — Given a report alleges non-consensual intimate imagery, when the case is created, then it carries a 2-hour deadline, heads the queue and alerts the on-call moderator at once, and alerts the escalation contact after 1 hour if unopened.

- **SR-18.08** · M1. The system shall hide content automatically, pending review, when it is reported as intimate imagery, a child at risk, or showing where someone lives.
  - **AT-18.08** — Given a member in good standing reports a post as showing where someone lives, when the report is accepted, then the post is hidden within 60 seconds and a critical case opens.

- **SR-18.09** · M1. The system shall withdraw automatic hiding from accounts whose reports are repeatedly found false.
  - **AT-18.09** — Given an account has three such reports rejected in 90 days, when it reports again, then a case opens but nothing is hidden until a person decides; wrongly hidden content is reviewed within 24 hours.

### 2.19 Administration — PR-19


- **SR-19.01** · M1. The system shall enforce separate least-privilege administrative permissions for moderation, provider verification, entitlement operations, support and trust lead.
  - **AT-19.01** — Given a moderator attempts to grant founding status, when authorization runs, then the action is denied.

- **SR-19.02** · M1. The system shall require independently authenticated administrative sessions with MFA before privileged access.
  - **AT-19.02** — Given an operator has only their ordinary user session, when an admin route is requested, then privileged access is denied.

- **SR-19.03** · M2. The system shall allow authorized reviewers to record provider verification outcome, reason, evidence reference and expiration.
  - **AT-19.03** — Given a pending credential review, when an authorized reviewer approves it, then the recorded decision activates only eligible listing publication.

- **SR-19.04** · M1. The system shall record every staff read of credential evidence, case files, reporter identity and member records, and every change to protected records.
  - **AT-19.04** — Given a staff member opens a credential file, a case or a member record, when the access succeeds, then an audit event links actor, purpose and record, and a member lookup with no linked case raises an alert.

- **SR-19.05** · M1. The system shall support account suspension and reinstatement according to moderation state and review policy.
  - **AT-19.05** — Given an authorized admin suspends an account, when the transaction commits, then sessions and visibility are revoked within SLA and subsequent actions are recorded.

- **SR-19.06** · M1. The system shall expose operational queues for unresolved reports, approvals and entitlement exceptions without exposing unrelated private data.
  - **AT-19.06** — Given an authorized reviewer opens their queue, when the page loads, then only assigned or permitted case fields are present.

- **SR-19.07** · M1. The system shall refuse new registration by a Google identity whose account was closed for severe harm.
  - **AT-19.07** — Given an account was closed for severe harm, when the same Google identity signs up again, then no account is created and the appeal route is shown.

- **SR-19.08** · M1. The system shall allow authorized staff to add, rename, merge and retire areas without moving a member into a new visible area.
  - **AT-19.08** — Given two quiet areas are merged, when affected members next open the app, then they browse the merged area and are hidden until they confirm it.

- **SR-19.09** · M1. The system shall require a second named person for account closure, founding corrections, cap changes, gate G4 and emergency access review.
  - **AT-19.09** — Given one person proposes an account closure, when the same person tries to approve it, then the system refuses.

### 2.20 Analytics — PR-20


- **SR-20.01** · M1. The system shall record versioned activation, valid publication, eligible local discovery and qualifying local interaction events using pseudonymous subject references.
  - **AT-20.01** — Given an eligible product action succeeds, when the analytic event is recorded, then it contains agreed schema, event ID and necessary coarse cluster only.

- **SR-20.02** · M1. The system shall deduplicate retry-generated analytics events by stable event ID.
  - **AT-20.02** — Given an event is delivered twice, when the pipeline processes it, then aggregate counts include it once.

- **SR-20.03** · M1. The system shall exclude precise location, post bodies, credential files, personal contact information and authentication secrets from event payloads.
  - **AT-20.03** — Given an event includes a prohibited field, when schema validation runs, then the field is rejected or removed and a non-sensitive error is recorded.

- **SR-20.04** · M1. The system shall permit aggregation only for authorized internal analytics users.
  - **AT-20.04** — Given an ordinary community account requests metrics data, when authorization runs, then the request is denied.

- **SR-20.05** · M1. The system shall suppress shared analytics slices below the approved minimum group size.
  - **AT-20.05** — Given a report segment has fewer than the configured threshold, when the report is generated, then the small cell is hidden rather than exposed.

- **SR-20.06** · M1. The system shall stop optional analytics events for members who have not given or have withdrawn analytics consent.
  - **AT-20.06** — Given a member withdraws analytics consent, when they next use the app, then no optional event is sent and core features still work.

### 2.21 Account deletion and data management — PR-21


- **SR-21.01** · M1. The system shall allow authenticated account owners to request deletion after a clear consequence explanation and reauthentication.
  - **AT-21.01** — Given a signed-in owner confirms with a fresh verified session, when the deletion request completes, then a durable deletion case and status receipt are created.

- **SR-21.02** · M1. The system shall disable login-dependent public identity, content and discovery within the visibility SLA after deletion request commits.
  - **AT-21.02** — Given an active account requests deletion, when the SLA passes, then public profile, pets, posts and listings are unavailable.

- **SR-21.03** · M1. The system shall execute idempotent deletion across primary records, media and derived indexes according to the retention schedule.
  - **AT-21.03** — Given a deletion worker retries after partial completion, when the job resumes, then previously deleted data stays absent and remaining deletion steps complete.

- **SR-21.04** · M1. The system shall retain only purpose-limited records subject to approved legal, security or fraud exceptions with expiration and restricted access.
  - **AT-21.04** — Given the account deletion purges profile records, when a retained audit record remains necessary under an approved schedule, then the record is access-restricted and has expiration or documented hold.

- **SR-21.05** · M1. The system shall prevent a restored backup from republishing previously deleted or withdrawn user information.
  - **AT-21.05** — Given a backup predates a deletion or recent revocation, when it is restored for service, then deletion and visibility tombstones are reapplied before public traffic is enabled.

- **SR-21.06** · M1. The system shall provide a secure channel to request access, correction, erasure status and grievance resolution.
  - **AT-21.06** — Given an authenticated user submits a supported rights request, when the system acknowledges it, then a case reference and status become available.

- **SR-21.07** · M2. The system shall not automatically restore historic founding eligibility when an irreversible deletion is complete.
  - **AT-21.07** — Given a previously deleted founder authenticates after final deletion, when a new account is created if permitted, then the prior grant is not silently restored and consumed slot is not reset.

- **SR-21.08** · M1. The system shall allow the owner to cancel deletion during the 14-day recovery window.
  - **AT-21.08** — Given deletion was requested 10 days ago, when the owner signs in and cancels, then the account returns with nearby visibility off; on day 15 the same attempt is refused.

- **SR-21.09** · M1. The system shall accept account deletion requests through a public web page.
  - **AT-21.09** — Given a person no longer has the app installed, when they verify ownership on the web page and confirm, then the same deletion process starts and a reference is issued.

- **SR-21.10** · M1. The system shall copy every deletion, withdrawal, block, restriction, removal, founding grant, and any reversal of these to the safety journal in order.
  - **AT-21.10** — Given a member cancels deletion and another blocks someone, when an older backup is restored and the journal replayed, then the first is active, the block holds, and the founding counter is correct; an undelivered journal entry raises an alert within 5 minutes.

- **SR-21.11** · M1. The system shall keep any restriction on an account through deletion and recovery.
  - **AT-21.11** — Given a suspended member requests deletion and cancels on day 5, when the account returns, then it is still suspended.

## 3. Non-functional requirements and verification

All targets below are provisional planning budgets, not production guarantees. Load model for rehearsal: 500 enrolled founders plus later growth to 5,000 monthly active users, 500 daily active and 50 concurrently active sessions in one city cluster. These values are design scenarios, not market forecasts. Reassess after real usage; latency percentiles exclude user network time where labeled server-side.

| ID | Requirement and target | Rationale / verification |
|---|---|---|
| NFR-01 | p95 server response ≤500 ms for ordinary feed/list/search reads at 50 concurrent sessions over a representative 15-minute load, excluding maps and media transfer. | Interactive discovery. Load representative posts and locality distribution; capture p95 and errors. |
| NFR-02 | p95 common write latency ≤800 ms for text posts and interactions under the same load, excluding media processing. | Supports responsive interaction. Include retry and conflict cases. |
| NFR-03 | Visibility withdrawal, deletion, blocks, removal and suspension reflected in subsequent online public read authorization within 60 seconds of server commit. No stale access through direct references. | Safety gate. Run read paths in parallel during revoke and after deadline. Client copies previously seen cannot be recalled. |
| NFR-04 | p95 media derivative readiness ≤60 seconds for accepted images during 50 concurrent sessions, with progress/failure states and no preapproval public URL. Provisional maximum 10 MB/image, four images/post. | Limits operational abuse. Time staged uploads of representative formats including bad files. |
| NFR-05 | Target ≥99.5% monthly availability for sign-in continuation, feed, settings and discovery APIs; monitor dependency incidents separately and report user impact. | Pilot reliability with finite resources. Synthetic test every 5 minutes; calculate successful checks / scheduled checks. |
| NFR-06 | Restore to RPO ≤24 hours, RTO ≤8 hours for pilot. Include protected backups, restore and tombstone replay verification. | Cost-bounded initial recovery. Run prelaunch and quarterly restore exercises. |
| NFR-07 | All public/public-private APIs use encrypted transport; persistent protected records and backups encrypted with managed access controls. | Privacy. Configuration audit and traffic tests; refuse plaintext. |
| NFR-08 | Every authenticated read/write verifies object-level authorization, and administrative mutating actions additionally verify distinct role and least privilege. 100% of defined cross-actor negative tests pass before release. | Prevent IDOR/BOLA. Test every object type, blocked and suspended account. |
| NFR-09 | Initial throttle proposal: 30 discovery/search requests per account per minute, up to 5 locality changes/day, progressive risk-triggered throttling, bounded page of 20 records; calibrate against legitimate activity and evasion. | Abuse resilience. Exercise limits, retries, IP/device signal rotation without fingerprint profiling. |
| NFR-10 | WCAG 2.2 AA relevant mobile/web criteria target: text contrast ≥4.5:1 for standard text, alternative text for meaningful imagery, scalable text at 200%, accessible focus/order and alternatives to map gestures. Touch targets ≥44×44 logical pixels where feasible. | Accessible inclusion. Manual screen-reader, keyboard, reduced-motion, contrast and zoom test. Confirm platform-specific guidance after client selection. |
| NFR-11 | User-visible error responses include safe actionable messages, stable machine-readable codes and retry guidance where appropriate; no stack traces, credentials, coordinates or private evidence. | Failure comprehension and privacy. Inject each dependency failure. |
| NFR-12 | Audit every privileged change and every staff read of credential evidence, case files, reporter identity and member records with actor, event, timestamp, outcome and purpose. Tamper-evident access restrictions and review alerts. | Accountability. Compare sampled operations to audit events and test alter/delete refusal. |
| NFR-13 | Redact PII and tokens from all routine logs. Validate prohibited field patterns and structured event schemas in prelaunch tests. | Minimization. Inject sensitive values to test filtering; review sample logs. |
| NFR-14 | Primary erasure and media purge complete within 30 days after the 14-day recovery window ends; backup aging within 90 days, subject to reviewed lawful retention/holds. Apply tombstones before restoring traffic. | Manageable deletion. Time a full lifecycle exercise including restored backup. |
| NFR-15 | Pseudonymous analytics must record ≥99% of valid sampled committed eligible events exactly once in controlled QA; no private payloads. | Metrics confidence. Reconcile durable source events to warehouse/aggregate. |
| NFR-16 | Every database schema change has compatibility test, backup/restore or rollback plan, and documented migration owner. Every release has tested rollback and versioned interfaces. | Maintainability. Review release checklist and run migration rehearsal against synthetic older data. |
| NFR-17 | Critical incident detection and on-call acknowledgement target ≤30 minutes during staffed pilot coverage; define actual coverage and after-hours escalation before launch. | Trust cannot depend on unattended reports. Tabletop incident and alert drill. |
| NFR-18 | No discovery endpoint returns raw residential location, precise individual distance or feeder routes in schema, payload, error, telemetry or export; pass 100% of designated privacy-contract tests. | Fundamental product boundary. Inspect contract, run scraping/triangulation simulation and media metadata tests. |
| NFR-19 | Minimum personal-discovery publication bucket of 5 eligible distinct adult accounts, each with the same visible area for at least 7 days, threshold configurable centrally. Suppress small shared metric cells below 10. | Provisional anti-isolation measures. Test transitions, small cohorts, rotation of old accounts between areas, block adjustments and differencing across views. |
| NFR-20 | Private media and evidence delivery requires current authorization; short-lived URL lifetime ≤60 seconds for visibility-sensitive media. Unapproved credential evidence never publicly cacheable. | Bound stale access. Test expired URL, blocked viewer and public-cache configuration. |
| NFR-21 | Authentication session proposal: access session ≤15 min, rotating refresh up to 30 days with revocation, recent authentication ≤10 min for deletion or other high-risk changes. | Limit stale access and sensitive actions. Test expiration and replay. |

## 4. Business rules and invariants

| Rule | Governing behavior | Source |
|---|---|---|
| BR-01 | One Google issuer/subject identity per account; email change does not create a second account. | SR-01.02 |
| BR-02 | Four primary roles, of which only Pet Parent is invited in M1; feeder is an optional consent attribute; operator privileges are a separate administrative grant. | SR-02.01, SR-13.01, SR-19.01 |
| BR-03 | Pet owner controls pet associations and visibility. Only the account holder or an authorized reviewer may mutate pet records. | SR-03.04 |
| BR-04 | Block overrides follow, visibility, search, notification and interactions; removal or suspension overrides publication. | SR-04.02, SR-06.06, SR-17.03 |
| BR-05 | GPS permission and discovery consent are distinct. Manual area selection is valid without GPS. No residential coordinates transmitted or stored; consent expires. | SR-09.01–08 |
| BR-06 | Personal area threshold is evaluated after viewer-specific exclusions, and also decides whether a post may carry an area name. No individual points or distances; exact coordinates only for approved public premises. | SR-07.04, SR-08.01–05, SR-04.07 |
| BR-07 | Verification means documented review of specific evidence; it does not promise service quality or fulfillment. | SR-11.02–05, SR-12.02–04 |
| BR-08 | Core community features remain free under the provisional freemium model, subscription launch and paid benefit terms require explicit approval. | SR-16.01, SR-16.08–10 |
| BR-09 | A configured and activated founding cap governs allocation in committed claim order. Beta members may claim once the offer opens. The cap may be raised from 50 to 500 by approval but never lowered. Pausing stops new grants only. Incomplete/duplicate/fraud-held accounts consume no award. Consumed slots stay consumed. | SR-16.02–07, 16.11–16 |
| BR-10 | Deletion immediately removes visibility; the owner may cancel for 14 days; then irreversible purge and narrowly justified retention exceptions. | SR-21.01–09 |
| BR-11 | No marketplace transactions, medical records, diagnosis, payment collection, public exact feeder locations, DMs, breeding, animal sale or automated clinical advice in MVP. | Current founder scope and original brief welfare constraints |

## 5. External interfaces and failure behavior

| Interface | Data and contract boundary | Safe failure |
|---|---|---|
| Google identity | Server-validated ID assertion, anti-replay state/nonce where applicable, minimal identity scope. Never use client-provided email as authorization. | Retry sign-in without phantom account; preserve existing onboarding and offer help. |
| Map/tiles | Public cluster geometry or authorized business premises coordinate. SDK/vendor must not receive personal GPS or private feeder routes. Attribution, license and SDK telemetry reviewed. | Fall back to manual area list. |
| Media | Private staged object, declared size/type, validation job, sanitized derivative, authorized content reference. | Quarantine failure retains draft or lets user replace image; clean abandoned stages. |
| Contact listing | Explicitly authorized business method; handoff to device call/web/email after warning. No booking or payment confirmation. | Missing/stale method prompts report; no claim of provider availability. |
| Notifications | In-app queue processed with dedupe and eligibility at display time. Push adapter deferred until preference design and approval. | Durable source event and retry; community action succeeds independently. |
| Future payment | Signed provider transaction events, replay guard, reconciliation, separation from grants. | Billing access follows reconciled entitlement status and documented grace period; no live purchase until approved. |
| Admin | Separate session and MFA, scoped queues, reason codes, audit and evidence access. | Privileged operation fails closed, retry with transaction ID only where safe. |

Public application interfaces use opaque identifiers, bounded pagination, stable sort and timestamps in UTC, structured validation and idempotency on retriable writes. Return equivalent not-found semantics for secret or blocked objects to limit enumeration. Do not expose exact residence, sensitive verification files or authentication data through listing, exports or search. Use API adapters for third parties so dependency outages can degrade safely. See [architecture](05-system-architecture-and-data-design.md) for the proposed service boundaries and data model.

## 6. Role-based permission overview

| Capability | Anonymous | Pet Parent | Shop/Vet/Caretaker | Feeder opted-in member | Trust/admin |
|---|---|---|---|---|---|
| Sign in / legal / support | Yes | Yes | Yes | Yes | Separate admin identity |
| Edit own profile | No | Yes | Yes | Yes | Scoped support with audit |
| Own multiple pets | No | Yes | Later role capability | If Parent | Review only |
| Read/post eligible community content | No | Yes | Same free core | Same as primary role | Review queue |
| Nearby personal opt-in | No | Yes | If member policy approved | Independent feeder consent | No bypass through public API |
| Submit primary-role listing | No | No | Own role | Primary role-dependent | Approve/suspend scoped |
| Report/block | No | Yes | Yes | Yes | Moderation actions separately |
| Grant entitlement | No | No | No | No | Entitlement role proposes, trust lead approves |
| Delete/export own account | No | Yes | Yes | Yes | Case support only |
| Read private verification evidence | No | No | Own submission receipt only | No | Credential reviewer only |

All capabilities require active unsuspended account, appropriate consent, and object-level access checks. Visibility and restrictions outrank permissions.

## 7. Data requirements

Opaque stable account, pet, post, media, listing, review, report and entitlement identifiers; database uniqueness and referential integrity. Separate public display fields, private identity/consent/evidence, and operational analytics. Use transactional writes for grants, follows, blocks, posts and publication changes, with idempotent outbox events to update derived views. Durable retention policies and public visibility flags must be enforced at read time rather than relying solely on eventually refreshed indexes.

Persist coarse locality reference, never residential location; professional premises coordinate only when explicitly approved. Do not collect pet medical records, feeding schedules, private addresses, government ID numbers unless a reviewed verification need and retention policy require a restricted field. Minimize credentials and store evidence references with review status. Define field validation, ownership, retention and deletion cascade for every entity before build. See [security/privacy](07-security-privacy-and-trust.md) and its retention register.

## 8. Verification and outstanding decisions

Use automated contract, integration, concurrency, authorization, load and privacy tests plus manual UX accessibility, moderation and operational drills. AT tests must map to the same SR IDs; [system requirements CSV](governance/system-requirements.csv) supplies machine-readable test cases for the package RTM. Run negative tests as independent identities, never with actual user data in development.

Before technical sign-off, ratify numeric NFRs and feature phase, role expansion policy, age screening, cluster boundary and suppression threshold, provider verification SLA, retention windows, consent renewal, founding eligibility, benefits and any payment processing. Confirm legal basis and operating obligations and test the system with synthetic data first. No claim of completed system validation is made.

**References:** Original discovery brief §§4–5, 9–11 (hypothesis); current founder direction §§3, 7–13 (confirmed direction and requested evaluation); ISO/IEC/IEEE 29148 principles (method reference, no certification claim). Cross-documents: [PRD](02-product-requirements-document.md), [UX specification](04-ux-design-and-user-flows.md), [delivery plan](08-delivery-and-validation-plan.md).
