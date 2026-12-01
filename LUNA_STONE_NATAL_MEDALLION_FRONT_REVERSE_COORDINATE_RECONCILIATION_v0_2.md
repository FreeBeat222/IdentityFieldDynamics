# Luna Stone Natal Medallion — Front/Reverse Coordinate Reconciliation v0.2

**Date:** 2026-12-01  
**Status:** Corrected plan-coordinate derivation and native-contour projection audit. Not a physical keying verification, 3D clearance analysis, structural design, or fabrication release.

## Controlling sources

- Refinement 04 SVG, blob `cdac165886a17d3c707dfc6e9f3bfc1a41b49484`.
- Ten-Setting Construction Assembly v0.4, blob `a13fdfb330a7f24cf72cc99b0609565c5371de1b`.
- Retrieved Library overlay: `LUNA_STONE_NATAL_MEDALLION_80MM_COMBINED_REVERSE_PLAN_OVERLAY_v0_1.svg`, 65,811 bytes; both native-alpha portrait paths were parsed directly.

## 1. Coordinate correction

The earlier front/reverse schedule v0.1 used the earlier chart Y-origin of 750. The active Refinement 04 source and setting CAD v0.4 use chart center `(750,760)`.

- `x_f = (x_svg - 750) × 80/1147`
- `y_f = (760 - y_svg) × 80/1147`
- Provisional reverse view: `x_r = -x_f`; `y_r = +y_f`

The 10-unit origin correction changes every derived Y coordinate by `10 × 80/1147 = 0.697472 mm`. The v0.1 reverse coordinate schedule and dependent overlap figures are superseded for current Refinement 04 coordination. The opposite-face reflection remains provisional until checked against a physical keying reference.

## 2. Corrected setting centers

| Setting | Reverse X (mm) | Reverse Y (mm) | Envelope radius (mm) |
|---|---:|---:|---:|
| Sun | -9.3663 | -16.3369 | 2.5806 |
| Moon | +17.1013 | -7.8849 | 2.5806 |
| Mercury | -13.6879 | -10.2221 | 1.8134 |
| Venus | -17.7876 | -11.0194 | 1.8134 |
| Mars | +11.3855 | -15.0005 | 2.3017 |
| Jupiter | +6.4942 | -17.6767 | 2.3017 |
| Saturn | +10.3409 | +16.5893 | 1.6500 |
| Uranus | +18.7697 | +1.5310 | 2.4412 |
| Neptune | +7.3101 | +18.1302 | 1.6500 |
| Pluto | -11.3444 | +15.0312 | 2.4412 |

## 3. Native portrait contour projection audit

The exact native-alpha paths from the retrieved Library overlay were transformed into the corrected reverse coordinate frame and compared with the corrected setting circles. Positive margin means the setting circle is fully contained within the portrait silhouette or separated outside it. Negative margin means a plan-projection boundary crossing. This is not a 3D collision result.

### Candidate A — centered

| Setting | Result | Distance to contour (mm) | Setting radius (mm) | Signed margin (mm) |
|---|---|---:|---:|---:|
| Sun | Inside | 4.0450 | 2.5806 | +1.4644 |
| Moon | Crosses | 0.1200 | 2.5806 | -2.4606 |
| Mercury | Inside | 2.6054 | 1.8134 | +0.7920 |
| Venus | Crosses | 1.5271 | 1.8134 | -0.2864 |
| Mars | Inside | 2.9647 | 2.3017 | +0.6631 |
| Jupiter | Inside | 5.5255 | 2.3017 | +3.2238 |
| Saturn | Inside | 3.1041 | 1.6500 | +1.4541 |
| Uranus | Crosses | 1.0244 | 2.4412 | -1.4168 |
| Neptune | Inside | 4.6338 | 1.6500 | +2.9838 |
| Pluto | Inside | 3.0021 | 2.4412 | +0.5610 |

### Candidate B — shifted +3.750 mm toward bail

| Setting | Result | Distance to contour (mm) | Setting radius (mm) | Signed margin (mm) |
|---|---|---:|---:|---:|
| Sun | Crosses | 1.7773 | 2.5806 | -0.8033 |
| Moon | Crosses | 1.0479 | 2.5806 | -1.5327 |
| Mercury | Crosses | 1.3254 | 1.8134 | -0.4881 |
| Venus | Separated | 2.7463 | 1.8134 | +0.9328 |
| Mars | Crosses | 1.0175 | 2.3017 | -1.2842 |
| Jupiter | Inside | 2.7874 | 2.3017 | +0.4857 |
| Saturn | Inside | 4.8573 | 1.6500 | +3.2073 |
| Uranus | Crosses | 1.0447 | 2.4412 | -1.3965 |
| Neptune | Inside | 6.8382 | 1.6500 | +5.1882 |
| Pluto | Inside | 4.5075 | 2.4412 | +2.0664 |

Candidate A has three plan-boundary crossings: Moon, Venus, Uranus. Candidate B has five: Sun, Moon, Mercury, Mars, Uranus. These updated figures supersede the previous v0.1 overlap values because the setting centers have been recalculated from the active `(750,760)` source origin.

## 4. Structural limits

- Both portrait candidates remain unselected.
- Native alpha contour is not a manufactured insert outside profile.
- Portrait medium, thickness, edge profile, seat, retention, assembly direction, and serviceability remain TBD.
- Bail points remain schematic R1 references, not engineered lug geometry.
- Backing aperture, backing boundary, perimeter-return inner contour, carrier/backing joints, bail attachment geometry, and all material gauges remain TBD.
- The 6.670 mm core-body depth is an overall core-depth target, not a component allocation or maximum assembled projection.

## 5. Next executable operation

Verify the physical front/reverse keying reference. Confirm the portrait insert medium/profile/thickness or keep them explicitly TBD. Then construct the axial section through the nearest front setting, portrait seat/retention, front carrier, backing plate, perimeter return, and bail load path. Do not select Candidate A or B solely from the 2D overlap counts.
