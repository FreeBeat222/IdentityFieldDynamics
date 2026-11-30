# Luna Stone Natal Medallion — Round 05-A Ten-Setting Clearance Comparison v0.1

**Date:** 2026-11-30  
**Purpose:** Compare plan-view circular-envelope clearances for the original Refinement 03 arrangement and the Refinement 04 / 3 mm Saturn–Neptune alternate setting study.  
**Status:** Calculated 2D envelope comparison; not a 3D collision analysis, structural analysis, or fabrication release.

## 1. Method

The ten source setting centers and radii were taken from the Refinement 03 Geometry Audit v0.1. The 80 mm conversion is:

`scale = 80/1147 = 0.06974716652136 mm per SVG unit`.

For each pair of settings:

`gap = center_distance − radius_A − radius_B`.

A positive result means the two idealized circular envelopes are separated in plan; zero is tangency; a negative result is overlap.

The comparison uses two distinct envelope definitions:
- Refinement 03: original radius-20/26/33/35/37 SVG circle paths converted to millimetres.
- Refinement 04 alternate: Saturn and Neptune use the 3.000 mm face plus 0.150 mm radial wall, giving 1.650 mm physical outer radius each. Other setting envelopes retain their original source-circle radii.

This is a plan-view circle calculation. It does not model stroke, full decorative geometry, 3D seat sections, structural webs, tolerances, or load transfer.

## 2. Refinement 03 — original setting arrangement

Minimum pairwise gaps:

| Rank | Pair | Gap (mm) |
|---:|---|---:|
| 1 | Saturn–Neptune | 0.141904 |
| 2 | Mercury–Venus | 0.549677 |
| 3 | Mars–Jupiter | 0.972306 |
| 4 | Sun–Mercury | 3.093627 |
| 5 | Moon–Mars | 4.244691 |

**Result:** No pairwise overlaps among the ten idealized source-circle envelopes. The smallest path-to-path gap is Saturn–Neptune at 0.141904 mm.

When the 1.6 SVG-unit stroke is included as a visible outer extent, the Saturn–Neptune gap becomes 0.030309 mm. This is the origin of the earlier 0.0303 mm figure; it is not a different center-coordinate result.

## 3. Refinement 04 alternate — 3 mm Saturn/Neptune setting study

The alternate physical-setting study defines:
- Saturn/Neptune face diameter: 3.000 mm each.
- Face-to-face gap: 0.400 mm.
- Radial setting wall: 0.150 mm.
- Outer setting radius: 1.650 mm.
- Required center distance: 3.400 mm.

Minimum pairwise gaps:

| Rank | Pair | Gap (mm) |
|---:|---|---:|
| 1 | Saturn–Neptune | 0.100000 |
| 2 | Mercury–Venus | 0.549677 |
| 3 | Mars–Jupiter | 0.972306 |
| 4 | Sun–Mercury | 3.093627 |
| 5 | Moon–Mars | 4.244691 |

**Result:** No pairwise overlaps among the ten idealized circular envelopes in this alternate comparison. Saturn–Neptune remains the governing pair, with a nominal 0.100000 mm gap between the proposed outer setting walls.

The 0.400 mm face gap is not the metal-wall gap. The 0.100 mm value is the gap between the two 1.650 mm-radius outer setting envelopes.

## 4. Comparison interpretation

- Original Refinement 03 circle-path gap: 0.141904 mm.
- Original visible-stroke gap: 0.030309 mm.
- Refinement 04 alternate physical setting-wall gap: 0.100000 mm.
- All three values describe different physical/graphic boundaries.
- The alternate 3 mm setting concept increases the stone face size but reduces the outer-wall gap relative to the original source-circle path clearance.

None of these 2D gaps establishes an adequate structural web. A common carrier may have local relief, curved boundaries, joining features, and axial variation that cannot be inferred from circles.

## 5. Comparison assembly source

A side-by-side parametric comparison model was created:

`Luna_Stone_Natal_Medallion_Ten_Setting_Comparison_Assembly_v0.3.scad`

- GitHub commit: `76f71b609ae70b29f728a958e36f16483eaa5698`.
- Read-back blob SHA: `da8667067ab901b9b59c03498c8727d2ed823a54`.
- Contains both configurations as separately selectable layouts and displays them side-by-side by default.
- Uses the audited chart origin (750,760).
- Corrects the alternate setting envelope reference so its outer radius matches the 3.300 mm physical setting OD.
- Deliberately does not modify or replace Refinement 03.

Source-level check performed: braces, parentheses and brackets are balanced; both configuration branches and the audited origin are present. **OpenSCAD compilation, STL rendering, 3D interference, mesh integrity and structural analysis have not yet been run.**

## 6. Disposition and next action

The 2D comparison does not reject either configuration. It confirms that the 3 mm alternate has a nominal 0.100 mm outer-wall gap at the Saturn–Neptune pair, which is a tight but non-overlapping plan-view envelope under the stated assumptions.

Next:
1. Compile and render the v0.3 comparison assembly in OpenSCAD.
2. Inspect mesh/component validity and verify the modeled envelope dimensions.
3. Add the actual shared carrier/body topology and inspect the minimum remaining web at Saturn–Neptune.
4. Integrate the portrait insert and its candidate placements only after the actual insert profile and front/reverse orientation are confirmed.
5. Keep Refinement 03 as the astronomical authority. Do not adopt Refinement 04 as the construction standard without explicit direction.

No CAD source geometry was modified, no material was purchased, no physical testing was conducted, and no fabrication was authorized.
