# Portrait Native Alpha Boundary Extraction v0.1

**Date:** 2026-11-30  
**Status:** Source-image alpha silhouette extracted and measured in pixel coordinates. This is not a physical insert specification, calibrated drawing, or fabrication contour.

## 1. Source identity

Two ChatGPT Library assets were retrieved and inspected:

- `portrait_oval_candidate_native.png`
  - Library file ID: `file_00000000823c8212874ba571a760c2a2`
- `portrait_oval_candidate_native(1).png`
  - Library file ID: `file_00000000121081fdafbb6b83800e45b1`

Both are 1024 × 1536 px PNG files, 2,451,669 bytes each. Their SHA-256 hashes are identical:

`4bbcc2075ecf8e57e97e65b63f41b7a30fc20c81acb59c92174445603a015b82`

The parenthetical copy is an exact byte duplicate, not a second distinct portrait candidate. Preserve both Library records unless the user separately authorizes deletion.

## 2. Alpha-mask extraction

Method: read the PNG as RGBA; classify pixels with alpha > 0 as inside the source silhouette; extract the leftmost and rightmost inside pixel for each image row.

Results:

- Canvas: 1024 × 1536 px.
- Alpha values: binary 0 or 255; no partially transparent antialias pixels are present in the alpha channel.
- Nontransparent pixels: 1,235,176.
- Every one of the 1,536 rows contains one continuous nontransparent run.
- Every one of the 1,024 columns contains nontransparent pixels.
- Maximum horizontal row span: 1,024 px, over rows 734–801.
- Minimum horizontal row span: 36 px, at the top and bottom rows.
- Left/right row-boundary midpoints are exactly x = 512 px for every row: exact horizontal symmetry about the canvas centerline.

The extracted silhouette is therefore a vertically oriented, horizontally symmetric oval-like mask with a flattened side region at maximum width. It should not be silently replaced with an ideal mathematical ellipse or a generic 2:3 oval.

Selected row samples (inclusive pixel indices):

| y (px) | left x | right x | span (px) |
|---:|---:|---:|---:|
| 0 | 494 | 529 | 36 |
| 1 | 480 | 543 | 64 |
| 10 | 428 | 595 | 168 |
| 50 | 330 | 693 | 364 |
| 100 | 259 | 764 | 506 |
| 200 | 167 | 856 | 690 |
| 384 | 68 | 955 | 888 |
| 512 | 29 | 994 | 966 |
| 700 | 2 | 1021 | 1020 |
| 734–801 | 0 | 1023 | 1024 |
| 900 | 8 | 1015 | 1008 |
| 1200 | 89 | 934 | 846 |
| 1535 | 494 | 529 | 36 |

## 3. Derived files

Generated from the original alpha mask:

- `portrait_oval_candidate_alpha_row_boundaries_v0_1.csv`
  - 1,536 data rows, one per image row.
  - SHA-256: `dd6f84f1f79278c7238aa8256c46ed79572252450b6521ec4b63ce6604fdf225`
- `portrait_oval_candidate_alpha_contour_v0_1.svg`
  - Vector polyline boundary using the per-row left/right pixel-edge coordinates.
  - SHA-256: `a4876a8c27ad9188451f6c773a4b1306e8a5ff09c0ab24d5fee28307ae1b9d8f`

The derived files are local working artifacts at present; their hashes are recorded for identity. They have not been committed to the repository or uploaded to ChatGPT Library.

## 4. Engineering interpretation and limits

This extraction establishes the native image's alpha silhouette in pixel coordinates. It does not establish:

- physical width or height in millimetres;
- portrait insert medium;
- actual manufactured outside contour or machining allowance;
- thickness, bevel, edge radius, or edge profile;
- seat, lip, adhesive, mechanical retention, or backing arrangement.

The previous nominal 35.56 × 53.40 mm candidate envelope is a separate project coordination assumption and is not derived from this PNG's 1024 × 1536 canvas without an adopted scale. The aspect ratio alone does not establish physical size.

The native alpha silhouette is now available as a reproducible candidate boundary for a later scale-controlled plan overlay. Both portrait placements remain unselected. No CAD geometry was changed.

## 5. Next action

Use the extracted alpha contour as the native artwork boundary in the combined reverse-face plan overlay, clearly labelled in pixel-derived normalized coordinates until a physical scale and insert medium are authorized. Keep insert thickness and edge/retention parameters TBD. Do not dimension an axial section from the image alone.
