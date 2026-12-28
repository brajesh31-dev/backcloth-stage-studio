# Backcloth Stage Studio

![Original Ochre Passage editorial plate](site/art/ochre-passage.svg)

**Space before the scene.** An original, fictional editorial portfolio for symbolic scenography, with four separately authored case studies, six additional working drawings, and a native interactive study of plane order and horizontal viewpoint displacement.

This is a static source-preview template, not a real studio or client portfolio. No actual stage, construction, lighting, rigging, engineering, safety instruction, services, transactions, award or client relationship is claimed. All visuals are original hand-authored vector art. The interface is silent and local.

## Contents

- [Open locally](#open-locally)
- [Portfolio structure](#portfolio-structure)
- [Stage study workflow](#stage-study-workflow)
- [Geometry and worked example](#geometry-and-worked-example)
- [Visual system and adaptation](#visual-system-and-adaptation)
- [Provenance and limits](#provenance-and-limits)
- [Project guides](#project-guides)

## Open locally

Use Node 20 or later for the dependency-free native tests. Serve the static folder over HTTP:

```sh
npm test
python3 -m http.server 8080 --directory site
```

Open http://localhost:8080/. The app uses only same-origin scripts, styles and original artwork; no API or backend is required. The native browser fixture is separate and needs a preexisting browser executable and pinned test tool in an approved environment. See [TESTING.md](docs/TESTING.md).

## Portfolio structure

| Page | Purpose |
| --- | --- |
| [Opening](site/index.html) | Oversized editorial typography, first scene, case cards, interactive companion and six drawings |
| [Selected scenes](site/work.html) | Four case concepts and the working-drawing register |
| [Ochre Passage](site/ochre.html) | A repeated warm threshold nested inside another |
| [Salt Screen](site/salt.html) | Pale membranes interrupting a cool flat field |
| [Midnight Aperture](site/midnight.html) | A gold circular field partly enclosed by a dark geometric cut |
| [Vermilion Fold](site/vermilion.html) | Alternating warm slanted panels and boundary shadows |
| [Study room](site/lab.html) | Independent interactive four-plane graphic model |
| [Studio](site/studio.html) | Fictional context and authorship |
| [Privacy and credits](site/privacy.html) | Local state and original artwork notice |
| [Missing page](site/404.html) | Custom 404 and route back to the opening |

The case plates are distinct compositions, not recolored copies of one stage image. The six supplementary plates separately explore repeated thresholds, shadow folds, membrane grids, elliptic fields, ordinal perspective and frame edges. Every source SVG is authored in this project. A separate original favicon uses a small nested shape.

## Stage study workflow

1. Open the Study room using the main navigation or featured link. A fixed 640 by 360 graphic-unit window displays a symbolic arrangement of four planes: horizon, portal, screen and wing.
2. Select one of the four scene presets. A preset sets the original offsets, initial rank order, colors and visibility. The graphic is a separate companion representation inspired by the portfolio concepts, not a reconstruction of a built set.
3. Select an active plane using its native menu. This alone does not edit the model or change undo history.
4. Change the viewpoint from −12 to +12 arbitrary units. All planes shift by an amount depending on rank; nearer planes shift more. Change the selected plane's independent local horizontal offset from −30 to +30.
5. Change a plane's depth rank from 0 farthest to 3 nearest. Another plane occupying that rank swaps into the old rank, so the four ranks remain unique. The actual SVG child order follows the far-to-near order and therefore affects overlap. A horizon moved to the front may obscure other shapes; that is an intentional painter-order effect.
6. Toggle Render this plane. A hidden plane is not drawn, but its offset, rank and exact table row remain present. Re-showing restores it into its correct depth. A fully hidden scene is a valid graphic state.
7. Read the exact plane receipt beneath the stage. It lists settled depth, independent offset, viewpoint-induced shift, final x and visibility. Undo restores the last edit, including an earlier scene selection, across the latest 48 changes. Reset restores the current preset and clears history.

All controls are native, including numeric menus, checkboxes and buttons. There is no timer, no autoplay, no animation requiring pointer motion, no audio, no arbitrary code input, no remote submissions or persistent state.

## Geometry and worked example

The symbolic model uses integer offsets and ranks. For each plane:

```text
view shift = viewpoint × (rank + 1)
final x   = independent offset + view shift
```

The rank multiplier is an authored illustrative parallax rule, not a physical projection model. Graphic units are not distance or stage dimensions. The drawing uses an SVG translation with y fixed at zero. No real focal length, lens, load, camera, light or material calculation exists.

At the default Ochre Passage scene, the Portal has rank 1, independent offset −8, no viewpoint shift and final x −8. Set viewpoint 7: shift is 14 and x is 6. Change Portal offset to 20: x becomes 34. Assign rank 3: the Wing swaps into rank 1. Portal now has shift 28 and x 48, Wing shift 14 and x 14. The SVG paint order changes from Horizon, Portal, Screen, Wing to Horizon, Wing, Screen, Portal. Hide Screen: it is omitted from the actual SVG but still listed in the table with x 33. Undo hides no longer; another Undo restores Portal to rank 1 and x 34. Reset returns the chosen scene to its original preset.

```text
 scene preset + four independent plane records
                   |
         native edit / bounded validation
                   |
       position + rank swap + visibility
           /                      \
  sorted SVG paint order      exact table receipt
       and transforms          including hidden planes
                   |
            bounded undo history
```

See [MODEL.md](docs/MODEL.md) for the complete data contract, exact arithmetic, independent permutation oracle and undo semantics.

## Visual system and adaptation

The portfolio uses a dark velvet-ink field, pale cream copy, rust accent, narrow ledger captions and very large serif display typography. Work pages prioritize a full scene and then two working views rather than a generic card dashboard. The home page mixes a large opening plate with a two-column case index and a paper-colored study-room feature. Six drawings have distinct silhouettes and their own original source paths. The arrangement folds to single-column at narrow viewport widths. An accessible skip link and explicit focus styling support keyboard users.

For adaptation of your own permitted source, update case copy, navigation and exact canonical metadata together. Replace imagery only with assets you are authorized to use, with accurate alt text. Do not present fictional projects as actual built work or client references. Change symbolic presets in the model and preserve the bounded geometry validation; update the oracle and visible color/shape interpretation accordingly. [DESIGN.md](docs/DESIGN.md) describes the layout, imagery and token system.

## Provenance and limits

The official [VOLUM listing on Framer Marketplace](https://www.framer.com/marketplace/templates/volum/) describes an editorial image-led architecture portfolio. Its broad image-first hierarchy is inspiration only. This project is a wholly independent local HTML/CSS/JS implementation; no template was bought, remixed, copied, downloaded or licensed. No listing photography, copy, code or proprietary asset is present. The listed marketplace template's limited license is not transferred to this project.

No original source distribution license, registry package or release is granted or configured in this candidate. It is not an official Framer template or submission and is not licensed under that listing's terms.

## Verified hosted preview

The initial exact 46-path source snapshot ([7716373bac2ffabb70ea0f2b9b5082da9f8a6179](https://github.com/brajesh31-dev/backcloth-stage-studio/commit/7716373bac2ffabb70ea0f2b9b5082da9f8a6179)) passed the [Pages verification and deployment gate](https://github.com/brajesh31-dev/backcloth-stage-studio/actions/runs/52411003151) and [CodeQL gate](https://github.com/brajesh31-dev/backcloth-stage-studio/actions/runs/52411003180). [Open the fictional portfolio](https://brajesh31-dev.github.io/backcloth-stage-studio/) or [visit the stage study](https://brajesh31-dev.github.io/backcloth-stage-studio/lab.html).

An independent live browser check opened the portfolio and the Study room. Ochre Passage began with Portal at rank 1 and offset/x −8. Viewpoint 7 gave Portal x6 and Wing x28; Portal offset20 gave x34. Assigning Portal rank3 swapped Wing into rank1, with visible sorted receipt and Portal x48/Wing x14. Undo returned Portal to rank1/x34. Hiding Portal left 3/4 planes visible while its rank and x34 remained in the receipt. Reset restored 4/4 visible, viewpoint0, Portal −8 and empty history. Salt Screen preset displayed Portal offset/x10 and Screen x−10. These figures are arbitrary illustrative graphic units, not physical dimensions or stage design.

All four independently inspected security alert lists contained zero open alerts at the check. This is a snapshot of repository and software verification, not a guarantee of future security or functionality. The separate broad public direct exact-byte and deployed custom-404 audit was deferred due to the environment's access boundary; local exact-byte and hosted fixture results are distinct.

## Project guides

- [Model and independent geometry](docs/MODEL.md)
- [Original art and visual design](docs/DESIGN.md)
- [Provenance and creative limits](docs/PROVENANCE.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Testing and deployment](docs/TESTING.md)
- [Security and privacy](SECURITY.md)
- [Contribution guide](CONTRIBUTING.md)
- [Support](SUPPORT.md)
- [Rights notice](NOTICE.md)
