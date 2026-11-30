# Luna Stone Natal Medallion — Ten-Setting Interface Assembly v0.2 Build Check

**Date:** 2026-11-30  
**Status:** Preliminary 3D setting-interface assembly. Not fabrication release.

## Source

- `Luna_Stone_Natal_Medallion_Ten_Setting_Interface_Assembly_v0.2.scad`
- GitHub blob SHA: `89e51bf5402f42a6b2dc4ab317f92d5cdf3f8877`
- Creation commit: `8c442a818d9473f2d724a794c50fa4515afc5e9f`
- Derived from ten-setting interface assembly v0.1 and corrected Saturn–Neptune midpoint placement v0.3.
- Saturn/Neptune physical setting centers use the verified Refinement 04 construction; their original graphic circles remain reference envelopes.

## Integrated Saturn–Neptune parameters

- Equal face diameter: 3.000 mm (exploratory baseline).
- Face-to-face clear gap: 0.400 mm.
- Radial setting allowance: 0.150 mm.
- Setting outside diameter: 3.300 mm.
- Outside setting gap: 0.100 mm.
- Center separation: 3.400 mm.
- Shared midpoint remains a separate datum, not a gemstone center.

## Build and mesh checks

OpenSCAD 2021.01 successfully rendered the full ten-setting interface assembly as a simple 3D object.

Trimesh inspection:
- 10 connected components, corresponding to ten separate setting assemblies.
- Combined mesh watertight.
- All ten individual components watertight.
- Consistent winding.
- Combined mesh volume: approximately 153.044985 mm³.
- Bounds: X −20.9318 to +19.3918 mm; Y −20.3969 to +19.0827 mm; Z −2.4830 to 0.0000 mm.

The Saturn and Neptune components are separate and their mesh bounds are centered at the corrected Refinement 04 positions:
- Saturn: approximately (−10.3409, +15.8918) mm.
- Neptune: approximately (−7.3101, +17.4327) mm.

All eight other setting definitions remain on their prior v0.1 source positions and profile parameters.

## Scope and limitations

This is the ten-setting interface layer only. It does not yet include the 80 mm structural core body, backing plate, perimeter return, portrait insert/retention, reverse-face architecture, or bail/load path. It does not establish material adequacy, manufacturing tolerances, stone fit, retention performance, structural safety, or fabrication readiness.

The 3.000 mm Saturn–Neptune stone profiles and setting wall/retaining-lip dimensions remain exploratory parameters. In particular, the current nominal 0.120 mm radial ring wall and 0.080 mm axial lip thickness are not approved minimum sections.

## Next action

Integrate this versioned ten-setting interface layer with the 80 mm core-body architecture at the adopted 6.67 mm nominal core-body depth. Keep gemstone, setting, and bail projections outside that core-depth budget where required, dimensioning the complete assembly separately. The 80 mm component stack, portrait insert/retention inputs, backing/perimeter sections, and bail load path remain to be engineered. Coordinate a 1.5× digital representation in the 120 mm master without blindly scaling physical minimum sections.
