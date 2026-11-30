# Luna Stone Natal Medallion — Enamel Insert Interface Architecture Study v0.1

**Date:** 2026-11-30  
**Basis:** Initial enamel engineering investigation v0.1 and verified portrait source/alpha boundary.  
**Status:** Dimension-neutral interface concept; not a CAD model, manufacturing drawing, or fabrication approval.

## 1. Design problem

The portrait is to be realized as painted vitreous enamel on a metal support. The enamel is a brittle glass layer bonded to a metal substrate. The project also requires a precious-metal structural framework that protects and retains the portrait component.

The interface must therefore avoid treating the enamel as a structural member or using its exposed face/edge as the retention contact.

A second boundary distinction is essential:

- **Artwork boundary:** the native-alpha contour of the selected portrait.
- **Enamel boundary:** the eventual boundary of the fired image-bearing glass layer.
- **Support boundary:** the manufactured outside contour of the metal plate carrying the enamel.
- **Retention boundary:** the contact region by which the medallion framework supports and retains the metal plate.

These four boundaries must not be assumed to coincide.

## 2. Leading functional architecture

The leading concept is a separately enamelled metal insert received in a precious-metal carrier/backing structure.

### Component A — Enamelled portrait plate
- Metal support selected to match the enamel's thermal expansion, chemistry, and firing range.
- Portrait enamel on the viewing face.
- Counter-enamel on the reverse, with formulation and thickness balance established by process trials.
- A peripheral metal land outside the visible enamel image, if feasible, to provide a non-brittle region for support and retention.
- Finished edge and contour established only after test coupons and the full-scale demonstrator.

### Component B — Receiving structure
- A support shoulder or seat carries the metal plate from beneath.
- A perimeter wall or bezel shields the insert edge from lateral impact.
- A retaining lip, ring, or other mechanical feature engages the metal support/peripheral land rather than the enamel face.
- Backing and perimeter components connect to the medallion's structural framework independently of the enamel.

## 3. Critical new design principle: separate image edge from retention edge

The native-alpha portrait currently occupies the full 1024 px canvas width through a 68-row central band. At the provisional 35.56 mm width, that region would reach the full nominal image boundary.

If the enamel is fired all the way to the metal plate's outside edge, a retaining lip that overlaps the front face risks contacting or chipping the enamel. Therefore, the preferred architecture should investigate a metal support perimeter that extends beyond the enamel image boundary, creating a bare-metal retention land.

This may require the visible image area to be slightly smaller than the manufactured support plate. The amount of margin must be determined from the actual enamel process, edge finishing method, and retention geometry. No margin width is assigned here.

If a process cannot accommodate an exposed metal land, alternative support-edge capture geometries may be studied, but no design should rely on compressive contact against a fragile enamel edge.

## 4. Dimension-neutral section logic

From viewing side to reverse side, the conceptual stack is:

1. Fired portrait enamel image.
2. Metal support plate.
3. Counter-enamel layer on the reverse.
4. Rear clearance/space as required by the selected seat and support architecture.
5. Carrier/backing structure.

At the perimeter:
- the support plate rests on a defined shoulder;
- a protective bezel wall rises around the insert;
- a retaining feature captures the metal support land;
- the enamel image remains clear of the retaining contact;
- contact is distributed and does not create isolated point loads or bend the plate.

No layer thickness, shoulder width, bezel height, retaining overlap, clearance, or seat depth is assigned.

## 5. Manufacturing and assembly sequence hypothesis

1. Establish image area, support outline, and metal/enamel material system.
2. Manufacture the bare support blank.
3. Prepare and clean the substrate.
4. Apply counter-enamel and establish the balanced firing schedule.
5. Build the portrait through its planned sequence of enamel applications and firings.
6. Finish, level, polish, and inspect the completed insert.
7. Manufacture and finish the precious-metal receiving structure, completing high-temperature joining before insert installation.
8. Inspect and fit the finished insert.
9. Install the insert mechanically using a retention feature that contacts only the support plate/retention land.
10. Verify edge protection, retention, absence of enamel-face loading, and service access.

The final assembly must not depend on reheating the enamelled insert or exposing it to uncontrolled local thermal operations.

## 6. Requirements for subsequent design work

- Actual full-resolution artwork and verified alpha contour must be used.
- The visible enamel image area must be distinguished from the support plate perimeter.
- Support metal and enamel must be selected as a compatible material system.
- Counter-enamel balance and support distortion must be tested.
- The insert must be supported without bending or point-loading.
- The retaining feature must engage metal, not glass.
- The perimeter must protect the enamel edge without obscuring required portrait/crown content.
- The insert must be installable after high-temperature framework fabrication.
- Replaceability should be evaluated, but cannot be claimed until a retention concept is developed and tested.
- Actual gemstone pavilions and setting profiles must be used for the integrated axial section.
- The provisional 35.56 × 53.34 mm overlay is not an approved physical image or insert size.
- Both portrait placements A/B remain open.
- The 80 mm and 120 mm tracks remain independent in their minimum physical sections.

## 7. Rejected assumptions

Do not assume:
- the alpha contour is a finished metal outline;
- the enamel can be applied to the already-assembled medallion;
- any precious-metal alloy will accept any enamel formulation;
- counter-enamel eliminates all residual stress;
- a bezel can safely press on the enamel edge;
- adhesive retention is suitable;
- the 6.67 mm body depth is available to allocate to the insert;
- the 120 mm digital master can be proportionally scaled to derive minimum physical support or retention sections.

## 8. Next executable action

Develop a candidate support/enamel material-system comparison with enamel-specific thermal-expansion and firing data. In parallel, use this architecture to prepare a dimension-neutral section diagram with separate artwork, enamel, support, counter-enamel, seat, protective wall, and retaining-land zones. Keep all dimensions and material choices open until a viable testable system is identified.
