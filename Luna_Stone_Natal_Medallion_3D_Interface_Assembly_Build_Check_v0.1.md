# Luna Stone Natal Medallion — 3D Interface Assembly Build & Geometry Check v0.1

**Date:** 2026-11-30  
**Status:** Parametric interface assembly source created; STL export and mesh checks passed. This is not a full medallion assembly or fabrication release.

## 1. Source and design inputs

- Immutable SVG: `Luna_Stone_Natal_Medallion_Conjunction_Refinement_03.svg`
- Source SHA-256: `36b20bd322273598e15a68bfd2c2f20fcadc97eaaf8a69103f22f757666c50ad`
- 3D interface basis: `Luna_Stone_Natal_Medallion_Ten_3D_Setting_Interface_Engineering_Basis_v0.1.md`
- Interface basis blob SHA: `1b8ada090acaebdc970be993b9fc6aa37ccbea08`
- Parametric source: `Luna_Stone_Natal_Medallion_Ten_Setting_Interface_Assembly_v0.1.scad`
- Parametric source blob SHA: `88c2963ee68101f6e45d94b48e5b46079651b204`

The SCAD source encodes all ten exact SVG setting centers, the existing concentric radii, the 80 mm physical scale, the custom stone profiles, the seat pocket allowance, and the retaining aperture rule. The 120 mm track remains a 1.5× digital representation.

## 2. CAD build and mesh verification

OpenSCAD 2021.01 successfully compiled the parametric source to CSG and rendered the STL through its CGAL geometry engine.

- STL export: successful.
- Top-level geometry: simple 3D object.
- Connected components: 10, corresponding to the ten setting assemblies.
- Each component: watertight.
- Combined mesh: watertight and consistently oriented.
- Mesh bounds: X −20.9318 to +19.3918 mm; Y −20.3969 to +18.5820 mm; Z −2.4830 to 0.0000 mm.
- Combined mesh volume: approximately 144.3338 mm³.

The retaining lip intentionally contacts/overlaps its stone edge at the specified 0.040 mm nominal radial overlap. That contact is designed retention, not an unintended collision. The ten separate setting assemblies do not intersect one another in this model.

A desktop PNG preview could not be rendered in this headless environment because OpenSCAD could not connect to an X server. The STL geometry export and mesh validation succeeded independently; no claim of a visual-render review is made.

## 3. Expanded source-footprint audit

The four decorative gold-edge pad circles were measured separately from the first-circle outer envelope. Their maximum radial protrusions beyond that circular envelope are:

| Setting | Pad extent relative to circular envelope |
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

Every pad circle was checked against every other setting's circular envelope and every other setting's pad circles. No cross-setting pad/envelope or pad/pad overlaps were found. The minimum combined-footprint clearance remains Saturn–Neptune at 0.1419 mm, followed by Mercury–Venus at 0.5497 mm and Mars–Jupiter at 0.9723 mm.

**Design correction:** the decorative pad circles are not physical keeper tabs. Mother-of-pearl retention uses a continuous low-profile perimeter capture. New retention geometry remains inside the existing gold-ring boundary. Refinement 03 remains unchanged.

## 4. What this model does and does not establish

**Established by this build:**
- Parametric source exists for all ten stone/seat interfaces.
- The source coordinates and ring radii are taken from the authorized SVG.
- All ten interface assemblies export as watertight mesh components.
- The modeled ten assemblies do not intersect one another.
- The specified lip-to-stone contact is intentional.
- The full set of decorative pad circles does not intersect another setting's envelope or pads.

**Not established:**
- The face carrier, rear plate, full internal cavity, portrait insert, bail/attachment, or complete 80 mm body are not modeled.
- Local wall thickness and minimum web strength have not been structurally qualified.
- The 80 mm axial component stack remains to be reconciled with the relief depths.
- No material/process capability, first-article stone measurement, retention load, fatigue, shock, or wear test has been performed.
- The headless environment prevented a desktop rendered PNG preview.

## 5. Next engineering action

Integrate these ten setting assemblies into the actual 80 mm body stack and portrait-retention model. Resolve face-carrier thickness, local cavity depth, backing-plate clearance, and attachment structure. Then run a complete 3D assembly interference and minimum-section analysis, prioritizing Saturn–Neptune, Mercury–Venus, and Mars–Jupiter. Preserve Refinement 03 plan-view geometry. Do not release fabrication drawings until the full stack, structural sections, and first-article stone profiles are verified.
