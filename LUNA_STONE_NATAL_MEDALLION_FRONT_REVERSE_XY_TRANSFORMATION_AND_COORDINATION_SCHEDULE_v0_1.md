# Luna Stone Natal Medallion — Front/Reverse XY View Transformation and Coordination Schedule v0.1

**Date:** 2026-11-30  
**Status:** Provisional coordinate-registration schedule. The transform is a view-convention definition for coordination, not a verified physical datum transfer or fabrication drawing.

## 1. Governing source controls

- Authorized astronomical geometry remains Conjunction Refinement 03; it is immutable.
- The ten-setting interface positions are taken from `Luna_Stone_Natal_Medallion_Ten_Setting_Interface_Assembly_v0.2.scad` (blob `89e51bf5402f42a6b2dc4ab317f92d5cdf3f8877`).
- The reverse-face coordinate frame is taken from `LUNA_STONE_NATAL_MEDALLION_80MM_REVERSE_FACE_DATUM_AND_ENVELOPE_SCHEDULE_v0_1.md` (blob `1181c63205556325f97d68103d5eaab9dfa88faf`).
- 80 mm body OD = 80.00 mm; reverse datum origin = body center; reverse +Y points toward bail/crown.

## 2. View convention and transformation

For coordination, both faces are viewed directly, with the bail/crown at 12 o'clock and the body center at the origin. Under this paired-face viewing convention, the opposite face reverses left and right while preserving the crown direction.

Let front coordinates be (x_f,y_f), where +X is right on the front view and +Y is toward the bail. Let reverse coordinates be (x_r,y_r), where +X is right on the reverse view and +Y is toward the bail.

**Provisional transformation:**
- (x_r=-x_f)
- (y_r=+y_f)

This is a 2D reflection across the common vertical centerline. It has determinant −1 and preserves radial distances and pairwise distances. It does not define an axial Z transformation.

**Verification boundary:** The available reverse datum explicitly warns that front/reverse X must not be assumed identical without a view transformation. The above reflection is the correct geometric mapping for the stated bail-up, directly viewed opposite-face convention. Before physical CAD integration, verify the convention against a keyed physical orientation/reference mark or an authoritative front/reverse assembly drawing. Do not silently rotate, mirror, or reinterpret the authorized astronomical geometry.

## 3. Ten-setting center coordinates in the common reverse XY frame

Coordinates below are millimetres, relative to the reverse-face datum. Front coordinates are converted using (x_r=-x_f, y_r=y_f). Non-Saturn/Neptune positions use the source SCAD center coordinates and scale (80/1147). Saturn and Neptune use the corrected v0.2 midpoint-placement formula and axis.

| Setting | Reverse X (mm) | Reverse Y (mm) | Position provenance |
|---|---:|---:|---|
| Sun | -9.3663 | -17.0344 | v0.2 SCAD |
| Moon | +17.1013 | -8.5824 | v0.2 SCAD |
| Mercury | -13.6879 | -10.9196 | v0.2 SCAD |
| Venus | -17.7876 | -11.7168 | v0.2 SCAD |
| Mars | +11.3855 | -15.6980 | v0.2 SCAD |
| Jupiter | +6.4942 | -18.3742 | v0.2 SCAD |
| Saturn | +10.3409 | +15.8918 | corrected v0.2 alternate |
| Uranus | +18.7697 | +0.8335 | v0.2 SCAD |
| Neptune | +7.3101 | +17.4327 | corrected v0.2 alternate |
| Pluto | -11.3444 | +14.3337 | v0.2 SCAD |

These are center coordinates only. The CAD interface's setting rings, stone profiles, retaining lips, and local Z=0 do not establish structural clearance against the reverse portrait or backing system.

## 4. Reverse-face portrait candidates in the same XY frame

The reverse-face schedule already defines these candidates in the reverse datum:

- Candidate A: center (0,0); nominal envelope 35.56 × 53.40 mm; X = −17.780 to +17.780 mm; Y = −26.700 to +26.700 mm.
- Candidate B: center (0,+3.750); same nominal envelope; X = −17.780 to +17.780 mm; Y = −22.950 to +30.450 mm.

These are nominal rectangular envelopes around portrait candidates, not confirmed insert outside contours, alpha contours, seats, or retaining boundaries.

## 5. Bail and perimeter coordination references

- Body boundary: R = 40.000 mm.
- R1 inner dashed planning circle: R = 38.125 mm, graphic reference only.
- Schematic bail shoulder points remain as recorded in the reverse datum schedule. They are not engineered lug solids or approved attachment coordinates.
- No structural perimeter-return boundary or bail load-path geometry is established by this overlay schedule.

## 6. Axial integration remains blocked by missing profiles

The next axial section cannot be dimensionally closed until the portrait insert medium, actual outside contour, thickness, and edge profile are supplied or deliberately retained as TBD. The nearest gemstone must likewise be represented by its actual calibrated profile, not merely its face diameter or the preliminary SCAD revolved approximation.

The required section should intersect the portrait insert/seat/retention system, nearest front setting and actual stone pavilion/backing profile, front carrier/bridge, backing plate, perimeter return, and bail path where geometrically applicable.

## 7. Decisions not made

- No portrait candidate selected.
- No insert medium or manufacturing contour selected.
- No front-to-reverse physical keying feature verified.
- No seat, retainer, backing plate, carrier web, perimeter return, joint, bail attachment, minimum section, alloy, tolerance, proof load, or fabrication process approved.
- No CAD geometry changed.
- The 6.67 mm nominal 80 mm core-body depth remains the adopted envelope control; its component allocation remains TBD.
- The 120 mm digital construction master remains a separate 10.00 mm nominal-depth track. Do not scale physical minimum sections mechanically.

## 8. Next action

Obtain or confirm the portrait insert medium, actual outside contour, thickness, and edge profile. If unavailable, explicitly preserve both candidates and all insert parameters as TBD. Then construct a combined plan overlay from the reverse-coordinate table and both portrait candidates, with the provisional reflection clearly marked. Physical keying must be confirmed before the coordinate frame is promoted from provisional coordination to an integrated assembly datum.

**Authority reminder:** Refinement 03 remains immutable. This schedule is a derivative coordination aid only.
