# Luna Stone Natal Medallion — Saturn–Neptune Midpoint 3D Placement Correction and Mesh Check v0.1

**Date:** 2026-11-30  
**Disposition:** Corrected exploratory CAD; not fabrication release.

## Root-cause finding

The prior `Luna_Stone_Natal_Medallion_Saturn_Neptune_Midpoint_Alternate_Study_v0.2.scad` incorrectly treated `sn_center_offset` as the complete distance from each stone center to the midpoint.

The parameter is only the **additional outward displacement from each original stone center**. The correct midpoint-relative center radius is:

`sn_original_center_distance / 2 + sn_center_offset`

The v0.2 functions omitted the original half-separation. Consequently, for the 3.000 mm case the two modeled centers were only 0.46821 mm apart, despite 3.000 mm faces and a requested 0.400 mm face gap. The prior ten-component result therefore did not demonstrate ten correctly separated setting assemblies: Saturn and Neptune were misplaced and their modeled geometry could merge.

## Corrected source

- New source: `Luna_Stone_Natal_Medallion_Saturn_Neptune_Midpoint_Alternate_Study_v0.3.scad`
- GitHub blob SHA: `88173acb741221a5aa04b900025d7e3526031133`
- Creation commit: `7fd0c2133a80b5f4c1c8f340aa37770be3c10b57`
- Read-back: fetched from GitHub; both corrected X and Y placement formulas verified.

The corrected functions place Saturn and Neptune at the original half-separation plus the additional equal outward offset, along the original axis. This aligns the 3D centers with the Refinement 04 2D construction.

## Cross-check against Refinement 04

Using the 80 mm scale conversion `80/1147`:

| Datum | X (mm) | Y (mm) |
|---|---:|---:|
| Shared midpoint | −8.825458 | +16.662249 |
| Saturn center in Refinement 04 | −10.340854 | +15.891812 |
| Neptune center in Refinement 04 | −7.310062 | +17.432687 |

Refinement 04 center separation: **3.3999995 mm**.

For the 3.000 mm face / 0.400 mm face-gap case:
- Original center separation: 2.93179 mm.
- Additional outward displacement per stone: approximately 0.23410 mm.
- Correct resulting center separation: 3.40000 mm.
- Setting outside diameter: 3.300 mm.
- Nominal outside setting gap: 0.100 mm.

## Corrected OpenSCAD builds

The corrected v0.3 source was rendered through OpenSCAD 2021.01 for three equal Saturn/Neptune face diameters, holding face gap at 0.400 mm and radial setting allowance at 0.150 mm.

| Face diameter | Center separation | Setting OD | Outside setting gap | Connected components | Watertight |
|---:|---:|---:|---:|---:|---|
| 2.75 mm | 3.15 mm | 3.05 mm | 0.10 mm | 10 | Yes |
| 3.00 mm | 3.40 mm | 3.30 mm | 0.10 mm | 10 | Yes |
| 3.25 mm | 3.65 mm | 3.55 mm | 0.10 mm | 10 | Yes |

All three combined meshes were reported by OpenSCAD as simple 3D objects. Trimesh inspection found ten connected components in each build; every component was watertight, and combined winding was consistent. The corrected 3.25 mm case no longer produces the earlier 11-component result.

## Remaining engineering limits

This validates only the corrected parametric setting-study geometry and mesh topology. It does not establish:
- adequate minimum metal wall or retaining-lip sections;
- seat/bearing suitability for actual custom stone profiles;
- assembly/tool access or serviceability;
- full-body, portrait, backing, bail, or reverse-face compatibility;
- material/process capability, tolerance stack, loads, fatigue, or structural safety;
- fabrication readiness.

The current model's nominal radial wall between the outer setting envelope and seat pocket is 0.120 mm, and its retaining lip is 0.080 mm axially thick. These are model parameters, not validated minimums. The aperture provides 0.040 mm nominal radial overlap over the face diameter. These details require specialist engineering review.

## Next action

Integrate the corrected Saturn–Neptune setting centers into a versioned ten-setting/body-stack assembly, preserving the shared midpoint as a separate datum and keeping Refinement 03 immutable. Then perform local section, retention, adjacent-setting, carrier, portrait-stack, and full-body interference analysis. Do not infer structural adequacy from watertight mesh status and do not release for fabrication.
