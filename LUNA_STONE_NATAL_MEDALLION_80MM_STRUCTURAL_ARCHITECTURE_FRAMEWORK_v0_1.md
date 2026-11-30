# Luna Stone Natal Medallion — 80 mm Structural Architecture Framework v0.1

**Date:** 2026-11-30  
**Status:** Controlled architecture framework and interface schedule. It establishes topology, datum relationships, and unresolved interfaces; it is not a dimensioned structural design, CAD release, or fabrication approval.

## 1. Purpose and authority

This document advances the 80 mm physical-edition body architecture from the verified reverse-face datum and plan-envelope studies. It does not replace or modify the immutable astronomical authority:

- Refinement 03 SHA-256: `36b20bd322273598e15a68bfd2c2f20fcadc97eaaf8a69103f22f757666c50ad`.
- 80 mm body outside diameter: 80.00 mm; reverse-face datum radius 40.00 mm.
- Adopted nominal 80 mm core-body depth: 6.67 mm.
- Ten-setting interface assembly v0.2 blob SHA: `89e51bf5402f42a6b2dc4ab317f92d5cdf3f8877`.
- Reverse-face datum v0.1 blob SHA: `1181c63205556325f97d68103d5eaab9dfa88faf`.

The structural architecture record and section-concept artifacts named in earlier inventory notes were not retrievable at their expected repository-root paths during this pass. This framework therefore relies only on the accessible source records listed above and does not claim to have revalidated those unavailable files.

## 2. Coordinate and envelope control

Use the established reverse-face plan datum:

- Origin: center of the Ø80.00 mm body.
- +X: right in the reverse-face drawing view.
- +Y: toward the bail/crown side in the reverse-face drawing view.
- Units: millimetres.
- Outer body boundary: circle R=40.00 mm.
- The R1 inner dashed circle R=38.125 mm remains a graphic planning reference only; it is not adopted as a backing-plate edge, perimeter-return inner edge, or structural limit.

No structural Z datum is established by the reverse-face plan datum. The ten-setting CAD uses its own face-carrier reference plane at Z=0; that source-local plane must not be silently equated with the body-stack datum.

## 3. Structural architecture — topology established, sections unresolved

The approved construction direction is a precious-metal structural framework with individually supported decorative and gemstone elements, rather than a solid precious-metal slab. The following topology is the working architecture:

1. **Front carrier:** supports and locates the ten setting assemblies; must provide continuous or deliberately bridged load transfer into the perimeter/backing structure. Its plan boundary is constrained by the Ø80 mm body envelope. Carrier thickness, local web widths, pockets, and attachment details are TBD.
2. **Backing plate:** forms the rear structural closure and provides a load-distribution path between the portrait region, perimeter structure, and bail attachments. Its outer boundary is constrained by the Ø80 mm body envelope. Its inner boundary, aperture, thickness, alloy, and local bridge geometry are TBD.
3. **Perimeter return:** joins the front carrier and backing plate around the body perimeter, creating the enclosing structural rim/cavity. Its outside boundary follows the Ø80 mm envelope. Its inner contour, wall gauge, return depth, joint form, and assembly sequence are TBD.
4. **Portrait opening and retention:** a locally supported aperture/seat system within the backing architecture. The visible portrait aperture is not assumed to be the insert's finished outside boundary. Insert material, thickness, edge profile, seat, keeper/bezel, fit, assembly direction, and serviceability are TBD.
5. **Bail and attachment structure:** a paired attachment concept is retained only as a load-path hypothesis. The intended path is chain/bail → attachment member(s) → reinforced perimeter/backing junction(s) → perimeter return and backing structure → body framework. Actual lug count, geometry, attachment coordinates, joint, section, chain interface, and load case are TBD. No load rating or proof load is claimed.

This is a topology-level architecture definition. It does not assign minimum metal sections or imply that a visually continuous line is mechanically adequate.

## 4. Controlled plan-view overlays

### 4.1 Portrait candidates

Both candidates remain active and unselected. Each uses the nominal 35.56 × 53.40 mm 2:3 envelope.

| Candidate | Center (mm) | X limits (mm) | Y limits (mm) | Status |
|---|---:|---:|---:|---|
| A — centered | (0, 0) | −17.780 to +17.780 | −26.700 to +26.700 | Candidate only |
| B — shifted | (0, +3.750) | −17.780 to +17.780 | −22.950 to +30.450 | Candidate only |

The actual insert outside contour and retention boundary are not established by these nominal aperture envelopes.

### 4.2 Bail coordination references

The R1 source contains schematic shoulder points, not engineered lug geometry. The recorded points span approximately X=−9.417 to +9.417 mm and Y=+31.417 to +34.417 mm. This bounding range is retained only as a drawing-reference coordination zone.

The earlier direct contour-to-tip comparison found approximately 5.349 mm for Candidate A and 1.770 mm for Candidate B to the nearest schematic shoulder tip. These are not physical clearances. The schematic zone is not promoted to an attachment envelope or dimensioned lug footprint.

### 4.3 Structural boundaries to be resolved

| Boundary/interface | Current control | Required evidence before dimensioning |
|---|---|---|
| Backing-plate outside edge | Within Ø80.00 mm body envelope | Joint/return topology and manufacturing approach |
| Backing-plate inner edge/aperture | TBD | Portrait insert profile, seat, local loads, and front-setting interference study |
| Perimeter-return inner contour | TBD | Cavity depth, carrier/backing joints, and section analysis |
| Front-carrier local topology | Supports ten setting interfaces; exact webs TBD | Integrated setting/body model and local section analysis |
| Bail attachment envelope | Schematic R1 zone only | Chain/bail interface, load case, joint design, and structural review |
| Portrait retaining boundary | TBD | Insert medium, thickness, edge profile, fit, and retention method |

No dimensions are assigned to these unresolved boundaries merely to make a drawing appear complete.

## 5. Axial section coordination plan

The 6.67 mm nominal core-body depth remains adopted as an overall core-depth target, not as a component allocation. The 120 mm digital master remains a separate 10.00 mm nominal-depth track. Neither value determines the backing, carrier, return, or local bridge gauges by proportional scaling.

The required section must pass through:
- the portrait aperture/insert and its eventual seat/retention system;
- the nearest front gemstone setting and its actual pavilion or backing profile;
- the front carrier and any local bridge;
- the backing plate and perimeter return;
- the bail attachment load path where the chosen section intersects it.

The current ten-setting CAD supplies exploratory stone and setting profiles and axial projections, but it does not provide verified custom-stone profiles or the portrait insert section. Therefore, a collision-free integrated section cannot yet be claimed. The section datum, insert thickness, backing thickness, carrier thickness, return gauge, local bridges, seat depth, and all joint details remain TBD pending authoritative profiles and engineering review.

## 6. Integration sequence

1. Obtain/confirm the portrait insert medium, actual outside profile, thickness, and edge condition—or preserve both candidates with these inputs explicitly TBD.
2. Establish the front-to-reverse view transformation so setting coordinates and reverse aperture coordinates share a controlled plan frame.
3. Generate a plan overlay of both portrait candidates, all ten setting footprints, proposed backing aperture, perimeter-return region, and bail coordination zone. Do not infer structural edges from the R1 dashed circle.
4. Develop a section through the nearest projected setting/aperture relationship using actual stone and insert profiles.
5. Define backing/carrier/return joints and a mechanically coherent bail load path; dimension only from supported design inputs.
6. Allocate the 6.67 mm core depth after section and interference analysis. Schedule front/rear projections separately.
7. Coordinate the 120 mm digital master as a separate 1.5× representation while retaining independent physical minimum-section and tolerance decisions.

## 7. Explicit exclusions

This framework does not approve:
- portrait Candidate A or B;
- a backing-plate inner contour or thickness;
- perimeter-return gauge or inner contour;
- front-carrier gauge, web widths, or local bridges;
- bail/lug dimensions, positions, joints, or load rating;
- alloy, fabrication process, tolerances, seat depths, retaining lips, or minimum metal sections;
- an integrated CAD body or fabrication release.

Refinement 03 remains immutable and authoritative. No source CAD geometry was changed in preparing this framework.
