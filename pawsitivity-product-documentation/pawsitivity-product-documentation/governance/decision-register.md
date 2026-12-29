# Decision register

**Version 1.0 · 26 December 2026**

## Summary

Three lists, kept apart on purpose. **Confirmed** means the founder said it in the current directive. **Proposed** means this package recommends it and nobody has approved it. **Authoring choices** are how conflicts between sources were handled. Decisions waiting for the founder are in [open questions](open-questions.md).

## 1. Confirmed by the founder

| ID | Decision |
|---|---|
| CD-01 | Google-based sign-in |
| CD-02 | Four primary profile types: Pet Parent, Pet Shop, Veterinarian, Pet Caretaker, each with its own onboarding |
| CD-03 | A parent can have several pet profiles |
| CD-04 | Pet-centered social features inspired by Instagram |
| CD-05 | Discovery of nearby parents, pets and posts is the central proposition |
| CD-06 | Listings for shops, vets and caretakers |
| CD-07 | Opt-in discovery of animal feeders |
| CD-08 | Pet parents are the focus of the first release |
| CD-09 | The first 50 or 500 eligible users receive lifetime free access to defined benefits; later users are monetized |
| CD-10 | India is the first market |

## 2. Proposed, awaiting approval

| ID | Proposal | Why | Alternatives rejected | Where |
|---|---|---|---|---|
| PD-01 | Named areas only: no distance, no distance order | Distance leaks position (E31) | Radius and "nearest first" | [07 §3](../07-security-privacy-and-trust.md#3-location) |
| PD-02 | Being found is a separate switch, off at first, renewed every 90 days | Consent should be deliberate | Visible by default | [07 §3](../07-security-privacy-and-trust.md#3-location) |
| PD-03 | Show people, and name areas on posts, only where 5 or more settled members share the area | Protects early members | No minimum | SR-07.04, SR-04.07 |
| PD-04 | Success measure: weekly locally connected pet parents | Measures conversation, not scrolling | Downloads, likes | [02 §2](../02-product-requirements-document.md#2-outcome-contract) |
| PD-05 | No direct messages in the MVP | Largest harassment route, and hard to moderate | Chat | [02 §1](../02-product-requirements-document.md#1-product-mandate-and-scope) |
| PD-06 | Social core first, listings second | Follows CD-08 and keeps M1 small | Everything at once | [08 §1](../08-delivery-and-validation-plan.md#1-milestones) |
| PD-07 | Feeder discovery built only after gate G4 | Legal and safety exposure (E32, E33) | Launch with the MVP | [07 §6.3](../07-security-privacy-and-trust.md#63-feeders) |
| PD-08 | Community free for everyone; extras paid later | Free rivals; a paywall removes neighbors | Compulsory subscription | [06 §3](../06-business-and-monetization-strategy.md#3-business-models-compared) |
| PD-09 | Founding cap of 50, with a stated option to raise it once to 500 | A cap can be raised, never lowered; the community is free, so the cap does not limit membership | 500 at once; tranches | [06 §4](../06-business-and-monetization-strategy.md#4-fifty-or-five-hundred) |
| PD-10 | A founding place is claimed by accepting terms, not given silently at sign-up | Informed consent; fair to beta members | Automatic at onboarding | SR-16.02 |
| PD-11 | "Lifetime" is a versioned list for the life of service and account | Avoids an unbounded promise (E43) | "Everything, forever" | [06 §5.2](../06-business-and-monetization-strategy.md#52-what-lifetime-should-mean) |
| PD-12 | 14 days to undo a deletion | Mistakes and stolen phones | None; 30 days | SR-21.08 |
| PD-13 | Adults only | Children's data needs a different design | Teen accounts | [07 §6.4](../07-security-privacy-and-trust.md#64-children) |
| AD-01 to AD-08 | Technical proposals: one modular server, PostgreSQL, matching on the phone, Android first, and others | See document | See document | [05 §14](../05-system-architecture-and-data-design.md#14-decisions-proposed) |

## 3. Authoring choices

| ID | Conflict | How it was handled |
|---|---|---|
| WD-01 | AGENTS.md forbids architecture decisions and stage changes without approval; the directive asks for a full package | Architecture written as a proposal. No stage treated as approved |
| WD-02 | The earlier brief postponed a social feed; the directive leads with it | The directive wins. The care-service idea is kept as the pivot |
| WD-03 | The earlier drafts had two North Star definitions | One definition kept, PD-04 |
| WD-04 | Feeder discovery is confirmed in direction but risky in law | Fully designed, switched off, not removed |
| WD-06 | The first draft recommended 500 places for density. Independent review showed the cap does not affect density when the core is free | Recommendation changed to 50 |
| WD-05 | "Later users are monetized" has two readings | Both compared; the second recommended; left as OD-06 |
