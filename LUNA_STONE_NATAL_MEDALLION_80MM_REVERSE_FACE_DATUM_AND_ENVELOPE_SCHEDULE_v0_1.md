# Luna Stone Natal Medallion — 80 mm Reverse-Face Coordinate Datum and Envelope Schedule v0.1

**Date:** 2026-11-30  
**Status:** Controlled 2D reference datum derived from the existing R1 reverse-map drawing. It does not approve structural geometry or portrait placement.

## 1. Datum definition

For reverse-face planning of the 80 mm edition, use a dedicated drawing coordinate system:

- Origin O = center of the Ø80.00 mm body circle.
- +X = right on the reverse-face drawing as viewed.
- +Y = toward the bail/crown side of the reverse-face drawing.
- Units = millimetres.
- Body outer boundary = nominal circle radius 40.00 mm.
- No Z datum is assigned here. The axial origin must be established with the structural section model; do not infer it from this 2D map.

The R1 SVG body center is (1000,800) px and its body radius is 480 px. The plotted scale is 12 px/mm. Coordinate conversion:

- x(mm) = (x(px) − 1000) / 12
- y(mm) = (800 − y(px)) / 12

This is a reverse-view datum only. Do not assume that +X in this rear view maps directly to +X in the front astronomical view without applying the appropriate view transformation.

## 2. Controlled envelope references

| Feature | Reverse datum representation | Status |
|---|---|---|
| Body outside boundary | Circle, R=40.000 mm | Governing 80 mm envelope |
| R1 inner dashed planning circle | Circle, R=38.125 mm | Graphic reference only; not a structural edge |
| Centered portrait candidate A | Center (0,0); envelope 35.56 × 53.40 mm | Candidate only |
| Shifted portrait candidate B | Center (0,+3.750); envelope 35.56 × 53.40 mm | Candidate only |
| Candidate insert outside boundary | TBD | Not equal by assumption to visible alpha aperture |
| Metal throat/retention boundary | TBD | Not dimensioned |
| Backing-plate inner/outer structural boundary | TBD except body OD | Not dimensioned |
| Perimeter-return inner boundary | TBD | Not dimensioned |
| Bail/lug structural footprint | TBD | Schematic only in R1 source |

The R1 SVG's ellipse is plotted at 427 × 641 px (approximately 35.58 × 53.42 mm); the source map's nominal R1 dimensions are 35.56 × 53.40 mm. The slight discrepancy is drawing rounding. The native-alpha profile is a candidate visible contour, not an insert manufacturing outline.

## 3. Provisional bail geometry mapped into the datum

The R1 SVG includes schematic paths, not engineered lug solids. Selected plotted points convert as follows:

| Schematic point | SVG px | Reverse datum mm |
|---|---:|---:|
| Left shoulder outer/lower transition | (887,387) | (−9.417,+34.417) |
| Left shoulder lower tip | (944,423) | (−4.667,+31.417) |
| Right shoulder lower tip | (1056,423) | (+4.667,+31.417) |
| Right shoulder outer/lower transition | (1113,387) | (+9.417,+34.417) |
| Left upper inner vertical endpoint | (944,405) | (−4.667,+32.917) |
| Right upper inner vertical endpoint | (1056,405) | (+4.667,+32.917) |

These points are recorded to make the source geometry reproducible. They are not lug coordinates, attachment surfaces, pad boundaries, joint centers, or approved physical locations. The bail load path and the attachment envelope remain open.

## 4. Portrait candidate extents in the reverse datum

Using the nominal 35.56 × 53.40 mm envelope:

| Candidate | Center | X extent | Y extent |
|---|---|---|---|
| A — centered | (0,0) | −17.780 to +17.780 | −26.700 to +26.700 |
| B — R1 shifted | (0,+3.750) | −17.780 to +17.780 | −22.950 to +30.450 |

The actual alpha path bounds are slightly inside the nominal canvas. Final insert outside boundary, fit allowance, and retaining boundary remain TBD.

## 5. Axial coordination boundary

The reverse datum intentionally does not assign any axial thickness. The following interfaces must be brought into one section model:

1. Portrait insert and its actual edge profile.
2. Portrait seat/support shoulder.
3. Visible opening and keeper/bezel/retention geometry.
4. Backing plate and local material bridges.
5. Perimeter return and internal cavity.
6. Front carrier.
7. Nearest gemstone seats, pavilions/cabochons, and retaining features.
8. Bail attachment structure and its continuous load path.

The 80 mm nominal core-body depth remains 6.67 mm, but its component section allocation remains TBD. Projections beyond that core depth are permitted by user authorization and must be scheduled separately.

## 6. Next action

Obtain or establish the structural 80 mm body architecture in this datum: define the backing plate, perimeter return, front carrier, and bail attachment envelopes while keeping unapproved sections and joints TBD. Then overlay both portrait candidates and construct the axial section through the portrait and nearest gemstone interfaces. Do not select A or B solely from the schematic R1 clearances.

Refinement 03 remains immutable. The 120 mm digital master remains an active parallel deliverable at 10.00 mm nominal core-body depth.
