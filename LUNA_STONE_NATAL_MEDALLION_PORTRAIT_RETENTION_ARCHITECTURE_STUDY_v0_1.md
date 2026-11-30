# Portrait Retention Architecture — Design Study v0.1

**Date:** 2026-11-30  
**Scope:** 120 mm digital master and 80 mm physical-design track  
**Status:** Architecture study only. No retention dimensions or construction method are approved.

## 1. Controlled geometry inputs

The native portrait alpha contour is the current candidate boundary:
- Native image: 1024 × 1536 px, RGBA.
- Candidate profile: `portrait_oval_candidate_native_aperture_profile_v0.1.svg`.
- Profile canvas: 53.34 × 80.10 mm.
- Profile contour bounds from the extracted path: approximately 53.28791 × 80.04785 mm, leaving approximately 0.026 mm nominal canvas margin on each side.
- The source aspect ratio and candidate profile canvas are both 2:3.

The profile represents the alpha boundary, not a measured physical insert edge. The final insert medium and its edge construction have not been specified. Consequently, the image contour cannot yet be treated as a finished jewel, cabochon, glass, enamel, printed plate, or metal cameo specification.

## 2. Functional interfaces that must be separated

A retaining system requires at least three independently defined boundaries:

1. **Visible portrait boundary:** what the viewer sees.
2. **Insert outside boundary:** the actual manufactured or prepared component that carries the portrait.
3. **Metal opening / retention boundary:** the geometry that permits insertion while preventing escape.

The current alpha profile only informs the first boundary. It is not sufficient to dimension the other two.

## 3. Candidate architecture A — stepped seat with keeper lip

Concept:
- A shaped insert is located in a rabbet or recessed seat.
- A supporting shoulder carries axial load.
- A retaining lip or keeper overlaps the insert perimeter.
- The visible opening is smaller than the insert's outside boundary.
- The insert can be retained mechanically without relying solely on adhesive.

Parametric relationships (not numerical approvals):
- (C) = total diametral or profile-normal fit allowance, to be defined by insert material and process.
- (O) = profile-normal retaining overlap.
- (S) = support shoulder width.
- (T_i) = insert thickness.
- (D_s) = seat depth.
- (T_l) = retaining lip thickness.
- (R_e) = edge radius/chamfer allowance.

The seat boundary, throat boundary, and visible aperture must be derived from the actual insert outline and the chosen assembly direction. A generic concentric oval is not an acceptable substitute for the native contour.

Advantages:
- Positive geometric retention.
- Serviceability may be possible if the keeper is mechanically removable.
- Load path can be described and inspected.

Risks / unresolved:
- Insert material and thickness unknown.
- Assembly direction unknown.
- Local overlap must not damage a brittle or fragile insert edge.
- Thin sections and lip strength require material/process-specific engineering.
- Access for insertion, replacement, and cleaning must be demonstrated.

## 4. Candidate architecture B — separate bezel / retaining frame

Concept:
- A separate shaped bezel or frame surrounds the insert.
- The insert is supported by a seat or carrier.
- The bezel is attached to the backing structure by a defined mechanical or metallurgical joint.
- The frame can be designed as a replaceable component, subject to joint design.

Advantages:
- Allows the portrait carrier and surrounding decorative frame to be designed separately.
- May simplify service access and finish separation.
- Keeps retention geometry distinct from the continuous Ø120 mm backing plate.

Risks / unresolved:
- Joint type, joint location, joining process, distortion control, and inspection criteria are open.
- The bezel must not interfere with bail attachment, internal structure, or inscription zones.
- A separate frame adds stack height and tolerance interfaces.

## 5. Candidate architecture C — bonded insert

Concept:
- Insert bonded into a shaped recess with a material-specific adhesive or bonding system.

This is not selected as the default. It may be considered only after insert material, thermal exposure, moisture exposure, aging, reversibility, and service requirements are known. Adhesive alone must not be assumed adequate for a suspended jewelry object.

## 6. Decisions required before dimensional CAD

The following inputs are genuinely unresolved and must not be silently assigned:

| Input | Required decision | Current status |
|---|---|---|
| Portrait insert medium | Identify material and construction | OPEN |
| Insert thickness | Measured or specified thickness | OPEN |
| Insert edge profile | Square, bevel, radius, backing, or other | OPEN |
| Assembly direction | Front-loaded, reverse-loaded, or captive assembly | OPEN |
| Retention architecture | A, B, or another justified system | OPEN |
| Fit allowance | Process/material-specific clearance | OPEN |
| Retaining overlap | Derived from insert edge strength and load | OPEN |
| Seat depth | Derived from insert thickness and flush/recess requirement | OPEN |
| Lip/keeper section | Derived from material and retention load | OPEN |
| Serviceability | Replaceable or permanently retained | OPEN |
| Surface presentation | Flush, recessed, or proud | OPEN |
| Reverse-face placement | Coordinates relative to bail, structure, inscriptions | OPEN |

## 7. Cross-edition control

Both editions remain active:
- **120 mm:** digital construction master; use full-scale digital geometry for coordination and parametric studies.
- **80 mm:** physical jewelry design; independently resolve the insert, seat, retention, material sections, joints, and tolerances at the actual 80 mm envelope.

Do not proportionally scale minimum lip thicknesses, clearances, joints, or seat depths from 120 mm to 80 mm. These are process- and material-dependent features.

## 8. Next executable engineering step

Before adding a retaining lip to the authoritative assembly model:
1. Determine the portrait insert medium and thickness.
2. Select the assembly direction.
3. Choose between a stepped seat/keeper and separate bezel architecture.
4. Establish the visible surface position (flush, recessed, proud).
5. Then generate a parametric seat/retainer subassembly with all interface dimensions exposed and test insertion, overlap, collision, and service access.

Until these decisions are supplied or independently established by an authorized design record, the authoritative CAD retains the current alpha-derived opening as a candidate cutout only.

**Engineering conclusion:** the portrait boundary is now integrated as a CAD profile. The retention system is not yet dimensionable without inventing material and assembly assumptions. This study identifies the required architecture and exact missing inputs without converting them into false approvals.
