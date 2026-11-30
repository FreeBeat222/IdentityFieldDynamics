# LUNA STONE NATAL MEDALLION — SESSION CHECKPOINT
**Date:** 2026-11-30  
**Checkpoint type:** TOUCHSTONE / continuity recovery  
**Status:** Both project tracks remain active. No design or engineering production was performed during this recovery exchange.

## Recovery performed
Retrieved the current repository copies of:
- `LUNA_RECOVERY_INDEX.md` — blob SHA `e414789cc9987d24bfa710a8fbd8c8bdf090e8bf`
- `LUNA_STONE_NATAL_MEDALLION_MASTER_PROJECT_CONTROL_CONTINUITY_RECORD_v1_0.md` — blob SHA `9e362b8213f7aff43f6f3ea8e149d5805ae97338`
- `LUNA_STONE_NATAL_MEDALLION_SESSION_CHECKPOINT_2026-11-29.md` — blob SHA `2e84d0fbce2e54118fd12c73f8c9f2e8b79cbe93`

The current project control record and checkpoint both confirm the 2026-11-30 correction: the 80 mm and 120 mm editions are concurrent active deliverables. Earlier language demoting the 80 mm work is superseded. The Recovery Index still contains older wording in an earlier section, but its later authoritative correction restores both tracks.

## Governing scope
- **Track A — 80 mm physical-design development:** remains active. Continue its complete design and engineering sequence. Do not call it fabrication-ready before specialist review and validation.
- **Track B — 120 mm digital jewelry master:** remains active. Continue editable digital construction and the coordinated engineering package. It is an additional deliverable, not a replacement for Track A.

Neither track may be suspended, replaced, or deferred by assistant inference. Only Rick may change project scope or priority.

## Mandatory engineering sequence — no silent omissions
1. Preserve and verify authorized front geometry and gemstone-to-planet assignments.
2. Establish complete body architecture: front carrier, continuous full-diameter backing plate, perimeter return, internal cavity, and bail attachment/load path.
3. Dimension front, reverse, and axial/edge sections at each edition's actual scale.
4. Resolve portrait source/crop/aperture, reverse composition, inscriptions, and clearances.
5. Engineer every gemstone setting individually: actual stone profile and calibrated dimensions; seat/bearing; girdle, pavilion, or cabochon accommodation; retention; wall/lip dimensions; setting access; clearances; and relationships to neighboring settings and chart geometry. Prioritize Mercury–Venus and Saturn–Neptune without omitting any other stone.
6. Resolve materials and finish compatibility, relief heights, assembly/joinery, tolerances, serviceability, and inspection criteria.
7. Complete the editable 3D model and coordinated dimensioned drawings; perform geometry, interference, and clearance checks against the actual model.
8. For the 80 mm physical path, obtain jeweler/CAD review; validate sections, joints, bail/chain loads, and proof testing; issue fabrication documentation only after required checks pass.

Unknown values remain explicit open design inputs. Provisional digital parameters must be labeled as provisional. An unresolved input must not be silently omitted or used to halt unrelated progress.

## Current production position
The 120 mm digital engineering drawing v1.0 exists, but it is not a substitute for the complete editable 3D model or the remaining engineering package. The 80 mm project has prior structural/reverse-face work and remaining dimensioning, setting, and verification tasks. This recovery exchange produced no new CAD geometry, engineering calculations, or validation results.

## Exact continuation
Resume production from the existing artifacts and execute the next required engineering work on both tracks:
- **120 mm:** build the editable 3D body architecture from the v1.0 drawing, then integrate the preserved front geometry and develop the remaining portrait, setting, and detail layers.
- **80 mm:** continue the structural/reverse-face usable-area mapping and coordinated construction definition, while retaining all mandatory setting, material, load-path, and specialist-validation requirements.

Maintain a visible task ledger distinguishing completed, in progress, blocked, and open-input items. Do not report a step complete without an artifact or verifiable result.

## TOUCHSTONE control
The governing sequence is **RECOVER → VERIFY → RECOGNIZE → CONTINUE**.
The assistant executes Rick's project direction; it does not independently rewrite scope, priorities, or required engineering gates.

## Production update — 120 mm body architecture prototype v0.1 (2026-11-30)

An editable parametric OpenSCAD source was created and read back from GitHub:
- `Luna_Stone_Natal_Medallion_120mm_Digital_Master_v0.1.scad`
- Blob SHA: `5036358c2691015e29763d12fbcae024300447fc`
- [OpenSCAD source](https://github.com/FreeBeat222/IdentityFieldDynamics/blob/main/Luna_Stone_Natal_Medallion_120mm_Digital_Master_v0.1.scad)

The source defines the 120 mm back plate, 2 mm perimeter return wall, 6 mm return depth, 2 mm face carrier, 10 mm nominal stack, candidate portrait aperture, and two 8 × 12 × 2 mm lug-pad features. Lug-pad placement is explicitly provisional. No gemstone setting or front astronomical geometry has yet been integrated.

OpenSCAD rendered an STL successfully. Mesh inspection reported 120 × 120 × 10 mm bounds, a watertight mesh, consistent winding, and one connected mesh component. This validates the prototype mesh only, not structural adequacy or manufacturability.

Companion model record:
- `LUNA_STONE_NATAL_MEDALLION_120MM_DIGITAL_BODY_ARCHITECTURE_MODEL_v0_1.md`
- Blob SHA: `ed9aec4273d5be61cd848a4da85d3e3c8f917701`
- [Model validation record](https://github.com/FreeBeat222/IdentityFieldDynamics/blob/main/LUNA_STONE_NATAL_MEDALLION_120MM_DIGITAL_BODY_ARCHITECTURE_MODEL_v0_1.md)

**Next production actions:** integrate the unchanged Refinement 03 front geometry as a controlled layer; develop and validate all ten gemstone settings from calibrated stone profiles; continue 80 mm structural/reverse-face engineering in parallel. The 80 mm track remains active. No fabrication approval is implied.

## Production update — native portrait alpha fit (2026-11-30)

Retrieved and inspected the exact-name Library image `portrait_oval_candidate_native.png` (1024 × 1536 RGBA; 2,451,669 bytes). Source SHA-256: `4bbcc2075ecf8e57e97e65b63f41b7a30fc20c81acb59c92174445603a015b82`. The alpha silhouette bounding ratio is exactly 2:3, matching the existing 53.34 × 80.10 mm candidate aperture ratio. The source image was not modified.

Created the alpha-derived candidate aperture profile:
- `portrait_oval_candidate_native_aperture_profile_v0.1.svg`
- Blob SHA: `81be67ca2bc96b24d784cb4d2bcf18fa86889776`
- 70 contour vertices, alpha threshold >=128, 1-source-pixel simplification.

Updated the editable 120 mm OpenSCAD source to import this profile for the backing-plate cutout:
- `Luna_Stone_Natal_Medallion_120mm_Digital_Master_v0.1.scad`
- Blob SHA: `d1791e06a84d71880a8b11023bbccc7f878d3917`

OpenSCAD import/extrusion/subtraction test passed; test plate mesh is watertight and one connected component. This verifies profile import and basic subtraction only. Retaining bezel, edge clearance, portrait insert, reverse-face placement, and physical fit remain open.

Analysis record:
- `LUNA_STONE_NATAL_MEDALLION_PORTRAIT_OVAL_NATIVE_FIT_ANALYSIS_v0_1.md`
- Blob SHA: `59bde4ba5cc9767b5731d208f4ad70385eb7869d`

Next: define the portrait retaining architecture and edge clearance as explicit open inputs, coordinate the aperture with reverse-face structure/bail/inscriptions, and perform equivalent 80 mm review without proportional assumptions for physical retention features.

## Production update — portrait retention architecture study (2026-11-30)

Created `LUNA_STONE_NATAL_MEDALLION_PORTRAIT_RETENTION_ARCHITECTURE_STUDY_v0_1.md` (blob SHA `b107274ad45d5c25ec22cff3bc494e97a4bdb1c9`).

The study separates the visible portrait boundary, actual insert outside boundary, and metal opening/retention boundary. It documents three candidate approaches: stepped seat with keeper lip; separate bezel/retaining frame; bonded insert (not selected as default). It defines the parameter relationships and lists unresolved inputs without assigning unapproved values.

Open inputs include insert medium/thickness/edge profile, assembly direction, retention architecture, fit allowance, retaining overlap, seat depth, keeper section, serviceability, surface presentation, and reverse-face coordinates.

No retention geometry was added to the authoritative assembly CAD. The current alpha-derived opening remains a candidate cutout only. This is deliberate: material and assembly assumptions are not yet established.

**Next action:** obtain or locate an authoritative specification for portrait insert medium and thickness; then determine assembly direction and retention architecture before generating dimensional seat/keeper CAD. Continue 80 mm design development in parallel; no proportional scaling of retention details.

