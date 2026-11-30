# LUNA STONE NATAL MEDALLION — PROJECT CHECKPOINT v4

**Date:** 2026-11-30  
**Checkpoint type:** Project continuation after TOUCHSTONE; MATERIAL ALPHA Round 05 and geometry reconciliation.  
**Current master control:** `LUNA_STONE_NATAL_MEDALLION_MASTER_PROJECT_CONTROL_CONTINUITY_RECORD_v1_3.md`  
**Status:** Both 80 mm physical and 120 mm digital tracks remain active. No fabrication release.

## 1. Work actually completed in this continuation

### MATERIAL ALPHA Round 05
Created and read-back verified:
- `MATERIAL_ALPHA_ROUND_05_FUNCTIONAL_MATERIAL_DESIGN_REGISTER_v0_1.md`
- Blob SHA: `4883b5cbb2fc3ac625ac7dcfa09f85e314453ea6`

The register defines structural, thermal and interface functions from the medallion's requirements. It proposes a separately fired enamel insert assembled after high-temperature processing as the leading process architecture for investigation. The precious-metal structural alloy, physical sections, enamel support alloy, enamel products and final interfaces remain unresolved.

### Saturn–Neptune geometry provenance
Created and read-back verified:
- `LUNA_STONE_NATAL_MEDALLION_ROUND_05A_SATURN_NEPTUNE_GEOMETRY_PROVENANCE_AUDIT_v0_1.md`
- Blob SHA: `c3eeb4b9dbcbe7070086ae94833c7ca359dce2dd`

Reconciled the two reported original-layout clearances:
- 0.141904 mm between radius-20.00 SVG circle paths.
- 0.030309 mm between visible stroke extents after including 0.8 SVG units of stroke radius on each circle.

These are different boundary definitions, not a contradictory center-distance result.

The audit also distinguished:
- Refinement 03: immutable astronomical geometry authority.
- Refinement 04: verified construction derivative; formal adoption as governing construction standard not established.
- Ten-setting SCAD v0.2: alternate physical study using Refinement 04 placement and 3 mm Saturn/Neptune faces.

### Ten-setting clearance comparison
Created and read-back verified:
- `LUNA_STONE_NATAL_MEDALLION_ROUND_05A_TEN_SETTING_CLEARANCE_COMPARISON_v0_1.md`
- Blob SHA: `c064d16fa8481e556389213d5c9d801252ebc21a`

2D circular-envelope results:
- Refinement 03 original arrangement: Saturn–Neptune path gap 0.141904 mm; Mercury–Venus 0.549677 mm; Mars–Jupiter 0.972306 mm.
- Refinement 04 alternate physical study: Saturn–Neptune outer-wall gap 0.100000 mm; Mercury–Venus 0.549677 mm; Mars–Jupiter 0.972306 mm.
- No pairwise overlaps in either idealized 2D circle model under the stated assumptions.

These values are not structural web thicknesses and do not prove 3D feasibility.

### Comparison CAD
Created and read-back verified:
- `Luna_Stone_Natal_Medallion_Ten_Setting_Comparison_Assembly_v0.3.scad`
- Blob SHA: `da8667067ab901b9b59c03498c8727d2ed823a54`
- Contains Refinement 03 and Refinement 04 alternate layouts as separate selectable configurations, side-by-side by default.
- Uses audited chart origin (750,760).
- Source-level delimiter check passed.

**Not yet performed:** OpenSCAD compile/render, STL inspection, mesh validity, 3D interference, structural web analysis.

## 2. Master control update

Created and read-back verified:
- `LUNA_STONE_NATAL_MEDALLION_MASTER_PROJECT_CONTROL_CONTINUITY_RECORD_v1_3.md`
- Blob SHA: `56968859ec202beac3447c390063153730413274`
- Preserves v1.1 and adds Sections 49–51.

v1.3 is the current master control record. v1.1 and v1.2 remain historical.

## 3. Governing controls still in force

- Refinement 03 remains immutable astronomical authority.
- Refinement 04 remains a construction derivative pending explicit adoption decision.
- Do not conflate Refinement 03 setting geometry, Refinement 04 relocated placement, the ten-setting 3D interface basis v0.1, and SCAD v0.2 alternate study.
- Enamel remains the selected portrait medium.
- The 80 mm core depth remains 6.67 mm; the 120 mm core depth remains 10.00 mm. Neither is the maximum finished-object thickness.
- No unapproved component gauges, alloy, joints, seats, carrier sections, backing, bail, retention or tolerances may be invented.
- No purchase, expenditure, physical testing, CAD source geometry change, or fabrication is authorized by this checkpoint.

## 4. Next executable action

**Compile and render `Luna_Stone_Natal_Medallion_Ten_Setting_Comparison_Assembly_v0.3.scad` in OpenSCAD.**

Then:
1. Inspect STL bounds, component count, watertightness and winding.
2. Verify that the modeled 2D centers and outer setting envelopes match the clearance comparison.
3. Add the common structural carrier/body topology only after source-coordinate and configuration controls are satisfied.
4. Calculate the actual remaining carrier web and inspect axial setting reliefs.
5. Continue the portrait insert integration using measured insert geometry and confirmed front/reverse orientation.

**Status statement:** This checkpoint records design documents, source audits and 2D calculations completed. It does not claim the full 3D assembly, material system, manufacturing process, physical validation or finished jewelry is complete.
