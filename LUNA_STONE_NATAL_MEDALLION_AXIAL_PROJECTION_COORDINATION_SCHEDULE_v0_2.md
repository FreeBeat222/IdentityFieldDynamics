# Luna Stone Natal Medallion — Axial Projection Schedule v0.2 (Coordinate Reconciliation)

**Date:** 2026-12-02  
**Supersedes:** v0.1 for axial direction terminology and envelope interpretation. The original remains preserved as historical source.  
**Status:** Digital coordinate reconciliation only. Not physical verification, structural validation, or fabrication release.

## 1. Reconciliation result

The earlier v0.1 schedule labels the negative-Z extent of the ten-setting model as a **front projection**. That label is inconsistent with the active 120 mm Digital Master stack orientation when both are interpreted in the same front-to-rear convention.

The actual geometry can be reconciled without flipping the setting source or changing the 80 mm body interval:

- Ten-setting source face plane: Z_S=0.
- Setting rings, stones, and retaining features extend predominantly into negative Z from that face plane.
- 80 mm body convention: front datum Z_BF=0; rear datum Z_BR=−6.670 mm.
- 80 mm body therefore occupies the negative-Z side behind the front datum.
- The 120 mm Digital Master uses body Z=0..10 mm, with backing at 0..2 mm, return at 2..8 mm, and face carrier at 8..10 mm. Its front outer face is at Z=10 mm.
- Translate the 120 mm master coordinate origin to its front outer face using Z' = Z − 10. Its core becomes −10..0 mm; face carrier −2..0 mm; return −8..−2 mm; backing −10..−8 mm.

This transformed 120 mm orientation matches the 80 mm body convention: front at Z=0, body extending rearward into negative Z. The source-local setting geometry at Z_S=0 can therefore be coordinated at delta_design=0 as a convention-based front-face datum alignment, with the setting profiles extending into the body-side negative-Z region.

## 2. Corrected directional terminology

The ten-setting negative-Z extents are **inward/rearward setting envelopes measured from the front-face datum**, not outward front projections.

The v0.1 label "front projection" is withdrawn as a directional description. Its numeric extents remain source geometry measurements, but their physical interpretation is corrected.

The geometry may include slight local positive-Z details depending on each retaining lip/profile. The complete mesh extrema should be measured directly before asserting a finished-object projection envelope. The tabulated ring-depth values alone do not establish all mesh extrema.

## 3. Core-body coordinate definition for 80 mm convention model

Use the following explicit convention for the digital coordination model:

- Front outer datum: Z_BF=0.000 mm.
- Rear outer datum: Z_BR=−6.670 mm.
- Core-body interval: −6.670 ≤ Z_B ≤ 0.000 mm.
- Setting source face plane: Z_S=0.000 mm.
- Convention transform: Z_B=Z_S+delta_design, with delta_design=0.000 mm.
- Physical transform: Z_B=Z_S+delta_physical, where delta_physical remains UNVERIFIED until a keyed physical section or datum-transfer feature is produced.

Negative Z is rearward/inward from the front face. Positive Z is outward from the front face. This is a coordinate convention, not a claim about physical front/reverse keying.

## 4. Ten-setting axial extents

The values below are the current source-local ring/setting axial depths measured from Z_S=0. Under the convention transform, their negative-Z endpoints lie inside the nominal core-body interval.

| Setting | Source-local ring depth (mm) | Convention body-frame interval (mm) |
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

These intervals describe the source ring-depth envelopes, not the full stone/retainer mesh, not actual carrier pockets, and not a remaining-section map.

The deepest listed ring extent is Sun at 2.483 mm. The arithmetic difference to the rear datum is 6.670−2.483=4.187 mm. This is only the residual coordinate distance between the deepest listed ring endpoint and the rear datum if delta_design=0. It is not an approved backing thickness, local wall thickness, or proof of collision-free geometry. It says nothing about the local XY overlap with carrier, cavity, portrait support, or bail interfaces.

## 5. Correction to the earlier 9.153 mm sum

The v0.1 schedule added 2.483 mm to the 6.670 mm core depth and called the result a partial front-to-rear envelope of 9.153 mm.

That sum is not valid under the reconciled coordinate convention because the setting depth extends from the front datum into the core-body interval; it overlaps the core rather than extending outward from it.

Accordingly:
- Withdraw 9.153 mm as an established partial assembled envelope.
- Do not use 13.7245 mm as its 120 mm scaled equivalent.
- The complete finished-object axial envelope remains TBD and requires direct extrema of the assembled, registered component geometry, including any actual outward crown/relief, reverse insert/retention, and bail features.

## 6. Coordinate relationship to 120 mm master

The 120 mm master source currently has:
- backing: Z=0..2;
- return: Z=2..8;
- face carrier: Z=8..10.

After translation by −10 mm:
- backing: Z'=−10..−8;
- return: Z'=−8..−2;
- face carrier: Z'=−2..0.

This gives the same front-at-zero / rear-negative orientation as the 80 mm convention model. The 120 mm stack dimensions remain digital-master parameters only; no 2:3 component-gauge scaling is authorized for the 80 mm physical edition.

## 7. Engineering disposition

1. Retain the 80 mm body interval [−6.670, 0.000] mm.
2. Retain the source-local setting profiles without flipping or mirroring.
3. Retain delta_design=0 only as the earlier CAD coordination convention.
4. Keep delta_physical undefined and physical front/reverse keying unverified.
5. Correct the interpretation of negative-Z setting extents to inward/rearward from the front datum.
6. Do not calculate structural remaining sections from the 4.187 mm arithmetic residual.
7. Do not claim complete assembled thickness from the 9.153 mm sum.
8. Before integrated clearance analysis, obtain/define the actual front-carrier and setting-seat geometry, then run 3D Boolean intersections and local section maps using the convention model.

## 8. Next executable operation

Update the 80 mm Core-Body Architecture Model as a versioned successor that makes the sign convention explicit in comments and view labels, while preserving:
- the source-local setting geometry;
- body front datum 0 and rear datum −6.670;
- delta_design=0 convention preview;
- physical delta undefined;
- physical XY keying unverified;
- both portrait candidates independently represented;
- all structural dimensions and material parameters unresolved.

Then produce a mesh-extrema report for the ten-setting assembly and a plan/section overlay against proposed body interface zones. No structural solid or remaining-section claims until those interface zones are defined.

## 9. Authorization boundary

No procurement, spending, alloy/process selection, fabrication, physical testing, or external transmission is authorized.
