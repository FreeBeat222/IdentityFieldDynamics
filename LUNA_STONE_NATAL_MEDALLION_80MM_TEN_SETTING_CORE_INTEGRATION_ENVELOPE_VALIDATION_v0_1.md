# Luna Stone Natal Medallion — 80 mm Ten-Setting Core Integration Envelope Validation v0.1

**Date:** 2026-12-01  
**CAD:** `Luna_Stone_Natal_Medallion_80mm_Ten_Setting_Core_Integration_v0_1.scad`  
**CAD blob SHA:** `57fc1340f44c1e9bdb06d156140eb1383fe85458`  
**Status:** Preliminary digital interface-integration study. Not a complete core-body topology, shop drawing, fabrication release, or structural certification.

## Controlling inputs

- Refinement 04 is the sole active front-face geometry authority.
- 80.000 mm body outside diameter.
- 6.670 mm nominal core-body depth.
- Ten 3D Setting Interface Engineering Basis v0.2 for the eight unchanged setting interfaces.
- Saturn–Neptune 3.000 mm face study: 0.400 mm face gap, 3.300 mm setting OD, 3.400 mm center spacing, separate 3.060 mm seats and 2.920 mm retaining apertures.
- Saturn–Neptune local carrier geometry and coordinate convention carried forward from v0.2.

## Implemented

- All ten setting centers represented in the 80 mm coordinate system.
- Proposed seat-pocket diameters, retaining-aperture diameters, and cavity-relief depths from the current 3D interface basis.
- Separate setting interface representations for the ten positions.
- Saturn–Neptune shared carrier footprint in plan, with two independent seat interfaces retained.
- 80 mm × 6.670 mm core-body spatial envelope as a translucent reference only.
- Assertions protecting body OD, nominal core depth, and Saturn–Neptune center spacing.

## Mesh compilation

OpenSCAD CGAL compilation completed successfully.

- Top-level CGAL object: valid 3D object.
- Exported interface mesh: 9 connected components.
- All exported components: watertight and consistently wound.
- Bounding extents: approximately 40.3233 × 39.4794 × 2.5630 mm.
- The translucent 80 mm body reference envelope is omitted from STL export by design.

This validates the exported interface geometry only. It does not validate a complete medallion body.

## Preliminary geometric checks

Independent calculations from the stored setting centers and current 80 mm scale:

- Saturn–Neptune outer setting-envelope plan clearance: 0.1000 mm (current 3 mm study; not a structural web).
- Mercury–Venus outer-envelope clearance: approximately 0.5495 mm from rounded CAD centers (the interface basis reports 0.5497 mm).
- Mars–Jupiter outer-envelope clearance: approximately 0.9726 mm (the interface basis reports 0.9723 mm).
- Minimum radial distance from any setting envelope to the 40 mm body boundary: approximately 17.2622 mm at Venus. This is a 2D layout margin, not a perimeter wall gauge.
- Deepest listed cavity relief: 2.483 mm at Sun. Arithmetic remainder to the 6.670 mm core-depth boundary is 4.187 mm; this is not an approved backing thickness or proof of axial compatibility.

## Explicit exclusions and unresolved items

No solid 80 mm body or full material allocation is asserted. The body envelope is a spatial reference only. Face-carrier thickness, perimeter-return section, backing thickness, joint geometry, local web minimum, and all material gauges remain TBD.

The model does not yet include final backing/perimeter closure, portrait interface, bail-root or chain interface, complete stone-profile solids, FEA, thermal/fatigue/corrosion/ingress analysis, tolerance-stack analysis, assembly-access analysis, or physical validation. No fabrication authorization is created.

## Next executable operation

Develop the full core-body architecture around this ten-position interface layout using explicit unresolved parameter slots for front carrier, internal cavity, perimeter return, backing, portrait clearance, and bail load path. Do not assign physical gauges until integrated geometry and material/process evidence support them. Then run full-body interference, remaining-section, axial-clearance, and assembly-access checks.
