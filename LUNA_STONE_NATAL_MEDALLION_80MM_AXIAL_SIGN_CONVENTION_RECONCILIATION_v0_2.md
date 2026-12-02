# Luna Stone Natal Medallion — 80 mm Axial Sign-Convention Reconciliation v0.2

**Date:** 2026-12-02  
**Supersedes:** Axial Sign-Convention Conflict Audit v0.1 as current interpretation. The earlier audit remains preserved as the discovery record.  
**Status:** Source-reconciled digital coordinate decision. Physical registration and keying remain unverified.

## 1. Finding

The apparent 80 mm / 120 mm sign conflict is resolved by translating the 120 mm master origin to its front outer face. The 80 mm body interval already has the correct orientation for that common convention.

The actual defect was the directional label in Axial Projection Coordination Schedule v0.1: it called negative-Z setting depth a **front projection**. In the reconciled coordinate system, negative Z is inward/rearward from the front face datum. The numeric setting extents are retained as depths; the outward front-projection interpretation and the 9.153 mm / 13.7245 mm sums are withdrawn.

## 2. Direct source evidence

### 2.1 120 mm master

Luna_Stone_Natal_Medallion_120mm_Digital_Master_v0.1.scad, blob SHA d1791e06a84d71880a8b11023bbccc7f878d3917:
- Backing plate: Z=0..2 mm.
- Perimeter return: Z=2..8 mm.
- Face carrier: Z=8..10 mm.
- Core body: Z=0..10 mm.

Thus the front outer face is Z=10 mm and the rear is Z=0 mm.

### 2.2 Common front-face origin

Translate the 120 mm master by Z' = Z−10 mm:
- Front outer face becomes Z'=0.
- Face carrier becomes Z'=−2..0 mm.
- Perimeter return becomes Z'=−8..−2 mm.
- Backing becomes Z'=−10..−8 mm.
- Core becomes Z'=−10..0 mm.

The front is at zero; the body extends rearward into negative Z.

### 2.3 80 mm body model

Luna_Stone_Natal_Medallion_80mm_Core_Body_Architecture_Model_v0_1.scad, blob SHA f5eab9ebb2d564ea08c08cd62ecbde12d152468a, defines:
- front datum Z_BF=0;
- rear datum Z_BR=−6.670 mm;
- body interval [−6.670, 0].

This has the same orientation as the translated 120 mm master.

### 2.4 Ten-setting source

Luna_Stone_Natal_Medallion_Ten_Setting_Construction_Assembly_v0.4.scad, blob SHA a13fdfb330a7f24cf72cc99b0609565c5371de1b, places setting/stone/retainer geometry at and predominantly below the source face plane Z_S=0. Under delta_design=0, these negative-Z extents lie on the inward/body side of the front datum.

This is compatible with a setting interface recessed into or supported by the front-carrier/body region. It does not by itself prove final seat fit, carrier thickness, retention, or physical front/reverse keying.

## 3. Reconciled 80 mm digital coordinate convention

Adopt for convention-based digital coordination:
- Front outer datum: Z_BF=0.000 mm.
- Positive Z: outward/front, away from the body.
- Negative Z: inward/rearward, into the core body.
- Rear outer datum: Z_BR=−6.670 mm.
- Core interval: −6.670 ≤ Z_B ≤ 0.
- Source setting face plane: Z_S=0.
- Convention transform: Z_B=Z_S+delta_design, delta_design=0.000 mm.
- Physical transform: Z_B=Z_S+delta_physical, delta_physical remains undefined/unverified.

The common coordinate orientation is established for digital study. The physical datum transfer and front/reverse keying remain unverified.

## 4. Corrected interpretation of setting depths

| Setting | Source ring depth (mm) | Convention body-frame depth interval (mm) |
|---|---:|---:|
| Sun | 2.483 | −2.483 to 0.000 |
| Moon | 2.148 | −2.148 to 0.000 |
| Mercury | 1.802 | −1.802 to 0.000 |
| Venus | 1.802 | −1.802 to 0.000 |
| Mars | 2.008 | −2.008 to 0.000 |
| Jupiter | 2.142 | −2.142 to 0.000 |
| Saturn | 1.930 | −1.930 to 0.000 |
| Uranus | 1.138 | −1.138 to 0.000 |
| Neptune | 0.950 | −0.950 to 0.000 |
| Pluto | 1.138 | −1.138 to 0.000 |

These are ring/setting axial depths, not complete stone/retainer extrema and not remaining-section measurements.

The deepest listed ring depth is 2.483 mm. The arithmetic difference to the 6.670 mm rear datum is 4.187 mm. This is not an approved backing thickness or structural residual; it is only a coordinate difference before local geometry, cavities, portrait support, or bail structure are modeled.

## 5. Withdrawn interpretation

The following claims from Axial Projection Coordination Schedule v0.1 are superseded:
- Negative-Z setting depths are outward front projections.
- The partial front-to-rear envelope is 2.483+6.670=9.153 mm.
- The scaled 120 mm partial envelope is 13.7245 mm.

The complete assembled maximum axial envelope remains TBD. It must be measured from the actual registered geometry after the front carrier, setting seats, reverse insert/support, and bail features are integrated.

## 6. Current CAD disposition

Core-Body Architecture Model v0.3 explicitly documents:
- positive Z outward/front;
- negative Z inward/rearward;
- body interval [−6.670,0];
- delta_design=0 as a convention-only preview;
- physical delta undefined;
- physical front/reverse keying unverified;
- both portrait candidates carried independently;
- structural solid mode unavailable.

This model is a coordinate/reference study only. It has not been compiled in OpenSCAD in this audit and is not a structural solid.

## 7. Next executable operation

With the signed coordinate orientation now internally consistent, the next useful operation is not another sign debate. It is a geometry audit under the convention model:

1. Extract actual complete mesh extrema for all ten setting assemblies from the authoritative v0.4 source.
2. Compare those extrema against the proposed front-carrier datum and unresolved carrier/seat zones.
3. Build the ten setting axial depth table using actual stone, ring, and retainer mesh extrema—not only nominal ring depths.
4. Carry portrait A and B independently and obtain the native support-plate outside boundary before insert integration.
5. Keep full-body interference and remaining-section results blocked until actual carrier, cavity, backing, perimeter return, and portrait-support geometry are defined.

No arbitrary component gauges or material properties may be assigned to force a clearance result.

## 8. Authorization boundary

No procurement, spending, alloy/process selection, fabrication, physical testing, or external transmission is authorized.
