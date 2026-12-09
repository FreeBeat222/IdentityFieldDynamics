# Luna Stone Natal Medallion — 120 mm Front-Only 3D Digital Master v0.1

**Status:** Initial parametric 3D visual-construction prototype  
**Authorization:** Rick authorized a front-only 3D model for visual fidelity rather than physical manufacture on 2026-12-08.  
**Repository:** `FreeBeat222/IdentityFieldDynamics`  
**Model:** `Luna_Stone_Natal_Medallion_120mm_Front_Only_3D_Digital_Master_v0.1.scad`

## 1. Controlling objective

Create an accurate, visually authentic, front-facing 3D digital representation of the 120 mm Luna Stone Natal Medallion.

This is a digital visualization model. It is not a physical jewelry engineering package and is not intended to establish manufacturability.

## 2. Explicit exclusions

The model does not require or authorize development of:
- reverse/back plate;
- internal cavity or spacer architecture;
- structural carrier or perimeter return;
- physical stone retainers or assembly paths;
- mechanical load paths or load-rated bail;
- manufacturing gauges, tolerances, alloys, or fabrication processes.

The 80 mm Jewelry Edition research remains preserved as a separate project. Its research history, including the discovery and development of Coherence Transformation, must not be deleted or overwritten by this change in project direction.

## 3. Source authority and coordinate mapping

The front-face source is the approved Conjunction Refinement 04 SVG:

- File: `Luna_Stone_Natal_Medallion_Conjunction_Refinement_04.svg`
- Verified source blob SHA: `cdac165886a17d3c707dfc6e9f3bfc1a41b49484`
- SVG viewBox: 1500 × 1500
- Front center datum: (750, 760)
- Outer body radius: 565 SVG units
- Scale: 120 mm / 1130 SVG units = 0.1061946903 mm per SVG unit

Coordinate conversion:
- `x_mm = (x_svg - 750) × 120 / 1130`
- `y_mm = (760 - y_svg) × 120 / 1130`
- `r_mm = r_svg × 120 / 1130`

The ten setting centers and their outer/gem radii in v0.1 are transcribed from the SVG setting groups. The 120 mm body diameter is retained.

## 4. What v0.1 models

- A shallow circular visual face substrate.
- Raised concentric decorative metal rings mapped from the front SVG.
- Ten planetary setting assemblies positioned from the SVG coordinates.
- Low-domed digital gemstone forms with distinct color assignments.
- A simplified raised bail loop, based on the front-view silhouette envelope.

The substrate depth and relief heights are rendering parameters only. They are not physical thickness specifications.

## 5. What remains for subsequent modeling

The following front-visible elements are not yet fully reconstructed as 3D geometry:
- zodiac glyphs and radial dividers;
- aspect lines and their endpoints;
- planetary glyphs within the settings;
- inscriptions and typography;
- detailed filigree and decorative metalwork;
- exact bail contour and chain;
- portrait/enamel image surface and its surrounding frame;
- gemstone facet geometry, optical response, and more realistic metal shaders.

The source SVG remains the visual reference. Its existing artwork is not modified by this model.

## 6. Validation status

The SCAD file was re-fetched from GitHub and its content blob SHA verified:
- Model blob SHA: `0ee3c0e97d631edece5ad417fe7e346c91da944c`
- The local validation copy was independently confirmed byte-for-byte equivalent using the Git blob SHA-1 calculation.

OpenSCAD CGAL compilation of that exact source completed successfully:
- Top-level object reported as a 3D object.
- CGAL: `Simple = yes`.
- 21,600 vertices; 40,320 edges; 18,787 facets.
- Exported STL was independently inspected with Trimesh: watertight = true.
- Mesh bounds: X −60 to +60 mm; Y −60 to +75.9 mm; Z 0 to +2.52617 mm.
- The 120 mm circular face remains the body datum; the additional Y extent is the simplified bail presentation feature.

This verifies that the initial parametric model compiles and produces a closed mesh. It does **not** validate full design fidelity or a finished visualization. A first oblique render confirms the basic face disc, raised rings, ten setting locations, and simplified bail are present, but the model remains visually incomplete.

## 7. Visual geometry audit — first correction

The first source audit confirmed that eight planetary setting groups have no SVG group transform and match their source coordinates directly. Saturn and Neptune are exceptions: Refinement 04 applies `scale(1.47303082)` and explicit translation to each setting group. v0.1 initially used the untransformed coordinates and radii for those two settings.

The model has now been corrected to use the transformed geometry:
- Saturn center: SVG (601.73801, 522.15115); outer radius 23.65 SVG units; gem radius 21.50 SVG units.
- Neptune center: SVG (645.19199, 500.05885); outer radius 23.65 SVG units; gem radius 21.50 SVG units.
- The other eight setting centers and radii remain mapped directly from their source groups.

The complete SVG audit enumerated 55 `<line>` elements (12 zodiac dividers, 12 dashed house/axis markers, 4 principal axes, and 27 aspect-network lines) and 41 `<text>` elements (12 zodiac glyphs, 12 house numerals, 4 cardinal-axis labels, 2 station labels, 10 planetary glyphs, and 1 source caption). The 3D face layer represents 40 of those text elements, intentionally omitting the source caption. Saturn and Neptune planetary glyphs are children of their transformed SVG groups and therefore require the same transformed coordinate treatment as their settings.

The updated SCAD was re-fetched from GitHub and its new blob SHA verified: `6387df33f4ff46fcbf9741916ff22ad3b0e2f7b2`.

This is a source-geometry correction. The corrected source was parsed by OpenSCAD and exported to CSG successfully (exit code 0), confirming syntax and model-tree construction. A fresh local CGAL mesh export did not complete within the available execution window; do not represent the corrected revision as newly mesh-validated until that check succeeds.

## 8. Front-face source geometry layer added

The 120 mm SCAD master now contains a first source-mapped front-face detail layer derived from Refinement 04:
- All 55 SVG `<line>` elements are represented as shallow raised traces, including zodiac dividers, dashed house/axis markers, principal axes, and the planetary aspect network.
- SVG stroke widths, source colors, and dash/gap patterns are carried into the model's linework data.
- Forty front-face text elements are represented: 12 zodiac glyphs, 12 house numerals, 4 outer cardinal-axis labels, 2 inner ASC/MC labels, and 10 planetary glyphs.
- Saturn and Neptune glyphs use the same transformed group coordinates as their corrected settings.
- The source caption at the bottom of the 2D artwork is intentionally omitted from the medallion face.

The updated SCAD source was re-fetched from GitHub. Current model blob SHA: `5fcec74b6b76061df74167b19c8c7cbd15ac4bc9`.

This pass is a source-data reconstruction, not a completed render validation. OpenSCAD parsing/CSG export and a fresh CGAL mesh export remain pending for this revision. The raised traces and text are provisional visual relief; their final Z layering, font rendering, overlap behavior, and appearance must be inspected in a top view and oblique render before acceptance.

## 9. Center bezel and chain geometry added

The next visual-detail pass added two source-derived components:
- A dark circular central portrait/enamel field at the SVG's exact 230-unit radius, with concentric raised gold and pale-gold bezel rings.
- All 32 individual chain-link ellipses from the SVG, retaining their source centers, 12 × 6.5 unit radii, and individual rotations. The Y-axis reflection is accounted for when converting SVG rotation to model coordinates.

The updated SCAD master was re-fetched from GitHub. Current model blob SHA: `b5c40df5a040a7abd32c1421a4715ac7fe8d3035`.

The new bezel and chain modules are activated in the front assembly. Their appearance has not yet been validated in an OpenSCAD render or mesh export. The portrait/enamel field remains a dark placeholder; no portrait image has been embedded. The bail contour is still simplified and remains to be reconstructed from the source path.

## 10. Bail silhouette reconstruction

The simplified parametric bail loop has been replaced in the active assembly by a source-derived 2D polygon extruded as shallow visual relief. The polygon samples the SVG's cubic Bezier bail silhouette (outer arch and inner opening), and three pale-gold highlight rails follow the source inner arch.

The updated SCAD master was re-fetched from GitHub. Current model blob SHA: `fca045a9d6e976973ad6ceb5bb5c26e2c6e3e8db`.

The 32 chain-link ellipses remain independently modeled from their source centers and rotations. The new bail geometry has not yet passed a fresh OpenSCAD render or CGAL mesh validation. It is a front-silhouette reconstruction, not a load-bearing bail design.

## 11. Next engineering pass

Continue the visual geometry audit against Refinement 04:
1. Verify the transformed Saturn/Neptune geometry in a fresh render and inspect all ten setting centers/radii in top view.
2. Audit the perimeter and bail silhouette against the SVG.
3. Reconstruct remaining front-visible elements in controlled layers: zodiac ring and dividers, aspect lines and endpoints, planetary glyphs, inscriptions, detailed decorative metalwork, exact bail and chain, portrait/enamel region.
4. Improve gemstone facets, optical response, materials, lighting, and camera composition.
5. Preserve the SVG as the 2D visual authority; do not modify it as a side effect of 3D development.

## 9. Governing principle

**Geometric accuracy of the digital representation is required. Physical manufacturability is not.**

Do not reintroduce reverse-side construction or physical-retention requirements unless Rick explicitly changes the project objective.

## 12. Aspect coloration and final image-output requirements

The planetary aspect network must be rendered in **blue sapphire and ruby red**, with a visibly **glistening, polished gemstone-like shine**. These are visual/material requirements for the aspect traces, not changes to the underlying source geometry. The final color assignment of individual aspect lines to sapphire blue or ruby red must be made consistently in the rendering pass; do not infer or alter astrological aspect meanings or source endpoints as a side effect.

The final approved medallion render must be delivered as a **PNG image at 300 dpi**. The exported PNG must carry 300 dpi resolution metadata (approximately 118.11 pixels per centimetre); merely labeling a lower-resolution image as 300 dpi is not sufficient. Render pixel dimensions and camera framing must preserve the full medallion, bail, and chain without clipping and provide sufficient pixel density for the intended final presentation.

These requirements govern the finished visual render. They do not impose physical manufacturing specifications and do not authorize modification of the approved Refinement 04 SVG.

## 13. Final composition scope — front medallion only

The final image composition is the **120 mm circular front medallion only**. The bail and chain are not required and must be excluded from the final render and its framing. Their geometry may remain in historical/source model material for reference, but it is not part of the deliverable composition. The circular face, planetary settings, zodiac/house markings, aspect network, typography, and central portrait/enamel bezel remain in scope.

The aspect network must use sapphire blue and ruby red with a polished, visibly glistening finish. The final exported PNG must carry 300 dpi resolution metadata and must frame the complete circular face without clipping. For a 120 mm face, the minimum nominal image width at 300 dpi is approximately 1417 pixels; use a larger square image canvas as needed for clean framing and presentation.

This composition instruction supersedes the earlier mention of preserving the bail and chain within the final image frame. It does not require deleting their source geometry or modifying the approved 2D SVG.
