# Luna Stone Natal Medallion — Saturn–Neptune Part-Boundary and Axial Datum Decision v0.1

**Date:** 2026-12-02  
**Status:** Digital interface decision record. No fabrication release.

## 1. Decision

The Saturn–Neptune pair is to be represented as **one integrated common-carrier setting assembly with two independent stone seats and two independent retainers**. The common carrier is the shared structural part; the standalone Saturn and Neptune annular ring solids from the ten-setting comparison model are not additional parts in that assembly.

This resolves the part-boundary question at the architecture level. It does **not** authorize combining the current CAD files unchanged. Their axial datums and some derived geometry must first be reconciled.

## 2. Source evidence inspected

1. `Luna_Stone_Natal_Medallion_Ten_Setting_Construction_Assembly_v0.4.scad`, blob SHA `a13fdfb330a7f24cf72cc99b0609565c5371de1b`.
   - Saturn and Neptune are modeled through the generic `setting_ring()` and `stone()` functions.
   - Active Saturn face diameter 3.000 mm; total stone depth 1.830 mm; crown 0.450 mm; pavilion 1.290 mm.
   - Active Neptune face diameter 3.000 mm; total inlay depth 0.900 mm.
   - Generic ring reliefs are 1.930 mm for Saturn and 0.950 mm for Neptune.
   - The source places the stone table/face at Z=0 and the stone profile extends in negative Z.

2. `Luna_Stone_Natal_Medallion_Saturn_Neptune_Integrated_Carrier_80mm_v0_2_integrated.scad`, blob SHA `6d3572f7ef819fcfe4a9fa59ba60d3666f7d7098`.
   - One capsule-shaped carrier, depth 6.670 mm, with two independent seat cavities.
   - Separate retaining lips remain independently modeled.
   - Saturn stone profile places the girdle at Z=0 and the crown/table at Z=+0.450 mm; the pavilion extends rearward.
   - Neptune face is at Z=0 and its flat back extends rearward.
   - Carrier section values are geometric consequences, not approved structural minima.

3. `Luna_Stone_Natal_Medallion_80mm_Core_Body_Architecture_Model_v0_3.scad`, blob SHA `ef4a1433d157782bbcc32588698ffe53b2518d89`.
   - Convention preview uses front datum Z=0, negative Z inward/rearward.
   - Physical source-to-body delta remains undefined.
   - It explicitly does not generate a structural body solid.

4. `LUNA_STONE_NATAL_MEDALLION_80MM_AXIAL_SIGN_CONVENTION_RECONCILIATION_v0_2.md`, blob SHA `d4d3847335a4ec96d115e3c27d7df70142f71cf1`.
   - Confirms negative Z is inward/rearward from the front datum.
   - Convention-only delta_design=0; physical delta unresolved.

## 3. Axial datum mismatch

The standalone v0.4 Saturn brilliant-stone profile is defined from table plane Z=0:
- table: 0.000 mm
- crown/girdle transition: −0.450 mm
- girdle lower edge: −0.540 mm
- pavilion/culet limit: −1.830 mm

The integrated carrier Saturn profile is defined from girdle datum Z=0:
- table: +0.450 mm
- girdle lower edge: −0.090 mm
- pavilion/culet limit: −1.380 mm

The integrated profile is consistent with a +0.450 mm translation of the standalone profile: the v0.4 table at 0 becomes +0.450 mm; the crown/girdle transition at −0.450 becomes 0; the girdle lower edge at −0.540 becomes −0.090; and the culet at −1.830 becomes −1.380 mm. The integrated carrier's girdle is 0.090 mm, matching the v0.4 value of 3% × 3.000 mm. This is a datum translation, not a change to the stone's nominal profile.

However, that translation also changes the relation of the stone to the retaining lip and ring. The v0.4 ring/lip is positioned relative to the table datum, while the carrier retainer is positioned relative to the girdle datum. They cannot be overlaid without translating and rechecking the complete retainer/seat geometry. The integrated carrier's Saturn cavity extends to approximately Z=−1.420 mm (0.090 mm girdle + 1.290 mm pavilion + 0.100 mm axial clearance), giving 0.040 mm nominal clearance below the translated culet at −1.380 mm in that source model.

Neptune's standalone inlay face is at Z=0, while the integrated carrier also places its inlay face at Z=0. Its carrier cavity additionally includes a 0.050 mm bedding layer. That part is axially datum-compatible in principle, but the separate ring must still be suppressed and its retention boundary treated as part of the carrier assembly.

## 4. Plan interface

The shared carrier source uses:
- two 3.000 mm stone faces;
- 0.400 mm face-to-face gap;
- 3.300 mm outer setting diameter;
- 3.400 mm center spacing;
- 3.060 mm seat diameter;
- continuous capsule carrier footprint;
- two separate seat cavities.

The Refinement 04 ten-setting source derives the same Saturn–Neptune station pair from the shared midpoint and axis. The plan-level part-boundary decision is therefore consistent with the active construction arrangement.

The carrier's nominal radial section (0.120 mm) and inter-seat web (0.340 mm) are not approved minimums and do not establish structural adequacy.

## 5. Required next CAD revision

Before a combined ten-setting assembly is compiled:

1. Select and document one Saturn datum convention for the integrated pair. Recommended interface datum: girdle plane Z=0, with table/crown at +0.450 mm and all rearward stone/seat geometry negative.
2. Translate the standalone Saturn stone profile by +0.450 mm only in the integrated-pair context; do not globally alter the other eight settings.
3. Reposition and dimension the Saturn retaining lip against the selected girdle datum. Confirm it bears on the intended girdle/bezel zone and does not intersect crown facets.
4. Keep Neptune's face datum at Z=0 and retain the 0.050 mm bedding allowance.
5. Suppress the generic standalone Saturn and Neptune annular ring solids whenever the common carrier is active. Do not export overlapping duplicate solids.
6. Keep the two independent retaining lips as separate components only if their geometry is explicitly designed to fit the carrier boundary; otherwise merge their geometry into the carrier part definition.
7. Re-run actual mesh bounds, pairwise mesh intersections, watertightness, and carrier local-section maps after the datum changes.
8. Integrate the resulting pair with the other eight settings and the 80 mm body reference. Keep the body itself non-solid until its component partitions are defined.

## 6. Blocked checks

The current source set does not establish:
- physical source-to-body datum transfer;
- physical front/reverse keying;
- full-body remaining section;
- portrait support/enamel/retention clearance;
- backing and perimeter-return geometry;
- bail load path;
- manufacturing capability, fit, or structural adequacy.

No alloy, process, gauge, tolerance relaxation, or physical test result is inferred here.

## 7. Authorization boundary

No procurement, spending, external consultation, fabrication, physical testing, or external transmission is authorized. This decision governs digital part boundaries only.
