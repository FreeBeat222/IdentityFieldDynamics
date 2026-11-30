# Luna Stone Natal Medallion — Ten-Setting Front-View Interference Audit v0.3

**Audit date:** 2026-11-30  
**Status:** Reproduced from the authorized source; 2D geometric audit only.  
**Geometry authority:** `Luna_Stone_Natal_Medallion_Conjunction_Refinement_03.svg`  
**Library source ID:** `file_00000000cb5081fda10d9f9b6f806fc9`  
**Source size:** 35,972 bytes  
**Source SHA-256:** `36b20bd322273598e15a68bfd2c2f20fcadc97eaaf8a69103f22f757666c50ad`  
**SVG viewBox:** `0 0 1500 1500`

## 1. Method

1. Materialized the exact authorized Library source and parsed its SVG XML.
2. Identified the ten setting groups by their explicit IDs: `setting-sun` through `setting-pluto`.
3. For each setting, extracted the center from its first (outermost) circle and used that circle's radius as the conservative circular setting envelope. These outer circles include the dark backing/outer setting boundary; inner gold bezel and gemstone circles are contained within them.
4. Calculated all 45 unique pairwise center distances and circular edge clearances:

   `center distance − outer radius A − outer radius B`.

   Positive clearance means the circular envelopes are separated; zero means tangent; negative means overlap.
5. Separately evaluated the four small gold-edge pad circles in each setting for the three closest setting pairs.
6. Parsed all 27 aspect-line elements, read each line's `title` to identify its two endpoint settings, and measured each endpoint's radial distance from its setting center against the corresponding outer radius.

All calculations are in source SVG units. Physical-scale equivalents below use the recorded 1,147-unit outside body diameter: 120 mm edition = 120/1147 mm per unit; 80 mm edition = 80/1147 mm per unit.

## 2. Ten setting envelopes

| Setting | Center (x, y) | Outer radius (SVG units) |
|---|---:|---:|
| Sun | (884.29, 994.23) | 37 |
| Moon | (504.81, 873.05) | 37 |
| Mercury | (946.25, 906.56) | 26 |
| Venus | (1005.03, 917.99) | 26 |
| Mars | (586.76, 975.07) | 33 |
| Jupiter | (656.89, 1013.44) | 33 |
| Saturn | (604.73, 520.63) | 20 |
| Uranus | (480.89, 738.05) | 35 |
| Neptune | (642.20, 501.58) | 20 |
| Pluto | (912.65, 544.49) | 35 |

## 3. Pairwise circular-envelope results

**45 of 45 setting pairs evaluated. No circular-envelope overlaps were detected.**

| Rank | Pair | Center distance | Edge clearance (SVG units) | 120 mm equivalent | 80 mm equivalent |
|---:|---|---:|---:|---:|---:|
| 1 | Saturn–Neptune | 42.0346 | 2.0346 | 0.2129 mm | 0.1419 mm |
| 2 | Mercury–Venus | 59.8810 | 7.8810 | 0.8245 mm | 0.5497 mm |
| 3 | Mars–Jupiter | 79.9404 | 13.9404 | 1.4585 mm | 0.9723 mm |

The minimum circular-envelope clearance is Saturn–Neptune: **2.0346 SVG units**. This is a 2D nominal geometry result, not a manufacturing tolerance or proof of physical setting feasibility.

## 4. Gold-edge pad check for the three closest pairs

The four small gold-edge circles in each setting were also compared pairwise across each close pair:

| Pair | Minimum pad-to-pad edge clearance (SVG units) |
|---|---:|
| Saturn–Neptune | 9.4252 |
| Mercury–Venus | 21.6267 |
| Mars–Jupiter | 24.2141 |

No pad-to-pad overlap was detected in these three closest pairs. This limited check does not replace a full 3D setting, stone-profile, tool-access, or metal-section study.

## 5. Aspect-line endpoint registration

The source contains **27 titled aspect lines**. All 27 were parsed and both endpoints were tested against the corresponding setting's outer circular boundary.

- Aspect lines evaluated: 27
- Endpoints evaluated: 54
- Maximum absolute radial deviation from the corresponding outer radius: **0.009 SVG units**
- Result: endpoints are registered to their intended setting boundaries within the source's two-decimal coordinate precision.
- No endpoint-to-setting mismatch was detected.

This checks geometric registration in the SVG; it does not independently validate the underlying astronomical aspects or source chart calculations.

## 6. Disposition

**2D front-view interference audit: PASS, within the stated scope.**

- Ten setting centers and outer radii were recovered from the authorized Refinement 03 SVG.
- All 45 circular-envelope pairs were checked; no overlap was found.
- The three closest pairs were additionally checked for gold-edge pad-to-pad clearance; no overlap was found.
- All 27 aspect lines (54 endpoints) were checked; endpoint registration is within 0.009 SVG units.
- The source SHA-256 independently matches the value recorded in the Master Project Control record.

**No astronomical geometry was modified.**

### Limitations

This audit does not establish:
- gemstone dimensions, cuts, girdle or pavilion profiles;
- physical bezel seats, retaining lips, setting walls, tool access, or serviceability;
- metal thickness, alloy, structural adequacy, tolerances, or fabrication feasibility;
- 3D interference or axial clearance;
- correctness of the original natal-chart calculations or all planetary coordinates against an independent ephemeris.

The close-pair clearances are especially small when expressed at jewelry scale. They must be reviewed against actual calibrated stones, setting methods, and specialist manufacturing requirements before fabrication.

## 7. Next engineering action

Continue the controlled jewelry-layer study from the verified 2D geometry: obtain calibrated stone profiles and dimensions for all ten gemstones, then develop individual 3D seat/retention envelopes and evaluate the close pairs first (Saturn–Neptune, Mercury–Venus, Mars–Jupiter). Preserve Refinement 03 as immutable geometry. Continue the 120 mm digital and 80 mm physical-design tracks in parallel.


## 6. Full setting-footprint check — decorative edge pads — 2026-11-30

The initial circular-envelope audit uses the first circle in each setting group as its conservative circular envelope. A separate inspection of the four `url(#goldEdge)` pad circles in each setting found that some decorative pad circles extend beyond that first-circle envelope:

| Setting | Maximum pad-circle radial extent relative to first-circle envelope (80 mm scale) |
|---|---:|
| Sun | 0.1138 mm inside |
| Moon | 0.1138 mm inside |
| Mercury | 0.2094 mm outside |
| Venus | 0.4318 mm outside |
| Mars | 0.1110 mm inside |
| Jupiter | 0.1110 mm inside |
| Saturn | 0.1214 mm outside |
| Uranus | 0.1124 mm inside |
| Neptune | 0.1214 mm outside |
| Pluto | 0.1124 mm inside |

All four pads from every setting were then checked against every other setting's first-circle envelope and against all pads in every other setting. No cross-setting pad/envelope or pad/pad overlaps were found. The minimum combined-footprint clearance remains Saturn–Neptune at 0.1419 mm; Mercury–Venus remains 0.5497 mm; Mars–Jupiter remains 0.9723 mm.

**Engineering consequence:** the first-circle radius alone is not a complete footprint boundary for the four settings with outward-extending decorative pads. Treat the pad circles as separate existing visual geometry. They are not to be converted into physical keeper tabs. New retaining features must remain inside the gold-ring boundary and must be checked against the complete pad-circle footprint. The original SVG remains unchanged.
