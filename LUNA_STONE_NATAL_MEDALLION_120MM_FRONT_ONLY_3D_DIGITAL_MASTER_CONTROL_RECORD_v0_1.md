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

## 7. Next engineering pass

Conduct a visual geometry audit against Refinement 04:
1. Compare top-view setting centers, radii, and body perimeter against the SVG.
2. Correct any discrepancies found in the model.
3. Reconstruct the remaining front-visible elements in controlled layers: zodiac ring and dividers, aspect lines, planetary glyphs, inscriptions, decorative metalwork, exact bail, portrait/enamel region.
4. Improve material response, gemstone facets, lighting, and camera composition.
5. Preserve the SVG as the 2D visual authority; do not modify it as a side effect of 3D development.

## 8. Governing principle

**Geometric accuracy of the digital representation is required. Physical manufacturability is not.**

Do not reintroduce reverse-side construction or physical-retention requirements unless Rick explicitly changes the project objective.
