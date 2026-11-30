# Luna Stone Natal Medallion — 80 mm Plan-Envelope Coordination Study v0.1

**Date:** 2026-11-30  
**Scope:** Preliminary XY coordination of the ten-setting front interface, 80 mm body envelope, native-alpha portrait aperture candidates, and provisional bail-lug pads.  
**Status:** Analytical coordination study only. No CAD geometry changed. Not a dimensioned shop drawing, structural validation, or fabrication approval.

## 1. Controlled inputs

| Input | Current source / value | Status |
|---|---|---|
| 80 mm body outside diameter | 80.00 mm; radius 40.00 mm | Adopted |
| SVG-to-80 mm scale | 80 / 1147 = 0.069747166521 mm/SVG unit | Derived from controlled body datum |
| Front astronomical geometry | Refinement 03; SHA-256 36b20bd322273598e15a68bfd2c2f20fcadc97eaaf8a69103f22f757666c50ad | Immutable authority |
| Ten-setting interface | v0.2; blob SHA 89e51bf5402f42a6b2dc4ab317f92d5cdf3f8877 | Current separate interface layer |
| Saturn–Neptune centers | Refinement 04 physical centers | Construction derivative; not a change to Refinement 03 |
| Portrait alpha profile | 53.34 × 80.10 mm at 120 mm; 2:3 ratio; profile blob SHA 81be67ca2bc96b24d784cb4d2bcf18fa86889776 | Candidate aperture only |
| 80 mm nominal core-body depth | 6.67 mm | User-adopted |
| Bail lug pads | 8 × 12 × 2 mm each at 120 mm; centers x=±13.33, y=+53.00 mm | Provisional schematic interpretation in 120 mm prototype; not approved |

The 80 mm basis document identifies the setting envelopes as 2D graphic references, not calibrated stone or finished setting dimensions. The present study uses those plan-view envelopes for radial body-edge checks and uses the v0.2 physical setting OD for Saturn and Neptune.

## 2. Ten-setting radial placement against the Ø80 mm body

Coordinates below are relative to the body center, with +Y toward the top of the front-view drawing. For the eight unchanged settings, the footprint radius is the Refinement 03 outer graphic radius converted at 80/1147. For Saturn and Neptune, the footprint radius is 1.650 mm (3.300 mm exploratory setting OD / 2) from the corrected v0.2 physical interface study.

| Setting | X (mm) | Y (mm) | Center radius (mm) | Footprint radius (mm) | Radial body-edge clearance (mm) |
|---|---:|---:|---:|---:|---:|
| Sun | +9.366 | −17.034 | 19.440 | 2.581 | 17.980 |
| Moon | −17.101 | −8.582 | 19.134 | 2.581 | 18.285 |
| Mercury | +13.688 | −10.920 | 17.510 | 1.813 | 20.677 |
| Venus | +17.788 | −11.717 | 21.300 | 1.813 | 16.887 |
| Mars | −11.386 | −15.698 | 19.392 | 2.302 | 18.306 |
| Jupiter | −6.494 | −18.374 | 19.488 | 2.302 | 18.210 |
| Saturn | −10.341 | +15.892 | 18.960 | 1.650 | 19.390 |
| Uranus | −18.770 | +0.834 | 18.788 | 2.441 | 18.771 |
| Neptune | −7.310 | +17.433 | 18.903 | 1.650 | 19.447 |
| Pluto | +11.344 | +14.334 | 18.280 | 2.441 | 19.279 |

**Result:** All ten modeled plan footprints are well inside the Ø80 mm circular body envelope. The smallest calculated radial clearance is Venus at approximately 16.887 mm. This is only a circular-envelope check. It does not establish local carrier topology, wall/bridge sections, setting-to-setting 3D clearance, pavilion clearance, or compatibility with a rear portrait aperture.

## 3. Portrait aperture candidates — an unresolved placement conflict

Two non-equivalent portrait placements are present in current project sources:

### Candidate A — centered native-alpha aperture in the 120 mm CAD prototype

The current 120 mm OpenSCAD body prototype imports the 53.34 × 80.10 mm alpha-derived profile centered on the body datum. Its 80 mm 2:3 dimensional equivalent is 35.56 × 53.40 mm, centered at (0, 0).

### Candidate B — R1 shifted portrait in the reverse-face envelope map

The reverse-face envelope map records a 333 × 500 drawing-unit portrait oval on a 749-unit body circle, with its center shifted 35 drawing units above body center. At the map's 80 mm conversion (80/749 mm per drawing unit), this is approximately:

- Aperture envelope: 35.56 × 53.40 mm.
- Portrait center: (0, +3.738) mm.
- Approximate top/bottom extents: +30.438 / −22.962 mm.

The R1 map is a proportional layout study, not a verified structural-body coordinate drawing. Its stated clearances are to schematic references, not measured structural boundaries.

**These two placements must not be silently combined.** Candidate A is the placement implemented in the 120 mm prototype; Candidate B is the shifted reverse-face study. No source establishes which is authoritative for the 80 mm physical edition.

### Projected front/reverse intersection warning

The centered 80 mm aperture envelope has half-width 17.78 mm and half-height 26.70 mm. Several front setting centers fall within or close to that projected aperture region. This does not by itself prove a physical collision—the portrait opening is on the reverse and the front settings occupy a separate axial layer—but it identifies a required section-coordination question:

- Do the pavilion, cabochon, inlay, seat, or retaining features project into the backing-plate aperture volume?
- Does the backing plate need local bridges, a perimeter frame, or a different aperture/seat boundary?
- Can each stone setting and the portrait retention system coexist within the adopted 6.67 mm core-body depth without reducing unapproved sections?

The answer requires actual axial profiles and a body-integrated CAD model. The present plan-envelope study cannot resolve it.

## 4. Provisional bail-lug pad mapping

The 120 mm body prototype contains two provisional pad envelopes:
- Pad size: 8 × 12 × 2 mm.
- Centers: (−13.33, +53.00) and (+13.33, +53.00) mm.
- The source itself labels placement approximate and pending coordinate definition.

A purely mathematical 2:3 XY representation at 80 mm would place:
- Pad size: 5.333 × 8.000 mm.
- Centers: (−8.887, +35.333) and (+8.887, +35.333) mm.

This scaling is used only to expose the current schematic relationship. It is **not** a physical lug-pad recommendation or an approved 80 mm attachment geometry. No pad thickness, joint, lug profile, chain interface, load path, or proof load is established for the physical edition.

The R1 shifted portrait candidate approaches the provisional lug-pad region more closely than the centered prototype aperture. The exact minimum contour-to-pad clearance has not been certified from the native alpha contour and a mechanically defined lug shape. The prior R1 map's approximately 3.95 mm gap refers to its schematic shoulder tip, not these rectangular CAD pad envelopes.

## 5. What is established / what remains open

### Established by this study
1. The ten front setting footprints, using the stated reference radii, fit inside the 80 mm circular body envelope with at least approximately 16.887 mm radial clearance.
2. Corrected Saturn and Neptune centers were used in the footprint map.
3. The native portrait alpha profile and its 2:3 aspect ratio support a 35.56 × 53.40 mm 80 mm-scale envelope.
4. The repository contains two different portrait placement conventions: centered in the 120 mm CAD model, shifted upward in the R1 reverse-face map.
5. The 120 mm lug-pad locations are explicitly provisional; their 2:3 projection is not approval for 80 mm construction.

### Not established
- Exact 80 mm portrait aperture center and orientation.
- Insert medium, thickness, edge profile, seat, keeper/bezel, fit, and assembly direction.
- Structural backing-plate boundaries and any local bridges around the aperture.
- Whether any gemstone pavilion, setting, or retainer intrudes into the portrait aperture or backing volume.
- Final bail-lug coordinates, pad geometry, joint, chain interface, load case, and proof test.
- Carrier, backing, perimeter-return, and local section gauges within the 6.67 mm core depth.
- Complete maximum assembled axial projection.
- Material/process capability, tolerances, fatigue, retention reliability, or fabrication readiness.

## 6. Recommended next executable action

Resolve the portrait-placement authority before body integration:

1. Compare Candidate A (centered native-alpha profile) and Candidate B (R1 shifted profile) against the actual reverse composition and the provisional lug region.
2. Retrieve/confirm the selected portrait insert medium and thickness, or keep these explicitly TBD while mapping both options.
3. Establish a common body coordinate datum for the reverse face; record the portrait center and orientation as controlled parameters only after selection.
4. Replace schematic bail references with an explicitly provisional but dimensioned attachment envelope; do not promote the 120 mm lug pads to physical 80 mm geometry.
5. Build a coordinated axial section through the portrait aperture and the nearest front setting/pavilion interfaces. Keep all unknown gauges TBD.
6. Only then develop the 6.67 mm core-body section allocation and integrated CAD derivative.

**Control:** Refinement 03 remains immutable. The 80 mm body diameter and 6.67 mm nominal core-body depth remain adopted. No section gauges or portrait/bail placement decisions are approved by this study.
