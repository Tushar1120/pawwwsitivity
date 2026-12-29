# 01 · Product discovery and market strategy

**Version 1.0 · 26 December 2026 · Status: desk research complete; strategy proposed, market validation pending**

## Executive summary

Pawsitivity should test whether a sufficiently dense, consent-based local pet community can create repeated useful interactions that existing general-purpose groups and pet apps do not deliver. Location-based discovery itself is already advertised by several direct competitors. Privacy-protective area discovery, trustworthy participation, a pet-centric identity and local content usefulness form a defensible hypothesis only if people return and referrals strengthen density. Recommend a narrowly bounded social MVP concept and a real-world validation gate before engineering. Initial monetization should preserve free core engagement and avoid provider transactions. No forecast, actual field interviews or launch-city decision is established.

## 1. Research method and evidence quality

Founder framework: board evaluation → competitor evidence → customer hypotheses → pricing and economics → acquisition, operations and launch plan. The earlier independent board lenses disagreed between travel boarding and routine veterinary scheduling (see [source audit](00-source-audit.md)). The current direction supersedes those wedges for documentation; they remain credible alternative experiments. The old consumer simulations generated 17 declines out of 20 at a hypothetical ₹99 care coordination fee, chiefly due to lack of near-term need and trusted existing alternatives. This was synthetic service intent, not social-product demand; no fresh simulations were necessary. Their objections motivate neutral interviews.

Parallel MCP retrieved public official pages, filings, legal instruments and published studies on 26 Dec 2026 (workspace date). The [evidence register](research/evidence-register.md) records E01–E48 with source dates, URLs, geographic relevance and limits. A second pass on the same day re-opened a sample of these sources; the register states which claims were confirmed, corrected or could not be re-read; [CSV](research/evidence-register.csv) supports review. Provider claims are **observed** as advertised, third-party surveys **reported**, strategic conclusions **inferred**, untested product ideas **hypothesis**, unavailable local figures **unknown**. No app sign-in, live test, contact, paid services or simulated discoveries were undertaken.

## 2. India market context

- **Reported:** Government of Canada market analysis based on Euromonitor estimates India's owned pet population at 39.2 million in 2025 versus 28.4 million in 2020, approximately 38% growth. Estimated dog population 33.4 million and cat population 4.5 million. About 8.2% of Indian households owned dogs in 2025; 0.6% owned cats. Household figures can overlap, and neither national count measures active app users. Report published 13 May 2026 [E14, source](https://agriculture.canada.ca/en/international-trade/reports-and-guides/sector-trend-analysis-pet-food-trends-india?wbdisable=true).
- **Reported:** RedCore 2024 India pet-care study surveyed 493 owners, skewed toward men (85%), ages 18–35 and metros. It identified community engagement as an interest in some consumer cohorts and reported veterinary wait/cost friction. Existing analysis reports approximately 71% using local clinics compared with 4% using online platforms (rounded, sample-specific). This supports investigating both social demand and durable offline preferences. [E13, PDF pp. 14–18](https://redseer.com/wp-content/uploads/2024/10/Indias-Petcare-Market-Opportunities-in-an-Evolving-Market.pdf).
- **Reported:** A 2024 owned-dog demographics study across Gujarat, Tamil Nadu and Uttarakhand found meaningful geographic and socioeconomic differences. Segment and cluster choice must be field-tested; national averages are unsuitable for launch-density assumptions. [E15](https://www.mdpi.com/2076-2615/14/10/1464).
- **Reported:** March 2026 Chennai reporting described apartment dog-walk groups organized via WhatsApp. Existing routine, trust and low-friction coordination offer both competition and potential consented distribution. Anecdotal local journalism cannot establish usage rates. [E16](https://timesofindia.indiatimes.com/life-style/spotlight/community-connect-the-rise-of-community-dog-walks-in-chennai/articleshow/129842901.cms).

**Unknown:** owner household counts by neighborhood, app use, penetration of current pet networks and groups, active pet profiles, content frequency, discovery success, location sharing preferences, retention, payer and support costs. Broad pet-food or pet-care spending is not an addressable social subscription market.

A bottom-up addressable cohort must be calculated from observed distinct reachable owner accounts per selected cluster × fraction qualifying as target segment × consented reachable fraction. Expected monthly active owners = qualified cohort × observed activation rate × observed monthly retention for the measured cohort. Paid accounts = eligible free accounts × measured conversion after the value/price experiment. Keep households, people, profiles and animals separate. No numerical city estimate can be responsibly made.

## 3. Competitive landscape

Public marketing and official sources reviewed, current access date in the register. App download, usage, onboarding interaction quality, local supply and paid conversion were not independently verified. Feature absence is unknown unless explicitly stated.

| Competitor or substitute | Observed advertised journey | Engagement, trust and monetization | Implications |
|---|---|---|---|
| [SpotTail](https://www.spottail.in/) (India, E01) | Pet photo/basic info → nearer pets ordered by distance/radius → save or connect | Chat gated by team-reviewed vaccination record; states it is free, carries no ads, and has "10,000+ downloads" (company claim, not usage) | **Closest direct substitute.** Shows distance and sorts nearest first, which §4 treats as a safety weakness. A free, ad-free incumbent also weakens any consumer-subscription case |
| [PetMets](https://petmets.in/) (India, E02) | Owner/pet profile → nearby playmates → trusted service discovery | Grooming, boarding, training and vet services; "10,000+ happy pet parents" (company claim); pricing unknown | Same ecosystem proposition, test actual neighborhood activity |
| [Pawspert](https://pawspert.com/) (India, E03) | Profile → filter by vet location/specialty → book | Community, milestones, pet records and reward points; "No subscription needed to get started"; Android live, iOS "coming soon" | Social and utility already combined; reduce friction instead of feature parity |
| [Pet Family](https://petfamily.in/) (India, E04) | Public landing describes pet community; city-specific help | Lost/found and advice; onboarding details/pricing unknown | Complementary community job, verify active local alternatives |
| [PawBond](https://pawbond.net/) (India, E07) | Not verified: only the page title could be read | Page title advertises nearby dog friends, playdates and adoption; detail not readable on re-check, so badge and price claims are **unverified** | Nearby dog-first social is already marketed in India |
| [DogPack](https://www.dogpackapp.com/) (international, E05–06) | Dog profile, local map of dog-friendly places, feed and search | App listing describes a Premium subscription with verification and boosted profile visibility [E48]; the web pricing page now shows a consumer shopping plan (US$49.99/year) [E06]. No business map-placement tier was found on re-check | Strong integrated proposition. Do not copy paid trust badges or expose home locations. India cluster density unknown |
| [PawDates](https://pawdates.app/) (international, E08) | Pet profile → filter nearby → playdate messaging/review | Advertises free access, compatibility filters; performance unknown | Matching and distance filters are commonplace; avoid welfare claims from compatibility |
| [ThePetNest](https://thepetnest.com/about-us) (India, E10) | Search local provider → request/book/pay → updates | Verification, emergency support and protection claimed; price varies by service | More operationally complex. Service listing alone cannot claim replacement of confirmed booking |
| [PetBacker](https://www.petbacker.in/) (India, E09, E24) | Define local care need → compare quotes → deposit/meet → confirm | Provider profile/ratings, payment protection, booking fees; advertised provider fee 15–25% | Useful trust benchmark, fees linked to fulfilled transaction scope. No evidence of India's actual acceptance |
| [Rover](https://support.rover.com/hc/en-us/articles/205385304-What-are-the-service-fees) (US benchmark, E22–23, E30) | Free owner sign-up, provider rates/availability/approval, booking | Help pages state 11% owner booking fee with exceptions, provider retains 80% and profile review fee varies. Scope and geography matter | Monetization benchmark for paid care; not an Indian price, no reason to copy |
| [Nextdoor](https://www.sec.gov/Archives/edgar/data/1846069/000184606926000023/kind-20251231.htm) (US/international, E11–12) | Real name/address account verification and near-neighborhood feed | Advertising, business verification and local deals; moderation cited in filing | Local network and ads can coexist; no reason to collect exact home address for this MVP |
| Offline substitutes | Nearby parks, housing society groups, trusted friends, WhatsApp, Instagram, Maps | Established relationships, no additional app costs; actual use varies | The strongest switching barrier. Existing social graph and familiar behavior may outperform dedicated app |

Further India service and city comparison is in [historical competitor analysis](../founder/competitors.md) §§1–6, including Supertails, PawSpace and local facilities. Those pages and reported reviews surface both quality problems and satisfied repeat users. They do not establish market gaps or unsafe providers. Public review sampling is not representative and no current review dataset sufficient for prevalence was obtained.

![Qualitative positioning map](visuals/rendered/competitor-positioning.svg)

*Figure 1.1. Qualitative advertised positioning. Axes describe emphasis; placement is analyst judgment, not measured performance or market share.*

## 4. Differentiation verdict and substitutes

**Inference:** Proximity is table stakes among direct pet-social products; feature aggregation and a location radius are imitable. The possible opportunity is better local density and outcomes while protecting identity and location, particularly among newcomers or owners lacking an effective existing group. Discovery should help a parent find a relevant peer or nearby community item without precise residential pins or repeated triangulation. Safe, mutually visible content and actual reciprocity can form an advantage if adoption and retention occur. Professional listings add occasional utility without monopolizing the feed.

**Disconfirming tests:** existing park and apartment groups may already provide trustworthy connections, Instagram may satisfy expressive posting, pet-specific apps may have effective local networks, and pet parents may prefer offline activity over yet another screen. Privacy safeguards reduce apparent proximity precision and could limit novelty. An empty app may be worse than an established chat group. If matched tasks using incumbent alternatives produce similar or better outcomes, or few users return after novelty, iterate or stop. If social retention fails but repeated real care-coordination pain exists, reassess one limited care wedge using the earlier fieldwork; do not bundle both to conceal weak traction.

### 4.1 Is proximity genuinely differentiated? No, and the usual version of it is unsafe

Two findings from the second research pass sharpen the verdict.

1. **Proximity is taken.** SpotTail, PetMets, PawBond and PawDates all lead with nearby pets (E01, E02, E07, E08). SpotTail is free, ad-free and orders results nearest first.
2. **Distance is a leak.** A peer-reviewed study of 15 location-based dating apps located users to a near-exact position in 6 of them. Hiding the distance did not help when results were still *sorted* by distance. The two apps that resisted the attack snapped every location to a grid cell of about 1 mile or 1 km before calculating anything ([E31](https://www.usenix.org/conference/usenixsecurity24/presentation/dhondt), §§5.4–5.5, 7.2). Pet apps were not in the study; the mechanism is the same (inference).

**Implication.** Do not compete on "closest". Compete on *useful and safe within your neighborhood*: results grouped by named area, no distances, no distance ordering. This is a real design difference from the nearest incumbent. Whether owners value it is a **hypothesis**, and it is easy to copy.

### 4.2 Precedents that argue against the concept

| Precedent | What happened | Reading for Pawsitivity |
|---|---|---|
| Dogster community [E44] | The site now carries a farewell page for its community areas. The closure date conflicts between sources (search excerpts only) | A known pet brand did not sustain a stand-alone social layer |
| MeetMyDogChallenge [E44] | Announced discontinuation from 30 January 2025 (search excerpt only) | Small dog-meeting services remain fragile |
| Sploot, India [E45] | Began around a dog-parent community; its own account and app listing now centre on walking, grooming, food and shopping (search excerpts only; 2026 status not confirmed) | The Indian community-first case found in this research moved to services for its business. This is the strongest local warning about monetizing community |

None of these proves failure is inevitable; causes were not independently established. Together they justify testing retention before building, and keeping a care-service pivot open.

## 5. Strategic intent and segmentation

**Vision:** meaningful and safe pet-focused relationships in every active local community.  
**Mission:** help pet parents discover compatible local people, relevant conversations and trusted service contacts while controlling their own visibility.

**Proposed value proposition:** a single pet-centered place for nearby community participation and useful local discovery with coarse, consent-controlled visibility. This is a testable product positioning, not an assertion of uniqueness.

| Segment / hypothetical persona | Job to be done | Current workaround | Adoption barrier / product response |
|---|---|---|---|
| Asha, new-to-area dog parent | When relocating or raising a puppy, find nearby people with relevant pet experience and safe public places to meet | Neighbors, park encounters, WhatsApp | Empty results, concern about stranger contact; opt-in profile and meaningful local feed |
| Farah, established routine dog parent | Share milestones and find relevant activity around ordinary outings | Existing park group, Instagram | Already satisfied, effort switching; easy publishing and meaningful responses |
| Dev, time-poor multi-cat parent | Find locally relevant advice and provider information without exposing home or inviting pet meetups | Online specialty groups, established vet | Dog-centric norms, privacy; multi-pet profiles and relevant local interest filters |
| Meera, Ritu and Noor — shop, clinic and caretaker operators | Make legitimate local service/contact visible to owners | Maps, direct referrals, store sign | Low lead density, extra administration; simple reviewed listing, claims freshness |
| Kiran, voluntary feeder | Be discoverable for appropriate community coordination with control of personal safety | Welfare networks, trusted acquaintances | Harassment and animal-targeting; explicit opt-in, coarse area, no feeding-site maps or public address |

Personas are fictional hypotheses without demographics or attributed interview quotes. Initial beachhead: opt-in pet parents within one recruitable neighborhood cluster, including both dog and cat owners; prioritize newcomers or owners with a specific recent local community need after field evidence. Professional participation complements the social graph, with verified directories distinct from pet parent roles.

### Business objectives and measurement

| ID | Objective | Primary measure and denominator | Initial status |
|---|---|---|---|
| BO-01 | Activate pet parents | Eligible new sign-ups completing parent onboarding and a first pet within 24 hours / verified eligible sign-ins | Baseline unknown |
| BO-02 | Create local interaction value | Unique weekly activated pet parents with a meaningful reciprocal local interaction; see North Star below | Baseline unknown |
| BO-03 | Improve local discovery | Discovery sessions with at least one relevant visible result or user-confirmed usefulness / eligible discovery sessions; track empty result separately | Baseline unknown |
| BO-04 | Protect community | Urgent and standard cases closed within approved SLA / cases by severity; location exposures and repeat abusive actors tracked | Zero known baseline, no live data |
| BO-05 | Sustainable value | Observed monthly contribution (INR) and retained paid conversion / eligible non-founder active accounts; provider-qualified inquiry evidence | Price, costs unknown |
| BO-06 | Reliable accessible operation | Successful core operations / attempted operations; availability and accessibility targets in SRS | Provisional engineering targets |

**North Star — weekly locally connected pet parents (WLCP).** Count of distinct eligible pet parents who, in a 7-day window, wrote or received at least one comment or reply with another eligible pet parent in the same cluster. Both the writer and the recipient count once, even if the contact went one way. Views, likes, follows, self-replies, staff, test, removed and spam events do not count. Report the absolute count per cluster, and the rate against weekly active eligible parents. The [PRD §2](02-product-requirements-document.md#2-outcome-contract) holds the same definition with floors and targets. No precise coordinates enter analytics.

## 6. Network effects and growth

**Research basis:** Kim (2022) found county-level adopters mattered within a fantasy-sports network but nearby counties did not, supporting concentrated seeding as an analogy, not a forecast for pets [E25](https://onlinelibrary.wiley.com/doi/full/10.1111%2Fjoie.12296). A 2024 systematic review of 52 studies concluded local digital communication can support cohesion unevenly and may compound offline inequalities [E26](https://journals.sagepub.com/doi/full/10.1177/00420980241281502). Local information networks need not create interpersonal ties, as a London Twitter case study demonstrates [E27](https://journals.sagepub.com/doi/full/10.1177/2053951715597457). Track real interactions, not reach alone.

![Growth loop and cold-start gates](visuals/rendered/growth-loop.svg)

*Figure 1.2. The local engagement loop and the gate that must hold before a second area opens.*

Core loop: parent creates pet profile → opts into coarse cluster visibility → sees locally relevant posts → comments or receives reply → returns for relevant response → contributes again or shares a consented invite → cluster diversity/density rises → discovery usefulness improves. No pre-populated fake profiles or comments. Seed real owner participation and human-curated non-personal public information. Provider listings are a secondary discovery/utility loop, not paid demand acquisition until usefulness established.

Cold-start playbook proposed for founder authorization:

1. Compare offline access, existing community satisfaction and actual local needs in Indore and Rajahmundry; city landing pages only evidence advertisements.
2. Choose one neighborhood catchment with recruitable owners and local operators. Recruit via opt-in society/park/clinic channels only when authorized. No private group scraping, spam or false scarcity.
3. Open invite cohort in waves only when real seed contributors exist. Feed empty states suggest broadening to a safe area, following public content or posting voluntarily. No exact-distance fallback.
4. Recruit only verified, willing professionals, starting with informational listings and clear contact permission. Measure listing freshness and confirmed inquiry outcomes separately from contact clicks.
5. Measure contribution concentration, query empty rate, repeat engagement and safety burden before expansion. If participation is sparse, narrow catchment, improve value or stop, rather than enlarging radius indiscriminately.

Channel evaluation without unsupported scores: consented owner referral has trust and density potential but existing-group substitution risk; clinics/shops can recruit real parents yet risk over-commercializing the feed; animal welfare partners can advise on safety but are not a marketing list; opt-in local events may create reciprocal relationships but require welfare and safety controls. Paid national acquisition is premature. Calculate attributable acquisition spend and founder-time cost per activated account by channel; compare cohort retention and contribution before spending.

## 7. MVP and outcome roadmap

MoSCoW qualitative prioritization based on user value, confirmed scope, dependencies and welfare/privacy risk. A Must feature has the smallest necessary path to BO-01–06 or an indispensable release guardrail. No numerical confidence or reach scoring without evidence.

| Priority | MVP scope and rationale |
|---|---|
| Must | Google sign-in, role/profile, pet CRUD, age/terms gate, local feed with media, permitted social interactions, discovery map/list and privacy controls, basic search, report/block, moderation admin, analytics, deletion, free core + configured inactive founder grant policy, basic provider listing approval and contact; safeguards required for any real users |
| Should | Basic notifications, listing freshness/reminders and empty-state onboarding improvements; ship where needed for usable journeys |
| Could after evidence | Feeder attribute and discovery from privacy-reviewed coarse areas, paid enhancements/subscriber billing, expanded non-clinical business tools, wider clusters after density proof; feeder design included, activation subject to welfare gate |
| Won't in MVP | Open DMs and precise live user maps, bookings, care custody, payments for services, reviews claiming completed services, public medical data, mating, sales/adoption transactions, treatment guidance, algorithmic ads, commerce inventory and nationwide rollout |

Sequence: discovery evidence → moderated social cluster pilot → opt-in social MVP launch → strengthen activation and retention → test professional listing demand and optional paid benefits → expand one validated cluster at a time. Architecture, PRD and SRS are provisional design assets until the relevant gate. No live activity authorized by this documentation exercise.

## 8. Validation and stop rules

Use the older [fieldwork protocol](../founder/fieldwork.md) for consent, neutral questioning and safe recruitment. For the revised proposition interview real parents across both cities and both satisfied/unsatisfied existing community users. Ask about the last local discovery request or community post, current group habits, response time, occasions of useful local connection, hesitation about sharing location, and actual recent service inquiries. Do not ask leading questions about enthusiasm or willingness to pay until current behavior is clear. Use a clickable prototype without real location/health data for task comparison.

| Gate | Provisional decision heuristic (pre-register before use) | Failure disposition |
|---|---|---|
| Problem | Sample at least 20 distinct target-segment interviewees per candidate city if founder access allows; at least 40% in selected segment document the same recent consequential or repeated social discovery problem. Report actual n/N and counterexamples | Narrow segment/problem or stop social wedge |
| Comparative utility | ≥20 consented matched prototype tasks, ≥60% complete relevant discovery without unsafe data sharing; collect same outcome using usual substitute; require evidence of meaningful improvement | Improve flow or rethink proposition; no claim of superior outcome |
| Density | In one cluster, test at least 50 eligible opt-in participants if authorized. Proposed >50% of eligible discovery sessions yield relevant visible results; report results and privacy suppressions separately | Cluster too dispersed or product underused; adjust recruitment/interest relevance |
| Retention | Track cohort D7 and W4 with signup dates, count active meaningful participants / eligible activated cohort. Proposed W4 meaningful participation ≥25% in initial bounded test, report exact cohort size; threshold is a heuristic, not industry benchmark | Investigate value/relevance, no expansion if repeat value absent |
| Trust | 100% of released directory records reviewed; no unresolved serious exposure or welfare incident; moderation and grievance handling rehearsed; legal review before real launch | Suspend pilot/launch until mitigated or abandon unsafe mechanism |
| Commercial | Compare free and truthful paid-enhancement choices after retained use and actual costs; test real paid conversion only with separate authorization; estimate retained contribution with actual cash/expense evidence | Continue only funded bounded test; revise monetization or stop if unsustainable |

The thresholds are proposed decision aids, not validated norms or performance promises. A small sample gives noisy directional signals. Record consent, task denominators, failures, missing observations, acquisition and moderator time, adverse events and counterevidence. Do not include precise addresses or pet health records in research exports.

## 9. India legal and trust research

- DPDP Act 2023 and notified DPDP Rules 2025 phased applicability. Commencement notification dated 13 November 2025 sets immediate, one-year and 18-month phases; Rules 1,2,17–21 immediate, Rule 4 after one year, Rules 3,5–16,22–23 after 18 months. Design consent, purpose limitation, age handling, rights, secure deletion and grievance workflows now. Obtain qualified India legal review of applicability at actual launch. [E18](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf), [E19](https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf), [E28](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf).
- IT Intermediary Rules 2021 as amended 10 February 2026 generally specify grievance acknowledgment within 24 hours and resolution within 7 days; specific categories have expedited timelines and duly issued orders require separate handling. Publish contact, policy and required information, implement category escalation and seek counsel for classification and latest text. [E17](https://www.meity.gov.in/static/uploads/2026/04/93820275c4f00a64fd82884731b6dec4.pdf).
- Consumer Protection E-Commerce Rules 2020 cover sale of goods/services over digital channels, including digital products. Amendment announced 10 September 2026 effective 1 Jan 2027 strengthens seller and ranking/paid placement transparency, grievance and dark-pattern controls. Whether directory-only and future subscription models fall within specific definitions needs qualified review. [E20](https://consumeraffairs.nic.in/sites/default/files/E%20commerce%20rules.pdf), [E21](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308759&lang=2&reg=48). CCPA 2023 dark-pattern guidelines specifically address manipulative subscription cancellation and privacy settings. [E29](https://egazette.gov.in/WriteReadData/2023/250339.pdf?v=20261210144051).
- **Street-animal feeding carries new legal exposure.** The Supreme Court's 22 August 2025 order limited public feeding to designated areas [E33]. Its 19 May 2026 judgment (2026 INSC 506, paras 71–74) requires groups feeding or maintaining dogs on educational campuses to file an affidavit accepting tortious liability, and raises the same accountability question for feeders generally [E32](https://api.sci.gov.in/supremecourt/2025/41706/41706_2025_2_1501_71480_Judgement_19-May-2026.pdf). A public list of feeders could therefore expose them to legal claims as well as harassment. Feeder discovery stays off until counsel and welfare partners review it.
- **App-store rules shape the product.** Google Play and Apple both require reporting, blocking and moderation for user content, and in-app account deletion; Play also requires a web deletion link [E35–E37]. Apple guideline 4.8 calls for an equivalent privacy-preserving login where a third-party login such as Google is used [E35]. Google-only sign-in is therefore workable on Android but probably needs a second option on iOS (decision OD-05).
- Vet listings require verifying relevant registration and allowed professional claims. Existing official-text research in [original competitor §6](../founder/competitors.md#6-gap-threats-and-defensibility) highlights Veterinary Council Act and VCI ethics restrictions on referral economics. Boarding and feeders have state/local welfare and privacy questions. No diagnosis, breeding or animal sales. No claims of legal compliance or actual provider registration.

## 10. Recommendation and unresolved disagreement

Proceed with discovery documentation. Iterate the social-first concept through founder-approved evidence gathering before build; no evidence supports an immediate large release. The earlier board's service reliability and paid-care arguments remain credible where there is proven need, but the caretaker/vet economics and operating risks are larger than a lightweight community MVP. Social discovery is less operationally intensive than care custody, yet its cold start and monetization risk may be equally decisive. If the local social graph fails to achieve useful repeated interactions, do not compensate with more categories or a subscription paywall. Review founder access, exact geography, age, consent, founder allocation, monetary benefits, support staffing and legal requirements before real registration.
