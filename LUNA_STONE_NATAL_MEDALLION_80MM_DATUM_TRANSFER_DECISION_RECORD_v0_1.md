# Luna Stone Natal Medallion — 80 mm Datum-Transfer Decision Record v0.1

**Date:** 2026-12-02  
**Status:** Engineering decision record for digital coordination only. Not physical verification, structural validation, or fabrication authorization.  
**Controls:** Master Project Control v3.2; 80 mm Core-Body Architecture Basis v0.2; Axial Datum and Section Feasibility Study v0.2.

## 1. Decision

Adopt the previously documented **delta = 0 convention as the named default for convention-based CAD coordination previews only**.

Do not record delta=0 as physically verified. The physical source-to-body datum transfer remains **UNVERIFIED** until an authoritative keyed section, drawing datum, or equivalent physical reference demonstrates the relationship.

The distinction is binding:
- **CAD coordination convention:** delta_design = 0.000 mm.
- **Physical registration:** delta_physical = UNRESOLVED.
- **Physical front/reverse keying:** UNVERIFIED.

The convention may be used to coordinate and inspect a digital design study. It must not be represented as measured, physically keyed, or manufacturing-ready geometry.

## 2. Source record reconciliation

### 2.1 Earlier projection convention

Luna_Stone_Natal_Medallion_Axial_Projection_Coordination_Schedule_v0_1.md (blob 1d27ea29ebe4c977d1be1b787952da700df32113) explicitly states:
- front face-carrier datum Z=0;
- ten-setting interface projects forward in negative Z;
- nominal core body extends rearward from Z=0.

This is direct evidence of an earlier **design-coordinate convention** equivalent to delta=0.

### 2.2 Active source-local setting frame

Luna_Stone_Natal_Medallion_Ten_Setting_Construction_Assembly_v0.4.scad (blob a13fdfb330a7f24cf72cc99b0609565c5371de1b) supplies the active Refinement 04 setting arrangement and local axial profiles. Its setting face plane is Z_S=0, with modeled stone and setting extents extending into negative Z.

The 80 mm body frame is separately defined by the Core-Body Architecture Basis v0.2:
- body front datum Z_BF=0;
- body rear datum Z_BR=−6.670 mm;
- nominal core depth 6.670 mm.

### 2.3 Physical keying

Luna_Stone_Natal_Medallion_80mm_Front_Reverse_Coordination_v0_2.scad (blob 097aacb17f6370bb416feddaf6d2391d89f8c7d1) explicitly labels the reverse XY reflection provisional and physical keying unverified. It is a 2D coordinate reference, not an axial section.

No fetched source in this decision audit establishes a physically keyed section transferring the setting-source plane to the finished body's front datum.

## 3. Datum classification

| Relationship | Current classification | Basis |
|---|---|---|
| Refinement 04 XY setting coordinates | Source-defined digital geometry | Construction Assembly v0.4 |
| 80 mm body outside diameter | Adopted design datum | Core-Body Basis v0.2 |
| 6.670 mm core-body depth | Adopted design datum | Core-Body Basis v0.2 |
| Setting source face plane Z_S=0 | Source-defined local datum | Construction Assembly v0.4 |
| Body front datum Z_BF=0 | Adopted target-body datum | Core-Body Basis / architecture model |
| delta=0 | Earlier CAD convention; adopted for convention preview only | Axial Projection Schedule v0.1 |
| delta_physical | Unresolved / unverified | No keyed section evidence retrieved |
| Reverse XY transform x_r=−x_f, y_r=+y_f | Provisional design transform | Front/Reverse Coordination v0.2 |
| Physical front/reverse keying | Unverified | No physical key reference retrieved |
| Setting projection direction | Documented digital convention: negative Z is forward | Axial Projection Schedule v0.1 |
| Physical orientation of that projection | Unverified | No keyed physical section retrieved |

## 4. Coordinate equations

Source-to-body transform:

[
Z_B=Z_S+\delta
]

For the convention-based preview only:

[
\delta_{design}=0.000\text{ mm}
]

For the physical model:

[
\delta_{physical}=\text{UNRESOLVED}
]

The two variables must remain separately named in CAD and project records. A preview using delta_design must carry an on-screen/source annotation that it is convention-based and not physically registered.

## 5. Axial implications

The deepest current source-local ring envelope is Sun at 2.483 mm below Z_S=0. Under the convention preview, the corresponding ring envelope extends 2.483 mm forward of the body-front datum, while the nominal body extends 6.670 mm rearward. The partial axial span is therefore 9.153 mm, before other front or rear projections.

This is consistent with the adopted rule that the 6.670 mm value defines the core body, not the finished-piece maximum. It is not a full assembly envelope or structural adequacy result.

The earlier conditional containment interval (−4.187 mm ≤ delta ≤ 0) is not a governing requirement because the project explicitly allows setting projections beyond the core body.

## 6. CAD implementation rule

The dimension-neutral body architecture model may expose:
- design_convention_delta = 0.000;
- physical_registration_delta = undef;
- axial_preview_mode = "design_convention" or "source_local".

The convention preview may translate the setting interfaces using the design convention. The physical registration variable must remain undefined. No solid-mode guard may be satisfied merely because the convention preview is enabled.

Reverse-face XY keying must remain separately provisional. Do not apply a mirrored physical insert or reverse component transform as if verified.

## 7. What remains unavailable

The following evidence was not found in the fetched current project sources:
1. An authoritative section drawing showing both the setting-source face plane and finished body-front datum.
2. A keyed front/reverse reference that fixes physical orientation and handedness.
3. A verified datum-transfer dimension or explicit physical registration feature.
4. A complete 80 mm core-body cross-section with actual carrier, cavity, backing, and perimeter-return allocations.

Absence from this audit is not proof that no such record exists elsewhere; it means it was not available in the repository sources retrieved for this decision.

## 8. Next executable operation

Revise the 80 mm Core-Body Architecture Model as a versioned successor that:
1. retains the ten source-local setting interfaces unchanged;
2. adds a clearly labelled delta=0 convention preview;
3. keeps physical delta undefined and keeps physical keying unverified;
4. includes both portrait A/B variants as independent plan overlays;
5. retains the enamel/support/retention interfaces as separate unresolved parameter boundaries;
6. does not create a structural solid or assign any component gauge.

Then generate a body-frame axial envelope schedule under the convention preview and a separate list of physical verification dependencies. Only after that should full-body interference and remaining-section calculations proceed.

## 9. Authorization boundary

No procurement, spending, alloy/process selection, fabrication, physical testing, or external transmission is authorized. This record authorizes only a labelled digital coordination convention and its analysis.
