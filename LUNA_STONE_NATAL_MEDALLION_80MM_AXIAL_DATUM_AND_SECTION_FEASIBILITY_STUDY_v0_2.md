# Luna Stone Natal Medallion — 80 mm Axial Datum and Section Feasibility Study v0.2

**Date:** 2026-12-02  
**Status:** Source-reconciled engineering analysis. Not a structural CAD model, shop drawing, fabrication release, or physical validation.  
**Supersedes:** v0.1 as the current study; v0.1 remains preserved.

## 1. Purpose

Reconcile the axial registration question against the earlier Axial Projection Coordination Schedule v0.1 and the later Axial Section Model v0.3 / Core-Body Architecture Coordination v0.1. The audit finds an earlier declared design-coordinate convention of delta=0, but no verified physical keying or independent section evidence that establishes that convention as the actual front/reverse construction relationship.

## 2. Controlling body frame

The current 80 mm architecture basis defines:
- Body outside diameter: 80.000 mm.
- Nominal core-body depth: 6.670 mm.
- Nominal body front datum: Z_BF=0.000 mm.
- Nominal body rear datum: Z_BR=−6.670 mm.
- Complete assembled axial projection: separately scheduled; not limited to 6.670 mm.

The 6.670 mm dimension is the core structural body depth, not the maximum assembled pendant thickness.

## 3. Source-local setting frame

The active Refinement 04 construction source is Luna_Stone_Natal_Medallion_Ten_Setting_Construction_Assembly_v0.4.scad, Git blob a13fdfb330a7f24cf72cc99b0609565c5371de1b.

Its source-local setting face plane is Z_S=0. Setting walls, stones, and retainers occupy negative Z according to their separate profiles. The deepest ring envelope is Sun at 2.483 mm below Z_S=0.

The transform remains:

[
Z_B=Z_S+\delta
]

## 4. Earlier declared convention discovered

The repository contains Luna_Stone_Natal_Medallion_Axial_Projection_Coordination_Schedule_v0_1.md, Git blob 1d27ea29ebe4c977d1be1b787952da700df32113, dated 2026-11-30.

That schedule explicitly declares, **for its coordination convention**, that:
- the front face-carrier datum is Z=0;
- the ten-setting interface model projects forward in negative Z;
- the nominal core body extends rearward from Z=0.

Under that declared convention, delta=0.

The schedule also calculates a 2.483 mm maximum front projection and a partial 9.153 mm front-to-rear envelope (2.483 + 6.670). These are coordinate/projection results, not structural validation.

### Reconciliation with later records

The later AXIAL_SECTION_MODEL_v0_3.md and CORE_BODY_ARCHITECTURE_COORDINATION_v0_1.md explicitly distinguish the source-local setting frame from the target body frame and state that no evidence establishes delta=0. The reverse-face datum is 2D only and does not establish Z registration. The December 1 Master Project Control v3.2 also preserves physical front/reverse keying as unverified.

These statements are not necessarily contradictory if the earlier schedule's Z=0 is treated as a **design-coordinate convention**, rather than a verified physical datum transfer. That is the correct current interpretation:

- **Historical/declared CAD convention:** delta=0.
- **Verified physical registration:** unresolved.
- **Current engineering authority for integration:** retain delta as unverified; do not promote the earlier convention into a physical datum without evidence.

This study corrects v0.1's overly broad statement that no prior delta=0 convention was documented. Such a convention was documented; it simply was not physically verified.

## 5. Conditional containment interval

If the entire source-local setting-ring envelope is required to lie within the nominal body slab from Z_B=0 to Z_B=−6.670 mm, then the source plane translation must satisfy:

[
-6.670+2.483 \leq \delta \leq 0
]

Therefore:

[
-4.187 \leq \delta \leq 0
]

This is a geometric containment condition based on the deepest ring envelope. It does not establish the correct value of delta, and it does not account for the intended forward projection of settings beyond the core body. The earlier projection schedule expressly allows setting projections beyond the core depth. Thus the interval is useful only if full ring-envelope containment is the chosen condition; it is not a governing design requirement.

## 6. Axial source values

| Setting | Stone depth (mm) | Ring depth (mm) | Retainer Z band (mm) |
|---|---:|---:|---:|
| Sun | 2.383 | 2.483 | −0.626 to −0.546 |
| Moon | 2.148 | 2.148 | −0.821 to −0.741 |
| Mercury | 1.702 | 1.802 | −0.458 to −0.378 |
| Venus | 1.702 | 1.802 | −0.458 to −0.378 |
| Mars | 2.008 | 2.008 | −0.877 to −0.797 |
| Jupiter | 2.042 | 2.142 | −0.542 to −0.462 |
| Saturn | 1.830 | 1.930 | −0.490 to −0.410 |
| Uranus | 1.088 | 1.138 | −0.080 to 0.000 |
| Neptune | 0.900 | 0.950 | −0.080 to 0.000 |
| Pluto | 1.088 | 1.138 | −0.080 to 0.000 |

The ring depths are source-local annular setting-wall extents, not cut pocket depths or remaining body material. Stone profiles and retaining bands remain separate geometries.

## 7. Axial orientation and projection

The active source places stone tables / inlay faces at Z_S=0 and the modeled stone bodies into negative Z. The earlier projection schedule labels that negative-Z direction as the forward projection. This establishes the convention used in the digital coordination schedule, but does not by itself prove physical front/reverse keying.

The 120 mm digital master has a separate 2.00 + 6.00 + 2.00 mm core stack. The 80 mm physical core depth is 6.670 mm. Its 2:3 arithmetic derivative (1.333 + 4.000 + 1.333 mm) is not an adopted physical component schedule.

## 8. Current engineering disposition

1. Preserve delta=0 as the documented earlier CAD coordination convention.
2. Keep physical registration and front/reverse keying marked **UNVERIFIED**.
3. Do not alter or flip the setting profiles based solely on coordinate intuition.
4. Before full-body Boolean integration, define whether the 80 mm physical design formally adopts the earlier schedule's front-face datum convention, and document the physical keying evidence or explicitly retain it as a design assumption.
5. Keep all carrier, cavity, backing, perimeter-return, portrait-support, retention, and bail sections unassigned until their geometry and design inputs exist.

## 9. Next executable operation

Prepare a datum-transfer decision record that compares:
- the earlier delta=0 projection convention;
- the active Refinement 04 setting-source face plane;
- the body-front datum in the 80 mm architecture;
- the front/reverse XY transform and physical keying status;
- the intended forward projection of the setting assemblies.

The record must classify each relationship as source-defined, design-convention, assumed, or physically verified. If no physical key exists, the model may proceed only as a clearly labelled convention-based design study, not as verified physical integration.

## 10. Authorization boundary

No procurement, spending, alloy/process selection, fabrication, physical testing, or external transmission is authorized. This document records source reconciliation and engineering constraints, not a design release.
