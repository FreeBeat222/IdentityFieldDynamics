# Luna Stone Natal Medallion — Portrait Source and Native-Alpha Verification v0.1

**Date:** 2026-11-30  
**Purpose:** Verify the selected portrait source and its existing native-alpha contour inputs for enamel engineering.  
**Status:** Source verification only; not a manufactured insert outline or approved physical scale.

## 1. Source files retrieved

### Selected portrait source
- Filename: `Luna Crowned (CLOSEUP).png`
- Library file ID: `file_0000000062488230a1e9ab6f52b1d677`
- Library path: `/Luna Crowned (CLOSEUP).png`
- File size: 2,822,632 bytes
- Format/mode: PNG, RGB
- Dimensions: 1024 × 1536 px
- SHA-256: `334606660831aa28adbedb57b16149403b1b3d1b773e1b3f636d0e9955ae0b46`

The original source was retrieved from the Library, materialized, and visually inspected at full resolution. It contains the selected portrait, crown, face, hair, shoulders, and surrounding dark/illuminated background. The original file was not modified.

### Native-alpha portrait derivative
- Filename: `portrait_oval_candidate_native.png`
- Library file ID: `file_00000000823c8212874ba571a760c2a2`
- Library path: `/portrait_oval_candidate_native.png`
- File size: 2,451,669 bytes
- Format/mode: PNG, RGBA
- Dimensions: 1024 × 1536 px
- SHA-256: `4bbcc2075ecf8e57e97e65b63f41b7a30fc20c81acb59c92174445603a015b82`

Duplicate:
- Filename: `portrait_oval_candidate_native(1).png`
- Library file ID: `file_00000000121081fdafbb6b83800e45b1`
- File size: 2,451,669 bytes
- SHA-256: `4bbcc2075ecf8e57e97e65b63f41b7a30fc20c81acb59c92174445603a015b82`

The two RGBA files are byte-identical. Neither was modified or deleted.

## 2. Pixel-level source comparison

The RGB channels of the native-alpha derivative were compared with the original RGB source.

- All RGB pixel values within the derivative's opaque alpha region match the original source exactly.
- No colour or pixel-content changes were detected inside the retained artwork.
- The derivative adds a binary alpha mask; its transparent pixels contain RGB values that are irrelevant to the visible image.
- The alpha mask contains only values 0 and 255.

**Result:** The native-alpha derivative is a faithful pixel-preserving extraction of the selected original portrait within its opaque region.

## 3. Alpha-boundary CSV verification

Source:
- Filename: `portrait_oval_candidate_alpha_row_boundaries_v0_1.csv`
- Library file ID: `file_00000000903c82308097579f4fa7b53e`
- File size: 32,678 bytes

The CSV was parsed and compared row-by-row with the actual RGBA alpha channel.

Verified:
- 1,536 records, one for every image row y=0 through y=1535.
- Every row contains one continuous opaque run.
- Every row's leftmost opaque pixel, rightmost opaque pixel, and opaque-pixel count exactly match the RGBA alpha channel.
- Total opaque pixels: 1,235,176.
- Maximum row span: 1,024 px, rows 734–801 inclusive.
- Minimum row span: 36 px, rows 0 and 1535.
- The midpoint of each row's left/right boundary is x=511.5 px.

**Result:** The CSV accurately records the native-alpha boundary. No row discrepancies were detected.

## 4. Contour interpretation

The mask is vertically oriented and symmetrical about x=511.5 px. It is not a mathematically ideal ellipse: the central band reaches the full 1024 px image width for 68 consecutive rows, while the top and bottom taper to 36 px.

The alpha boundary is an artwork extraction boundary. It is not:
- a manufactured support-plate perimeter;
- an approved enamel boundary;
- a finished metal insert contour;
- an edge allowance or machining boundary;
- a seat or retaining boundary.

This distinction is especially important for the enamel architecture. The visible artwork boundary and the mechanical retention boundary should be treated as separate design entities.

## 5. Scale relationship — coordination only

If, solely for comparison, the current coordination envelope of 35.56 × 53.34 mm is applied uniformly to the 1024 × 1536 px canvas:

- X scale = 35.56 / 1024 = 0.0347265625 mm/px.
- Y scale = 53.34 / 1536 = 0.0347265625 mm/px.

The equal values confirm that the stated coordination envelope preserves the 2:3 source ratio. This arithmetic does not approve the envelope as the final enamel image size or insert size.

## 6. Engineering implications

1. Preserve the original portrait and native-alpha derivative as immutable artwork inputs.
2. Do not replace the contour with a perfect ellipse without explicit approval.
3. Do not treat the alpha boundary as the enamel edge or the outside edge of the metal support.
4. Develop a distinct manufactured support perimeter and a protected mechanical retention land.
5. Establish the actual visible image area only after evaluating the portrait at physical scale and determining how much perimeter margin is required for the enamel process and mechanical interface.
6. Any image-area reduction or crop must be reviewed against face, crown, and composition preservation before adoption.

## 7. Verification method and limitations

The source files were materialized from the Library. Python/Pillow was used to inspect image mode, dimensions, alpha values, pixel arrays, and SHA-256 hashes. Pandas was used to parse the row-boundary CSV. Each CSV row was compared directly with the alpha-channel run for the corresponding image row.

This verifies source identity, pixel preservation within the opaque region, and row-boundary data consistency. It does not establish the best crop, final image scale, enamel reproduction fidelity, manufactured support dimensions, or physical fit.

**Conclusion:** The selected portrait source, its native-alpha derivative, and the row-boundary CSV are mutually verified. The existing contour is suitable as an artwork-boundary input for the next dimension-neutral enamel interface study, but it must not be mistaken for a manufactured insert outline.
