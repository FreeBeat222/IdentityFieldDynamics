# Luna Stone Natal Medallion — Portrait Source Asset Verification v0.1

**Date:** 2026-12-01  
**Asset:** `Luna Crowned (CLOSEUP).png`  
**Library path:** `/Luna Crowned (CLOSEUP).png`  
**Source file ID:** `file_0000000062488230a1e9ab6f52b1d677`  
**File size:** 2,822,632 bytes  
**SHA-256:** `334606660831aa28adbedb57b16149403b1b3d1b773e1b3f636d0e9955ae0b46`

## 1. Retrieval and inspection

The original Library asset was retrieved into the current working environment and inspected.

- Format: PNG
- Dimensions: 1024 × 1536 pixels
- Aspect ratio: 2:3 exactly
- Color mode: RGB
- Embedded alpha channel: none
- DPI metadata: absent
- Pixel metadata: no additional EXIF/IPTC fields reported by the PNG reader

The visible composition includes Luna's face, crown, upper torso, jewelry, and dark surrounding field. The image is not a transparent-background asset.

## 2. Physical-scale mapping reference

At a nominal portrait width of 35.560 mm:

- Scale = 35.560 / 1024 = 0.0347265625 mm/pixel.
- Resulting full-height image dimension = 1536 × scale = 53.340 mm.
- The nominal coordination envelope is 35.560 × 53.400 mm.
- Difference between nominal envelope height and exact 2:3 image height = 0.060 mm total (0.030 mm at each end if centered).

This is a proportional mapping calculation only. It does not approve a manufactured insert outline, edge allowance, bezel, retention system, material, or thickness.

## 3. Relationship to stored contour paths

The previously retrieved combined reverse-plan SVG contains two separately stored portrait silhouette paths, A and B. The current PNG itself has no alpha channel. Therefore, those paths must be treated as separately stored contour geometry, not as an alpha channel embedded in the original PNG. Their exact source-generation method is not established by this verification.

The corrected v0.2 coordinate audit used those stored path vertices directly for 2D plan projection. It did not infer or generate a new portrait mask.

## 4. Design controls retained

- Preserve the original source image; no crop or image alteration was made in this verification.
- Candidate A and Candidate B remain unselected.
- The portrait source image is not yet a manufactured insert specification.
- The portrait medium is approved as traditional enamel on a metal support. The specific enamel process, substrate/alloy, support and counter-enamel thicknesses, manufactured outside contour, edge profile, seat, retention, assembly direction, and serviceability remain TBD.
- No fabrication or procurement authorization is created.

## 5. Next executable operation

Use the verified full-resolution source and the two existing contour candidates to develop a crop/oval presentation study without altering the source image. Keep the physical insert outline and thickness explicitly unresolved until the presentation treatment and material/process are selected.
