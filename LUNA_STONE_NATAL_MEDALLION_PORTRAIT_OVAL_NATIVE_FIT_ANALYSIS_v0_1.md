# Portrait Oval Candidate — Native Alpha Fit Analysis v0.1

**Date:** 2026-11-30  
**Source file:** `portrait_oval_candidate_native.png`  
**Library path:** `/portrait_oval_candidate_native.png`  
**Library file ID:** `file_00000000823c8212874ba571a760c2a2`  
**Native dimensions:** 1024 × 1536 px; RGBA; 2,451,669 bytes  
**Source SHA-256:** `4bbcc2075ecf8e57e97e65b63f41b7a30fc20c81acb59c92174445603a015b82`

A second Library entry, `portrait_oval_candidate_native(1).png`, is present with the same reported byte size. The exact-name original was selected as the reference source and was not modified.

## Measured native silhouette

- Non-transparent alpha bounding box: x=0..1023, y=0..1535.
- Alpha-threshold contour used for profile extraction: alpha >= 128.
- Native bounding ratio: 1024 / 1536 = 0.6666666667 (2:3).
- Existing candidate aperture ratio: 53.34 / 80.10 = 0.6666666667 (2:3).
- Therefore, the candidate aperture and the native image's alpha bounding dimensions are exactly aspect-ratio matched.
- Scale mapping: 53.34 / 1024 = 80.10 / 1536 = 0.05208984375 mm per source pixel.

## Derived profile artifact

Created `portrait_oval_candidate_native_aperture_profile_v0.1.svg` from the native alpha silhouette:
- Threshold: alpha >= 128.
- Contour simplification: 1 source pixel.
- 70 contour vertices.
- SVG physical dimensions: 53.34 × 80.10 mm.
- SVG blob SHA: `81be67ca2bc96b24d784cb4d2bcf18fa86889776`.
- The profile is a candidate cutout outline derived from the image, not a manufacturing-approved aperture.

## CAD integration and test

Updated `Luna_Stone_Natal_Medallion_120mm_Digital_Master_v0.1.scad` to import this SVG profile for the backing-plate portrait cutout instead of using a mathematically ideal ellipse.
- Updated CAD blob SHA: `d1791e06a84d71880a8b11023bbccc7f878d3917`.
- A local OpenSCAD test using the exact profile rendered successfully.
- Resulting test plate mesh: 120 × 120 × 2 mm; watertight; one connected mesh component.

The test confirms that OpenSCAD can import and extrude the derived contour and subtract it from a plate. It does not prove portrait fit, bezel/cameo retention, edge allowance, assembly clearance, or final reverse-face design.

## Remaining fit decisions

1. Confirm whether the alpha silhouette itself is the intended physical portrait edge or whether a separate retaining bezel/cameo border is required.
2. Establish the required radial clearance and any retaining lip/seat dimensions.
3. Confirm the aperture's location and orientation on the reverse face relative to the bail, structural members, and inscriptions.
4. Review at both 120 mm and 80 mm editions; do not assume direct scaling of physical retention features.
5. Keep the native portrait unchanged. Any later crop or retouch requires a separately versioned derivative and explicit authorization.

**Status:** Native image retrieved and measured; aspect-ratio fit confirmed; alpha-derived candidate profile created and integrated into the 120 mm CAD source; manufacturing fit remains open.
