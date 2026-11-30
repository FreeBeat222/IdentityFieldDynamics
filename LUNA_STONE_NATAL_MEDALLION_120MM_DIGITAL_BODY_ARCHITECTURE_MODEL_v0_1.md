# Luna Stone Natal Medallion — 120 mm Digital Body Architecture Model v0.1

**Date:** 2026-11-30  
**Model source:** `Luna_Stone_Natal_Medallion_120mm_Digital_Master_v0.1.scad`  
**Source blob SHA:** `5036358c2691015e29763d12fbcae024300447fc`  
**Status:** First editable parametric body-architecture prototype; not a complete medallion model and not a fabrication package.

## Source authority
The model is based on the 120 mm Digital Engineering Drawing v1.0:
- Drawing blob SHA: `5c6e7f11db024cb66a197c25eb48a5e9317a861a`
- Authorized front geometry remains Conjunction Refinement 03; it has not been altered or yet integrated as 3D geometry in this model.

## Modeled parameters
| Feature | Model value | Status |
|---|---:|---|
| Body outside diameter | 120.00 mm | Drawing-defined digital parameter |
| Back plate thickness | 2.00 mm | Drawing-defined digital parameter |
| Perimeter return radial wall | 2.00 mm | Drawing-defined digital parameter |
| Return axial depth | 6.00 mm | Drawing-defined digital parameter |
| Face carrier thickness | 2.00 mm | Drawing-defined digital parameter |
| Nominal core depth | 10.00 mm | Derived; asserted in source |
| Portrait aperture | 53.34 × 80.10 mm | Candidate from drawing; enabled in prototype |
| Bail-lug pad envelope | 8 × 12 × 2 mm each | Drawing-defined digital parameter |
| Lug-pad XY placement | ±13.33 mm X, +53.00 mm Y | Provisional schematic interpretation; not approved |

The body is modeled as a full-diameter back plate, an annular perimeter return, and a full-diameter face carrier. The portrait aperture is cut through the backing plate. The lug pads are separate parametric features fused into the back-plate body with a small overlap to avoid coincident-face ambiguity.

## Validation actually performed
The source was rendered with OpenSCAD to an STL mesh. The generated mesh was inspected with trimesh.

- OpenSCAD render completed successfully.
- Mesh bounds: X = −60 to +60 mm; Y = −60 to +60 mm; Z = 0 to 10 mm.
- Overall extents: 120 × 120 × 10 mm.
- Mesh: watertight = true; winding consistent = true; one connected mesh component.

This validates the prototype's basic solid geometry and envelope only. It does not validate design adequacy, structural strength, stone settings, retention, assembly, manufacturing tolerances, or the accuracy of the provisional lug-pad locations.

## Not yet modeled
- 3D integration of the unchanged astronomical front artwork.
- All ten gemstone seats, stone profiles, pavilion/cabochon clearances, retention geometry, and setting access.
- Decorative relief and stone-crown projections.
- Portrait insert/cameo and final aperture/crop fit.
- Final inscription geometry and engraving depths.
- Mechanical bail and chain interface.
- Final structural carrier topology, material, joints, tolerances, finishing allowances, serviceability, and inspection criteria.
- Full geometry/interference/clearance checks across all components.

## Required open inputs
1. Confirm exact lug-pad coordinates and their structural connection geometry.
2. Confirm whether the portrait aperture remains the selected reverse-face opening after the native portrait source/crop is re-inspected.
3. Define front-carrier topology around the actual gemstone settings and astronomical artwork; do not assume a featureless solid plate is the final carrier.
4. Calibrate the ten stones and engineer each seat and retention method individually.
5. Resolve materials, joining, dimensional tolerances, service access, and inspection requirements.
6. Complete equivalent coordinated engineering for the active 80 mm physical-design track, including jeweler/CAD review and physical load/proof validation before any fabrication release.

## Continuation
Continue the 120 mm model by integrating the preserved Refinement 03 front geometry as a separate controlled layer, then build and validate each gemstone setting from actual stone-profile inputs. In parallel, continue the 80 mm structural/reverse-face design. Neither edition is deferred by this prototype.


---

## 2026-11-30 continuity correction — current source and depth semantics

The current repository source file Luna_Stone_Natal_Medallion_120mm_Digital_Master_v0.1.scad was fetched from the default branch. Its current GitHub blob SHA is d1791e06a84d71880a8b11023bbccc7f878d3917. This supersedes the earlier source blob SHA recorded in the original v0.1 creation note.

The model's 10.00 mm value is the **nominal core-body depth** produced by the explicit 2.00 + 6.00 + 2.00 mm stack. The 120 mm Digital Engineering Drawing v1.0 expressly excludes gemstones, decorative relief, and bail projection from that core-depth value. The core depth must not be confused with the maximum assembled front-to-back projection.

The user's current direction is to retain:
- 120 mm Digital Construction Master: 10.00 mm nominal core-body depth.
- 80 mm Physical Jewelry Edition: 6.67 mm nominal core-body depth.

The 80 mm component stack has not been dimensioned. A proportional 2:3 arithmetic derivative of the 120 mm 2/6/2 stack is not approval of 1.333/4.000/1.333 mm physical component gauges. Minimum metal sections, joints, seats, and retention must be established independently for the physical edition.

No CAD geometry was changed by this continuity correction.

## User approval — projecting features beyond nominal core depth — 2026-11-30

APPROVED & AUTHORIZED. Gemstone projections, decorative relief, and bail projections may exceed the 10.00 mm nominal core-body depth. The 10.00 mm value defines the core body only, not the maximum finished-piece thickness. The assembled maximum axial dimension is scheduled separately. Detailed projection heights, settings, materials, joints, tolerances, and structural adequacy remain engineering inputs. No CAD geometry is changed by this approval.
