# Luna Stone Natal Medallion — 80 mm Combined Reverse-Face Plan Overlay Coordination Study v0.1

**Date:** 2026-11-30  
**Status:** Provisional 2D coordination artifact. Not a structural design, physical-clearance certification, integrated CAD assembly, or fabrication drawing.

## 1. Purpose and governing sources

This study combines, in the reverse-face XY coordination frame:
- the extracted native alpha silhouette from the verified Library portrait PNG;
- portrait placement candidate A, centered at (0,0);
- portrait placement candidate B, shifted +3.750 mm toward the bail/crown at (0,+3.750);
- all ten setting centers from the verified front/reverse transformation schedule;
- setting outer-envelope radii derived from ten-setting interface assembly v0.2;
- the Ø80.00 mm body boundary and R=38.125 mm R1 planning circle;
- mapped schematic bail-reference points.

Governing sources:
- LUNA_STONE_NATAL_MEDALLION_FRONT_REVERSE_XY_TRANSFORMATION_AND_COORDINATION_SCHEDULE_v0_1.md, blob SHA 0cfdc83e14446e0d5e09c74ab1d512b33812c4d0.
- LUNA_STONE_NATAL_MEDALLION_80MM_REVERSE_FACE_DATUM_AND_ENVELOPE_SCHEDULE_v0_1.md, blob SHA 1181c63205556325f97d68103d5eaab9dfa88faf.
- LUNA_STONE_NATAL_MEDALLION_PORTRAIT_NATIVE_ALPHA_BOUNDARY_EXTRACTION_v0_1.md, blob SHA b78ca658574e7aba1ec2821064fb45bb990a4841.
- Luna_Stone_Natal_Medallion_Ten_Setting_Interface_Assembly_v0.2.scad, blob SHA 89e51bf5402f42a6b2dc4ab317f92d5cdf3f8877.

Refinement 03 remains the immutable authorized astronomical geometry. The front/reverse reflection remains provisional pending physical keying/orientation verification.

## 2. Portrait contour registration

The Library portrait source is 1024 × 1536 px. Its alpha silhouette is binary and horizontally symmetric. The extracted contour occupies the full 1024 px maximum width and 1536 px height.

For this coordination drawing only, the native contour is uniformly scaled to a nominal width of 35.56 mm:
- scale = 35.56 / 1024 = 0.0347265625 mm/px;
- resulting contour height = 1536 × scale = 53.34 mm.

This is deliberately not anisotropically stretched to the separate nominal 35.56 × 53.40 mm candidate envelope. The 53.34 mm contour is centered vertically within that 53.40 mm envelope, leaving 0.030 mm nominal margin at each end. This is a drawing registration choice, not a physical insert dimension or manufacturing tolerance.

Candidate A contour center: (0,0).  
Candidate B contour center: (0,+3.750 mm).

The source alpha contour is retained as the actual artwork silhouette. It is not replaced with an ideal ellipse. The nominal envelope remains a separate coordination reference.

## 3. Setting footprint representation

The ten reverse-datum setting centers are copied from the transformation schedule:

| Setting | X (mm) | Y (mm) |
|---|---:|---:|
| Sun | -9.3663 | -17.0344 |
| Moon | +17.1013 | -8.5824 |
| Mercury | -13.6879 | -10.9196 |
| Venus | -17.7876 | -11.7168 |
| Mars | +11.3855 | -15.6980 |
| Jupiter | +6.4942 | -18.3742 |
| Saturn | +10.3409 | +15.8918 |
| Uranus | +18.7697 | +0.8335 |
| Neptune | +7.3101 | +17.4327 |
| Pluto | -11.3444 | +14.3337 |

Outer-envelope radii used in the overlay:
- Sun, Moon: 37 × 80/1147 mm.
- Mercury, Venus: 26 × 80/1147 mm.
- Mars, Jupiter: 33 × 80/1147 mm.
- Uranus, Pluto: 35 × 80/1147 mm.
- Saturn, Neptune: 1.650 mm each, using the v0.2 CAD gold_r function for the corrected paired-setting layout.

These circles are interface-model plan envelopes, not independently validated 3D structural clearances. The center coordinates are represented in reverse view using the provisional reflection x_r=-x_f, y_r=y_f; plotted screen Y is inverted in the SVG.

## 4. Perimeter and bail references

- Body outside boundary: Ø80.00 mm.
- R1 inner dashed planning circle: R=38.125 mm, graphic reference only.
- Bail-reference points are mapped from the R1 drawing and shown as schematic markers only.

The planning circle is not an adopted backing-plate edge or perimeter-return boundary. Bail markers are not lug solids, joint centers, attachment footprints, or load-path geometry.

## 5. Artifact identity and verification

Local working SVG:
- LUNA_STONE_NATAL_MEDALLION_80MM_COMBINED_REVERSE_PLAN_OVERLAY_v0_1.svg
- 65,811 bytes.
- SHA-256: 8723b01cca43f0ce06b4a0500443bf8f8a0ccc3b3531877079e1a15e0479296f.

The SVG contains two native alpha contour paths (A and B), ten setting envelope circles and center markers, the body and planning circles, six schematic bail-reference markers, and explanatory labels. Its SVG boundary/structure checks passed; a dedicated XML parser was not available in the runtime.

The SVG remains a local working artifact at the time of this record. Upload to ChatGPT Library was attempted but rejected by the platform's temporary upload limit. It has not been committed as an SVG source file in the repository. The exact local file is retained at the recorded path for later transfer.

## 6. Interpretation and limits

This overlay is a combined 2D plan coordination aid. It does not establish:
- a physically verified front/reverse keying transformation;
- selected portrait placement;
- physical portrait insert size, medium, thickness, edge profile, or retention;
- backing-plate or perimeter-return boundaries;
- structural clearance, carrier continuity, load path, or bail strength;
- axial collision clearance between portrait retention and gemstone pavilions;
- alloy, tolerances, fabrication method, or manufacturability.

No portrait candidate is selected. No physical structural boundary is promoted from a graphic reference. No CAD geometry was changed. Refinement 03 remains immutable.

## 7. Next executable action

Resolve the portrait insert specification (medium, manufactured outside contour, thickness, and edge profile) or explicitly retain those parameters as TBD. Independently establish the physical front/reverse keying reference. Then replace schematic perimeter/bail references with controlled structural envelopes and construct the axial section through the portrait seat/retention and nearest actual gemstone pavilion/setting profile. Do not allocate the 6.67 mm core-body depth or release integrated CAD until those profiles and structural constraints are available.
