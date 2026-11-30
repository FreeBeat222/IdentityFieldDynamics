# Luna Stone Natal Medallion — Refinement 03 Geometry Audit v0.1

**Audit date:** 2026-11-29  
**Status:** First-pass reproducible geometry audit. Not a fabrication drawing, manufacturing certification, or authorization to alter the geometry.  
**Geometry authority:** Luna_Stone_Natal_Medallion_Conjunction_Refinement_03.svg  
**Geometry SHA-256:** 36b20bd322273598e15a68bfd2c2f20fcadc97eaaf8a69103f22f757666c50ad  
**Source chart image:** luna_stone.Natal Chart.png  
**Source image SHA-256:** ca88e13027e118b567e514d5bee77c8b023a66a215b3cf49a9a0c7d597afab84  
**Source image dimensions:** 2550 × 1795 pixels

## 1. Scope and method

The authorized SVG was retrieved from the persistent Library, materialized as its original bytes, parsed as XML, and independently hashed. The SHA-256 matches the authorized geometry hash in the Master Project Control & Continuity Record.

A saved Astro-Dienst natal-chart screenshot was independently retrieved and visually inspected. It displays the chart date/time, location, Placidus house system, planetary longitudes, Ascendant, Midheaven, and house cusps. This is a saved chart-source screenshot, not a raw machine-readable Astro-Dienst export.

The audit performed:
1. Inventory of all ten planetary setting groups, centers, concentric setting/gem circles, and outer radii.
2. Recalculation of the ten planetary angular positions from the SVG center coordinates relative to the chart origin (750,760).
3. Comparison with the displayed Astro-Dienst longitudes, using the displayed Ascendant (10°09′ Gemini) to establish the angular reference.
4. Independent recalculation of the 27 aspect separations, aspect classes, and orbs from the displayed source longitudes.
5. Measurement of aspect-line endpoint distances from their corresponding planetary setting centers/radii.
6. Inspection of the nine ASC/MC aspect endpoints relative to the SVG angle-label anchor coordinates.

No geometry was modified.

## 2. Source chart record

The retrieved Astro-Dienst screenshot displays:
- Date: Friday, 2 October 2026.
- Local time: 9:11 p.m.
- Universal time: 4:11 UTC.
- Location: Seattle, Washington; displayed coordinates 122°20′ W, 47°36′ N.
- House system: Placidus.
- Ascendant: 10°09′ Gemini (displayed to the minute).
- Midheaven: 9°52′11″ Aquarius.

Displayed planetary positions:

| Body | Source longitude |
|---|---|
| Sun | 9°58′37″ Libra |
| Moon | 4°54′08″ Cancer |
| Mercury | 3°30′32″ Scorpio |
| Venus | 8°29′27″ Scorpio |
| Mars | 2°57′03″ Leo |
| Jupiter | 19°58′39″ Leo |
| Saturn | 11°24′28″ Aries |
| Uranus | 5°29′16″ Gemini |
| Neptune | 2°48′08″ Aries |
| Pluto | 3°06′30″ Aquarius |

The screenshot also displays True Node and Chiron, but these are not among the ten planetary gemstone settings.

## 3. Ten-setting geometry inventory

All four principal concentric circles in each setting group have exactly the same center coordinates in the SVG XML. The first circle is the outer setting envelope.

| Setting | Center X | Center Y | Outer radius |
|---|---:|---:|---:|
| Sun | 884.29 | 994.23 | 37 |
| Moon | 504.81 | 873.05 | 37 |
| Mercury | 946.25 | 906.56 | 26 |
| Venus | 1005.03 | 917.99 | 26 |
| Mars | 586.76 | 975.07 | 33 |
| Jupiter | 656.89 | 1013.44 | 33 |
| Saturn | 604.73 | 520.63 | 20 |
| Uranus | 480.89 | 738.05 | 35 |
| Neptune | 642.20 | 501.58 | 20 |
| Pluto | 912.65 | 544.49 | 35 |

**Result:** Ten setting groups found. The first four principal circles in each group are concentric with zero center offset at the stored coordinate precision. This is a geometric inventory, not a physical setting validation.

## 4. Planetary angular-position comparison

The chart origin is (750,760). SVG screen angle was calculated from each setting center using atan2(y−760, x−750). The source Ascendant, 10°09′ Gemini, establishes the chart's angular reference. The expected screen angle is:

`theta_expected = 180° − (longitude − ASC_longitude)`

Angles are normalized to 0–360°. Residual is actual SVG angle minus expected source angle, wrapped to ±180°.

| Body | Expected angle | SVG angle | Residual |
|---|---:|---:|---:|
| Sun | 60.17306° | 60.17326° | +0.00020° |
| Moon | 155.24778° | 155.24694° | −0.00083° |
| Mercury | 36.64111° | 36.75247° | **+0.11136°** |
| Venus | 31.65917° | 31.77804° | **+0.11887°** |
| Mars | 127.19917° | 127.19881° | −0.00035° |
| Jupiter | 110.17250° | 110.17256° | +0.00006° |
| Saturn | 238.74222° | 238.74708° | +0.00485° |
| Uranus | 184.66222° | 184.66302° | +0.00079° |
| Neptune | 247.34778° | 247.35652° | +0.00875° |
| Pluto | 307.04167° | 307.04263° | +0.00097° |

### Finding requiring reconciliation: Mercury/Venus

Mercury and Venus show a common angular displacement of approximately +0.11° to +0.12° relative to the source-chart orientation. The other eight planetary settings are within 0.009° of the ASC-anchored expected angles.

Their mutual angular separation is:
- Source longitudes: 4.981944°.
- SVG setting centers: 4.974431°.
- Difference: −0.007514°.

The pair therefore retains nearly the source angular separation but appears jointly rotated relative to the source chart. This is a real measured discrepancy at the displayed precision; its origin and authorization are not established by this audit.

A direct comparison of Refinement 02 and Refinement 03 found identical ten setting-center coordinates. The Mercury/Venus offset is therefore present in both revisions and was not introduced by the 02→03 transition. The prior conversation decision or source record explaining this placement has not yet been recovered.

**Disposition:** Flagged, not corrected. Do not move either setting or alter the authorized geometry. Reconcile the historical decision/source record before declaring the planetary angular layout fully verified.

## 5. Independent recalculation of all 27 aspect labels

Each aspect separation was independently calculated from the source longitudes. The nearest applicable major aspect (conjunction 0°, sextile 60°, square 90°, trine 120°, opposition 180°) and its orb were compared with the SVG title.

**Result: all 27 of 27 aspect classes and displayed orbs agree with the source-longitude calculation to the SVG's two-decimal orb precision.**

| # | Aspect | Recalculated separation | Recalculated aspect/orb |
|---:|---|---:|---|
| 1 | Sun–Moon | 95.0747° | Square 5.0747° |
| 2 | Sun–Saturn | 178.5692° | Opposition 1.4308° |
| 3 | Sun–Uranus | 124.4892° | Trine 4.4892° |
| 4 | Sun–Neptune | 172.8253° | Opposition 7.1747° |
| 5 | Moon–Mercury | 118.6067° | Trine 1.3933° |
| 6 | Moon–Venus | 123.5886° | Trine 3.5886° |
| 7 | Moon–Neptune | 92.1000° | Square 2.1000° |
| 8 | Mercury–Venus | 4.9819° | Conjunction 4.9819° |
| 9 | Mercury–Mars | 90.5581° | Square 0.5581° |
| 10 | Mercury–Pluto | 89.5994° | Square 0.4006° |
| 11 | Venus–Mars | 95.5400° | Square 5.5400° |
| 12 | Venus–Pluto | 84.6175° | Square 5.3825° |
| 13 | Mars–Uranus | 57.4631° | Sextile 2.5369° |
| 14 | Mars–Neptune | 120.1486° | Trine 0.1486° |
| 15 | Mars–Pluto | 179.8425° | Opposition 0.1575° |
| 16 | Uranus–Neptune | 62.6856° | Sextile 2.6856° |
| 17 | Uranus–Pluto | 122.3794° | Trine 2.3794° |
| 18 | Neptune–Pluto | 59.6939° | Sextile 0.3061° |
| 19 | Sun–ASC | 119.8269° | Trine 0.1731° |
| 20 | Saturn–ASC | 58.7422° | Sextile 1.2578° |
| 21 | Uranus–ASC | 4.6622° | Conjunction 4.6622° |
| 22 | Sun–MC | 119.8897° | Trine 0.1103° |
| 23 | Venus–MC | 91.3758° | Square 1.3758° |
| 24 | Mars–MC | 173.0842° | Opposition 6.9158° |
| 25 | Saturn–MC | 61.5411° | Sextile 1.5411° |
| 26 | Uranus–MC | 115.6211° | Trine 4.3789° |
| 27 | Pluto–MC | 6.7583° | Conjunction 6.7583° |

This verifies the 27 displayed aspect calculations against the retrieved chart screenshot's displayed longitudes. It does not prove the screenshot's astronomical calculations independently; that would require a separate ephemeris/chart recalculation with verified calculation settings.

## 6. Aspect-line endpoint audit

For each aspect line, the distance from its planetary endpoint to the corresponding setting center was calculated and compared with the first/outer setting radius.

- Planetary endpoints checked: 45.
- Maximum absolute radial deviation: 0.009293 SVG units.
- Mean absolute radial deviation: 0.002728 SVG units.

**Result:** All 45 planetary aspect-line endpoints terminate at their corresponding outer setting radii to within 0.01 SVG units at stored precision.

The nine ASC/MC endpoints were measured from the corresponding SVG label-anchor coordinates (ASC: 545.00, 760.50; MC: 853.38, 583.47). Their distances range from 15.4965 to 16.4808 units. These are close to a nominal 16-unit anchor clearance, but no formal endpoint acceptance tolerance has been established for the angle-label treatment. They are recorded as measured observations, not a pass/fail certification.

## 7. Findings and boundaries

### Verified in this audit
- Authorized Refinement 03 source bytes and SHA-256.
- Ten planetary setting groups and their centers/radii.
- Concentricity of the four principal circles within each setting group.
- All 27 aspect classifications and displayed orbs against the retrieved chart screenshot's longitudes.
- All 45 planetary aspect-line endpoints relative to their corresponding setting radii.
- The Mercury/Venus common angular offset and their slightly different mutual separation.
- The same ten setting centers occur in Refinement 02 and Refinement 03.

### Unresolved
1. Historical rationale and explicit authorization, if any, for the Mercury/Venus joint angular displacement.
2. Full reconciliation of the planetary centers with the earlier v2.4 master and intermediate revision history.
3. Exact angular validation of all twelve house cusps against the source screenshot and SVG house boundaries.
4. Formal acceptance criteria for the nine ASC/MC aspect-line endpoints.
5. Independent astronomical recalculation from an ephemeris or raw chart export, including date/time/location, time zone, house system, and calculation settings.

### Engineering boundary
This is a first-pass 2D geometry and source-comparison audit. It is not a 3D CAD review, gemstone-seat design, material assessment, structural analysis, jeweler approval, or fabrication authorization. The authorized geometry has not been altered.

## 8. Next action

Recover the specific prior decision/source record explaining the Mercury/Venus joint angular displacement. Preserve the current authorized geometry while reconciling that decision. Then continue with the twelve-house-cusp audit and any remaining source-coordinate checks.
