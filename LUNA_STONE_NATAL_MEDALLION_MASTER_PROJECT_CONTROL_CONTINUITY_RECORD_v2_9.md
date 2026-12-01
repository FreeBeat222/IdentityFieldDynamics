# LUNA STONE NATAL MEDALLION
## MASTER PROJECT CONTROL & CONTINUITY RECORD — v2.9

**Date:** 2026-12-01  
**Record type:** Successor continuity control record; Sections 1–70 of v2.8 are carried forward unchanged, with Section 71 added.  
**Previous master:** [v2.8](https://github.com/FreeBeat222/IdentityFieldDynamics/blob/main/LUNA_STONE_NATAL_MEDALLION_MASTER_PROJECT_CONTROL_CONTINUITY_RECORD_v2_8.md)  
**Previous master blob SHA:** `674cbca9aaeb48bb0209724cbec856417e06eba6`

This successor records the public-source specialist candidate screen for the approved enamel portrait. It does not supersede or erase any earlier design authority, protected requirement, evidence boundary, or historical section.

---

## 62. Saturn–Neptune integrated common carrier v0.2

**CAD asset:** `Luna_Stone_Natal_Medallion_Saturn_Neptune_Integrated_Carrier_80mm_v0_2_integrated.scad`  
**CAD blob SHA:** `6d3572f7ef819fcfe4a9fa59ba60d3666f7d7098`  
**CAD creation commit:** `5825d91dd4c2981d45c078ce9fd82a9efdf60b03`  
**Validation record:** `LUNA_STONE_NATAL_MEDALLION_SATURN_NEPTUNE_INTEGRATED_CARRIER_VALIDATION_v0_2.md`  
**Validation blob SHA:** `9f0081f24e56ba2cf6c6a7f9df32886c1746b6eb`  
**Validation creation commit:** `2d9e34f8ea6ffceffebad4a9a85e3340c482cea6`

### 62.1 Geometry integrated

The v0.1 capsule envelope has been advanced to an integrated 3D carrier study with two independent, profile-derived seat cavities:

- Saturn: 3.060 mm girdle seat; profile-following pavilion relief; 0.100 mm axial culet clearance.
- Neptune: 3.060 mm flat-sided mother-of-pearl inlay pocket; 0.050 mm bedding depth.
- Common carrier: continuous capsule-shaped volume; 6.670 mm nominal core-body depth.
- Independent retaining lips: separately parameterized and separately exportable.
- Refinement 04 station datum and axis retained.
- Stone face diameters, 0.400 mm face gap, 3.300 mm setting envelope, and 3.400 mm center spacing retained.

The coordinate convention is now explicit: carrier front/girdle datum z=0; carrier extends rearward to z=-6.670 mm; Saturn crown projects to z=+0.450 mm; Saturn pavilion extends rearward; Neptune face is at z=0 and its flat back extends rearward.

### 62.2 Derived geometry — not structural approval

- Available radial carrier section: (3.300 - 3.060) / 2 = **0.120 mm**.
- Nominal inter-seat web in the full-diameter region: 3.400 - 3.060 = **0.340 mm**.

These are geometric consequences of current inputs, not approved minimum gauges or evidence of structural adequacy. The 0.120 mm radial section requires particular attention in subsequent material/process and structural evaluation. No protected stone or front-face geometry has been reduced.

### 62.3 Computational validation

OpenSCAD CGAL compilation succeeded.

- Carrier-only export: one connected, watertight solid with consistent winding.
- Stone export: two separate watertight solids with consistent winding.
- Retainer export: two separate watertight solids with consistent winding.
- Aggregate assembly export: suitable as an assembly visualization; it is not a single watertight mesh because the retaining lips intentionally overlap their stone/seat contact zones.

Carrier-only mesh: 1,836 triangular faces; approximately 6.33084 × 4.84090 × 6.67000 mm bounding extents; approximately 120.6932 mm³ mesh volume.

Stone mesh: two solids, 1,528 triangular faces total.

Retainer mesh: two solids, 2,048 triangular faces total.

The validation record contains the full export inventory, mesh status, hashes, and limitations. These results validate the generated geometry and mesh integrity only. They do not establish structural adequacy, manufacturability, or physical performance.

### 62.4 Scope still open

The local Saturn–Neptune carrier has not yet been integrated into the full 80 mm body. The following remain outstanding:

- Eight remaining setting assemblies.
- Full 80 mm face carrier, perimeter return, backing, and body closure.
- Portrait interface, bail-root and chain interface.
- Whole-body interference, axial-clearance, assembly-access, and serviceability analysis.
- TG/01 A/B/C material-field implementation and comparative modelling.
- Structural, thermal, fatigue/fretting, corrosion/ingress, and tolerance-stack analysis.
- Physical coupon manufacture, physical testing, procurement, and fabrication.

No fabrication authorization is created by this record.

### 62.5 Next executable operation

**Extend the local Saturn–Neptune integrated carrier into the full 80 mm core-body topology.**

Integrate all ten setting assemblies while preserving the separate stone seats and retainers, Refinement 04 geometry, 80.00 mm body diameter, and 6.670 mm nominal core-body depth. Integrate the perimeter return and backing only from the controlling body architecture basis; leave unresolved gauges and interfaces explicitly TBD. Then map TG/01 candidate material fields onto the integrated volume and begin matched topology comparisons.

---

**TAB 32 STATUS:** The Saturn–Neptune local carrier has advanced from an envelope study to a compiled, mesh-checked, profile-cavity integration study. Full medallion integration remains the next deliverable.


---

## 63. Ten-setting 80 mm core integration envelope v0.1

**Date:** 2026-12-01  
**CAD asset:** `Luna_Stone_Natal_Medallion_80mm_Ten_Setting_Core_Integration_v0_1.scad`  
**CAD blob SHA:** `57fc1340f44c1e9bdb06d156140eb1383fe85458`  
**Validation record:** `LUNA_STONE_NATAL_MEDALLION_80MM_TEN_SETTING_CORE_INTEGRATION_ENVELOPE_VALIDATION_v0_1.md`

### 63.1 Implemented scope

The ten setting interfaces have been placed into one 80 mm coordinate-space study under Refinement 04:

- All ten setting centers are represented.
- The eight non-Saturn/Neptune interfaces use the v0.2 3D interface schedule.
- Saturn and Neptune use the active 3.000 mm face study, 0.400 mm face gap, 3.300 mm setting OD, 3.400 mm center spacing, separate 3.060 mm seats, and 2.920 mm retaining apertures.
- A plan-view common-carrier footprint is retained beneath/around the Saturn–Neptune pair.
- Seat-relief envelopes and retaining-aperture representations are included.
- The 80.000 mm OD × 6.670 mm core-body envelope is present as a reference boundary only.

### 63.2 Computational result

OpenSCAD CGAL compilation succeeded. The exported interface mesh contains nine connected components; all are watertight and consistently wound. The reference body envelope is intentionally omitted from STL export. The validation establishes only the geometry and mesh integrity of the interface-envelope model.

### 63.3 Derived plan-view checks

- Saturn–Neptune outer-envelope clearance: 0.1000 mm; not a structural web.
- Mercury–Venus: approximately 0.5495 mm from rounded source centers; the interface basis reports 0.5497 mm.
- Mars–Jupiter: approximately 0.9726 mm from rounded source centers; the interface basis reports 0.9723 mm.
- Minimum setting-envelope-to-body-boundary margin: approximately 17.2622 mm at Venus; not a perimeter wall gauge.
- Deepest listed cavity relief: 2.483 mm at Sun. The 4.187 mm arithmetic remainder to the core-depth boundary is not an approved backing thickness.

### 63.4 Scope boundary

This is a ten-setting integration envelope, **not** the completed full 80 mm core-body topology. No solid body/material allocation is asserted. Face-carrier thickness, perimeter return, backing thickness, joints, minimum structural sections, and material gauges remain TBD. Portrait interface, bail-root, chain interface, full-body interference/remaining-section analysis, structural simulation, physical validation, and fabrication remain outstanding. No fabrication authorization is created.

### 63.5 Next executable operation

Develop the full core-body architecture around the ten-position interface layout, retaining explicit TBD parameters for the front carrier, internal cavity, perimeter return, backing, portrait clearance, and bail load path. Then run full-body interference, remaining-section, axial-clearance, and assembly-access checks before mapping TG/01 candidate material fields.


---

## 64. Front/reverse coordinate reconciliation v0.2

**Date:** 2026-12-01  
**CAD:** `Luna_Stone_Natal_Medallion_80mm_Front_Reverse_Coordination_v0_2.scad`  
**CAD blob SHA:** `097aacb17f6370bb416feddaf6d2391d89f8c7d1`  
**Reconciliation:** `LUNA_STONE_NATAL_MEDALLION_FRONT_REVERSE_COORDINATE_RECONCILIATION_v0_2.md`  
**Reconciliation blob SHA:** `8f554769c7291dcac5795bad466b21f072a6060c`

### 64.1 Source-origin correction

The active Refinement 04 SVG and Ten-Setting Construction Assembly v0.4 use chart center `(750,760)`. The earlier Front/Reverse XY Transformation Schedule v0.1 and dependent overlay used the earlier Y-origin of 750. The corrected formula is:

- `x_f = (x_svg - 750) × 80/1147`
- `y_f = (760 - y_svg) × 80/1147`
- Provisional reverse view: `x_r = -x_f`; `y_r = +y_f`

The correction shifts all derived Y coordinates by **0.697472 mm**. The v0.1 reverse coordinate schedule and its dependent portrait-overlap values are superseded for active Refinement 04 coordination. The physical front/reverse keying transform remains provisional pending verification against a keyed physical reference.

### 64.2 Corrected portrait projection audit

The native alpha contour paths were retrieved from the Library overlay and compared with the corrected ten-setting centers and current setting-envelope radii.

- Candidate A — centered: plan-boundary crossings at Moon, Venus, and Uranus.
- Candidate B — shifted +3.750 mm toward bail: crossings at Sun, Moon, Mercury, Mars, and Uranus.
- Candidate B has Venus separated by 0.9328 mm; Jupiter is fully contained with 0.4857 mm boundary margin.

These are 2D contour relationships only. They do not establish physical collision, axial clearance, or structural feasibility. Neither candidate is selected.

### 64.3 Open interfaces remain open

Portrait insert medium, manufactured contour, thickness, edge profile, seat, retention, and assembly direction remain TBD. Bail shoulder markers remain schematic references, not engineered lug geometry. Backing aperture, backing boundary, perimeter-return contour, carrier/backing joints, bail attachment geometry, and all material gauges remain TBD. The 6.670 mm core-body depth remains a core-depth target, not a component allocation or finished-piece maximum.

### 64.4 Next executable operation

Verify the physical front/reverse keying reference and obtain/confirm the portrait insert profile and thickness. Then build the coordinated axial section through the nearest front setting, portrait seat/retention, front carrier, backing plate, perimeter return, and bail load path. Preserve both portrait candidates until the required inputs and comparison support a decision.


---

## 65. Portrait source asset verification v0.1

**Date:** 2026-12-01  
**Asset:** `Luna Crowned (CLOSEUP).png`  
**Library source:** `/Luna Crowned (CLOSEUP).png`  
**SHA-256:** `334606660831aa28adbedb57b16149403b1b3d1b773e1b3f636d0e9955ae0b46`  
**Verification record:** `LUNA_STONE_NATAL_MEDALLION_PORTRAIT_SOURCE_ASSET_VERIFICATION_v0_1.md`  
**Record blob SHA:** `304ce4791907b1fa7c7f861199d19e9cd0179702`

### 65.1 Retrieved asset facts

The original Library image was retrieved and inspected in this session:

- PNG, 1024 × 1536 pixels.
- Aspect ratio 2:3.
- RGB color mode; no embedded alpha channel.
- No DPI metadata.
- File size 2,822,632 bytes.

At 35.560 mm nominal width, the exact proportional height is 53.340 mm. The nominal portrait coordination envelope is 35.560 × 53.400 mm, leaving 0.060 mm total difference (0.030 mm per end if centered).

### 65.2 Contour provenance distinction

The stored combined reverse-plan SVG contains two separately stored portrait silhouette paths. The source PNG itself has no alpha channel. Those paths are therefore separate contour geometry, not an alpha channel embedded in the original image. Their original extraction method remains unverified. The v0.2 projection audit used the stored path vertices directly and did not generate a replacement mask.

### 65.3 Status and next action

The original image has not been cropped or altered. Candidate A and B remain unselected. Insert medium, manufactured outside contour, thickness, edge profile, seat, retention, assembly direction, and serviceability remain TBD.

Next: develop a presentation/crop study from the verified full-resolution source while preserving the original. Keep the manufactured insert geometry and thickness unresolved until the presentation treatment and material/process are selected.


---

## 66. Portrait candidate presentation study v0.1

**Date:** 2026-12-01  
**Preview:** `Luna_Stone_Natal_Medallion_Portrait_Candidate_A_B_Presentation_Study_v0_1.png`  
**Preview SHA-256:** `e4fcb3f9bc59aa28550262b80384233bc9ad77eab80e438cc22458bb23deaa03`  
**Study record:** `LUNA_STONE_NATAL_MEDALLION_PORTRAIT_CANDIDATE_PRESENTATION_STUDY_v0_1.md`  
**Study blob SHA:** `911043d896d5329d4dff90466bccd8c5b9a95b98`

### 66.1 Implemented

A side-by-side presentation study was built from the verified original 1024 × 1536 RGB portrait source. The original source was not modified. The same stored portrait contour and 2:3 proportional image scale were used for both placements:

- Candidate A: centered at (0,0).
- Candidate B: shifted +3.750 mm toward the bail.

The corrected setting circles and schematic bail reference points are overlaid for plan coordination.

### 66.2 Findings and boundary

Candidate B moves the crown region closer to the schematic bail zone. The corrected native-contour plan audit shows three setting-envelope crossings for Candidate A and five for Candidate B. These are plan projections, not 3D collisions. Neither candidate is selected.

The portrait source has no embedded alpha channel; the contours are separately stored paths in the prior overlay. Their extraction method remains unverified. The displayed contour is not a manufactured insert outline.

### 66.3 Next executable operation

Review the A/B presentation comparison and verify the physical front/reverse keying reference. Then define the portrait insert medium, manufactured outside contour, thickness, seat, and retention before closing the coordinated axial section. All unresolved body sections and bail interfaces remain TBD.


---

## 67. Portrait-medium status correction — enamel is approved

**Date:** 2026-12-01  
**Controlling decision records:**
- `LUNA_STONE_NATAL_MEDALLION_ENAMEL_PORTRAIT_INSERT_DIRECTION_AND_OPEN_REQUIREMENTS_v0_1.md`, blob `30e07ded061c1d272111dbbc242ee2f235499090`.
- `LUNA_STONE_NATAL_MEDALLION_ENAMEL_INSERT_REQUIREMENTS_SCHEDULE_v0_1.md`, blob `df38fd44c435b527c01672cbcafdd825e81f0ed0`.
- `LUNA_STONE_NATAL_MEDALLION_ENAMEL_INSERT_INTERFACE_ARCHITECTURE_STUDY_v0_1.md`, blob `7ffb1eafa475199d4f704f453a790fde3288612b`.

### 67.1 Correction

The portrait medium is **not TBD**. Rick already approved a traditional enamel portrait on a metal support. Other portrait-medium families are closed unless explicitly reopened by Rick.

Earlier statements in Sections 65–66 and the v0.1 portrait source verification that list the portrait medium itself as TBD are superseded by this correction.

### 67.2 What remains open

- Specific enamel process/type and specialist route.
- Substrate and exact alloy.
- Metal support construction and thickness.
- Counter-enamel formulation and thickness balance.
- Manufactured support-plate contour, distinct from the artwork/enamel contour.
- Enamel image boundary and any bare-metal retention land.
- Edge profile, seat, protective bezel, mechanical retention and serviceability.
- Firing schedule, thermal sequence, finishing constraints, tolerances and qualification evidence.
- Portrait placement A or B and physical front/reverse keying.

The enamel insert is not a structural member. Retention must engage the metal support, not the brittle enamel face or edge.

### 67.3 Updated source record

`LUNA_STONE_NATAL_MEDALLION_PORTRAIT_SOURCE_ASSET_VERIFICATION_v0_2.md`  
Blob SHA: `542f89d78bd0fdbf0adc1024a48ecd9d63dd5c01`.

---

## 68. Enamel insert section concept v0.1

**Diagram:** `Luna_Stone_Natal_Medallion_Enamel_Insert_Section_Concept_v0_1.svg`  
**Diagram blob SHA:** `9a6ff4704f96096c801e54b0b4d669c5b72b14f8`  
**Architecture record:** `LUNA_STONE_NATAL_MEDALLION_ENAMEL_INSERT_SECTION_CONCEPT_v0_1.md`  
**Record blob SHA:** `47d90d57f929c60429a77af2acfcf145697e44b0`.

### 68.1 Functional architecture represented

The dimension-neutral section separates four boundaries:

1. Artwork contour.
2. Fired enamel boundary.
3. Manufactured metal support-plate boundary.
4. Mechanical retention contact boundary.

The leading architecture investigates a metal support plate with a peripheral bare-metal retention land outside the visible enamel image. A receiving shoulder supports the plate, a protective perimeter wall shields its edge, and retention engages the metal support only. Counter-enamel is represented on the reverse as a process-dependent layer.

### 68.2 Unassigned dimensions

No enamel thickness, substrate gauge, support thickness, counter-enamel thickness, retention-land width, shoulder width, bezel height, retaining overlap, clearance, seat depth, alloy, firing schedule, joint or tolerance is assigned.

### 68.3 Next executable operation

Use the approved enamel direction to compare process/substrate systems from the existing Stage 0 data sheet, then prepare a dimension-neutral axial section integrated with the actual front settings and the 80 mm carrier/backing/perimeter framework. Do not select an alloy or assign gauges without process compatibility and first-article evidence.


---

## 69. Enamel substrate and process comparison v0.2

**Date:** 2026-12-01  
**Record:** `LUNA_STONE_NATAL_MEDALLION_ENAMEL_SUBSTRATE_AND_PROCESS_COMPARISON_v0_2.md`  
**Blob SHA:** `48feebf7df754f50a9ef3ff3ff45dd572ea2e005`

### 69.1 Comparison result

The current manufacturer guidance supports three primary desk-study tracks:

1. Oxygen-free electrolytic copper — process baseline and common enameling substrate.
2. Fine silver — precious-metal support candidate with silver-specific clear/undercoat constraints.
3. One exact high-karat gold alloy — precious-metal support candidate; the manufacturer lists karat gold 14K or higher, but the exact alloy must be qualified.

Sterling silver remains conditional. Gilding metal may serve as an optional colour-chemistry control, not a precious-metal support choice.

No winning substrate is established. No alloy or enamel product is selected.

### 69.2 Process constraints

- Thompson's current guidance says to choose by fusing temperature, then fit/compatibility, then colour.
- Its 1000–2000 series is listed for copper, gold and silver, with published COE 258–360; the page does not state the unit/convention.
- General metal-enamel firing guidance is 1450–1500°F and 1–5 minutes, explicitly a starting guide dependent on technique, object size and metal thickness.
- Counter-enamel is recommended to reduce stress during cooling; support thickness and enamel thickness are related.
- V&A documents historical gold/copper portrait supports, counter-enamel and multi-fire colour application; larger supports carry increased warping/cracking risk.

These are source-grounded screening constraints, not a final Luna firing schedule or support design.

### 69.3 Next executable operation

Prepare a concise specialist consultation brief requesting process feasibility, exact alloy compatibility, palette/product recommendations, and first-article constraints. Do not select an alloy, enamel product, gauge, coupon geometry, or purchase items before specialist review. No physical coupon manufacture is authorized by this comparison.


---

## 70. Enamelist / jeweler consultation brief v0.2

**Date:** 2026-12-01  
**Record:** `LUNA_STONE_NATAL_MEDALLION_ENAMELIST_JEWELER_CONSULTATION_BRIEF_v0_2.md`  
**Blob SHA:** `0f1d059b4a2ffa74d9022cb469d9a9cfe5b9259a`.

### 70.1 Updated scope

The brief incorporates:
- Refinement 04 as the active front-face geometry authority.
- Corrected (750,760) chart origin and provisional front/reverse reflection.
- Verified 1024 × 1536 RGB portrait source and separate contour-path provenance.
- Both portrait candidates A/B, neither selected.
- Approved enamel portrait medium.
- Four distinct artwork/enamel/support/retention boundaries.
- Source-grounded copper, fine-silver, and exact-karat-gold candidate comparison.
- Manufacturer firing/fit guidance, counter-enamel and support-thickness relationship, and multi-fire portrait process questions.

### 70.2 Requested specialist output

Feasible enamel process routes, exact alloy compatibility, product-specific palette/undercoat guidance, thermal/assembly sequence, support and counter-enamel constraints, edge protection, metal-only retention, service strategy, and a matched first-article coupon/proof plan.

### 70.3 Authorization boundary

The brief requests technical assessment only. It authorizes no expenditure, material procurement, coupon manufacture, process/alloy selection, dimensional release, or fabrication.

### 70.4 Next executable operation

Submit the v0.2 brief to a qualified enamelist/jeweler and obtain a written feasibility response. Use that response to close the process/substrate evidence gate before assigning insert dimensions or support gauges.


---

## 71. Enamelist specialist candidate screen v0.1

**Date:** 2026-12-01  
**Record:** `LUNA_STONE_NATAL_MEDALLION_ENAMELIST_SPECIALIST_CANDIDATE_SCREEN_v0_1.md`  
**Blob SHA:** `c0b069c1daf682dbbe171cc418a8b1a0a4b31941`.

### 71.1 Screening result

- **First inquiry candidate:** Gillie Hoyte Byrom — specialist in commissioned vitreous-enamel portrait miniatures; documented work includes a 55 × 75 mm copper portrait and an 85 × 140 mm portrait on 18ct gold, both larger than the current 35.56 × 53.34 mm Luna coordination image.
- **Second candidate:** AlterPieces — portfolio documents painted vitreous-enamel portrait work at 30 × 40 mm, including copper with gold foil and under/overglaze techniques; custom size and precious-metal support availability need confirmation.
- **Technical comparison candidate:** Vivid Novel — current portrait commissions on sterling silver and 14K/18K gold, but published standard sizes top out at 22 × 26 mm and the studio states it does not produce photorealistic human faces.
- **Local process resource:** BeMused Creations, Seattle — vitreous-enamel jewelry and local metal preparation are documented; human portrait-miniature capability is not.

### 71.2 Next operation

The consultation brief is ready. Obtain Rick's explicit approval of recipient(s) and the exact material to share before any external contact or image transfer. No specialist has been contacted; no portrait image has been shared; no fee, sample, purchase, or production is authorized.
