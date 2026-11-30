# Luna Stone Natal Medallion — Enamel Insert Interface Requirements Schedule v0.1

**Date:** 2026-11-30  
**Status:** Decision-neutral requirements schedule. Enamel portrait direction approved; all detailed insert and interface choices remain OPEN.  
**Applies to:** 80 mm Physical Jewelry Edition; coordinated but distinct 120 mm Digital Construction Master.  
**Not:** A fabrication drawing, process specification, material certification, or authorization to manufacture.

## 1. Purpose

Translate the approved enamel-portrait direction into a controlled set of interface requirements and evidence gates without prematurely selecting an enamel process, substrate, alloy, insert dimensions, seat, retention method, or portrait placement.

**Material decision is closed:** enamel is the selected portrait medium. Glass/crystal, ceramic/porcelain, engraved precious metal, printed metal, resin, and carved stone are closed as competing portrait-medium options. They are not to be reopened absent explicit user direction. Remaining OPEN items are implementation choices within the enamel path.

The portrait is an image-bearing insert supported by the precious-metal framework. The insert is not assumed to be a structural member.

## 2. Requirement classes

| ID | Domain | Known constraint / requirement | Current status | Evidence needed to close |
|---|---|---|---|---|
| ART-01 | Artwork | Preserve the approved portrait artwork and extracted native-alpha silhouette as the artwork boundary reference. | Source boundary extracted; physical scale not established by source PNG alone. | Approved artwork master and controlled scale decision. |
| ART-02 | Artwork | Do not replace the native contour with an ideal ellipse without explicit approval. | Open control. | None unless a contour redesign is proposed. |
| ART-03 | Artwork | Preserve face and crown recognition; do not crop or reinterpret the portrait by inference. | Design intent; final reproduction method open. | Full-scale proof and user review. |
| GEO-01 | Geometry | Refinement 03 remains immutable astronomical authority. | Fixed. | No change unless explicitly authorized. |
| GEO-02 | Geometry | Keep portrait placements A and B open until physical structural boundaries and axial profiles are known. | Both unselected. | Coordinated structural plan and user selection. |
| GEO-03 | Geometry | Treat current 35.56 mm width / 53.34 mm contour height as a plan-overlay coordination assumption only. | Not an approved manufactured dimension. | Dimensioned insert drawing based on selected process and interface. |
| EN-01 | Enamel process | Identify feasible enamel process/type for portrait reproduction. | OPEN. | Enamelist/jeweler process recommendation with constraints. |
| EN-02 | Substrate | Determine compatible substrate and support construction. | OPEN. | Specialist compatibility recommendation. |
| EN-03 | Alloy | Select precious-metal alloy only after process/substrate compatibility review. | OPEN. | Material/process compatibility evidence and user approval. |
| EN-04 | Thermal | Establish firing and assembly sequence, including restrictions on later joining and finishing. | OPEN. | Process sequence from fabricator/enamelist. |
| EN-05 | Finish | Determine feasible color, opacity/translucency, surface finish, and image detail. | OPEN. | Sample or full-scale process proof. |
| EN-06 | Durability | Establish edge protection, surface vulnerability, repairability, and service limits. | OPEN. | Specialist assessment and proposed service strategy. |
| MEC-01 | Envelope | Define manufactured outside contour separately from artwork alpha contour. | OPEN. | Dimensioned insert outline with process and fit allowances. |
| MEC-02 | Thickness | Establish enamel, substrate, and backing stack-up. | OPEN. | Process-specific section/profile and tolerances. |
| MEC-03 | Edge | Define edge profile, bevel/radius, finishing allowance, and vulnerable edge zones. | OPEN. | Fabricator-approved edge section. |
| MEC-04 | Seat | Design a seat/support compatible with the insert construction. | OPEN. | Actual insert section and carrier/backing architecture. |
| MEC-05 | Retention | Define attachment/retention without imposing damaging loads on enamel. | OPEN. | Interface concept reviewed by jeweler/enamelist; retention test plan. |
| MEC-06 | Service | Decide whether insert is permanent, repairable in place, or replaceable. | OPEN. | User/service decision and feasible construction method. |
| INT-01 | Integration | Coordinate insert with backing plate, perimeter return, front carrier, and bail load path. | Topology only; dimensions open. | Controlled structural envelope and axial section. |
| INT-02 | Gemstones | Check actual portrait insert profile against gemstone pavilion/setting profiles. | Plan projection only; actual profiles unavailable. | Actual stone and setting profiles plus insert section. |
| INT-03 | Orientation | Verify front/reverse physical keying and orientation. | Current reflection provisional. | Keyed assembly datum or authoritative physical assembly reference. |
| INT-04 | Depth | Keep the 6.67 mm nominal 80 mm core-body depth as a system constraint; do not allocate it until stack-up is known. | Fixed envelope; allocation OPEN. | Coordinated axial section and structural review. |
| INT-05 | Digital master | Maintain 120 mm / 10.00 mm track separately; do not scale minimum physical sections mechanically. | Fixed control. | Separate digital/physical configuration control. |

## 3. Process and interface questions for specialist consultation

The following questions should be answered by a qualified enamelist/jeweler before detailed CAD:

1. Which enamel processes can reproduce the required portrait detail and tonal/color range at the eventual insert scale?
2. Which substrate and precious-metal alloys are compatible with the selected process?
3. What are the process-specific minimum practical dimensions, thickness ranges, edge conditions, and tolerances?
4. What firing temperatures, thermal cycles, and assembly-order constraints apply?
5. Which joining and finishing operations must occur before enameling, and which can safely occur afterward?
6. How should the perimeter be supported and protected against edge chipping or impact?
7. Can the insert be repaired or replaced without damaging adjacent metalwork or the portrait?
8. What proof samples or test coupons are recommended before committing the medallion architecture?

No answers are assumed in this schedule.

## 4. Engineering evidence gates

**Gate 1 — Process feasibility:** enamelist/jeweler identifies a feasible process family, substrate options, thermal sequence, and process limitations.

**Gate 2 — Insert definition:** artwork scale, manufactured contour, thickness stack-up, and edge profile are dimensioned from the selected process.

**Gate 3 — Mechanical interface:** seat, support, retention, service strategy, and tolerances are developed around the actual insert section.

**Gate 4 — Integrated coordination:** actual insert and gemstone profiles are placed in a common verified coordinate system; axial sections are checked against the 6.67 mm core-depth envelope and structural topology.

**Gate 5 — Proof and approval:** a representative process/sample and full-scale visual proof are reviewed; only then may a fabrication specification be considered.

Passing a gate requires evidence; a verbal assumption or illustrative rendering is insufficient.

## 5. Inputs explicitly not available or not approved

- Specific enamel process/type.
- Substrate and alloy.
- Manufactured insert contour and finished dimensions.
- Enamel and backing thicknesses.
- Edge profile and allowances.
- Firing/assembly sequence.
- Seat, attachment, retention, and service method.
- Portrait placement A or B.
- Verified physical front/reverse keying.
- Actual gemstone pavilion and setting profiles.
- Axial datum and final section allocation.

## 6. Current disposition

Approved: enamel portrait insert direction, integrated into a precious-metal setting.

Open: all process, material, dimensional, mechanical, finish, placement, and integration choices listed above.

Unchanged: Refinement 03 authority; native-alpha artwork contour; two portrait candidates; provisional front/reverse transform; Ø80 mm / 6.67 mm physical envelope; Ø120 mm / 10.00 mm digital master; no fabrication approval.

No CAD geometry is changed or released by this schedule.

## 7. Next executable action

Prepare a concise specialist consultation brief using the questions in Section 3 and the input list in Section 5. The brief should request feasibility and constraints, not prescribe a process or ask the specialist to reverse-engineer the entire medallion.
