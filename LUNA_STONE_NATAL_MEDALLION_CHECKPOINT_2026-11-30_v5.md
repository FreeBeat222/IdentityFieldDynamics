# LUNA STONE NATAL MEDALLION — PROJECT CHECKPOINT v5

**Date:** 2026-11-30  
**Checkpoint type:** MATERIAL ALPHA Round 05 / ten-setting comparison and mesh validation.  
**Current master control:** `LUNA_STONE_NATAL_MEDALLION_MASTER_PROJECT_CONTROL_CONTINUITY_RECORD_v1_4.md`  
**Master blob SHA:** `32b863223ab146da2f158bc4ca809eb086e905e6`  
**Status:** Both 80 mm physical and 120 mm digital tracks remain active. Not a fabrication release.

## 1. Completed in this continuation

1. **MATERIAL ALPHA Round 05 functional register** created and read-back verified:
   - `MATERIAL_ALPHA_ROUND_05_FUNCTIONAL_MATERIAL_DESIGN_REGISTER_v0_1.md`
   - Blob SHA: `4883b5cbb2fc3ac625ac7dcfa09f85e314453ea6`
   - Defines structural, thermal and interface functions; proposes a separately fired enamel insert assembled after high-temperature processing as the leading process architecture for investigation. No final alloy or material stack selected.

2. **Saturn–Neptune clearance definitions reconciled:**
   - 0.141904 mm is the gap between the radius-20.00 SVG circle paths.
   - 0.030309 mm is the gap between visible stroke extents.
   - They are different boundary definitions, not conflicting center-distance calculations.

3. **Configuration control documented:**
   - Refinement 03 remains immutable astronomical authority.
   - Refinement 04 is a verified construction derivative, not formally adopted as the construction standard.
   - Ten-setting SCAD v0.2 is an alternate physical setting study using Refinement 04 placement and 3 mm Saturn/Neptune faces.

4. **2D ten-setting comparison calculated:**
   - Refinement 03 Saturn–Neptune path gap: 0.141904 mm.
   - Refinement 04 alternate outer-wall gap: 0.100000 mm.
   - No pairwise overlaps in either idealized circular-envelope model.

5. **Comparison assembly created:**
   - `Luna_Stone_Natal_Medallion_Ten_Setting_Comparison_Assembly_v0.3.scad`
   - Blob SHA: `da8667067ab901b9b59c03498c8727d2ed823a54`
   - Two selectable configurations; side-by-side by default.

6. **OpenSCAD compile and STL mesh validation completed at reduced tessellation ($fn=12):**
   - Side-by-side model: 20 connected components, all watertight, consistent winding.
   - Each single configuration: 10 connected setting assemblies, watertight, consistent winding.
   - The default $fn=64 render exceeded the 120-second execution window; production-resolution render remains outstanding.
   - No body/carrier topology is included in this setting-only comparison.

7. **Render validation record** created and read-back verified:
   - `LUNA_STONE_NATAL_MEDALLION_ROUND_05A_COMPARISON_ASSEMBLY_RENDER_VALIDATION_v0_1.md`
   - Blob SHA: `c633428869b6d0e48822dc78021299b1af75891e`

## 2. Current authoritative master

`LUNA_STONE_NATAL_MEDALLION_MASTER_PROJECT_CONTROL_CONTINUITY_RECORD_v1_4.md` is the current master control record. It preserves v1.1–v1.3 content and adds Sections 49–52.

## 3. Remaining engineering work

- Add common 80 mm structural carrier/body topology to the controlled CAD model.
- Integrate the ten-setting alternatives as separate configurations.
- Calculate actual local carrier web and axial clearances; include all ten settings.
- Reconcile the portrait insert physical profile, thickness and front/reverse orientation.
- Integrate the 120 mm body prototype with the authorized front geometry as a separate digital track.
- Obtain exact alloy and enamel product data.
- Complete thermal-mechanical modelling with stated assumptions.
- Complete Section 47 coupon supplier/product verification and submit the plan for Rick's review.
- Obtain jeweler/manufacturer review, physical validation and proof testing before fabrication release.

## 4. Controls

- Refinement 03 remains immutable.
- Refinement 04 adoption is not assumed.
- Enamel remains the selected portrait medium.
- 80 mm core depth remains 6.67 mm; 120 mm core depth remains 10.00 mm. Neither is the maximum finished-object thickness.
- No unapproved alloy, component gauge, joint, seat, carrier, backing, retention or bail dimension may be treated as selected.
- No procurement, expenditure, physical test or fabrication is authorized.

## 5. Next executable action

**Add the common 80 mm structural carrier/body topology as a separate controlled model.** Use the existing 80 mm structural framework and preserve all unresolved dimensions as TBD. Integrate the ten-setting configurations without altering Refinement 03. Then calculate the actual remaining web and axial clearances.

**Status statement:** The Round 05 functional register, source reconciliation, 2D clearance comparison, comparison CAD and reduced-resolution mesh validation are completed. The complete medallion, final material system, physical validation and fabrication are not complete.
