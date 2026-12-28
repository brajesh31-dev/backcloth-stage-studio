# Symbolic plane geometry

## State

The model has four immutable plane identities: horizon, portal, screen and wing. Each preset identifies one of four original palette and offset arrangements. The state has one scene ID, one integer viewpoint in the inclusive range −12 to 12, and four plane records. Each record has unique ID, unique rank in 0–3, integer offset in −30 to 30, and Boolean visibility. This is a bounded representation of drawn scenery in a fictional 640 × 360 graphic-unit window. It is neither world-space geometry nor physical perspective.

Scene presets default to rank order Horizon, Portal, Screen, Wing, all visible and viewpoint zero. The independent offsets are:

| Scene | Horizon | Portal | Screen | Wing |
| --- | ---: | ---: | ---: | ---: |
| Ochre | 0 | −8 | 12 | 0 |
| Salt | 0 | 10 | −10 | 0 |
| Midnight | 0 | −12 | 6 | 4 |
| Vermilion | 0 | 8 | −6 | −4 |

Each scene also has its own four authored colors. Scene names and palette constants are fixed source data, not arbitrary user inputs. Their vector stage motifs are symbolic shapes that share a common coordinate window, distinct from the four separately composed large portfolio plates.

## Edits and validation

Current state validation checks the scene ID, viewpoint, array size, all identity/rank uniqueness, each rank/offset bound and visibility type before applying an edit. Selecting a scene constructs a fresh valid preset state. A view edit changes the global viewpoint only. An offset edit changes one plane without modifying any other. A visibility edit changes one plane's Boolean without removing the record or rank.

Rank movement is an exchange, not insertion or an unconstrained numerical setting. If a plane with old rank r requests another occupied rank s, the plane currently at s receives r, and the selected plane receives s. All other records are unaffected. When r equals s this is a no-op. The transaction returns a new cloned state rather than mutating the input. The original state is preserved for independent validation and undo.

The model rejects unknown actions, invalid identities and out-of-range actions. Nothing is inferred from or delegated to the rendering layer. No file imports, arbitrary angle, arbitrary CSS, arbitrary coordinates or physical simulation are permitted.

## Geometry

For each plane with offset o, viewpoint v and rank r, the x translation is o + v(r + 1). The multiplier is positive for all ranks and increases by one for each nearer rank. Opposite viewpoint signs reverse directional movement. Rank changes affect both the actual paint order and the magnitude of horizontal shift. At viewpoint zero all shifts are zero, but changing order can still alter overlap.

The possible x range is −78 to 78 arbitrary graphic units, reached by offset ±30 and viewpoint ±12 at rank 3. The arithmetic is integer exact. No y displacement, scaling, rotation, real-world distance, aspect correction, vanishing-point model or true optical formula is computed.

The transform function sorts a copied record array in ascending rank. The SVG adapter inserts visible groups in that sorted order, so the painter order is implemented by document order rather than a decorative number label. Each group receives translate(x 0). Hidden groups are omitted entirely from the drawing, but the exact receipt still shows their pose, rank and state. Drawing is clipped to the fixed SVG window. A foreground full-area horizon can cover the other shapes; the display intentionally follows the selected order.

## Undo

The history stores present and past state snapshots. A successful edit appends the cloned previous state and keeps the latest 48 snapshots. The no-op comparison preserves the current history identity and adds no entry. An active-plane selection is UI-only and does not participate in undo. Undo restores the previous complete edited state and removes that past snapshot. No redo stack is provided. Reset constructs a fresh history from the currently selected scene preset, returning its original ranks, colors, offsets, visibility and viewpoint zero.

Scene selection is itself an editable preset operation, so it can be undone. Reset is intentionally different: it clears the history; this is disclosed on the control panel.

## Worked state

Ochre Portal default rank 1, offset −8, viewpoint 0 yields x −8. At viewpoint 7 it has shift 14 and x 6. Setting independent offset 20 gives x 34. Swapping Portal to rank 3 transfers Wing to rank 1. Their translations become 48 and 14; Screen remains rank 2 with x 33, Horizon rank 0 with x 7. Hiding Screen keeps its numerical receipt but omits its drawing. Undo restores Screen and the second Undo restores the original rank order without undoing the earlier offsets.

The native model test independently enumerates all 24 rank permutations, 25 allowed viewpoints and 61 offsets. For each of the 36,600 states, the oracle locates each plane by rank and calculates the expected translation using repeated addition rather than the runtime multiplication; four independent position assertions are made per state. All 384 possible depth exchanges over permutations and planes are checked by an independent array swap; all sixteen visibility subsets preserve the same numerical poses. The browser fixture asserts actual group order, transform attributes, table cells, preset rollback and undo history using native controls. These tests establish a toy graphic contract, not a physical or engineering validation.
