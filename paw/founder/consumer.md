# Pawsitivity — Consumer research stage

**19 December 2026 | 20-buyer quick mode**

**Evidence status:** all buyer choices, simulated circumstances, reasons, objections, potential price answers and quotes are synthetic. Their purpose is to uncover hypotheses and help design real interviews. The actual market need, conversion, willingness to pay, geographic differences and provider participation remain unknown.

## Research design

This stage reuses [idea.md](idea.md), the [board assessment](board.md) (3.67/10, three FUND IF votes), [competitors.md](competitors.md) and the [competitor register](competitors.csv). The board favored comparing planned-travel boarding/sitting (A) and local routine vet coordination (B) while withholding business investment. The competitive stage found overlapping service propositions, existing direct providers, qualitative reports of friction and substantial counterexamples of satisfied owners. No further external research was necessary for this synthetic exercise.

- **Panel:** 20 independent buyer sub-agents, one fictional persona per agent, deterministic seed 7. The original panel.py generated all cards, immutable briefs, check and tally. Codex allowed three active buyer agents alongside the moderator, so the work ran in seven waves of three or fewer. Each agent received its own generated brief and the common pitch.
- **Profile:** 10 per candidate city, split 5 each between illustrative modest (₹120,000–500,000) and higher (₹500,000–1,800,000) annual personal income. Ages 20–64 in the dealt sample. Five loyal users, four budget-first, three infrequent, three careful comparers, three time-constrained and two open to a new provider. Habits span cats, dogs, multiple pets, new/experienced owners, rarely travelling, family care and regular travel. These quotas and ranges were judgment-based synthetic design choices, not local income or population estimates. The requested profile was presented for optional correction before dealing. See [customer.json](customer.json) and [cards](panel/personas.json).
- **Common offer:** A boarding/sitting, B non-emergency clinic appointments, shared ₹99 hypothetical coordination fee paid per completed booking, separate from provider's service charge. Phone/message request, provider acceptance, quoted terms and contact for issues. The ₹99 anchor was chosen as a reversible scenario and is neither an existing price nor a recommendation. All buyers assessed both options in their coming normal month, and the single standard buy flag means at least one paid choice. Each agent identified a single category for the four numeric price answers. Currency is INR, even where the script's generic template uses a dollar sign. See [shared pitch](pitch.md), [panel methodology](panel/README.md).
- **Interpretation:** the same buyers evaluated both options in one pitch. This saves credits and exposes comparative objections, but introduces comparison/framing effects and does not constitute randomized independent category tests. Model outputs may lean agreeable or inherit scenario assumptions, and the fitted sample is intentionally tiny. Treat counts as synthetic scenario outcomes with no statistical inference to actual conversion. A lack of intent in a normal month can reflect no imminent service need. It says little by itself about intent at the actual point of need.

## Panel results — synthetic decisions

**3 BUY · 17 PASS (3/20 = 15% synthetic intent at the hypothetical fee).** All 20 agents returned valid answers; zero skipped. The three YES respondents each said one initial booking, with no observed repeated use. The outcome is a scenario count, not an actual purchase or a numerical estimate of real conversion.

| Choice at ₹99 | Synthetic count | Share of the 20 scenarios |
|---|---:|---:|
| A only — boarding/sitting | 2 | 10% |
| B only — routine veterinary coordination | 1 | 5% |
| Both | 0 | 0% |
| Neither | 17 | 85% |

The standard [results.md](panel/results.md) and [results.json](panel/results.json) contain the original tally. From each agent's explicit A/B tags in its own reason, A = 2 YES / 18 NO and B = 1 YES / 19 NO, with no ambiguity or conflict with the standard buy flag.

| City and illustrative income bracket | n | A YES | B YES | Either |
|---|---:|---:|---:|---:|
| Indore — higher | 5 | 2 | 0 | 2 (40%) |
| Indore — modest | 5 | 0 | 1 | 1 (20%) |
| Rajahmundry — higher | 5 | 0 | 0 | 0 |
| Rajahmundry — modest | 5 | 0 | 0 | 0 |

| Behavior | n | Either YES |
|---|---:|---:|
| Time-constrained planner | 3 | 1 (33%) |
| Budget-first | 4 | 1 (25%) |
| Loyal to known providers | 5 | 1 (20%) |
| Open to discovering a new provider | 2 | 0 |
| Careful comparer | 3 | 0 |
| Infrequent, practical user | 3 | 0 |

Every segment or behavior group is very small (2–5 agents). All three simulated YES cases happened to be dealt in Indore. The two A YES personas share the same assigned habit (relocated with a dog and travel home regularly). The B YES persona has a young dog and difficult work shifts. **Do not infer a geographic or income preference** from the assignment of fictional circumstances. The same young-dog/shift-work habit was dealt to a B NO buyer, P014, who preferred calling a known vet. That disagreement matters more for designing field interviews than the nominal percentages.

### Why buyers pass

The original panel script groups each pass by one primary reason code (17 distinct passes; codes sum to 17).

| Primary reason | Synthetic count | Illustrative synthetic quote, verbatim excerpt |
|---|---:|---|
| Habit/current alternatives | 9/17 | “I already know a boarding place and can arrange it directly when we have a trip planned.” — [P001, synthetic](panel/answers/P001.json) |
| Need/timing | 7/17 | “I have no particular reason to arrange sitting or a clinic visit, and I normally ask friends or neighbours when I need either.” — [P002, synthetic](panel/answers/P002.json) |
| Trust | 1/17 | “I would ask other cat owners and call nearby clinics myself before paying ₹99 to arrange a visit” — [P003, synthetic](panel/answers/P003.json) |

A fee can be a secondary objection even when an agent selected need or habit as its one primary code. Neither a willing-sounding review nor a low fee threshold proves demand. Distinct explicitly stated category-specific reasons in this fictional deck include:

- **A:** 14 of 18 A NO buyers explicitly described no upcoming trip or need for sitting/boarding in the normal month (P002–005, P008–010, P012–014, P016, P018–020). The other four emphasized arranging help with an existing trusted provider/contact (P001, P007, P015, P017). No frequency of real travel can be estimated.
- **B:** seven of 19 B NO buyers explicitly mentioned no upcoming routine need, no reason to book or a healthy pet (P002, P004, P005, P009, P010, P012, P018). Multiple reasons also mentioned direct phone booking or existing clinic relationships, including owners with follow-ups. This raises the possibility that regular care does not translate into frequent paid discovery. Real recurring appointment frequency is unknown.

### Why the three say yes and what makes them change their mind

| ID (synthetic) | Choice and condition |
|---|---|
| [P006](panel/answers/P006.json) | A YES, recent relocation and regular trips; would compare total charges and inspect the provider. Facility/caretaker visit needed or search directly. |
| [P011](panel/answers/P011.json) | A YES, travel and limited trusted local contacts; provider and terms must fit. Would refuse without a responsible person reachable when there is a booking issue. |
| [P019](panel/answers/P019.json) | B YES, routine young-dog visit around work shifts. Would call directly if a free call secured the same suitable time just as easily. |

For the 17 synthetic NO buyers, the moderator coded the verbatim change conditions into mutually exclusive service groups. Each record contributes once:

- **Seven A conditions** (P002, P007, P010, P015, P016, P017, P018). Six involve usual arrangements/referrals being unavailable, with confirmed suitable care and often prior access, transparent terms or backup. One requires an unavoidable trip and the opportunity to inspect suitable care.
- **Ten B conditions** (P001, P003, P004, P005, P008, P009, P012, P013, P014, P020). Eight require a clinic appointment the owner could not secure through their normal route or schedule, and two emphasize an actually honored time or trusted recommended clinic. A useful example is P014: “A confirmed appointment with my usual vet at a time that suits my shifts when I've had trouble arranging one myself.” [Synthetic answer](panel/answers/P014.json).

These are conditional objections, not projected recovered sales. All 17 original flip statements remain available in [results.json](panel/results.json) and individual [answer files](panel/answers/), including those beyond the script's 12-item display.

### Price sensitivity (descriptive only)

All 20 agents supplied four numeric fee responses, with answers ordered from “too cheap” to “too expensive” for the service each chose to discuss. Nine supplied A fee answers (P002, P006, P007, P010, P011, P015, P016, P017, P018) and eleven supplied B fee answers (the remaining IDs). Seven of the eleven B respondents and one of the nine A respondents supplied a “starts to feel expensive” threshold below ₹99. That count is conditional on each persona's self-selected reference category and hypothetical conditions. Some NO buyers gave a hypothetical fee range for a future need yet rejected the fee in a normal month. They are not paying customers.

A single ₹99 fee per completed request may represent very different burdens compared with a multi-night stay or a consultation. The published [competitive price samples](competitors.md#2-advertised-price-comparison) describe underlying services, not fee acceptance. They have different cities and units, and some directory prices are unverified. No price recommendation, pooled pricing curve or founder-pricing analysis is made. Save the raw four answers for later use only if the founder approves the relevant stage and treatment of category differences. Real willingness to pay is unknown.

## Strongest customer-problem hypotheses and current objections

| Hypothesis | Synthetic signals | Existing evidence and plausible disconfirmation | Genuine need to test vs discretionary scope |
|---|---|---|---|
| A — owners without a usual suitable caregiver need confirmed care for a genuine fixed travel date | Two synthetic YES cases share relocation/regular travel; seven synthetic NOs describe service-specific conditions that might motivate a future choice. | **Reported:** favorable local reviews describe repeat kennel use in Indore and daily updates in Rajahmundry; isolated adverse reports raise suitability and care risks. **Observed:** direct and marketplace providers advertise screening and support. Trusted helpers, kennels, or direct repeat arrangements may be better. [Competitor reviews and map](competitors.md#4-customer-and-provider-complaints). | Date- and pet-appropriate availability, facility/person credibility, transparent care terms and price, prior meeting/visit where appropriate, cancellation/backup and responsible escalation are candidate needs. Ongoing chat/feed, rewards, automated matching and cross-service profiles are untested. |
| B — owners cannot readily secure a concrete routine clinic visit that fits their schedule | One time-constrained synthetic YES, ten NO buyers describe future circumstances around unavailable usual appointments or honored timing; the same shift-work scenario also yields NO. | **Reported:** 2024 RedCore mainly-metro survey describes wait/price friction; local qualitative reports and Supertails clinic review illustrate coordination risks. **Observed:** PetCare.AI has appointment panels in both cities and clinics accept direct enquiries. Familiar clinics can give the same experience without extra fee. A provider-controlled queue may persist after the booking. [Competitor research](competitors.md#5-local-market-comparison), [RedCore report](https://redseer.com/wp-content/uploads/2024/10/Indias-Petcare-Market-Opportunities-in-an-Evolving-Market.pdf). | Actual clinic acceptance, known practitioner/location, disclosed fee scope, change/cancellation communication and a credible arrival plan are candidate needs. Records/reminders, generic directories, remote diagnosis, broad retail/community integration are either untested or outside this service's scope. |

**Frequency and urgency:** hypothetical A need is episodic and can be highly consequential for fixed travel dates and absent backup. B routine visits may recur, but the search or scheduling problem may be occasional because owners already have a clinician. It could be valuable to a newcomer, shift worker or owner whose usual appointment route fails. Frequency, magnitude of actual losses and the willingness of eligible owners to pay for either outcome remain unknown. The panel did not interview real households about past experiences.

**Customer acquisition/retention:** a broad always-on pet-care offer may attract people without a service need (17 normal-month passes). Hypothesize permissioned referrals, neighborhood discovery and demand-time visibility for A and B. Verify the acquisition channel at the point of an actual need. Repeat use must justify the fee even after the first introduction, when direct booking may be easier. Retention might be episodic with long follow-up windows; active app use has no validated relationship to repeat care bookings. Acquisition cost, channel access and retention are unknown.

**Product breadth:** evidence supports investigating a human-coordinated care outcome with a small set of trust and confirmation commitments. It has yet to establish the value of any individual feature. The shared pitch did not test unrelated community, commerce, mating discovery, a dashboard or multi-service convenience. Defer those from initial experiments. No technology or implementation decision is approved.

## Provider-side research preparation

The following are **inferences and hypotheses**, informed by the previous competitive research. No provider simulation or real interviews were conducted. Public provider-side reviews of ThePetNest and PetBacker (seven coded records total) described possible lead, wallet/payout, fee, support and restriction issues. PetBacker publicly advertises a 15–25% sitter deduction, but existing adoption, terms and individual acceptance in either candidate city are unknown. [Competitor claims and reviews](competitors.md#4-customer-and-provider-complaints), [PetBacker listed provider terms](https://www.petbacker.com/help-center/pet-service-providers/how-much-does-it-cost-to-be-a-pet-sitter).

| Provider | Principal likely onboarding objections | Key commercial, scheduling, accountability and bypass questions |
|---|---|---|
| Independent vets/clinic owners | Extra requests duplicate reception tasks; no incremental visits; inaccurate slot promises; additional fees, professional ethics, privacy and dissatisfied patients due to queues. | How many routinely bookable slots, how often do walk-ins change them, and who actually accepts/revises a request? What fees have they paid for legitimate scheduling/admin tools, and did these add completed visits? Who owns communication, fee disclosure, outcome confirmation and complaints? Would the owner simply call the clinic next time? Obtain qualified review of a specific lawful model before commercial tests (the prior VCI ethics/registration findings matter). |
| Professional boarders | Already full at holiday peaks with a direct customer base; unsuitable pets or dates drive cancellations; onboarding verification, support workload, commissions and payout uncertainty may exceed incremental margin. | Actual eligible capacity by date/size/species; existing rate/fees, payment terms and actual lead conversion; ability to confirm care fit, meet owners, deliver updates and handle incident/cancellation/backup. Would the facility prefer future repeat stays directly, and which ongoing paid benefit could justify remaining on-platform? |
| Home-based caretakers | Privacy of home, care and liability boundaries, household restrictions, irregular availability, charging on small bookings, verification and unsuitable requests. | Real date/radius/species capacity, scope of service, ability to meet before booking and agree on care, emergency and cancellation terms; actual rates, existing lead/commission/payout experiences and earnings after travel or time. What support protects both parties after an introduction? Can they accept any sustainable fee or only genuinely incremental requests? |

In each case, avoid assuming support for commissions. The plausible provider incentive is additional completed appropriate work and less wasted coordination or administration. Compare that against the cost and existing direct channel. The full [provider questionnaires and experiments](fieldwork.md) cover independent clinics, professional boarding and home-based care separately.

## Validation priorities and recommended decision

**Verdict — ITERATE AND NARROW, with continued real-world discovery only.** The low synthetic response is informative about plausible reasons to reject a generic paid offer. It does not establish demand failure, and the limited YES cases do not establish a viable segment. The strongest hypothesis to investigate first in owner conversations is paid arranged care when an existing trusted route is unavailable and a real deadline or schedule constraint creates consequence. Test both A and B in both cities, followed by a narrower segment only if real evidence warrants it. The prior board and competitor analysis disagreement remains unresolved.

1. **Problem and switching (unknown):** real recent episodes, frequency, urgency/consequences, current alternatives, successful and failed outcomes, search/coordination effort, actual price and who paid. Recruit satisfied owners and no-need cases as deliberately as dissatisfied ones.
2. **Specific advantage (unknown):** compare an honest provider-confirmed suitable date or clinic slot, quote and actual completed care against the best direct or incumbent journey. Document time, wasted trips, failures, total cost and quality of care handling. If a direct call or familiar contact works equally well, reject the extra-fee hypothesis for that segment.
3. **Supply (unknown):** verified eligible provider capacity, willingness to accept a real request, response times, actual completion and failure responsibility. Establish clear safety and privacy constraints and seek qualified review of the specific fee model before any live activity.
4. **Commercial and repeat use (unknown):** actual paid booking/coordination choice, fee acceptance and refusal, acquisition effort, variable contribution, owner/provider repeat choice and risk of bypass. Price statements and free enquiries do not count as payments.

**Requested field artifacts** are in [fieldwork.md](fieldwork.md). It includes neutral retrospective interviews, anonymous data capture, an initial low-cost recruiting tranche, a provider-readiness/availability comparison and separate stages for a real-need switch/fee test and an authorized manual pilot. It specifies the original discovery brief's decision thresholds as proposed heuristics, including specific need reported by at least 40% of a defined target segment (with denominator and adequate follow-up), at least eight participating verified providers for a selected catchment, at least 20 qualified requests and at least 60% confirmed options within agreed time, completed services, actual paying participants and sustainable contribution, plus safety review. These thresholds require authorization and evidence; they are not simulated achievements.

**Proceed** to a later evidence-gathering activity only after explicit founder approval and a bounded research plan. **Iterate/pivot** if meaningful unmet demand is restricted to one customer need or city cluster, or if the fee/workflow needs revision. **Stop** if real owners' established substitutes serve them reliably and economically, provider participation or lawful fee acceptance cannot be secured, or safe dependable fulfillment is infeasible. No investment or development commitment follows from this panel.

No customer/provider contact, service bookings, payments, pricing skill execution, next-stage skill or software work was undertaken. The consumer research stage is complete and awaits explicit founder approval.
