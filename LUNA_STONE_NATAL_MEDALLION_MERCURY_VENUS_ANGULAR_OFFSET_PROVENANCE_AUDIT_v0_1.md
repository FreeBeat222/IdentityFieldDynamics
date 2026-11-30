# Luna Stone Natal Medallion
## Mercury–Venus Angular Offset Provenance Audit v0.1

**Date:** 2026-11-29  
**Status:** Historical lineage partially reconstructed; rationale unresolved.  
**Geometry authority:** `Luna_Stone_Natal_Medallion_Conjunction_Refinement_03.svg` remains user-authorized and unchanged.  
**Purpose:** Determine where the Mercury/Venus angular displacement entered the medallion's version lineage. This record does not authorize geometry changes.

## 1. Source positions

Chart values used in the comparison:
- Ascendant: 10°09′ Gemini (longitude 70°09′)
- Mercury: 3°30′32″ Scorpio (longitude 213°30′32″)
- Venus: 8°29′27″ Scorpio (longitude 218°29′27″)

For the circular SVG chart centered at (750,760), expected screen angle is:
`θ = 180° − (planet longitude − Ascendant longitude)`, normalized to 0–360°.

Expected:
- Mercury: 36.641111°
- Venus: 31.659167°

The comparison uses setting/marker center coordinates as stored in the SVG, with screen angle calculated as `atan2(y−760, x−750)`. Residual is actual minus expected, wrapped to ±180°.

## 2. Historical geometric masters

The Library copies of `Luna_Medallion_Geometric_Master_v2_3.svg` and `Luna_Medallion_Geometric_Master_v2_4.svg` were retrieved and inspected.

v2.3:
- Mercury marker: (966.65, 921.14); residual +0.000032°.
- Venus marker: (979.82, 901.71); residual −0.000643°.
- Its footer explicitly says: “PLANETARY POSITION AUDIT — MARKERS PLOTTED AT TRUE LONGITUDE.”

v2.4:
- Mercury marker: (914.49, 882.34); residual −0.000959°.
- Venus marker: (924.49, 867.60); residual +0.001069°.
- The footer/legend preserves the planetary source longitudes (Mercury 3°30′32″ Scorpio; Venus 8°29′27″ Scorpio).

**Finding:** Both geometric masters place Mercury and Venus at the source-chart angular positions to within approximately 0.001°. The angular displacement under investigation is not present in these two earlier chart masters.

## 3. Jewelry refinement lineage

Refinement 01 setting centers, read from the actual SVG:
- Mercury: (944.1, 909.4); residual +0.944596°.
- Venus: (1003.3, 910.6); residual −0.925486°.

The first-pass Refinement 03 audit measured:
- Mercury: (946.25, 906.56); residual +0.111358°.
- Venus: (1005.03, 917.99); residual +0.118872°.

The same ten setting-center coordinates occur in Refinements 02 and 03; the 02→03 transition did not introduce this Mercury/Venus offset.

**Finding:** The jewelry refinement series does not preserve the original masters' Mercury/Venus angular positions exactly. Refinement 01 has a larger, opposite-direction displacement pattern. By Refinement 02, the two centers have been brought close to the source-chart angles but share a small positive residual of approximately +0.11° to +0.12°. That residual persists in authorized Refinement 03.

This narrows the transition in which the present residual arose to the jewelry-refinement lineage, no later than Refinement 02 and after the original v2.3/v2.4 plotting. It does not identify the specific edit, design constraint, or rationale that produced it.

## 4. Rationale search and limits

A search of the accessible GitHub project records and relevant Library materials did not retrieve a written decision explaining:
- why the Mercury/Venus setting centers were moved from the v2.3/v2.4 true-longitude positions;
- whether the first refinement's larger displacement was intentional or incidental;
- what operation produced the later shared +0.11° to +0.12° residual; or
- whether a specific visual, clearance, aspect-line, or setting constraint motivated either change.

No causal explanation is inferred from the coordinates alone. Geometric proximity, a design benefit, or an apparent pattern is not evidence of authorial intent.

## 5. Disposition

- **Original chart-master angular fidelity:** supported by v2.3 and v2.4 coordinate comparison.
- **Refinement-series angular fidelity for Mercury/Venus:** discrepancy demonstrated.
- **Present Refinement 02/03 residual:** measured and persistent.
- **Historical rationale:** unresolved / not retrieved.
- **Authorized Refinement 03:** unchanged; remains the governing geometry authority.
- **Correction:** not proposed or applied.
- **Fabrication:** not approved.

## 6. Next actions

1. Preserve the discrepancy and this version-lineage result in the project control record.
2. Continue the twelve-house-cusp audit against the original Astro-Dienst chart source and authorized Refinement 03.
3. If original session transcripts or decision notes become accessible, search specifically for the v2.4 → Refinement 01/02 transition and the Mercury/Venus setting-center edits.
4. Any proposed coordinate change requires a separately authorized new geometry revision, supported by a documented source and comparison.

**Conclusion:** The current Mercury/Venus angular offset is not inherited from the original v2.3/v2.4 chart plotting. It is a later refinement-series discrepancy. Its exact cause and rationale remain unverified.