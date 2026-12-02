# Luna Stone Natal Medallion — 80 mm Axial Datum and Section Feasibility Study v0.1

**Date:** 2026-12-02  
**Status:** Engineering analysis / datum study only. Not a structural CAD model, shop drawing, fabrication release, or physical validation.

## 1. Purpose

Resolve what can and cannot be established about the 6.670 mm nominal core-body depth from the current Refinement 04 ten-setting interface geometry. The source-local setting geometry has a defined internal Z convention, but its registration to the body datum is still unknown. Consequently, a complete body-section allocation cannot yet be calculated.

## 2. Governing body datum

The controlling 80 mm architecture basis defines:

- Body outside diameter: **80.000 mm**.
- Nominal core-body depth: **6.670 mm**.
- Body front datum: provisionally represented as (Z_{BF}=0).
- Body rear datum: (Z_{BR}=-6.670) mm.
- Complete assembled axial projection: **TBD**, and explicitly not limited to 6.670 mm.

The 6.670 mm dimension is the core structural body depth. It is not the maximum thickness of the complete pendant, including stones, portrait relief, and bail features.

## 3. Source-local ten-setting Z convention

The active source is Luna_Stone_Natal_Medallion_Ten_Setting_Construction_Assembly_v0.4.scad (Git blob a13fdfb330a7f24cf72cc99b0609565c5371de1b). Its setting assemblies use a source-local face plane at (Z_S=0). Setting-ring bodies extend from negative Z up to that plane. Stone profiles also occupy negative Z from the source face plane.

The source-to-body relation is:

[
Z_B=Z_S+\delta
]

The translation (\delta) is not specified by the source drawing or current controlling body datum. It remains undefined.

### 3.1 Current source-local axial envelopes

The following values are read from the Refinement 04 construction source. Ring depth includes the specified 0.100 mm brilliant-setting or 0.050 mm inlay allowance where applicable.

| Setting | Stone depth (mm) | Ring depth (mm) | Source-local deepest extent (mm) |
|---|---:|---:|---:|
| Sun | 2.383 | 2.483 | −2.483 |
| Moon | 2.148 | 2.148 | −2.148 |
| Mercury | 1.702 | 1.802 | −1.802 |
| Venus | 1.702 | 1.802 | −1.802 |
| Mars | 2.008 | 2.008 | −2.008 |
| Jupiter | 2.042 | 2.142 | −2.142 |
| Saturn | 1.830 | 1.930 | −1.930 |
| Uranus | 1.088 | 1.138 | −1.138 |
| Neptune | 0.900 | 0.950 | −0.950 |
| Pluto | 1.088 | 1.138 | −1.138 |

**Deepest source-local interface envelope: Sun, 2.483 mm.**

This is an interface envelope, not a required metal thickness and not a complete-body stack allocation.

## 4. Conditional datum scenario — not adopted

If, solely as a geometric scenario, the source face plane were aligned to the body front datum ((\delta=0)), the deepest setting-ring extent would be (Z_B=-2.483) mm. The arithmetic distance from that plane to the body rear datum would be:

[
6.670-2.483=4.187\text{ mm}
]

This 4.187 mm is only the residual coordinate interval behind the deepest setting envelope in that assumed alignment. It is **not** an available backing thickness, minimum wall, cavity depth, or approved material section. It does not account for the carrier's actual interface geometry, local bridges, perimeter return, portrait receiver, or bail load path.

Because (\delta=0) has not been verified, this scenario must not be used to dimension the body.

## 5. Scale-derived 120 mm reference — not a physical prescription

The 120 mm digital master has a 10.000 mm nominal core depth with a digital 2.000 + 6.000 + 2.000 mm stack (face carrier + internal return/cavity depth + backing).

The 80 mm depth is the exact 2:3 scale derivative of 10.000 mm. Applying that ratio arithmetically to the 120 mm stack yields:

- 1.333 mm face-carrier reference;
- 4.000 mm internal return/cavity reference;
- 1.333 mm backing reference.

These are mathematical reference values only. The controlling 80 mm basis explicitly does not approve them as physical gauges or a CAD section schedule. They cannot be promoted into material dimensions without a defined alloy, process, loads, geometry, and manufacturer validation.

## 6. Axial orientation issue requiring source-level confirmation

The current ten-setting source profile places the brilliant-stone table plane at (Z_S=0), with crown and pavilion coordinates extending in the negative-Z direction. The cabochon and inlay profiles also extend into negative Z.

This is the source model's present coordinate convention. It does not independently establish which side of the physical medallion should carry positive crown projection, nor does it establish whether the source face plane is the finished front surface, a setting datum, or a construction reference plane.

Do not flip, mirror, or reverse the setting profiles as a presumed correction. First compare the source section convention against the authoritative front-face drawing and any keyed physical section reference. Until then, report the source-local coordinates faithfully and keep the body registration unassigned.

## 7. What is now established

1. The 6.670 mm core-body depth is not a maximum assembled thickness.
2. The ten-setting source assemblies have explicit local axial envelopes.
3. Sun has the deepest current setting-ring envelope at 2.483 mm.
4. The source-to-body axial translation (\delta) is not defined by the current controlling sources.
5. The 120 mm master stack can be scaled arithmetically, but the resulting values are not approved physical sections.
6. No carrier, cavity, backing, perimeter-return, portrait-support, or bail section can yet be dimensioned from the available evidence.

## 8. Required next operation

Establish the authoritative relationship between the Refinement 04 source face plane and the 80 mm body's front datum. This requires a keyed section reference or an explicit datum definition tied to the source drawing and the body's intended front surface. Record the transform and its evidence; do not assume (\delta=0).

Once that relationship is verified:

1. Place all ten setting interfaces in the body Z frame.
2. Intersect their full ring, retainer, stone, and pavilion/cabochon envelopes with the proposed carrier and cavity zones.
3. Produce local remaining-section maps, explicitly marking regions where no material geometry has yet been defined.
4. Overlay portrait A and B receiver/support stacks independently.
5. Coordinate the perimeter return, backing, and two-shoulder bail load path without assigning gauges.
6. Separate CAD-geometric checks from physical checks requiring calibrated stones, selected material/process, loads, and prototype evidence.

## 9. Authorization boundary

This study authorizes no procurement, spending, material/alloy/process selection, fabrication, physical testing, or external transmission. All unresolved dimensions remain unresolved. This document records analysis, not a design release.
