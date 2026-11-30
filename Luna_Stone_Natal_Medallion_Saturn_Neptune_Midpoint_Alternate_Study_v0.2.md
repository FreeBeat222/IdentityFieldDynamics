# Saturn–Neptune Midpoint Datum — Alternate Layout Study v0.2

**Status:** Exploratory alternate geometry. Not approved for fabrication. Refinement 03 remains immutable and authoritative as the original astronomical source.

## Design decision

The original Saturn and Neptune station coordinates define a fixed shared midpoint datum. The two physical stones are moved outward by equal distances in opposite directions along their original center-to-center axis. This preserves symmetry about the midpoint while separating physical gemstone centers from the shared astronomical reference datum.

## Source geometry and derived datum

Source: `Luna_Stone_Natal_Medallion_Conjunction_Refinement_03.svg`, viewBox center (750,750), physical scale 80/1147 mm per SVG unit.

| Quantity | Value |
|---|---:|
| Original Saturn center (SVG) | (604.73, 520.63) |
| Original Neptune center (SVG) | (642.20, 501.58) |
| Shared midpoint (SVG) | (623.465, 511.105) |
| Shared midpoint (80 mm physical XY) | (−8.82546, +16.66225) mm |
| Original center-to-center distance | 42.03455 SVG units = 2.93179 mm |
| Original axis, physical XY unit vector Saturn→Neptune | (+0.891410, +0.453199) |

## Provisional geometry used by the alternate CAD study

These are study parameters, not user-approved final dimensions:

- Equal Saturn and Neptune face diameter: **3.000 mm** (versus original 2.0366 mm; +47.3%).
- Clear face-to-face gap: **0.400 mm**.
- Equal outward displacement from each original center: **0.23410 mm**.
- Provisional radial setting allowance beyond stone face: **0.150 mm**.
- Provisional setting outside diameter: **3.300 mm**.
- Saturn remains a blue-sapphire brilliant; its depth/crown/pavilion proportions are scaled from the custom-stone profile ratios.
- Neptune remains a black mother-of-pearl inlay; its thickness ratio is scaled from the custom-stone specification.

Resulting provisional stone centers (80 mm physical XY):

| Stone | X (mm) | Y (mm) |
|---|---:|---:|
| Saturn | −9.03414 | +16.55615 |
| Shared midpoint datum | −8.82546 | +16.66225 |
| Neptune | −8.61677 | +16.76835 |

The two stone centers are equidistant from the shared midpoint. Their center separation is 3.400 mm, producing the selected 0.400 mm face gap.

## Engineering implications

1. The current setting rings are no longer dimensional constraints for the two stones. Their original gold-ring geometry is retained only in Refinement 03 as historical/source geometry; the alternate CAD study defines independent setting envelopes.
2. The two stone centers no longer coincide with the shared astronomical datum. The datum must therefore be represented independently in the drawing/model.
3. Existing aspect-line termini and decorative pad geometry must be reviewed. They must not be silently dragged with the physical stones or treated as unchanged setting edges. A separate decision is required on whether the aspect lines terminate at the shared datum, at revised stone boundaries, or at a deliberately constructed station marker.
4. The current SCAD study uses simplified independent annular setting envelopes. It does not establish metal thickness adequacy, fastening, seat bearing, tool access, body-carrier sections, backing clearances, or portrait-stack compatibility.
5. The 0.150 mm radial setting allowance is a modeling placeholder, not a validated minimum wall. The full surrounding geometry and all pairwise 3D clearances still require analysis.
6.. No changes are made to the other eight planetary centers, the source SVG, or the original 80 mm/120 mm design authority.

## CAD artifact

`Luna_Stone_Natal_Medallion_Saturn_Neptune_Midpoint_Alternate_Study_v0.2.scad`

Parameters `sn_face_d`, `sn_clear_gap`, and `sn_setting_wall` are editable at the top of the source. The default 3.000 mm / 0.400 mm / 0.150 mm values are illustrative engineering-study settings only.

## Next controlled step

Compare at least three face-diameter/gap combinations (2.75, 3.00, and 3.25 mm) using the same midpoint datum. For each, run a 3D interference and minimum-section study against all remaining setting envelopes and the future body stack. Separately decide how the shared astronomical datum is graphically marked and how the aspect-line endpoints register to it. Do not release for fabrication until the seat/retention geometry, local carrier section, assembly method, and material/process capability are verified.
