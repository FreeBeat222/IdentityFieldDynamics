# Luna Stone Natal Medallion — 80 mm Portrait-to-Setting Plan Overlap Audit v0.1

**Date:** 2026-11-30  
**Status:** Derived 2D projection audit only. Not physical clearance, collision, structural, or fabrication validation.

## 1. Purpose and sources

This audit independently parses the SVG geometry in the Library file:

`LUNA_STONE_NATAL_MEDALLION_80MM_COMBINED_REVERSE_PLAN_OVERLAY_v0_1.svg`

Library file ID: `file_0000000051848212a0fce61eccdd0ac1`  
Library path: `/LUNA_STONE_NATAL_MEDALLION_80MM_COMBINED_REVERSE_PLAN_OVERLAY_v0_1.svg`  
File size: 65,811 bytes.

The SVG contains two native-alpha portrait contour paths, A and B, and ten circular setting outer-envelope references. The calculations below use the exact path vertices and transforms read from the Library SVG, not a visual estimate.

The setting centers and envelope radii are those in the combined reverse-face overlay, derived from:
- front/reverse XY transformation schedule (provisional reflection);
- ten-setting interface assembly v0.2;
- native portrait alpha boundary extraction v0.1.

## 2. Method

For each candidate and each setting circle:
1. Parse the native portrait path vertices from the SVG.
2. Apply the SVG translation and uniform scale to place the contour in millimetres.
3. Calculate the minimum Euclidean distance (d) from the setting center to the closed portrait contour.
4. Compare (d) with the setting envelope radius (r).

Signed boundary margin is defined as (m=d-r):
- (m>0), center inside contour: setting envelope is wholly contained within the portrait's 2D projected silhouette.
- (m>0), center outside contour: setting envelope is separated from the portrait silhouette in plan.
- (m<0): setting envelope crosses the portrait silhouette boundary in plan.
- (m=0): tangency.

This is a plan-projection relationship only. It does not establish a 3D collision or clearance because the front setting and reverse portrait may occupy different axial layers.

## 3. Candidate A — centered portrait

| Setting | Center relation | Center-to-contour distance d (mm) | Envelope radius r (mm) | Boundary margin m (mm) |
|---|---|---:|---:|---:|
| Sun | Inside | 3.6575 | 2.5806 | +1.0769 |
| Moon | Outside | 0.2590 | 2.5806 | −2.3216 |
| Mercury | Inside | 2.4057 | 1.8134 | +0.5923 |
| Venus | Outside | 1.7248 | 1.8134 | −0.0886 |
| Mars | Inside | 2.6310 | 2.3017 | +0.3293 |
| Jupiter | Inside | 5.0555 | 2.3017 | +2.7538 |
| Saturn | Inside | 3.4625 | 1.6500 | +1.8125 |
| Uranus | Outside | 0.9897 | 2.4412 | −1.4515 |
| Neptune | Inside | 5.0847 | 1.6500 | +3.4347 |
| Pluto | Inside | 3.3217 | 2.4412 | +0.8805 |

**Candidate A result:** Three setting envelopes cross the portrait silhouette boundary in plan: Moon, Venus, and Uranus. The other seven are either wholly inside the silhouette projection or separated from it.

## 4. Candidate B — shifted +3.750 mm toward bail

| Setting | Center relation | Center-to-contour distance d (mm) | Envelope radius r (mm) | Boundary margin m (mm) |
|---|---|---:|---:|---:|
| Sun | Inside | 1.3203 | 2.5806 | −1.2603 |
| Moon | Outside | 1.2574 | 2.5806 | −1.3232 |
| Mercury | Inside | 1.0443 | 1.8134 | −0.7691 |
| Venus | Outside | 3.0106 | 1.8134 | +1.1972 |
| Mars | Inside | 0.6110 | 2.3017 | −1.6907 |
| Jupiter | Inside | 2.2336 | 2.3017 | −0.0681 |
| Saturn | Inside | 5.1327 | 1.6500 | +3.4827 |
| Uranus | Outside | 1.0939 | 2.4412 | −1.3473 |
| Neptune | Inside | 7.1912 | 1.6500 | +5.5412 |
| Pluto | Inside | 4.7463 | 2.4412 | +2.3051 |

**Candidate B result:** Six setting envelopes cross the portrait silhouette boundary in plan: Sun, Moon, Mercury, Mars, Jupiter, and Uranus. Venus is separated outside the silhouette by 1.1972 mm in plan. Saturn, Neptune, and Pluto are wholly inside the silhouette projection.

## 5. Comparative interpretation

- Candidate A has three plan-boundary crossings; Candidate B has six.
- Candidate B moves the portrait silhouette toward the bail, changing which setting envelopes cross its boundary.
- Candidate A's closest boundary crossing is Venus at 0.0886 mm penetration; its strongest crossing is Moon at 2.3216 mm.
- Candidate B's closest boundary crossing is Jupiter at 0.0681 mm; its strongest crossing is Mars at 1.6907 mm.
- These counts are not a ranking of physical feasibility. An overlap in plan may be accommodated by axial separation, carrier geometry, backing architecture, or a different insert/retention arrangement. Those dimensions and profiles are not yet established.

## 6. Limits and controls

This audit does not establish:
- a physical collision between a gemstone setting and portrait insert;
- a required axial gap or minimum wall thickness;
- seat, pavilion, carrier, bridge, backing, or retention geometry;
- material, alloy, process, tolerances, load path, or manufacturability;
- the correctness of the provisional front/reverse reflection in a keyed physical object.

The 35.56 mm artwork width is the overlay's coordination scale assumption, not an approved manufactured insert dimension. The ten setting circles are plan-envelope references, not complete 3D setting solids. The R1 dashed circle and bail markers remain schematic planning references.

No portrait placement is selected. No CAD geometry is changed. Refinement 03 remains immutable.

## 7. Next executable engineering step

Obtain or define the portrait insert's physical medium, manufactured outside contour, thickness, and edge profile; independently verify the front/reverse physical orientation key. Then obtain actual gemstone pavilion and setting profiles and build axial sections through the plan-crossing relationships identified here—especially Moon, Venus, and Uranus for A, and Sun, Moon, Mercury, Mars, Jupiter, and Uranus for B. Only then can the team evaluate real 3D clearance and determine whether either plan placement is physically viable.
