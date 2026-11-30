# Luna Stone Natal Medallion — Round 05-A Comparison Assembly Render Validation v0.1

**Date:** 2026-11-30  
**Model:** `Luna_Stone_Natal_Medallion_Ten_Setting_Comparison_Assembly_v0.3.scad`  
**Model blob SHA:** `da8667067ab901b9b59c03498c8727d2ed823a54`  
**Status:** OpenSCAD compile and low-resolution STL mesh checks completed for the ten-setting study. Not a complete medallion assembly, structural certification, or fabrication release.

---

## 1. Source identity

The local source file was reconstructed from the repository read-back and its Git blob SHA-1 was independently calculated using Git's blob hashing convention.

- Source bytes: 7,330.
- Git blob SHA-1: `da8667067ab901b9b59c03498c8727d2ed823a54`.
- Result: exact match to the GitHub read-back blob SHA.

This confirms the file rendered below is byte-identical to the repository model.

## 2. OpenSCAD compilation

The source was compiled using OpenSCAD with a reduced tessellation override `$fn=12`. The file's default `$fn=64` attempt exceeded the available 120-second execution window; this was a runtime timeout, not a reported syntax or geometry error.

### Side-by-side comparison mode

OpenSCAD reported:
- Top-level object: 3D object.
- CGAL simple: yes.
- Vertices: 3,828.
- Edges: 7,240.
- Facets: 3,526.
- Volumes reported by CGAL: 21 (20 modeled setting assemblies plus exterior volume).

Exported STL inspection:
- Connected components: 20 (ten per configuration).
- Watertight: true.
- Winding consistent: true.
- All 20 components individually watertight: true.
- Bounds: X = −67.9318 to +66.3918 mm; Y = −19.6994 to +19.7802 mm; Z = −2.483 to 0.000 mm.
- Overall extents: 134.3236 × 39.4796 × 2.483 mm.

### Refinement 03 configuration alone

- Connected components: 10.
- Watertight: true.
- Winding consistent: true.
- All components watertight: true.
- Bounds: X = −20.9318 to +19.3918 mm; Y = −19.6994 to +19.2795 mm; Z = −2.483 to 0.000 mm.

### Refinement 04 alternate configuration alone

- Connected components: 10.
- Watertight: true.
- Winding consistent: true.
- All components watertight: true.
- Bounds: X = −20.9318 to +19.3918 mm; Y = −19.6994 to +19.7802 mm; Z = −2.483 to 0.000 mm.

The ten separate components in each single-configuration STL correspond to the ten modeled setting assemblies. No inter-setting boolean merges were produced in either configuration. This is consistent with the non-overlapping plan-envelope calculations, but it does not replace a detailed 3D contact/clearance study.

## 3. Plan-envelope cross-check

The independent 2D calculation in `LUNA_STONE_NATAL_MEDALLION_ROUND_05A_TEN_SETTING_CLEARANCE_COMPARISON_v0_1.md` found:
- Refinement 03 Saturn–Neptune circle-path gap: 0.141904 mm.
- Refinement 04 alternate Saturn–Neptune outer-wall gap: 0.100000 mm.
- No pairwise overlaps in either idealized circular-envelope model.

Both layouts have the same maximum radial setting-envelope extent from the chart/body center: approximately 22.7377 mm. Against the 80 mm body's R40.00 mm outer datum, the purely radial margin is approximately 17.2623 mm.

That margin does not account for the portrait opening, body structure, bail, inscriptions, rear-face features, or any local carrier topology.

## 4. What this validation establishes

**Established for this study model:**
- Repository source identity.
- OpenSCAD syntactic/CGAL compilation at reduced tessellation.
- STL export.
- Watertightness and consistent winding for all exported components.
- Separate component count for both layouts.
- Agreement between the 2D envelope calculation and the broad topology result that no setting assemblies overlap one another in plan.

**Not established:**
- Production-resolution tessellation or manufacturing surface accuracy.
- Actual custom-stone fit, retention pressure, girdle contact, pavilion clearance or material behaviour.
- Common carrier/body geometry or minimum structural web.
- Portrait insert/setting axial interference.
- Bail load path or structural adequacy.
- Material selection, thermal performance, joining process or lifecycle durability.
- Full 3D medallion assembly or fabrication readiness.

## 5. Next executable engineering action

Add the common 80 mm structural carrier/body topology as a separate controlled model, using the existing 80 mm framework without inventing component gauges. Then:
1. Integrate the ten-setting assembly as a selectable Refinement 03 or Refinement 04 alternate configuration.
2. Preserve the 6.67 mm nominal core-body depth as an overall core-depth target, not a component allocation.
3. Model the actual portrait insert profile and both active plan candidates only after the insert boundary/thickness and front/reverse orientation are confirmed.
4. Calculate local remaining web and axial clearances at every setting, with special attention to Saturn–Neptune.
5. Run a full 3D interference and structural analysis after the required material and load inputs are available.

No source geometry was changed. No material was purchased. No physical testing was performed. No fabrication was authorized.
