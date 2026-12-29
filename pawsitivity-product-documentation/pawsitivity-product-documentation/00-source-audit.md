# 00 · Source audit and baseline

**Version 1.0 · 26 December 2026 · Status: completed desk audit; proposed reconciliation**

## Executive summary

The current founder brief changes the strategic entry point from a care-coordination marketplace to a pet-parent-first hyperlocal community. Existing discovery strongly challenges the investment case for either approach: no actual local demand, retained use, provider capacity, payment, or cost-of-service evidence is recorded. The documentation package defines the requested product direction while preserving the earlier research and requiring validation before development or launch commitments.

## 1. Inventory and provenance

The audit covers all readable project research artifacts in the root and `founder/` recursively. A per-file manifest with SHA-256, byte length and format is in [source inventory](research/source-inventory.csv). The recorded hashes provide a preservation baseline. Markdown was decoded, CSVs parsed and JSON parsed. No PDFs, images, or production application files were found within that project research scope. No external personal information, repository internals, credentials or unrelated hidden data were inspected. The `.research-tools/founder-skill/` folder is an installed methodology/code resource; its README and relevant skill instructions provide workflow context, not additional product evidence. No implementation review was performed.

| ID | Original file or set | Relevant sections | Evidence and use |
|---|---|---|---|
| SRC-01 | [Pawsitivity_Business_Discovery_v0.1.md](../Pawsitivity_Business_Discovery_v0.1.md) | §§1–5 product origins, market, jobs, actors; §§6–8 competitor and economics; §§9–11 gates and risks; §13 sources | Hypothesis baseline; national secondary research, provider claims; original prototype described but outside reviewed files |
| SRC-02 | [Pawsitivity_Codex_Research_Playbook.md](../Pawsitivity_Codex_Research_Playbook.md) | §§1–4 methods, tools; §§5–7 guardrails, research stages, safety; §8 references | Method and guardrails; setup examples are historical proposals, not an instruction to install tools |
| SRC-03 | [AGENTS.md](../AGENTS.md) | Entire document | Research boundaries and evidence definitions; current founder directive authorizes provisional documentation stages and overrides prior stage-by-stage approvals |
| SRC-04 | [founder/idea.md](../founder/idea.md) | Entire document | Earlier marketplace concept, candidate payer, cities and prototype context |
| SRC-05 | [founder/board.md](../founder/board.md), [brief](../founder/board/brief.md), [offers](../founder/board/offers.md), [monopoly](../founder/board/monopoly.md), [product](../founder/board/product.md) | Votes, independent conditions and competing entry wedges | AI framework evaluation; independent disagreements retained, no investment endorsement |
| SRC-06 | [founder/competitors.md](../founder/competitors.md), [CSV](../founder/competitors.csv) | §§1–7 and traceability; provider prices, city examples, reviews and regulation | Prior 19 December 2026 public claims/reports; visible listings are not verified active supply |
| SRC-07 | [founder/consumer.md](../founder/consumer.md), [customer.json](../founder/customer.json), [pitch.md](../founder/pitch.md) | Panel methodology, synthetic intent, price caveats, validation priorities | 20 fictional buyer scenarios for paid care coordination rather than a social app |
| SRC-08 | [founder/panel/README.md](../founder/panel/README.md), [results.md](../founder/panel/results.md), [results.json](../founder/panel/results.json), [personas.json](../founder/panel/personas.json), [panel.json](../founder/panel/panel.json), briefs/P001–P020 and answers/P001–P020 | Entire data set, output and tally | Immutable synthetic input/output; not consumer research; do not extrapolate the fee or geographic preferences |
| SRC-09 | [founder/fieldwork.md](../founder/fieldwork.md) | §§1–7: consent, neutral interviews, provider segments, tests and gates | Prepared protocols; no execution or observed interviews |
| SRC-10 | Current founder execution directive | §§3, 7–13 current product direction and requested design | Governing product-direction input; explicit unresolved decisions and prohibition on production implementation |

## 2. Requirements reconciliation

| Domain | Confirmed in current directive | Useful inherited constraint or recommendation | Unresolved / treatment |
|---|---|---|---|
| Identity | Google authentication, four role types, role-specific onboarding | One human account can serve multiple roles (SRC-01 §5) | Multi-role behavior proposed; no separate identities |
| Pets | Multiple pet profiles per parent; relevant pet information | Minimal data collection; ownership controls | Optional fields, lifecycle, pet types; no medical dossier |
| Social | Pet-centered feed, local user/pet/post discovery | Consent, block/report, safe introductions | Engagement mechanics, ranking and target density are hypotheses |
| Location | Central product proposition | Coarse location, no residential coordinate disclosure | No agreed radius or precision; permission alternatives and visibility controls proposed |
| Providers | Shops, veterinarians and caretakers can publish service/professional listings and contact info | Verification, claim freshness, state-specific rules | Directory/contact only for initial release; no booking, care guarantees, payments, diagnosis or drug/animal sales |
| Feeders | Opt-in discovery | Do not expose sensitive addresses or animal congregation sites | Discovery as an optional attribute rather than fifth primary role; welfare review required |
| Revenue | Early cohort of first 50 or 500 eligible users receives defined lifetime free benefits; subsequent monetization | Prove customer benefit, sustainable contribution, clear terms | Cohort cap, eligibility dates, benefits, prices and payer remain founder decisions |
| Technology | No finalized stack | Earlier brief names a Node.js/React/MongoDB college prototype | No local code identified; condition and migration unverified. Architecture in this package is a proposal only |
| Geography | India | Indore and Rajahmundry candidates | Launch micro-market chosen through founder access and evidence, not city-wide assumptions |

## 3. Conflicts, duplicates and outdated assumptions

- **Wedge:** SRC-01 §7 and SRC-05 favor vet scheduling or travel boarding; the new directive explicitly prioritizes social discovery. Compare alternatives in discovery and keep a pivot path. The prior marketplace revenue arithmetic cannot be re-used as forecast for the new product.
- **MVP:** SRC-01 §10 defers community feed and app; the current brief requires both as planning scope. Proposed MVP social flows are subject to a real local density and demand gate. Marketplace booking, custody, sales, clinical advice and reproductive matchmaking remain excluded.
- **Approval:** historical documents prohibit moving between business stages without explicit approval. The current founder gives explicit authorization for this unattended documentation lifecycle, with no approval of provisional decisions or real-world contact, transactions or pilot. Preserve meaningful gates for subsequent execution.
- **Legacy prototype:** no implementation files were present in the audited scope; no architecture, performance, functionality, security or data migration claims may rely on the legacy description.
- **Redundant evidence:** SRC-01 competitor list, SRC-05 board evidence, and SRC-06 research overlap. Treat citations as shared evidence, never independent confirmations. Likewise SRC-07 and SRC-08 are analytics and raw output of the same simulation.
- **Price anchor:** ₹99 per completed coordination booking from SRC-07 is illustrative. It does not establish subscription pricing. The generic dollar signs in some synthetic output represent INR, and the category-specific price responses must not be pooled.
- **Original matching premise:** one Great Dane mating anecdote is a problem hypothesis; it does not justify breeding features or market sizing. Animal sales, breeding referrals/matching and veterinary diagnosis are excluded.
- **Playbook examples:** the December 19 tool instructions and cost assumptions are historical context. Use installed read-only tools only. No credentials, setup commands, sign-ins, installations or commercial services were needed.

- **Approval and architecture limits.** [AGENTS.md](../AGENTS.md) bars architecture decisions and advancing stages without approval. The current directive explicitly asks for architecture and full documentation, and AGENTS.md says current founder instructions win. Architecture here is therefore a *proposal*; no stage, build or pilot is treated as approved.
- **Inherited package drafts.** Documents 00–04 were first drafted by an earlier automated run and completed in a second run. The second run corrected: two different North Star definitions; release tags that marked gated features as MVP; one-pet versus many-pet post tagging; clashing persona names; a missing age gate, recovery window, web deletion route and grievance deadlines; and one competitor claim (DogPack) that its cited page no longer supported.

## 4. Missing evidence and decision gates

Real owner interviews, activity frequency, local search and group habits, geographical density, incumbent satisfaction, provider registration and participation, retention and willingness to pay are missing. No validated audience size, CAC, gross margin, moderation cost or founder support capacity exists. New market evidence must be assessed relative to the original research's date and method. Research claims in [01](01-product-discovery-and-market-research.md) identify whether observed/public, reported, inferred, hypothetical or unknown.

The previous board voted **3 conditional / 0 unconditional / 0 pass**, equal-weight score 11 ÷ 3 = 3.67/10 for the older concept. The synthetic panel produced 3/20 stated paid choices under a different service pitch. Neither is a product approval. Preserve planned fieldwork as a reusable asset; obtain founder approval and consent before any live activity. Proceed with documentation, iterate with real validation before building, and pivot or stop if the social proposition fails.

## 5. Audit completion and limitations

All files identified by the manifest decoded or parsed successfully. This audit inspected human-readable content and structured synthetic outputs as a data set, without conducting fresh interviews or treating data provenance as empirical. Source register section references substitute for page numbers in Markdown sources. Relevant installed Founder and BMAD frameworks inform evaluation and documentation, adapted for the available Codex environment. A complete product implementation, older code and any non-project documents were outside the audited material. No original source file was modified.
