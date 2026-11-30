# LUNA STONE NATAL MEDALLION — PROJECT CHECKPOINT v6

**Date:** 2026-11-30  
**Current master control:** `LUNA_STONE_NATAL_MEDALLION_MASTER_PROJECT_CONTROL_CONTINUITY_RECORD_v1_6.md`  
**Master blob SHA:** `c09c1aa2de585c06a7362d7f65dc362109d865eb`  
**Status:** Refinement 04 is the sole active construction geometry. Both 80 mm physical and 120 mm digital tracks remain active. Not a fabrication release.

## 1. Geometry decision — CLOSED

Rick explicitly directed that **Refinement 04 is the UPDATED SPEC** and is the current geometry for all forward construction.

- Active SVG: `Luna_Stone_Natal_Medallion_Conjunction_Refinement_04.svg`
- GitHub blob SHA: `cdac165886a17d3c707dfc6e9f3bfc1a41b49484`
- SHA-256: `79c353ffa7db5d82986b8b8ad03cbc353fb26f68c5a25da78dad05e1e0dfdc6d`
- Saturn center: (601.73801, 522.15115).
- Neptune center: (645.19199, 500.05885).
- Shared station datum: (623.46500, 511.10500).

Refinement 03 is retained as historical source/provenance only. It is not a competing active specification. No further geometry-authority decision is required.

## 2. Clearance discrepancy — RECONCILED

The earlier Refinement 03 values were different boundary measurements:
- 0.141904 mm: circle-path gap.
- 0.030309 mm: visible-stroke gap.

Both values were correctly calculated for the older graphic boundaries. Neither is the active physical setting clearance under Refinement 04.

Current Refinement 04 3 mm setting study:
- Stone face diameter: 3.000 mm.
- Face-to-face gap: 0.400 mm.
- Radial wall: 0.150 mm each.
- Outer diameter: 3.300 mm each.
- Center-to-center spacing: 3.400 mm.
- Outer wall-to-wall plan clearance: 0.100 mm.

The 0.100 mm value is not a structural web. The design direction is a continuous common carrier with two separate stone seats and two separate retaining elements. The carrier supplies the load path. Its minimum section, depth, alloy and manufacturing route remain to be designed and validated.

## 3. Active CAD correction

Created:
`Luna_Stone_Natal_Medallion_Ten_Setting_Construction_Assembly_v0.4.scad`

- GitHub blob SHA: `a13fdfb330a7f24cf72cc99b0609565c5371de1b`.
- Default mode renders Refinement 04.
- Refinement 03 remains available only as a historical comparison.
- Uses the updated Saturn/Neptune centers and midpoint datum.
- Source read-back verified.

OpenSCAD compilation and STL validation of v0.4 have not yet been run. Earlier v0.3 validation does not automatically validate v0.4.

## 4. Engineering bases updated

### 80 mm Core-Body Architecture Basis v0.2
- Blob SHA: `f627c9d8cbb098d84f1b3359a6b3532d574efae7`.
- Refinement 04 geometry control and active clearances recorded.
- 80.00 mm body diameter and 6.67 mm nominal core depth preserved.

### Ten 3D Setting Interface Engineering Basis v0.2
- Blob SHA: `878b009684fd2c7336b715ac44ada188675ac44e`.
- Refinement 04 source control recorded.
- 3 mm Saturn/Neptune study and common-carrier direction recorded.

## 5. MATERIAL ALPHA™ designation

Current directive:
`MATERIAL_ALPHA_UNIFIED_MULTIFUNCTIONAL_PLATFORM_GOVERNING_DIRECTIVE_v1_1.md`

**MATERIAL ALPHA™ — A MATERIAL INVENTION OF THE IFD DIGITAL LABORATORY.**  
**MORE REAL THAN REAL.**

Directive blob SHA: `a237ae501b81e0e0059ca309dc56a2a34f634209`.

This is the platform's design/invention designation, not a claim that a final physical material composition has been manufactured or experimentally verified.

## 6. Current authoritative record

`LUNA_STONE_NATAL_MEDALLION_MASTER_PROJECT_CONTROL_CONTINUITY_RECORD_v1_6.md` is the current master control record. Sections 53–57 record the Refinement 04 decision, clearance resolution, active CAD, updated engineering bases, and next action.

## 7. Next executable action

**Build the common 80 mm structural carrier/body topology around Refinement 04.**

- Integrate all ten setting assemblies.
- Keep Saturn and Neptune seats separate.
- Integrate their two retainers into a continuous common carrier.
- Calculate actual local carrier web, axial relief, portrait-insert clearance, and the complete 6.67 mm core-body stack.
- Preserve unknown dimensions as TBD until calculated and reviewed.

Do not revisit the geometry-authority decision. Do not treat the 0.100 mm plan gap as the structural bridge. Do not claim physical validation or fabrication readiness.
