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

Rick has directed that the existing nominal body depths govern:
- **120 mm Digital Construction Master:** 10.00 mm nominal body depth.
- **80 mm Physical Jewelry Edition:** 6.67 mm nominal body depth.

The 80 mm value was originally a 2:3 scale derivative; Rick has now explicitly adopted it as the nominal design baseline. The prior 3.00 mm proposal and exploratory 4–5 mm / 6 mm alternatives are historical only, not active design targets. Do not run the comparative-envelope study unless Rick reopens that question.

**Next actions:**
- **120 mm:** continue the editable 3D body architecture at 10.00 mm nominal depth. Preserve the validated prototype as the baseline and make subsequent changes as versioned derivatives.
- **80 mm:** develop the coordinated physical-design architecture at 6.67 mm nominal depth. Resolve front/reverse sections, portrait retention, all ten gemstone settings, backing/perimeter construction, and bail/load path. Do not blindly scale minimum component dimensions.
- For both tracks, record unknown dimensions explicitly and continue the mandatory engineering sequence.

Both tracks remain active. Refinement 03 remains the authorized front geometry. These nominal depths are design baselines, not structural certification or fabrication approval.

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



## Tab 16 continuity update — overall axial-envelope proposal — 2026-11-30

Rick clarified that 3.00 mm is a proposed **complete-piece axial envelope**, measured frontmost surface to rearmost surface. It includes all projecting structural, portrait, gemstone-setting/stone, decorative-relief, retaining, and attachment features. Individual components may have different thicknesses. The proposal is not a 3 mm plate, a 3 mm portrait insert, or a universal 3 mm component thickness.

Status: proposed and under evaluation; no geometry or CAD was changed. The 3.00 mm target is materially shallower than the 120 mm prototype's 10.00 mm nominal depth and the 80 mm derivative's 6.67 mm scale-derived reference. Those existing designs remain baselines, not values to overwrite. The previously mentioned 4–5 mm and 6 mm alternatives are exploratory comparison values only, not verified minimums or approved dimensions.

The next task is a comparative axial-envelope study for 3.00 mm, 4.00–5.00 mm, and 6.00 mm. It must show full front-to-back functional stack budgets for both active editions, label unknowns rather than inventing dimensions, preserve Refinement 03, and keep the current 120 mm prototype intact. The scope of the proposed envelope (80 mm, 120 mm, or both) must be clarified before it becomes a governing design constraint.

This Tab 16 update supersedes earlier checkpoint continuation wording where it conflicts with this current next action.

## Tab 16 decision — nominal body depths retained — 2026-11-30

Rick explicitly directed use of the existing nominal body depths: **10.00 mm at 120 mm scale and 6.67 mm at 80 mm scale**. The 80 mm value, previously described as a mathematical scale derivative, is now adopted as the nominal design baseline by explicit user direction.

The earlier 3.00 mm overall-envelope proposal and exploratory 4–5 mm / 6 mm alternatives are historical discussion only. The comparative-envelope study is cancelled as the next action unless Rick reopens the issue. No CAD or astronomical geometry was changed by this decision.

Continue both active tracks at their respective nominal depths. The 120 mm prototype remains the preserved baseline; the 80 mm edition proceeds with coordinated engineering at 6.67 mm, without blindly scaling minimum physical sections. These values do not constitute structural certification or fabrication approval.


## Dimensional terminology clarification — 2026-11-30

The 10.00 mm (120 mm edition) and 6.67 mm (80 mm edition) values are **nominal core-body depths**, not maximum assembled front-to-back projections. The 120 mm engineering drawing defines its 10.00 mm core as 2.00 mm face carrier + 6.00 mm internal return/cavity + 2.00 mm backing plate, explicitly excluding gemstones, decorative relief, and bail projection. The 80 mm component split remains unengineered; do not treat a 2:3 scaling of individual 120 mm gauges as physical approval.

A new 80 mm core-body architecture basis has been created. It records the 6.67 mm target, existing 2D setting data, structural concepts, unknown manufacturing inputs, and controlled next steps. The 120 mm body-architecture record has also been corrected to reference the current SCAD blob and clarify the same core-depth distinction.

**Next executable task:** verify the authoritative Refinement 03 source asset in the current working set, then reproduce the ten-setting front-view interference audit and proceed with controlled jewelry-layer studies. Do not alter the astronomical source or invent stone/metal dimensions.


**Supporting design-basis file:** LUNA_STONE_NATAL_MEDALLION_80MM_CORE_BODY_ARCHITECTURE_BASIS_v0_1.md — created in GitHub and read back. It records the 80 mm / 6.67 mm core-body baseline, current 2D setting-envelope references, structural direction, unknown inputs, and next engineering sequence.

## APPROVED & AUTHORIZED — projecting features beyond nominal core depth — 2026-11-30

Rick approved that gemstone projections, decorative relief, and bail projections may exceed the 10.00 mm (120 mm edition) and 6.67 mm (80 mm edition) nominal core-body depths. These are core-body standards, not maximum finished-piece thickness limits. The assembled maximum axial dimension is dimensioned separately. This authorizes the dimensional principle only; detailed projections and structural dimensions remain engineering inputs. No astronomical geometry was changed.


## Production update — Refinement 03 ten-setting front-view interference audit v0.3 — 2026-11-30

The authoritative Library source `Luna_Stone_Natal_Medallion_Conjunction_Refinement_03.svg` was retrieved and materialized in this session. Its 35,972-byte source SHA-256 was independently calculated as `36b20bd322273598e15a68bfd2c2f20fcadc97eaaf8a69103f22f757666c50ad`, matching the hash recorded in the Master Project Control record.

A reproducible SVG geometry audit was performed and saved:
- `Luna_Stone_Natal_Medallion_Ten_Setting_Front_View_Interference_Audit_v0.3.md`
- GitHub blob SHA: `863eb408df82028710b06fe3a04aa6ea91440ba2`
- GitHub commit: `4adabfbfdcfc7b4756a146ed90464dd4008e86d5`
- The saved audit was fetched back from GitHub and its full content inspected.

Results within the 2D SVG scope:
- Ten planetary setting centers and outer circular envelopes extracted from the authorized setting groups.
- All 45 unique pairwise circular-envelope clearances calculated; zero overlaps.
- Closest pair Saturn–Neptune: 2.0346 SVG units (0.2129 mm at the 120 mm edition scale; 0.1419 mm at the 80 mm edition scale).
- Next closest: Mercury–Venus 7.8810 units; Mars–Jupiter 13.9404 units.
- Gold-edge pad-to-pad clearances for those three pairs were positive; no pad-to-pad overlaps detected in those pairs.
- All 27 aspect lines and 54 endpoints checked; maximum absolute radial deviation from the corresponding setting boundary was 0.009 SVG units.
- No astronomical geometry was modified.

This is a 2D front-view geometry audit only. It does not establish calibrated gemstone fit, 3D clearance, setting feasibility, metal sections, tolerances, structural adequacy, or fabrication readiness.

**Updated exact next action:** obtain calibrated cut/profile and dimensional specifications for all ten gemstones. Then develop individual 3D seat and retention envelopes, prioritizing Saturn–Neptune, Mercury–Venus, and Mars–Jupiter. Continue the 120 mm digital and 80 mm physical-design tracks in parallel. Preserve Refinement 03 as immutable geometry and keep unknown stone/manufacturing inputs explicit.


## Ten-stone dimensional input schedule — 2026-11-30

The authorized Refinement 03 SVG was re-retrieved and parsed for the ten gemstone-face circles. Their nominal graphic diameters have been converted to both edition scales and recorded in:
- `Luna_Stone_Natal_Medallion_Ten_Stone_Dimensional_Input_Procurement_Schedule_v0.1.md`
- Verified GitHub blob SHA: `58d1dc3a17deb328a90a6fcd43569fec473553fa`
- Creation commit: `c9d98921a1489a46a85bd3ad4888bc52706c1073`

The schedule was fetched back from GitHub and checked for all ten setting rows and its explicit procurement/engineering controls.

Nominal face-circle diameters (80 mm edition / 120 mm digital edition):
- Sun and Moon: 3.9058 / 5.8588 mm
- Mercury and Venus: 2.7899 / 4.1848 mm
- Mars and Jupiter: 3.3479 / 5.0218 mm
- Saturn and Neptune: 2.0366 / 3.0549 mm
- Uranus and Pluto: 3.6269 / 5.4403 mm

These are 2D SVG face-circle dimensions only. They are not calibrated stone sizes, purchase sizes, or seat diameters. Species, cut, actual face dimensions, total depth, girdle, pavilion/culet, crown profile, tolerance, and supplier data remain TBD. No stone species or cut has been inferred from the illustrative SVG rendering.

**Current exact next action:** obtain actual candidate stone specifications and dimensioned profiles for all ten positions. If stones are not selected, request supplier options against the nominal face envelopes. After measured profiles are available, create per-stone 3D interface inputs and engineer seats, pavilion clearance, retention, adjacent-setting interfaces, and assembly/tool access. Prioritize Saturn–Neptune, Mercury–Venus, then Mars–Jupiter. Preserve Refinement 03 as immutable geometry.


## Production update — ten custom stone manufacturing specification v0.1 — 2026-11-30

Rick clarified that the stones are to be custom-created to the existing medallion geometry, not procured as commercially calibrated stones. The previously created procurement/input schedule is superseded for this purpose by a resolved custom manufacturing specification:
- `Luna_Stone_Natal_Medallion_Ten_Custom_Stone_Manufacturing_Specification_v0.1.md`
- Verified GitHub blob SHA: `6a971aff4cd262a615c985bbe18c25fce70e7557`
- Creation commit: `898ef040fa45efcd77f91bd4c96e55629f0006d0`; subsequent precision correction commit: `aed8c5834fcd018723ce6310e57a65850b7723dc`.
- The final file was fetched back from GitHub; all ten planetary positions, cut/profile definitions, depth fields, and dimensional tolerances were checked.

The specification preserves the assigned materials: Sun ruby; Moon cultured pearl; Mercury emerald; Venus diamond; Mars red coral; Jupiter yellow sapphire; Saturn blue sapphire; Uranus, Neptune, and Pluto black mother-of-pearl with gold planetary glyphs. It defines custom round-brilliant profiles for the five faceted stones, flat-backed cabochon profiles for pearl and coral, and engraved circular inlays for the three mother-of-pearl elements. Girdle and pavilion fields are explicitly marked not applicable where the material/profile has no conventional girdle or pavilion, with the corresponding edge/back geometry specified instead.

The 80 mm face diameters remain the controlling physical dimensions. Diameter tolerance is ±0.020 mm; total-depth tolerance is ±0.030 mm; profile-height tolerance is ±0.020 mm; paired stones are matched within 0.010 mm. The 120 mm dimensions are digital-master equivalents only. Refinement 03 geometry was not changed.

**Current exact next action:** translate the resolved stone profiles into individual 3D setting interfaces. Engineer seat/bearing dimensions, pavilion/culet clearances for the faceted stones, flat-back support and retention for pearl/coral/mother-of-pearl, metal wall/lip sections, and tool/assembly access. Prioritize Saturn–Neptune, Mercury–Venus, then Mars–Jupiter; complete all ten. First-article stone/profile validation and material/process qualification remain required before fabrication release. Continue 80 mm physical-design and 120 mm digital-master tracks in parallel.


## Engineering update — ten 3D setting interfaces — 2026-11-30

Created, saved, and fetched back the preliminary dimensioned interface basis:
- `Luna_Stone_Natal_Medallion_Ten_3D_Setting_Interface_Engineering_Basis_v0.1.md`
- Verified GitHub blob SHA: `923a6ba7e60359645786cf179ebda71c631a6f37`
- All ten positions and schedule fields were checked on read-back.

The exact Refinement 03 SVG was retrieved from the Library and its ten setting groups inspected. Concentric source radii (SVG units) are documented for the outer envelope, gold ring, dark inner ring, and gem-face circle. The proposed interface rules are: seat pocket ID = stone face D + 0.060 mm (±0.010 mm); retaining aperture = face D − 0.080 mm (±0.010 mm); faceted pavilion relief = total stone depth + 0.100 mm; cabochon seat follows the flat-back profile; mother-of-pearl relief includes a 0.050 mm bedding layer. The 80 mm physical scale controls; 120 mm is a 1.5× digital representation.

Critical envelope clearances remain Saturn–Neptune 0.1419 mm, Mercury–Venus 0.5497 mm, and Mars–Jupiter 0.9723 mm. Saturn–Neptune governs the 3D study. No retaining feature may project beyond its original SVG envelope. The document explicitly keeps structural adequacy, local carrier thickness, final wall/keeper sections, portrait clearance, and fabrication release open.

**Current exact next action:** build a parametric 3D assembly from the exact source centers/radii and the custom stone profiles. Model all ten seat, bezel/keeper, and backing interfaces; run full 3D interference and minimum-wall analysis, starting with Saturn–Neptune. Then check every axial relief against the actual 80 mm face-carrier/cavity/backing stack and portrait retention architecture. Refinement 03 remains immutable. No fabrication release until first-article and structural/process checks pass.


## CAD build and expanded footprint audit — 2026-11-30

The parametric 10-setting interface assembly source was created and saved:
- `Luna_Stone_Natal_Medallion_Ten_Setting_Interface_Assembly_v0.1.scad`
- Verified blob SHA: `88c2963ee68101f6e45d94b48e5b46079651b204`.

The assembly was exported to STL using OpenSCAD 2021.01. Mesh validation: 10 connected components (one per setting), each watertight; combined mesh watertight; no inter-setting intersections in the modeled assembly. The intentional bezel-lip/stone-edge contact is not an unintended collision. Combined mesh volume ~144.3338 mm³; bounds X −20.9318 to +19.3918 mm, Y −20.3969 to +18.5820 mm, Z −2.4830 to 0.0000 mm. A desktop PNG preview was unavailable because the headless environment had no X server; STL export and mesh validation succeeded.

A complete decorative-pad footprint check found outward protrusions beyond the first-circle circular envelopes at Mercury (0.2094 mm), Venus (0.4318 mm), Saturn (0.1214 mm), and Neptune (0.1214 mm). Other six settings' pads remain inside. All pad circles were checked against every other setting's outer circle and all other pad circles; no cross-setting overlaps were found. The combined-footprint minimum clearance remains Saturn–Neptune 0.1419 mm. Decorative pads are not physical keeper tabs; mother-of-pearl uses continuous perimeter capture. The 3D interface basis was corrected accordingly.

Build/geometry check record:
- `Luna_Stone_Natal_Medallion_3D_Interface_Assembly_Build_Check_v0.1.md`
- Verified blob SHA: `efcb188fef31d68806dd9a6223c4cbff657b032f`.

**Current exact next action:** integrate the ten setting assemblies into the actual 80 mm body stack and portrait-retention model. Resolve face-carrier thickness, local cavity depth, backing-plate clearance, and attachment structure. Then run full 3D interference and minimum-section analysis, prioritizing Saturn–Neptune, Mercury–Venus, and Mars–Jupiter. Refinement 03 remains unchanged. The body stack, structural sections, process capability, first-article stone profiles, and fabrication release remain unverified.


## Saturn–Neptune midpoint datum alternate-layout study — 2026-11-30

Rick approved the concept of using the midpoint of the original Saturn and Neptune station coordinates as their fixed shared reference datum, with the two physical stones moved outward by equal distances in opposite directions along their original center-to-center axis. This is an alternate physical layout only; Refinement 03 remains immutable.

The source SVG and the existing parametric 3D interface SCAD were retrieved from Library in this session. The original centers are Saturn (604.73, 520.63) and Neptune (642.20, 501.58) SVG units. Their midpoint is (623.465, 511.105), equivalent to (−8.82546, +16.66225) mm in the 80 mm physical XY system. Original center distance is 2.93179 mm; the Saturn-to-Neptune unit vector is (+0.891410, +0.453199).

An exploratory alternate CAD study was created with provisional parameters: equal 3.000 mm face diameters, 0.400 mm clear face gap, equal outward displacement 0.23410 mm from the midpoint, and 0.150 mm radial setting allowance. Resulting centers: Saturn (−9.03414, +16.55615) mm; Neptune (−8.61677, +16.76835) mm. These are study values, not final approved stone or metal dimensions. The midpoint remains a separate astronomical reference datum; physical gemstone centers no longer coincide with it.

Artifacts:
- `Luna_Stone_Natal_Medallion_Saturn_Neptune_Midpoint_Alternate_Study_v0.2.md` — verified GitHub blob SHA `8ec5cc724bf6d35be0863592a46c971eebab5440`.
- `Luna_Stone_Natal_Medallion_Saturn_Neptune_Midpoint_Alternate_Study_v0.2.scad` — verified GitHub blob SHA `e252b212c155e160a7baaa4de3529c3094ccb35c`.
- STL generated from the fetched-back SCAD and validated locally: 10 connected components; combined mesh watertight; all components watertight; consistent winding. This validates the study mesh only, not structural or fabrication feasibility.

The original setting-ring constraint is removed for these two stones in the alternate model. The source circles remain reference geometry. Existing aspect-line termini and decorative pad relationships are unresolved; do not assume they follow the moved stones. Body-carrier thickness, metal sections, seat/retention adequacy, portrait-stack compatibility, and fabrication release remain unverified.

**Current exact next action:** run a controlled comparison of 2.75, 3.00, and 3.25 mm equal face diameters (with explicit face-gap/setting-envelope assumptions) about the fixed midpoint; then resolve the astronomical station-marker and aspect-line registration rule before body integration. Preserve Refinement 03 unchanged.


### Midpoint layout parameter comparison — 2026-11-30

A controlled comparison was run at a fixed 0.400 mm face gap and 0.150 mm radial setting allowance:

| Equal face diameter | Outward offset per stone | Setting OD | Outside setting gap | Mesh check |
|---:|---:|---:|---:|---|
| 2.75 mm | 0.10910 mm | 3.05 mm | 0.10 mm | 10 connected components; watertight |
| 3.00 mm | 0.23410 mm | 3.30 mm | 0.10 mm | 10 connected components; watertight |
| 3.25 mm | 0.35910 mm | 3.55 mm | 0.10 mm | Watertight, but 11 components; retaining element separation requires correction/review |

The 3.00 mm study remains the clean current comparison baseline, not a final selection. The 3.25 mm case is not accepted as-is. No scenario has been checked against the final body carrier/backing/portrait stack or structural minimum sections.

**Updated next action:** preserve the shared midpoint as the astronomical station datum and revise the Saturn/Neptune aspect-line registration to converge on that shared datum rather than follow the relocated physical stone centers. Then correct and validate the 3.25 mm retention geometry and perform local section/interference analysis before selecting a final stone diameter.
