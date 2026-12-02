# Luna Stone Natal Medallion — 80 mm Axial Sign-Convention Conflict Audit v0.1

**Date:** 2026-12-02  
**Status:** Blocking coordinate-consistency audit. No geometry changed. Not a physical verification or fabrication release.

## 1. Finding

The active 80 mm axial model and the earlier projection convention are not yet demonstrably using a consistent front/rear Z orientation.

This is a blocking issue for axial clearance, body intersection, remaining-section, and structural-solid calculations.

## 2. Evidence retrieved

### A. Active 80 mm setting source

Luna_Stone_Natal_Medallion_Ten_Setting_Construction_Assembly_v0.4.scad, blob SHA a13fdfb330a7f24cf72cc99b0609565c5371de1b.

The brilliant-stone profile is constructed from the table plane at local Z=0 into negative Z. The cabochon and inlay profiles are likewise constructed into negative Z. The setting-ring annuli occupy negative-Z axial bands.

### B. Earlier axial projection schedule

Luna_Stone_Natal_Medallion_Axial_Projection_Coordination_Schedule_v0_1.md, blob SHA 1d27ea29ebe4c977d1be1b787952da700df32113.

This schedule declares:
- front face-carrier datum Z=0;
- setting interfaces project forward in negative Z;
- nominal core body extends rearward from Z=0.

Under ordinary signed-axis interpretation, if forward is negative Z, rearward must be positive Z.

The schedule does not explicitly provide the signed rear-body interval in the retrieved text.

### C. 80 mm Core-Body Architecture Model v0.1

Luna_Stone_Natal_Medallion_80mm_Core_Body_Architecture_Model_v0_1.scad, blob SHA f5eab9ebb2d564ea08c08cd62ecbde12d152468a.

It defines:
- body_front_z = 0.000;
- body_rear_z = -6.670;
- body target envelope from Z=−6.670 to Z=0;
- source-local stone and setting interfaces extending from Z=0 into negative Z.

Therefore, in the current model, the body target envelope and the source-local setting projections occupy the same signed-Z half-space. A convention preview at delta=0 cannot by itself distinguish intentional embedment from an inverted body orientation.

### D. 120 mm Digital Master

Luna_Stone_Natal_Medallion_120mm_Digital_Master_v0.1.scad, blob SHA d1791e06a84d71880a8b11023bbccc7f878d3917.

Its stack is modeled:
- backing plate: Z=0 to +2 mm;
- perimeter return: Z=+2 to +8 mm;
- face carrier: Z=+8 to +10 mm.

The drawing defines the front carrier as the frontmost core-body layer and the backing plate as the rear layer. This model therefore uses positive Z from rear toward front, with the core occupying Z=0 to +10 mm. It is a separate 120 mm digital edition, not automatic authority for the 80 mm physical sign convention, but it is relevant comparative evidence.

## 3. Exact conflict

Two plausible interpretations remain:

**Interpretation 1 — negative Z is forward**
- Setting profiles extend forward from the face datum into negative Z.
- The 80 mm body must extend rearward into positive Z.
- The current 80 mm body interval [−6.670, 0] would need a sign/orientation correction before it can represent this interpretation.

**Interpretation 2 — negative Z is rearward**
- The current 80 mm body interval [−6.670, 0] is directionally plausible.
- The setting profiles extending into negative Z would then extend into the body/rearward side, contrary to the earlier schedule's designation of that direction as forward.
- The projection schedule's directional label would need correction or a documented alternate interpretation.

Neither interpretation is selected by this audit.

## 4. What is and is not established

Established:
- The active source-local setting profiles extend into negative Z from Z_S=0.
- The earlier schedule labels negative Z as forward.
- The current 80 mm body target envelope occupies negative Z from −6.670 to 0.
- The 120 mm digital master uses a positive-Z stack from backing to front carrier.

Not established:
- The physical front-facing side of the ten-setting source assembly.
- Whether the 80 mm body frame should extend rearward in positive or negative Z.
- Whether the 80 mm model's body-rear sign is a deliberate alternate coordinate convention or a sign error.
- The physically keyed relationship between front and reverse faces.

## 5. Required correction discipline

Do not:
- calculate axial clearances or remaining sections using the current sign convention as if resolved;
- flip the setting geometry or body geometry silently;
- alter the 120 mm model to force agreement;
- reinterpret the negative-Z direction without recording the decision;
- treat a convention-only preview as evidence of physical orientation.

Keep both the source-local setting geometry and the body target envelope unchanged until the signed front-to-rear relationship is explicitly selected.

## 6. Next executable operation

Retrieve the original 80 mm edge/section concept and any signed axial section drawing. Compare the 80 mm front carrier, setting table plane, backing plate, and rear-face portrait support in one common section.

If no authoritative signed section exists, issue a clearly labelled coordinate decision for the digital study:
1. declare which direction is outward/front;
2. declare which direction is rearward;
3. define the body interval in that frame;
4. define the setting source-to-body transform;
5. retain physical keying as unverified unless independently evidenced.

Only after that decision may the convention preview and axial envelope schedule be treated as internally consistent.

## 7. Authorization boundary

No procurement, spending, alloy/process selection, fabrication, physical testing, or external transmission is authorized. This audit records a coordinate conflict and blocks premature axial integration; it does not authorize geometry changes.
