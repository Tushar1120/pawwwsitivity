# Quality assurance report

**Version 1.0 · 26 December 2026**

## Summary

The package passed every automated check listed below. Two AI reviewers who had not written it found 38 problems, and all were corrected. This report says what was checked, what was found, and what nobody has checked yet.

## 1. Automated checks

Run with `python3 governance/tools/validate.py`. Results of the final run:

| Check | Items | Result |
|---|---|---|
| Required files exist and are not empty | 19 | Passed |
| No empty files | All files | Passed |
| Internal links, anchors and images resolve | 227 | Passed |
| Every rendered figure is embedded in a document | 30 | Passed |
| Every SVG has a PNG | 30 | Passed |
| Images have alt text and a caption below | 30 | Passed |
| Figure numbers are unique | 31 | Passed |
| Identifiers are defined once | 690 | Passed |
| Every identifier used is defined | 3,488 | Passed |
| Decision references resolve | 8 | Passed |
| Traceability is complete, objective to test | 163 | Passed |
| Requirements CSV matches the specification text | 163 | Passed |
| Every flow and screen is reached by a requirement | 58 | Passed |
| Every threat has a mitigation and each mitigation is used | 47 | Passed |
| Evidence table and CSV agree | 48 | Passed |
| No placeholder text | 19 | Passed |
| Title, version and summary present | 18 | Passed |
| Table rows have equal columns | 100 | Passed |
| No personal paths or email in files | All files | Passed |

**Was the checker itself tested?** Yes. Seven faults were planted in separate copies: a broken link, unknown identifiers, a repeated identifier, a missing matrix row, altered requirement text, a removed figure and placeholder text. Each was caught by the check meant to catch it.

## 2. Other checks

| Check | Result |
|---|---|
| Original project files unchanged (135 files compared by SHA-256 with a copy of the list taken before work) | Passed: 135 of 135 identical |
| Text fits its shape in hand-drawn figures and wireframes | Passed; the drawing scripts stop if text is too wide |
| Figures viewed by eye | All 30 viewed. Lines crossing labels, a cut-off label and one wrong caption were corrected |
| Combined PDF viewed page by page at small scale | Layout sound; no cut-off tables or missing figures seen |
| Browser version | Every in-page link resolves; one document shows at a time; checked at desktop and phone width |
| Word files | First build had missing pictures. Corrected: pictures are now inside the files. One file viewed page by page in LibreOffice; not opened in Microsoft Word |
| Financial tables recalculated | Matched by script and by a reviewer working separately |

## 3. Independent review

Two reviewers worked separately, without editing. One read the requirements, design, architecture and delivery plan. The other read the research, business case, privacy design and registers.

| Most important finding | Correction |
|---|---|
| Posting revealed the area of members who had chosen to stay hidden | Posts name only the cluster unless the author is visible and the area has enough people (SR-04.07) |
| Old fake accounts could be moved from area to area to expose lone members | The seven-day wait now restarts in every new area (SR-07.08) |
| A blocked or banned person could return with a new account | Follower approval, a report reason and linked-account review (SR-06.07, SR-17.07, SR-19.07). Not fully preventable; stated as a remaining risk |
| A harasser could block the victim to stop a report | Reports accepted for content the reporter cannot open (SR-17.08) |
| A deleted founding member could claim a second place | A scrambled identity code is kept (SR-16.14) |
| Two taps at once could confuse a founding claim | Lock first, then check (SR-16.13) |
| Restoring a backup could delete a member who had cancelled their deletion | Reversals are recorded too (SR-21.10) |
| The first beta could not pass its own gate, because some tests needed later features | Requirements retagged to the right release |
| The case for 500 founding places rested on a wrong argument | Recommendation changed to 50, with an option to raise it |
| The economics left out day-and-night report cover | Second scenario added; the first is marked as a best case |
| The handover overstated how sources were checked | Counts by depth of check added |

The remaining findings were contradictions, missing data fields, unclear definitions and wording. In total, 23 requirements were added and several were reworded. The reviewers did not re-read the corrected text; the corrections were checked by the author and the automated checks.

## 4. Not checked

- **No human expert** has reviewed the package: no lawyer, security tester, vet, welfare group or accountant.
- **No user** has seen the screens. Accessibility is a design target, not a result.
- **No acceptance test** has been run, because there is nothing built.
- **Sources:** 16 were not reopened, 5 rest on search excerpts and 3 could not be read. See the [evidence register](../research/evidence-register.md).
- **External web links** were not tested automatically.
