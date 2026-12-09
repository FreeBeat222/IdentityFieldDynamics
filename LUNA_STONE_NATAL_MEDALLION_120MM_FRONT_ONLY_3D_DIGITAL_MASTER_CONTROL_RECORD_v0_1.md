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
- (x_{mm} = (x_{svg}-750) \, 120/1130)
- (y_{mm} = (760-y_{svg}) \, 120/1130)
- (r_{mm} = r_{svg} \, 120/1130)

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

The SCAD source was created and re-fetched from the repository to verify the committed content and blob identity.

**Not yet verified:** OpenSCAD compilation, rendered mesh, camera/render quality, dimensional overlay against the SVG, or full front-artwork completeness.

Do not describe v0.1 as a completed or validated render. The next engineering pass is a visual geometry audit: render the model, compare its top view against Refinement 04, correct any coordinate/scale discrepancies, then add the missing front-visible geometry in controlled layers.

## 7. Governing principle

**Geometric accuracy of the digital representation is required. Physical manufacturability is not.**

Do not reintroduce reverse-side construction or physical-retention requirements unless Rick explicitly changes the project objective.
