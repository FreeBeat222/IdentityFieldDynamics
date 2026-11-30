# Luna Stone Natal Medallion — Round 05-A Saturn–Neptune Geometry Provenance Audit v0.1

**Date:** 2026-11-30  
**Project:** Luna Stone Natal Medallion  
**Purpose:** Reconcile reported Saturn–Neptune clearances and establish configuration status of the physical setting study.  
**Status:** Source/provenance audit. No geometry modified; no construction derivative formally adopted by this audit.

---

## 1. Governing geometry authority

The Master Project Control & Continuity Record v1.1 identifies **Conjunction Refinement 03** as the immutable astronomical geometry authority.

- Source: `Luna_Stone_Natal_Medallion_Conjunction_Refinement_03.svg`
- SHA-256: `36b20bd322273598e15a68bfd2c2f20fcadc97eaaf8a69103f22f757666c50ad`
- ViewBox: 1500 × 1500 SVG units.
- 80 mm body scale: 1 SVG unit = 80/1147 = **0.06974716652136 mm**.

Refinement 04 is a separately archived construction derivative of Refinement 03. Its own verification audit states that it preserves the astronomical definitions but relocates the physical Saturn and Neptune setting groups, reroutes eight aspect-line endpoints to a shared midpoint, and adds a shared station-datum marker. The audit expressly states that formal adoption as the governing construction standard remains subject to Rick's explicit direction.

Therefore:
- Refinement 03 remains the authorized astronomical source.
- Refinement 04 is a verified construction derivative, not automatically a replacement authority.
- A CAD study that uses Refinement 04 coordinates must be identified as a derivative construction study, not described as a direct implementation of Refinement 03.

## 2. Reconciliation of the two reported clearances

The two previously reported values are not necessarily conflicting. They measure different boundaries.

### 2.1 Source centerline-circle clearance

The Refinement 03 geometry audit records:
- Saturn center: (604.73, 520.63).
- Neptune center: (642.20, 501.58).
- Center-to-center distance: 42.0345500749 SVG units.
- Each outer circular path radius: 20.00 SVG units.

Clearance between the two radius-20.00 circle paths:

`(42.0345500749 - 20.00 - 20.00) × (80/1147)`

= **0.141904 mm**.

This is the clearance between the geometric circle paths at their defined radii.

### 2.2 Visible stroke-envelope clearance

The 80 mm Core-Body Architecture Basis reports an outer graphic diameter corresponding to a radius of 20.8 SVG units. The SVG circle stroke is 1.6 units wide, so the visible outer stroke boundary is 0.8 units beyond the radius-20.00 path.

Clearance between visible stroke extents:

`(42.0345500749 - 20.80 - 20.80) × (80/1147)`

= **0.030309 mm**.

This reproduces the previously reported **0.0303 mm** value.

### 2.3 Disposition

- **0.1419 mm** = circle-path / centerline-radius clearance.
- **0.0303 mm** = visible stroke-outer-edge clearance including the 1.6-unit stroke width.

Both values can be correct under their respective definitions. They must not be described as interchangeable. For physical engineering, neither value is a minimum metal-web thickness or a 3D structural clearance. The actual structural web must be calculated from the manufactured setting/retainer solids and the common carrier geometry.

## 3. Refinement 04 derivative and ten-setting CAD v0.2

The retrieved Refinement 04 verification audit records:
- Source Refinement 03 SHA-256: `36b20bd322273598e15a68bfd2c2f20fcadc97eaaf8a69103f22f757666c50ad`.
- Refinement 04 GitHub blob SHA: `cdac165886a17d3c707dfc6e9f3bfc1a41b49484`.
- Refinement 04 SHA-256: `79c353ffa7db5d82986b8b8ad03cbc353fb26f68c5a25da78dad05e1e0dfdc6d`.
- Saturn and Neptune setting groups were moved symmetrically around the shared station datum.
- Their physical centers in Refinement 04 are (601.73801, 522.15115) and (645.19199, 500.05885).
- The derivative audit does not approve 3D feasibility or fabrication.

The current `Luna_Stone_Natal_Medallion_Ten_Setting_Interface_Assembly_v0.2.scad` is not a simple unchanged 3D extrusion of the original Refinement 03 setting geometry. Its source comments and parameters explicitly describe a Saturn–Neptune alternate physical setting layout:
- It uses the Refinement 04 midpoint arrangement.
- Saturn/Neptune face diameter is set to 3.000 mm.
- Intended face-to-face gap is 0.400 mm.
- Setting wall parameter is 0.150 mm.
- It scales the two setting groups and offsets their centers around the shared midpoint.
- Decorative edge-pad circles are excluded from physical retention.

These are parameters in a preliminary CAD study, not verified manufacturing dimensions. They differ from the original Refinement 03 face-circle dimensions and the separate Ten 3D Setting Interface Engineering Basis v0.1 schedule.

## 4. Configuration-control conclusion

Three geometry states must remain separately named:

| State | Role | Authority / status |
|---|---|---|
| Refinement 03 | Immutable astronomical and original setting-layout source | Authorized source |
| Refinement 04 | Saturn–Neptune construction derivative with midpoint rerouting | Verified derivative; formal construction adoption not established by the audit |
| Ten-setting CAD v0.2 | 3D alternate physical setting study using Refinement 04 placement and 3 mm Saturn/Neptune face parameters | Preliminary study; not a fabrication release |

The 3D setting engineering basis v0.1 and the SCAD v0.2 must not be combined as though they describe the same Saturn–Neptune configuration. A revision crosswalk is required before either is integrated into the complete body model.

## 5. Recommended engineering disposition

For continued engineering, retain Refinement 03 as the immutable astronomical master and preserve Refinement 04 / SCAD v0.2 as a separately identified physical-construction candidate.

Evaluate the alternate candidate against:
1. Original Refinement 03 setting dimensions and geometry.
2. Refinement 04 relocated setting centers.
3. The 3.000 mm face / 0.400 mm gap / 0.150 mm wall parameter set.
4. Ten-setting adjacent-envelope clearances.
5. Available structural carrier web and axial cavity.
6. Stone-profile and retainer geometry.
7. Assembly access, inspection and serviceability.

Do not silently adopt the alternate layout, move source geometry, or release either study for manufacture. Any adoption decision must explicitly state whether Refinement 04 is accepted as the construction-coordinate derivative while Refinement 03 remains the astronomical authority.

## 6. Source records retrieved for this audit

- `LUNA_STONE_NATAL_MEDALLION_MASTER_PROJECT_CONTROL_CONTINUITY_RECORD_v1_1.md`, blob SHA `b58304c4fda898e37a7e28be389e6c38d12baa36`.
- `LUNA_STONE_NATAL_MEDALLION_REFINEMENT_03_GEOMETRY_AUDIT_v0_1.md`, blob SHA `f6fe52e43672acfd4307c0b477690f3a82caa1cd`.
- `Luna_Stone_Natal_Medallion_Refinement_04_Geometry_Verification_Audit_v0_1.md`, blob SHA `dd45e0354ddf1e99a4903b4139b7834902acfc86`.
- `Luna_Stone_Natal_Medallion_Conjunction_Refinement_04.svg`, blob SHA `cdac165886a17d3c707dfc6e9f3bfc1a41b49484`.
- `Luna_Stone_Natal_Medallion_Ten_Setting_Interface_Assembly_v0.2.scad`, blob SHA `89e51bf5402f42a6b2dc4ab317f92d5cdf3f8877`.
- `Luna_Stone_Natal_Medallion_Ten_3D_Setting_Interface_Engineering_Basis_v0.1.md`, blob SHA `1b8ada090acaebdc970be993b9fc6aa37ccbea08`.
- `LUNA_STONE_NATAL_MEDALLION_80MM_CORE_BODY_ARCHITECTURE_BASIS_v0_1.md`, blob SHA `f326a6e26260dc448c9af5a2eb04d0e6a2edec06`.

---

## 7. Next executable action

Build a versioned comparison assembly that contains both the original Refinement 03 setting arrangement and the Refinement 04 / SCAD v0.2 alternate arrangement as separate configurations. Recalculate all adjacent-setting clearances and the Saturn–Neptune carrier web from actual solid geometry. Keep the configurations separate until Rick explicitly selects the construction standard. Then continue the 80 mm and 120 mm body integration without changing the Refinement 03 astronomical master.
