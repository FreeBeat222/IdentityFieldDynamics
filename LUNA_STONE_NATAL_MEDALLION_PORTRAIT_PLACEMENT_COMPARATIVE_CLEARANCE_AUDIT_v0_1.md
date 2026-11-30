# Luna Stone Natal Medallion — Portrait Placement Comparative Clearance Audit v0.1

**Date:** 2026-11-30  
**Scope:** Compare the centered native-alpha portrait candidate in the 120 mm CAD prototype with the shifted R1 reverse-face map, using the actual schematic geometry in the R1 SVG.  
**Status:** 2D source-geometry audit only. No portrait placement selected. No CAD geometry changed. Not a structural clearance or fabrication approval.

## 1. Source records inspected

| Record | Current blob SHA | Role |
|---|---|---|
| `Luna_Stone_Natal_Medallion_Reverse_Face_Envelope_Map_v0.1.svg` | `b6c30fa0519d0efd1ada6cec5d8aae457d4328c5` | Actual R1 reverse layout geometry |
| `Luna_Stone_Natal_Medallion_Reverse_Face_Envelope_Map_v0.1.md` | `8b60d75521149c4ad4ec3f0f4c061fa998bbc8ad` | R1 stated dimensions and prior clearance claims |
| `Luna_Stone_Natal_Medallion_120mm_Digital_Master_v0.1.scad` | `d1791e06a84d71880a8b11023bbccc7f878d3917` | Centered candidate implementation |
| `portrait_oval_candidate_native_aperture_profile_v0.1.svg` | `81be67ca2bc96b24d784cb4d2bcf18fa86889776` | Native-alpha candidate silhouette |
| `LUNA_STONE_NATAL_MEDALLION_PORTRAIT_RETENTION_ARCHITECTURE_STUDY_v0_1.md` | `b107274ad45d5c25ec22cff3bc494e97a4bdb1c9` | Insert/retention unknowns |

The R1 SVG uses a 12 px/mm plotting scale. Its body circle is centered at (1000,800) px, radius 480 px, representing Ø80 mm. Its portrait ellipse is 427 × 641 px, i.e. approximately 35.58 × 53.42 mm, consistent within drawing rounding with the specified 35.56 × 53.40 mm aperture.

## 2. Two placement candidates

Both candidates use the same 35.56 × 53.40 mm 2:3 portrait envelope and the same native-alpha profile concept.

| Parameter | Candidate A — centered | Candidate B — R1 shifted |
|---|---:|---:|
| Center X relative to body datum | 0.000 mm | 0.000 mm |
| Center Y relative to body datum | 0.000 mm | +3.750 mm |
| Top extent | +26.700 mm | +30.450 mm |
| Bottom extent | −26.700 mm | −23.250 mm |
| Half-width | 17.780 mm | 17.780 mm |

Candidate A is implemented as a centered aperture in the current 120 mm prototype. Candidate B is the reverse-map R1 concept, shifted 45 px upward in the plotted SVG (3.75 mm at 12 px/mm). The earlier reverse-map note describes this as 35 page units above center; the 12 px/mm plotted map gives the corresponding 45 px displacement.

## 3. Bail-shoulder comparison — corrected direct measurement

The R1 SVG's two dashed shoulder-to-tip segments terminate at:
- Left tip: (944,423) px.
- Right tip: (1056,423) px.

The nearest Euclidean distance from each tip to the candidate ellipse boundary was calculated against the actual drawn ellipse (semi-axes 213.5 px and 320.5 px), not estimated from a vertical or horizontal dimension.

| Candidate | Nearest ellipse-to-tip distance | Physical equivalent |
|---|---:|---:|
| A — centered | 64.185 px | 5.349 mm |
| B — R1 shifted | 21.242 px | 1.770 mm |

The R1 shift therefore reduces the plotted gap to the schematic shoulder tips by approximately 3.579 mm.

### Correction to the prior R1 record

The earlier R1 reverse-face map note states a gap of approximately 3.95 mm to the schematic bail-shoulder lower tip. That value is **not reproducible from the actual R1 SVG ellipse and its visible dashed shoulder-tip coordinates**. The direct measurement from those coordinates is approximately 1.770 mm.

The 3.95 mm figure must not be used as a verified R1 map clearance. This audit records the discrepancy; it does not silently rewrite the historical v0.1 map.

**Boundary:** the dashed shoulder-to-tip lines are explicitly schematic, not dimensioned metal, lug footprints, joints, or structural boundaries. Neither 5.349 mm nor 1.770 mm is a physical clearance.

## 4. Comparison against the schematic inner ring

The R1 SVG's inner dashed planning circle has radius 457.5 px. Using the maximum radial extent of each portrait ellipse from the body datum:

| Candidate | Minimum gap to inner dashed circle |
|---|---:|
| A — centered | 11.417 mm |
| B — R1 shifted | 7.667 mm |

These values reproduce the drawing geometry, but the source record explicitly says the inner dashed ring is not a verified backing-plate or perimeter-return boundary. They are graphic-layout gaps only.

## 5. What the comparison establishes

1. The two candidates share the same native 2:3 portrait silhouette and aperture envelope; their only controlled difference in this comparison is the 3.75 mm vertical shift.
2. R1 preserves more lower-arc space for the proposed inscription arrangement, but it moves the portrait closer to the provisional bail-shoulder geometry.
3. The R1 SVG's own geometry does not support the previously recorded 3.95 mm shoulder-tip gap; direct measurement gives approximately 1.770 mm.
4. The centered candidate has greater clearance to the schematic bail-tip and inner-ring references, but this does not establish that it is preferable for the actual reverse composition.
5. Neither candidate can be selected from these schematic references alone.

## 6. Decisions and inputs still open

- The 80 mm portrait center and orientation.
- The actual structural backing-plate perimeter and perimeter-return inner edge.
- The actual bail/lug footprints, attachment joint, and load path.
- Portrait insert medium, thickness, edge profile, and actual outside boundary.
- Assembly direction and retention architecture.
- Visible portrait opening versus insert outside boundary versus retaining boundary.
- Inscription content, location, type size, and clearances.
- Axial coordination between the portrait insert/retainer and the front gemstone pavilions, seats, and backing structure.

The current portrait retention architecture study remains governing for the unapproved insert and retention interfaces. No material or thickness assumption is introduced here.

## 7. Next executable engineering step

Do not choose Candidate A or B yet. First establish a common 80 mm body coordinate system for the reverse structure and replace the schematic references with actual candidate structural envelopes:

1. Derive the backing-plate perimeter and perimeter-return inner boundary from the controlled body architecture.
2. Replace the schematic bail shoulders with a provisional but explicitly dimensioned attachment envelope and identified load path; keep all unapproved geometry labeled TBD.
3. Overlay both portrait candidates and the inscription zones against those structural boundaries.
4. Construct an axial section through the portrait region and nearest front-setting/pavilion interfaces.
5. Reassess portrait placement only after those boundaries are represented in a coordinated model.

The 80 mm nominal core-body depth remains 6.67 mm. The 120 mm digital construction master remains active at 10.00 mm. Neither track is deferred. Refinement 03 remains immutable and authoritative.

**Conclusion:** the comparative source audit is complete; portrait placement remains unresolved. The most important result is the correction of the R1 schematic shoulder-tip gap from an unreproducible 3.95 mm to a directly measured 1.770 mm in the plotted drawing.
