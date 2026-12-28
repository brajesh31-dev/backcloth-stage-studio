# Verification and deployment

Run npm test at the repository root with Node 20 or later. Eight native suites verify four presets, the independent 36,600-state geometry oracle (24 permutations, 25 viewpoints, 61 independent-offset possibilities), 384 occupied-depth swaps, all 16 visibility subsets, exact worked state and undo, bounded history/no-op/preset rollback, invalid state and actions, and static page/canonical/art/version references. The geometry oracle uses repeated addition, not the runtime multiplication, and resolves each expected identity independently by rank. The permutation oracle exchanges an array of expected ranks without using the model's plane lookup and swap function.

The static suite verifies ten HTML documents, nine exact canonical URLs, eleven distinct SVG source files, direct relative references and version hashes, and the CSP promise. Native JS syntax is checked separately. All version queries use the first twelve SHA-256 hexadecimal digits of each referenced file. If the model changes, update the version in lab.mjs and then update that app's hash in lab.html. CSS and SVG versions must be updated in every referencing page. These identifiers help cache freshness, not origin authentication.

The actual browser fixture requires pinned Playwright 1.62.1 and an already available Chrome-family browser executable. In an approved environment set CHROMIUM_PATH to the existing executable. Do not invoke a browser installer. The fixture serves only exact known static paths on a loopback HTTP server under the project prefix and the original 404 for other paths.

Each of the eight browser journeys visits home, work, all four scene pages, studio and privacy, verifies completed illustrations and no document overflow, then enters the lab using the native navigation link. The initial portal rank1/offset−8/x−8 and order are asserted. Keyboard ArrowDown updates viewpoint to 1 and x−6, direct selection to 7 yields x6, setting offset20 gives x34, rank swap with wing yields portal rank3/x48 and wing rank1/x14. The fixture asserts actual SVG child order and transform attributes, not just table values. It hides Screen (touch on narrow widths), verifies omission from SVG and its retained numerical row, undoes visibility and rank, changes preset to Salt and undoes back to exact Ochre state, resets, checks actual disabled Undo, reduced-motion match, no outside runtime requests, no uncaught errors and exact fixture 404.

The Pages workflow uses full-SHA pinned actions, native tests and actual hosted existing Chrome before uploading only the static site directory. The deploy job receives Pages and identity-token permissions. The separate CodeQL workflow scans JavaScript/TypeScript and Actions. Its result and Pages' result need actual successful execution before any claim of hosted verification. No release workflow, publication to package registries, agency claim or template license acquisition is included.

A local exact HTTP audit checks local bytes, not deployed file availability. The independently deferred wide public exact-byte or deployed 404 audit is not retried under the existing environment access boundary. If the local browser executable is unavailable, do not treat a prepared fixture as a completed actual browser run; wait for the hosted gate.


## Initial hosted and independent live evidence

The initial complete snapshot was 7716373bac2ffabb70ea0f2b9b5082da9f8a6179 with all 46 source paths verified against exact Git blob IDs. [Pages run 52411003151](https://github.com/brajesh31-dev/backcloth-stage-studio/actions/runs/52411003151) passed its configured native model tests, actual browser gate and deployment. The separate [CodeQL run 52411003180](https://github.com/brajesh31-dev/backcloth-stage-studio/actions/runs/52411003180) passed. Four actual alert lists had zero open alerts when independently examined. Main was the only branch, open pull requests and issues were zero, and the repository website/About, sixteen topics, Discussions and branch cleanup were confirmed.

Independent browser verification opened the visible homepage and Stage study and exercised this sequence:

| Step | Observed exact graphic receipt |
| --- | --- |
| Ochre initial | Portal rank1, offset −8, x −8 |
| Viewpoint7 | Portal x6, Wing x28 |
| Portal offset20 | Portal x34 |
| Portal depth rank3 | Actual sorted receipt exchanges Wing to rank1; Portal x48, Wing x14 |
| Undo | Portal rank1, x34 |
| Hide Portal | 3/4 visible; hidden Portal retains rank1 and x34 |
| Reset scene | 4/4 visible, viewpoint0, Portal x−8, zero history |
| Salt Screen preset | Portal offset/x10; Screen x−10 |

This independent live sequence is separate from the native geometry oracle and hosted responsive/motion fixture. All quantities are symbolic graphic units, not real distances or construction/lighting guidance. The initial local HTTP byte verification covered 27 static paths, root alias, local custom 404 and 14 unique version references, plus nine sitemap/canonical URLs and 11 parsed original SVGs. The separate broad direct public byte audit and deployed custom-404 check were explicitly deferred due to the environment access boundary; no result for them is asserted. The local exact HTTP and hosted fixture 404 evidence are not a substitute for that separate audit. Documentation-only follow-up commits trigger new hosted checks whose results must be verified independently. Runtime, artwork, tests and workflows remain byte-identical to the initial snapshot. No rights grant, package or release is implied.
