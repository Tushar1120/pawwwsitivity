# Pawsitivity — Business Requirements & Discovery Brief

**Version:** 0.1 | **Date:** 19 December 2026 | **Status:** Hypothesis, not approved product requirements  
**Purpose:** A founder's working document for evaluating whether a local pet-care marketplace deserves to be built.  
**Geography:** India initially; Indore and Rajahmundry are candidate research markets, not committed launch cities.  
**Working brand:** Pawsitivity (also referred to as Positivity in the founder's conversation). Brand clearance is pending.

## 1. Executive decision

Pawsitivity began as a college project for matching pets for mating, with four user profiles: pet owners, veterinarians, caretakers and pet-shop owners. The existing Node.js/React/MongoDB implementation is a prototype; its quality and architecture have not been audited in this exercise.

The long-term business concept is a **trusted, hyperlocal marketplace for pet care and community**. The opportunity is not the novelty of providing four profiles. It is whether a narrower segment of customers repeatedly struggles to obtain reliable services locally, and whether the platform can improve that outcome at a sustainable cost.

**Decision now: proceed with discovery, not a full rebuild.** Do not approve a super-app MVP, nationwide launch, native apps, payment infrastructure or a rewrite on the basis of this document. Pick one customer problem and one local market after gathering evidence. If the evidence rejects the idea, narrow, pivot or stop. A growing category does not guarantee a viable business.

### Founding hypothesis

For dog and cat parents in an underserved urban cluster who struggle to find trustworthy local care, Pawsitivity could provide accurate, verified provider discovery and reliable booking coordination, substantially reducing search time and uncertainty while helping providers acquire genuinely incremental customers. A local pet community may later improve repeat engagement.

**What has to be true:** Existing substitutes are insufficient; owners will change behavior; supply will respond and fulfill; observed willingness to pay covers acquisition, support, verification and other variable costs; safety and compliance are manageable.

## 2. What is known versus what is believed

| Claim | Evidence status | Implication |
|---|---|---|
| India has a large, growing owned-pet population | Secondary evidence [S1] | Attractive context; not local demand proof |
| Owners experience vet waiting, price and service-quality friction | Secondary survey evidence [S2] | Test in selected city and segment |
| Existing alternatives cover all or most proposed categories | Provider websites and app listings [C1–C12] | Feature aggregation is not differentiation |
| A friend had difficulty finding a Great Dane mating partner | Founder anecdote | One discovery lead; cannot extrapolate |
| A trustworthy local boarder is difficult to find | Plausible hypothesis | Investigate last-trip experiences and failures in field interviews |
| Local providers need a new customer acquisition channel | Unverified | Interview providers; measure actual incremental leads |
| Tier-2 cities are underserved by incumbents | Unverified; city landing pages already exist [C13–C15] | Conduct a supply and usability audit, not a blanket assumption |
| Customers will pay Pawsitivity | Unknown | Collect behavior-based commercial evidence |
| Running the platform will be profitable | Unknown | Model and test unit economics |
| Mating can be offered safely and lawfully | Unresolved | Separate welfare and legal assessment before any matching service |

### Evidence vocabulary

- **Observed:** direct, documented field behavior, confirmed booking, actual price, or directly inspected feature.
- **Reported:** an interview response or a named source's published finding; not independently confirmed.
- **Inferred:** analyst interpretation based on evidence, with an explicit reasoning chain.
- **Hypothesis:** claim awaiting validation; not a fact.
- **Unknown:** evidence is absent, inconclusive or contradictory.

## 3. Market context and evidence quality

- India's pet population rose from 28.4 million in 2020 to an estimated 39.2 million in 2025 (about 38% growth). The latter estimate includes 33.4 million dogs and 4.5 million cats. The 2025 estimates of dog-owning and cat-owning households are about 25.5 million and 1.9 million respectively; households overlap, so do not simply add them for a unique owner total. Government of Canada report citing Euromonitor; not a government census of Indian pets. [S1]
- The same source estimates India's 2025 retail pet-food sales at US$769.7 million. That is a **food-market** figure, not a marketplace services TAM or Pawsitivity revenue forecast. [S1]
- Redseer/RedCore's October 2024 study estimates US$3.6 billion FY24 spending across its broad definition of pet-care products and services. It estimates online and online-to-offline share at only 6–8%. These are consultant estimates from 2024, not present-day measured market shares. A low digital share could indicate an opportunity **or** entrenched preference for direct offline relationships. [S2]
- RedCore's survey included 493 owners, mainly in metros, with 85% male respondents and about 95% aged 18–35. Respondents reported long vet waits, pricing concerns and poor staff handling. Approximately 71% reported using local vet clinics for services, versus 4% online platforms (rounded categories). This is useful directional evidence, not a representative estimate for India or a tier-2 city. [S2]
- There is credible evidence that customers spend on care, food and grooming. There is not yet evidence that a new platform in either proposed geography can win bookings, customer loyalty or margins.

**Unknown:** city-level owned-dog/cat households, clinic density, caretaker capacity, existing incumbent transaction volumes, local demand seasonality, price points, active user density, willingness to switch, acquisition costs and veterinary/boarding compliance cost. Street-animal data cannot substitute for owned-pet household counts. Avoid investor TAM calculations based on the entire pet industry's expenditure.

## 4. Problem discovery: pet-parent journeys

These are problem candidates, not invented findings from interviews. Severity and recurrence are preliminary founder/analyst judgments; validate with real people.

| Job to be done | Trigger and current substitute | Potential breakdown | Candidate intervention | Expected frequency / risk |
|---|---|---|---|---|
| Find routine veterinary care | Vaccination, check-up; Maps, referral, phone | Availability, cost uncertainty, wait, scheduling | Credential-checked local clinic directory and request-based slots | Recurrent; clinical trust high |
| Find urgent veterinary care | Unexpected illness; known vet, search | Stale hours or inappropriate provider | Verified current contact and emergency capability, call directly | Episodic; critical safety; not emergency dispatch |
| Arrange safe care during travel | Office trip, holiday; relatives, boarding facility, sitter | Availability, fear of neglect, unclear routines, lack of updates | Screened caretaker, compatibility/intake, reservation and check-ins | Episodic, higher-value; very high safety |
| Replenish supplies | Food, litter, accessories; local shop, online retailer | Availability, price, authenticity, travel | Local stock enquiry and pickup/contact | Recurring; incumbents strong |
| Find compatible pet owners | New city, puppy socialization; community groups, parks | Difficulty identifying nearby interested owners, harassment or animal-safety risk | Opt-in location-coarse pet profiles, connection requests and safe meetups | Variable; density required |
| Explore reproductive care | Owner seeks mating or reproductive advice | Breed/geography mismatch, unknown health, ethical/legal exposure | Vet-led education and referral first; possible later controlled introduction only after sign-off | Infrequent, fragmented, high risk |
| Remember pet-care tasks | Vaccination and routine records; papers/calendars | Lost dates, fragmented information | Optional pet profile and reminders | Recurrent; retention hypothesis |
| Manage grooming/walking/training | Recurring maintenance; calls and referrals | Reliability and quality | Adjacent local professional category once initial market works | Recurrent, operationally variable |
| Find help with lost pets/adoption | Crisis or rehoming; local groups/shelters | Verification, scams, exposure of address | Future moderated partnerships with credible welfare groups | Infrequent, material welfare risk |

**Mating-specific liquidity constraint:** The relevant market is not every dog in a city. It is eligible, suitable pets in the same reachable area with appropriate veterinary assessment, compatible owners, willingness to proceed and applicable lawful requirements. A breed-and-sex filter alone is not a responsible matchmaking service. Socializing, playdates, and breeding are different user jobs; keep them separate.

## 5. Stakeholders and business requirements

| Actor | Core goal | Candidate requirements (long-term, not phase-one commitment) |
|---|---|---|
| A. Pet parent | Convenient, trustworthy pet care and meaningful local connections | One human account, multiple dog/cat profiles; coarse location; preferences; photos, optional private health-related information; discovery, price and availability, request/confirmation/cancel, verified-service feedback, report/block, deletion controls |
| B. Veterinarian/clinic | Acquire relevant patients and manage workload | One or more clinic locations, vet credentials, species/services, fees or price ranges, hours, slots/request windows, accept/decline/reschedule, booking contact; clearly distinguish published availability from confirmed appointment |
| C. Caretaker/boarder | Fill appropriate capacity and build reputation | Identity and facility checks, species/size/capacity, supported services (boarding/daycare/home visits), availability and rates, compatibility questions, emergency contact, care updates, cancellation, backup plan |
| D. Pet shop owner | Generate nearby sales/inquiries | Business verification, hours, catalog with indicative price and stock timestamp, inquiry/reserve/pick-up, seller-confirmed fulfillment; provider and customer arrange fulfillment outside platform in early scope |
| E. Platform operator/admin | Prevent harm, ensure trustworthy and accurate supply | Approval/reverification queue, complaints and escalation, suspension, listing freshness, audit history, incident and cancellation log, basic metrics, privacy and access policies |

Model a person who is both a pet parent and provider; avoid four mutually exclusive login systems. A vet is a practitioner, a clinic is an entity, and a booking is a distinct object. Provider availability cannot be inferred from a static listing. The operator role is not optional once living animals and real customers are involved.

### Key service flows (validate before coding)

1. **Veterinary discovery:** Owner selects pet and non-emergency service, checks verified provider credentials/hours/rate, requests appointment, provider confirms or proposes another time, owner receives confirmation, attends and records outcome. If no availability, offer other vetted options. In emergencies display a direct call pathway to suitable veterinary services; never promise response.
2. **Boarding:** Owner provides planned dates, pet needs and compatibility information; screened boarder reviews capacity and fit; both agree on price, intake/meet-and-greet, care plan, authorization and cancellation; confirm only when accepted; check-in, care updates, incident escalation (if any), checkout and completion feedback.
3. **Shop inquiry:** Owner searches local essentials, asks about stock/price, shop confirms reserve or pickup, both coordinate their own payment/fulfillment under disclosed terms. Do not promise inventory/delivery, handle restricted drugs, sell animals, or show completed marketplace orders if no transaction has been observed.
4. **Community:** Owner creates pet profile with appropriate consent, discovers interested users within a rough area, sends connection request, chats only if accepted, and can report/block or hide profile. Never reveal home coordinates by default.
5. **Mating inquiry (future research only):** owner seeks reproductive guidance; refer to qualified veterinary advice and welfare information. Do not enable automated match, breeding transaction, stud-fee or puppy-sale flows pending compliance review.

## 6. Competitive landscape (India-first)

**Method:** Search public provider websites, app-store listings and help pages for the stated service and selected geographies on 19 Dec 2026. The table describes advertised functionality, not independently tested fulfillment. “Not established” is not proof a feature is absent. No private data or customer transaction was accessed.

| Competitor / substitute | Strategic overlap | Implication / question to investigate |
|---|---|---|
| ThePetNest [C1–C3] | Closest direct multi-service competitor: grooming, vet, boarding, walking, products, and dog/cat mating; advertises verification/booking | Test actual local options, response time, provider quality, transparent pricing and service availability; no feature-parity strategy |
| PetBacker [C4, C13–C14] | Request-based matching with sitters, boarders, walkers and other providers | Benchmark booking, trust, repeat interactions, payments/protection; test whether listings are active locally |
| Supertails [C5] | Online products, consultations, pharmacy and clinics | Do not compete with national supply chain or clinical model in MVP |
| Heads Up For Tails [C6] | Products and physical stores/spas | Local catalog alone has limited differentiation against established retailers |
| PawSpace [C7] | Pet sitting/boarding and care services | Compare screening, support, caregiver pricing and coverage |
| Pawspert [C8] | Vet bookings, pet records, community and boarding/grooming | Direct adjacency; health records and social feed are not unique |
| Pet Family [C9] | Community profiles, pet services and commerce | Social/community integration already advertised |
| SpotTail [C10] | Location-led discovery, multi-pet profiles, chat, playdates and mate search | Direct competitor to original mating/social proposition |
| PetMets [C11] | Nearby owners, playmates, records and service discovery | Challenges community-led entry |
| PetCity [C12] | Pet networking, discovery across multiple services | Site advertises many overlaps; verify current app and availability |
| Google Maps, local clinics/shops, phone calls | Free, familiar provider discovery and trusted relationships | Pawsitivity must improve from search to completed outcome, not add a directory |
| WhatsApp apartment, local breed, animal-welfare groups; friends/family | Existing network, referrals and direct coordination | Low friction, existing trust; can become partners rather than opponents. Actual use needs interviews |
| Amazon and existing local retail channels | Recurring commodity purchases | Stock, price, logistics and customer habit make retail difficult as beachhead |
| Rover (international benchmark) [C16] | Paid pet-care bookings, provider-set rates, support and reimbursement program | Study trust and fulfillment incentives, not copy geography, prices, guarantees or interface |

### City selection: evidence, not assumption

- Indore has a ThePetNest city page, PetBacker booking listings/pages and a HUFT location page. [C13, C15, C17] This is evidence of visible alternatives, not proof of high-quality fulfillment. It is a practical research candidate if the founder can recruit and personally verify local providers.
- Rajahmundry has PetBacker city pages. [C14] Search results alone do not establish live provider capacity. The founder's original example makes it a relevant comparison market.
- Compare two candidate cities using identical filters and actual interviews. Audit comparable neighborhoods rather than assuming city boundaries are defensible markets. Other Indian cities enter the shortlist only if founder access, supply and demand evidence justify them.

**Proposed city selection scorecard (weights are a decision heuristic):**

| Dimension | Weight | Measurement |
|---|---:|---|
| Founder access and field execution | 25% | Recruitable owners/providers; ability to visit, verify and support |
| Documented demand / pain | 25% | Recent non-trivial failed or laborious care searches; repeat frequency |
| Available, eligible supply | 20% | Verified professionals with capacity and willingness to participate |
| Incumbent service gaps | 15% | Realistic search/request scenarios; number actually able to serve |
| Economics and operational risk | 15% | Quoted prices, support effort, travel, compliance and incident response |

Do not assign a final city score until evidence exists. City-specific landing pages can be SEO-generated. Test responsiveness and active capacity with honest inquiries and provider consent; no fake booking or review.

### What could constitute defensible differentiation?

1. **Density and accuracy in one cluster:** enough active providers for relevant needs; regularly revalidated price/availability.
2. **Trust as an operational process:** evidence-backed verification, real completion-based feedback, transparent cancellation and incident resolution—not badges alone.
3. **Provider responsiveness:** booking requests acknowledged, alternatives offered, and outcomes confirmed rather than stale contact lists.
4. **Distribution:** repeatable referral partnerships with clinics, apartments, welfare groups and care businesses.
5. **Retention:** repeat successful care transactions, eventually reminders and optional community, not vanity registrations.

All five are bets. Incumbents may already perform better; compare an actual customer journey.

## 7. Choosing the entry wedge (provisional)

| Wedge | Why worth testing | Structural drawback | Direction |
|---|---|---|---|
| Veterinary discovery / appointments | Clear documented pain, recurring touchpoints, existing offline spend, lower complexity than running a clinical service | Established local relationships, clinics may prefer calls and resist calendar maintenance | Run a discovery/request concierge test first |
| Boarding/caretaking | Time-sensitive, trust-heavy, meaningful value per booking, potentially clearer monetization | Supply screening, animal-safety incidents, holidays and operational support | Run a parallel field test only with vetted providers; do not accept animals until safety gate |
| Community/playdates | Could improve recurring usage and local network | Empty-network problem, low initial willingness to pay, moderation and privacy | Waitlist/interview first; defer open feed and chat |
| Pet shops | Frequent retail need and merchant leads | Low differentiation, stale stock and off-platform leakage | Defer; test simple supplier contacts if user demand emerges |
| Mating matchmaking | Original founder motivation and specific need | Infrequent and fragmented matching, ethical/legal exposure, direct competition | Defer; research responsible reproductive referral only |

**Priority now:** compare veterinary discovery and boarding as two hypotheses. Select *one* initial wedge by day 14. The recommendation is provisional because there is no first-party data yet.

## 8. Market sizing and revenue model

### Define the market using buyer households and eligible service demand

- **TAM (total addressable market):** distinct dog/cat-owning households in the chosen wider region × annual eligible paid-service episodes × typical eligible ticket. Report as gross service value, not platform revenue.
- **SAM (serviceable available market):** same calculation restricted to cities, neighborhoods, services and pet types that can be served lawfully and operationally.
- **SOM (serviceable obtainable market):** minimum of validated reachable customer demand and available verified provider capacity × actual fulfillment rate × average service price.

Illustration only: 2,000 reachable eligible households (assumption) × 2 target care requests/year × ₹1,000 per request = ₹40 lakh annual potential request value; if only 25% are converted into fulfilled bookings, ₹10 lakh annual GMV; at a hypothetical 10% effective fee, ₹1 lakh gross platform revenue before expenses. These are arithmetic examples, **not** estimates of Indore, Rajahmundry, or projected revenue. Capacity, mix and seasonality can lower this further.

### Revenue options: do not assume all four

| Model | Best fit | Unresolved issue |
|---|---|---|
| Commission on fulfilled paid booking | Boarding; later other services where lawful | Needs tracking/collection, refund and support workflows, leakage |
| Fee per qualified lead | Shop/care provider | Define qualified, prevent spam/duplicates; measure provider ROI and disputes |
| Provider subscription | Providers using repeat tools or proven demand channel | A subscription with zero leads has little value; test only after repeated outcomes |
| Optional consumer service fee | High-value request, real reliability benefit | Price transparency, cancellations, support, willingness to pay |
| Clearly labeled sponsored discovery | Later, once meaningful traffic exists | Do not compromise trust or make ranking misleading |

Vet-related monetization requires professional/ethical and legal review. No revenue from breeding brokerage, animal sales or prescriptive health products in the pilot. Avoid charging both sides before value is understood.

### Simple unit economics; replace every input with observed data

Per fulfilled booking: ₹1,000 assumed ticket × 10% assumed platform fee = ₹100 revenue. Suppose variable verification allocation ₹20, scheduling/customer support ₹45 and incident/refund allowance ₹15. Contribution = ₹20 per completed booking, BEFORE acquisition, fixed costs, taxes or any payment processing. At ₹100 acquisition cost per newly transacting owner, five equivalent bookings are needed just to recover CAC, assuming the owner returns and the model is constant. If average support cost rises by ₹25, contribution becomes negative.

Track **GMV, revenue, contribution** separately, along with time-to-match, provider acquisition/verification cost, support minutes, cancellation/no-show costs, payment/refund costs and incident expenses. Direct payment between owners and providers is simpler to test, but creates revenue attribution and leakage challenges. Do not fabricate transaction counts from clicks or inquiries.

## 9. Validation plan: 30 days, before full development

### Days 1–7: secondary and field preparation

- Record competitor claims, URLs, date, geography, pricing and booking flow. Sample representative public reviews across positive/negative/latest; record platform, dates, sampling approach and biases. Never invent reviews or access private groups without permission.
- Build a non-sensitive supply inventory for two candidate cities: at least 15 relevant clinics and 15 boarding/care providers where available; deduplicate by real establishment. Use public contact details for manual verification, not unsolicited automated outreach.
- Create a recruiting plan, owner/provider interview script, consent and anonymized evidence log. Interview outside the founder's friend circle. Start with dog/cat split, recent travel, routine veterinary users, newcomers and owners across neighborhoods.
- Compare Google Trends for relative search interest (boarding, pet sitter, vet, variants in relevant Indian languages) over a consistent period and geography. Trends normalizes results; low-volume terms may be suppressed and 0–100 is not search volume or TAM. [S3]

### Days 8–14: interviews and wedge selection

Recruit at least 40 distinct owners and 15 providers across candidate markets, within realistic founder capacity. Seek ~20 owners per city and a mix of clinic/caretaker providers rather than relying on an all-friend sample. This is a **directional discovery sample**, not statistically representative.

Owner interview (15–25 minutes):
1. Tell me about the most recent time you needed a pet service or care while traveling. What triggered it?
2. How did you find it? What did you try before choosing? How much effort, money and time did it take?
3. What went wrong or nearly went wrong? What did you do instead? If nothing went wrong, record that.
4. Was this a one-off event or how often in the past 12 months? Which alternative would you use next time?
5. What evidence makes a provider trustworthy? Have you rejected a provider and why?
6. What did you actually pay? Who paid? Were there unexpected costs?
7. Would you share contact details and a real upcoming non-emergency request for a concierge pilot? No pressure, ask for consent.
8. What would make you decline this service? If relevant, ask about pet owner connections separately; don't seed the mating or super-app concept.

Provider interview:
1. Last month's appointment/request volume, occupancy, cancellations, spare capacity, recurring clients (ranges are acceptable).
2. How do new clients discover you? Which platforms do you use and why?
3. Biggest booking and customer-management friction? Does another dashboard actually help?
4. Current prices, service restrictions, verification/qualification evidence and actual willingness to publish/update availability.
5. Would you trial a small number of incremental real requests and confirm service outcomes? What response time is realistic?
6. What fee arrangement, if any, would be acceptable after demonstrated value? Ask for concrete terms, not superficial interest.
7. What complaints or adverse events can occur and how are they handled?

**Output:** anonymized notes, JTBD clusters, counts/denominators, strong negative evidence, existing workaround map, quote ranges, supply verification status, city/wedge scorecard, and clear alternatives. Pick one wedge and one cluster.

### Days 15–30: concierge pilot in selected cluster; no full app

- Recruit 8–10 vetted eligible providers for the winning service category if feasible. Validate actual capacity, contact permission, response SLA, price, policies and verification.
- Use a minimal local form or manually supervised intake: service request, area, pet needs, date, contact consent. Do not collect unnecessary personal or medical information.
- Process 30 genuine qualified requests if feasible. A qualified request is a real target household, real service need in the pilot geography and period, consent for coordination, and a request within supported capability. Log all rejections, failure reasons and timestamps.
- For clinic discovery, confirm provider acceptance and owner attendance; avoid clinical advice/triage. For boarding, screen and obtain properly documented agreement, intake, compatibility and emergency plan before a real stay. If safety prerequisites aren't ready, use only a non-transactional availability test.
- Ask users to confirm outcomes independently. Test a transparent price or fee model with willing participants only after legal/consumer obligations are addressed. No fake scarcity, unpaid bait, money collection without agreed service, or invented bookings.
- Compare against historical alternative (or consented matched comparative task) for search time and success. Track support minutes and cost per completed booking.

### Proposed decision gates (pre-register, then change only with documented reason)

These are founder decision thresholds designed for a small exploratory pilot, not proven industry norms. A result near the boundary is inconclusive, not a license to round up. Use exact denominators and uncertainty.

| Gate | Success signal | What failure means |
|---|---|---|
| Problem | At least 40% of interviewees in selected target segment describe a recent specific instance of the *same* meaningful, unresolved problem; record sample size | Narrow segment/problem or stop |
| Supply | At least 8 verified providers actually agree to terms and confirm real availability; at least 70% respond within agreed service-specific window in pilot | Supply acquisition/workflow failure |
| Liquidity | At least 20 qualified requests, at least 60% receive a relevant confirmed option within agreed time window; report all requests | Improve density or test another wedge; avoid cherry-picking |
| Fulfillment | At least 50% of all qualified requests become confirmed completed services, not just clicks; if safety gate precludes bookings, mark untested | Diagnose price, logistics, match quality and no-show friction |
| Commercial | At least 5 independent paying fee/lead customers or providers under an agreed lawful pricing test; observed variable contribution nonnegative or credible tested path to it | Change pricing, reduce cost or abandon model |
| Value perception | At least 70% of completed users report a concrete improvement versus former alternative (ask for behavior and evidence) | No differentiation or unreliable outcome |
| Safety | All required verification and intake steps completed; no unresolved serious safety issue; incident response rehearsed | Pause real matching/booking and remediate; this does not prove long-term safety |
| Retention | For customers with an eligible repeat need within follow-up window, measure actual rebooking, referral and drop-off; report numerator/denominator (no invented target from one short cohort) | Need extended cohort or reconsider network strategy |

**GO** only to a scoped MVP if problem, supply, liquidity, fulfillment, commercial and safety gates are supported (retention may require longer observation; no scale decision yet). **ITERATE** if the evidence is mixed or insufficient but a specific fix is testable. **PIVOT/STOP** if substitutes already serve customers well or repeated tests fail, economics do not work, or risk cannot be responsibly controlled. Day 30 is a review point, not a deadline to force approval.

## 10. Candidate MVP after validation

| Must have for one selected care category | Explicit non-goals |
|---|---|
| One owner account and minimal optional multi-pet profile | Full four-sided marketplace |
| Verified service provider listing with area/service/rates/hours and last-confirmed availability | Nationwide launch, delivery fulfillment, carts, seller inventory systems |
| Discovery and request-based booking, confirmation, decline, cancellation and support | Real-time universal booking calendar integrations, insurance or custody guarantees |
| Operator verification, incident and complaint workflow, accurate audit record | Public social feed, DMs, health diagnosis, automated mating, buying/selling animals |
| Basic notifications; manual coordination fallback; measurable completion and consent | Complex recommendation algorithms, microservices rewrite, mobile apps before usage evidence |

**Functional acceptance examples:** user cannot mistake pending appointment for confirmed; unavailable providers don't appear immediately bookable; admins can suspend a reportable provider and notify affected requests; health and contact data are role-restricted; owner can revoke public visibility and request deletion; a booked job has an outcome state plus timestamp; service-specific policies are visible before confirmation.

Only once validated write a detailed PRD with stories/acceptance criteria, then audit old code for reuse against security, data model and testing requirements. The present brief is not a specification to hand to an autonomous coding worker.

## 11. Risk, compliance and animal welfare

This is a planning risk register, not a legal determination. Obtain India-qualified legal advice and qualified veterinary input before promising a service or handling money.

| Risk | Planned control / founder question |
|---|---|
| Animal welfare and breeding | India's Prevention of Cruelty to Animals framework includes Dog Breeding and Marketing Rules 2017 and Pet Shop Rules 2018 listed by AWBI [L1–L2]. AWBI guidance references state-board registration for covered regulated activities. Obtain advice on exact applicability to platform, providers, commercial breeding and jurisdiction; no animal sale, matchmaking revenue or breeding launch pending sign-off. Do not assume rules specific to dogs apply identically to cats. Vet-led health, genetic and welfare assessment is essential before any future reproductive offering. |
| Veterinary credentials and claims | Indian Veterinary Council Act regulates veterinary practice and registration [L3]. Verify relevant registration and scope; platform is a scheduling intermediary, not provider of diagnosis or prescriptions. No clinical claims or guaranteed emergency availability. |
| Caretaker incidents and liability | Identity/reference/facility verification, species/size suitability, staffing, vaccination/care evidence as advised by vet, owner-approved intake, emergency authority/contact, transport and backup plan, incident log, refund/escalation policies; confirm local licensing and coverage/insurance availability. Do not make unsupported insurance or safety-guarantee claims. |
| Pet-shop sales | Start with lawful supplies only and verify merchants. Separate actual animal trading, medicines and e-commerce obligations; no sale of restricted prescription goods or live animals. |
| Consumer protection | Review Consumer Protection (E-Commerce) Rules 2020 and applicable consumer, tax and payment requirements for listing, lead and booking models; assess disclosure, seller information, grievance handling, cancellation/refunds and dispute responsibilities [L4]. Off-platform fulfillment does not automatically remove platform responsibility. |
| Privacy | DPDP Act 2023 and DPDP Rules 2025 (check phased commencement and applicable obligations) [L5]. Minimize data; obtain appropriate consent/grounds, disclose purpose/retention; limit address visibility, restrict access, allow deletion and complaint handling. No real owner personal information, vaccination documents or addresses in external AI research tools. Avoid minors during pilot. |
| Security and abuse | Role-based access, block/report, fraud prevention, moderation, staff access logs, secure secrets, retention policy. Never publish personal phone numbers/home addresses by default. |
| Name / IP | “Pawsitivity” is a provisional brand. Conduct similarity and trademark class searches via IP India and consult a professional before public use; domain availability is not clearance [L6]. Do not copy competitors' branding or interfaces. |
| Cold start and disintermediation | One micro-market and service, activate supply before demand, transparent added value per booking, verify completion via permitted channel. |
| Admin/support capacity | Founder time is an economic cost. Define support window, escalation ownership and out-of-hours emergency instructions; do not promise 24/7 help without staffing. |

## 12. Research repository and deliverables

Suggested working structure; preserve original raw evidence separately and use anonymized IDs:

```text
Pawsitivity-Discovery/
  AGENTS.md
  00-founder-brief.md
  01-research-plan.md
  research/
    sources.csv
    competitor-matrix.csv
    city-supply-audit.csv
    claims-ledger.csv
  fieldwork/
    owner-interview-script.md
    provider-interview-script.md
    anonymized-notes/
    pilot-metrics.csv
  strategy/
    hypothesis-register.md
    market-sizing.md
    unit-economics.md
    decision-memo.md
  .agents/skills/
```

Source ledger columns: source_id, claim, title, URL, publisher, publication_date, accessed_date, geography, methodology/sample, evidence_type, limitations, confidence, contradictions. Competitor matrix: competitor, target_segment, category, city, advertised_feature, observed_feature, price_unit, price_date, trust_mechanism, booking_path, evidence_id, unknowns. Pilot log: request_id, anonymized owner/provider IDs, eligibility, service, requested time, confirmed option time, acceptance, completion, price, platform revenue, support minutes, costs, cancellation reason, incidents.

Maintain a decision log with dated changes, evidence IDs, owner, unresolved risk and next test. Keep raw contact data in a separate restricted location, not a Git repo or AI prompt. Do not commit secrets.

## 13. References / evidence trail

Market data:
- [S1] Agriculture and Agri-Food Canada, [Sector Trend Analysis – Pet Food Trends in India](https://agriculture.canada.ca/en/international-trade/reports-and-guides/sector-trend-analysis-pet-food-trends-india), reports 2020–2025 Euromonitor population and 2025 pet-food retail data. Secondary market data; food segment only for sales.
- [S2] Redseer / RedCore, [India's Petcare Market: Opportunities in an Evolving Market](https://redseer.com/reports/indias-petcare-market-opportunities-in-an-evolving-market/) (17 October 2024); [full PDF](https://redseer.com/wp-content/uploads/2024/10/Indias-Petcare-Market-Opportunities-in-an-Evolving-Market.pdf), printed pp. 4–6 market sizing/channels, pp. 14–18 survey characteristics, spend, preferences, vet friction. Commercial consultancy; sample skew and dated data.
- [S3] Google, [Google Trends data FAQ](https://support.google.com/trends/answer/4365533?hl=en-IN); methodology and limitations of normalized search data.

Provider-reported information, not independent audits:
- [C1] ThePetNest, [homepage](https://thepetnest.com/).
- [C2] ThePetNest, [mating service](https://thepetnest.com/pet-mating).
- [C3] ThePetNest, [shop/service overview](https://shop.thepetnest.com/pages/about-us), [boarding workflow](https://thepetnest.com/pet-boarding), [app listing](https://play.google.com/store/apps/details?id=com.thepetnest.customer).
- [C4] PetBacker, [India services](https://www.petbacker.com/d/pet-sitters/india), [request-matching explanation](https://www.petbacker.in/help-center/pet-parents/how-does-petbacker-work).
- [C5] Supertails, [website](https://supertails.com/), [clinics](https://supertails.com/pages/supertails-clinic-locations), [online consultation](https://supertails.com/pages/consult-a-vet).
- [C6] HUFT, [store locator](https://headsupfortails.com/pages/stores).
- [C7] PawSpace, [pet-sitting service](https://pawspace.in/lander-pmax/pet-sitting-service/).
- [C8] Pawspert, [website](https://pawspert.com/).
- [C9] Pet Family, [networking app](https://petfamily.in/pet-social-networking-app).
- [C10] SpotTail, [Google Play listing](https://play.google.com/store/apps/details?id=in.spottail.spottail).
- [C11] PetMets, [website](https://petmets.in/).
- [C12] PetCity, [website](https://petcityapp.in/).
- [C13] PetBacker, [Indore boarding](https://www.petbacker.in/s/boarding/indore--madhya-pradesh--india).
- [C14] PetBacker, [Rajahmundry boarding](https://www.petbacker.com/s/boarding/rajahmundry--india--india).
- [C15] ThePetNest, [Indore](https://thepetnest.com/indore).
- [C16] Rover, [service fee and guarantee explanation](https://support.rover.com/hc/en-us/articles/205385304-What-are-the-service-fees).
- [C17] HUFT, [Indore store locator](https://stores.headsupfortails.com/madhya%20pradesh/indore).

Regulatory diligence:
- [L1] [Animal Welfare Board of India rules directory](https://awbi.gov.in/Document/rules), Dog Breeding and Marketing Rules 2017 and Pet Shop Rules 2018.
- [L2] AWBI, [Law Enforcement Handbook on Animal Welfare Laws](https://awbi.gov.in/uploads/regulations/174073569382IO_HandBook_compressed.pdf#page=50), relevant animal trade section.
- [L3] India Code, [Indian Veterinary Council Act, 1984](https://www.indiacode.nic.in/indiacode/handle/123456789/1812?col=123456789%2F1362&view_type=search).
- [L4] Department of Consumer Affairs, [Consumer Protection Acts and E-Commerce Rules 2020](https://consumeraffairs.gov.in/index.php/pages/consumer-protection-acts).
- [L5] Press Information Bureau, [DPDP Rules 2025 announcement](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014&lang=1&reg=3), and [official press note](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156054&lang=1&reg=3). Confirm exact commencement and applicability against notified text.
- [L6] IP India, [existing trademark search guidance](https://ipindia.gov.in/pages/trade-marks/learn/search-existing-trademarks), [public search](https://tmrsearch.ipindia.gov.in/tmrpublicsearch/).

**Research limitations:** public desk research only, as of the above date; no first-party interviews, fieldwork, test bookings, legal clearance, code audit, trademark clearance, paid third-party research or proof of local marketplace liquidity. Provider pages can contain self-reported promotional claims, stale or automatically generated listings. Some search results vary by crawl date. All proposed scope, thresholds, priority choices and example numbers are assumptions pending founder review.

**Next decision:** approve the discovery process, not development. Use the companion Codex research playbook to set up the evidence-gathering environment, then audit and challenge this brief.
