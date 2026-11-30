# NATAL ASTROLOGICAL JEWELRY PRODUCTION ENGINE
## Engineering Blueprint and Development Record

**Document version:** 0.1  
**Established:** 2026-11-28  
**Status:** Architecture defined; implementation not yet built or validated  
**Parent standard:** [NATAL_ASTROLOGICAL_JEWELRY_PROTOCOL_v1.0.md](NATAL_ASTROLOGICAL_JEWELRY_PROTOCOL_v1.0.md)  
**Reference implementation:** Luna Medallion Geometric Master v2.4  
**First independent test case:** Rick York natal chart

---

## 1. Why this is a separate engineering deliverable

The Luna Stone Natal Medallion work has established a substantial body of design decisions, geometric rules, construction procedures, failure analysis, and quality-control requirements. The effort has been estimated collaboratively at approximately **160 human–AI hours (80 hours each, as an estimate)**.

That investment should produce more than one finished medallion. Its enduring deliverable is a repeatable production method capable of generating individually accurate Natal Astrological Jewelry from independently validated natal-chart data.

The existing protocol preserves procedures and governing standards. It is not yet an executable algorithm or software engine. This document records the next engineering objective: convert the preserved protocol into a deterministic, testable production system.

**The repeatable production method is the principal deliverable. Individual medallions are its outputs.**

## 2. Foundational principles

### 2.1 Geometry and identity

**THE GEOMETRY IS NOT AN INGREDIENT IN THE DESIGN. THE GEOMETRY IS THE DESIGN.**

**THE GEOMETRY IS UNIVERSAL. THE IDENTITY IS INDIVIDUAL. THE CRAFTSMANSHIP MAKES IT PERSONAL.**

The production method is reusable; each person's chart geometry and resulting jewelry layout are individually calculated.

### 2.2 Authority separation

Three domains must remain distinct:

1. **Natal chart — source of truth.** Verified astronomical/chart data define planetary positions, zodiac sectors, house cusps, angles, and aspects.
2. **Jewelry architecture — engineering solution.** The construction maps the verified chart into a physically plausible medallion without falsifying its geometry.
3. **Craftsmanship — artistic expression.** Gemstones, precious metals, settings, enamel, finish, lighting, and presentation make the object personal and beautiful without changing the validated construction.

### 2.3 Immutable and adaptable layers

- Astronomical/natal coordinates are immutable after source validation and data lock.
- Jewelry/layout coordinates, setting footprints, dimensions, clearances, and routing are engineered to fit the physical object.
- A physical accommodation must never be misrepresented as a change in natal position.
- Every accommodation must be traceable to its source chart object and recorded in the revision history.

### 2.4 Determinism before decoration

The chart and jewelry construction must be generated and validated through deterministic methods. Generative image systems are not authorities for chart geometry, aspect topology, planet count, glyph correctness, or manufacturing dimensions.

**No image-generation credits are required to develop the chart engine, calculate geometry, construct vectors, or run validation tests.** Luxury presentation is a later, subordinate stage.

## 3. Proposed system architecture

The Production Engine is to be developed as four integrated components, supported by shared data contracts and a traceable build pipeline.

### Component A — Chart Engine

Responsibilities:
- Ingest authenticated birth/chart source data.
- Store provenance, birth data, zodiac system, house system, location, and time-zone assumptions.
- Represent planetary longitudes and chart angles at adequate precision.
- Store all twelve house cusps.
- Derive zodiac-sector placement, house assignment, angular separations, and the selected aspect inventory.
- Preserve source values and distinguish source observations from calculated/derived values.
- Emit a locked, machine-readable natal-chart specification.

### Component B — Jewelry Engine

Responsibilities:
- Load the approved geometric architecture as a versioned template.
- Transform chart longitudes into medallion coordinates using the validated orientation and scale.
- Construct zodiac sectors and actual house-cusp divisions as separate geometric systems.
- Place each planetary body once.
- Map gemstones and glyphs to their planet records.
- Construct aspect connections from the verified aspect inventory.
- Calculate gemstone and bezel footprints.
- Detect collisions, insufficient clearances, ring-boundary conflicts, glyph conflicts, and aspect-routing conflicts.
- Resolve conflicts using the general close-placement/conjunction accommodation procedure.
- Preserve separate natal-coordinate and jewelry-layout coordinate layers.
- Generate editable vector construction and a machine-readable layout report.

### Component C — Validation Engine

Responsibilities:
- Apply explicit pass/fail tests to chart data, geometry, jewelry layout, materials, and release artifacts.
- Independently recompute or cross-check critical derived values where feasible.
- Detect missing, duplicated, mislabelled, or misplaced chart elements.
- Verify all aspect endpoints and gemstone/glyph mappings.
- Verify physical clearances and layout accommodations.
- Compare generated construction against approved standards and regression fixtures.
- Produce a validation report that records test, result, evidence, and unresolved issue.

### Component D — Presentation Engine

Responsibilities:
- Apply controlled gemstone appearance, metal response, enamel, facets, luster, reflections, lighting, and dimensional treatment to the validated construction.
- Preserve the underlying vector geometry and object identities.
- Generate presentation views from a named, immutable construction revision.
- Ensure that presentation assets can be traced to the exact source construction.
- Never silently redraw, reposition, omit, duplicate, or reinterpret chart elements.

The Presentation Engine is downstream of geometric validation. It cannot repair or override a failed chart or jewelry construction.

## 4. Controlled production pipeline

The intended end-to-end pipeline is:

1. **CHART ACQUISITION** — obtain and authenticate the original natal chart and birth information.
2. **DATA EXTRACTION** — capture planetary longitudes, zodiac positions, Placidus cusps, ASC, MC, and required chart features.
3. **GEOMETRIC NORMALIZATION** — convert validated chart data into a precise, machine-readable coordinate model.
4. **ASTROLOGICAL VALIDATION** — independently verify positions, signs, houses, axes, cusps, and the selected aspect inventory.
5. **JEWELRY ARCHITECTURE** — map the chart onto the approved medallion architecture without altering chart geometry.
6. **CONFLICT DETECTION** — identify close placements, setting collisions, inadequate clearances, ring-boundary conflicts, glyph conflicts, and aspect-line conflicts.
7. **GEOMETRIC ACCOMMODATION** — resolve physical conflicts through calculated, documented layout changes while preserving immutable chart coordinates.
8. **MATERIAL ASSIGNMENT** — assign gemstones, metals, bezels, glyph treatments, and finishes.
9. **CONSTRUCTION** — generate editable vector geometry and the associated machine-readable jewelry specification.
10. **QUALITY ASSURANCE** — run independent astrological, geometric, jewelry-layout, structural, and visual checks.
11. **PRESENTATION** — apply luxury material and lighting treatment to the validated construction.
12. **PRODUCTION RELEASE** — issue the verified construction package, manufacturing specifications, validation report, revision history, and open issues.

No stage may silently bypass a failed upstream gate.

## 5. Data model requirements

The eventual implementation must define explicit, versioned data contracts. At minimum, the model must distinguish:

### 5.1 Chart source record
- Subject/project identifier.
- Birth date, recorded local birth time, place, and relevant time-zone/DST assumptions.
- Chart source/provider and source artifact identifier.
- Zodiac convention and house system.
- Source retrieval date and provenance.
- Validation state and reviewer/verification record.

### 5.2 Chart body record
For each planet and chart angle as applicable:
- Stable object identifier.
- Object type (planet, ASC, MC, or other supported point).
- Exact source longitude and precision.
- Derived zodiac sign and within-sign position.
- Derived house assignment, where applicable.
- Source citation/provenance.
- Validation status.

### 5.3 House-cusp record
- House number.
- Exact cusp longitude.
- Source provenance.
- Derived geometric angle.
- Validation status.

### 5.4 Aspect record
- Stable aspect identifier.
- Two endpoint object identifiers.
- Aspect type.
- Exact angular separation.
- Orb and rule used to include the aspect.
- Source or calculation provenance.
- Validation state.

The aspect inventory must be explicitly defined by the selected astrological rules. The engine must not silently assume that a prior session's aspect count is universal or authoritative.

### 5.5 Jewelry object record
- Planet/object identifier to which the jewelry object belongs.
- Gemstone/material assignment.
- Glyph identifier.
- Natal/chart coordinate.
- Jewelry/layout coordinate.
- Gemstone and bezel dimensions.
- Footprint and required clearance.
- Setting type and ring assignment.
- Accommodation offset and reason, if any.
- Revision provenance.

### 5.6 Build/release record
- Chart-data version.
- Architecture/template version.
- Engine version.
- Construction revision.
- Material specification version.
- Validation suite version and results.
- Presentation render version.
- Manufacturing drawing version, if applicable.
- Known limitations and release status.

## 6. Geometry and collision-engine requirements

The engine must not rely on visual guesswork or center-point spacing alone.

It must:
1. Transform angular positions using the approved master’s verified orientation, origin, scale, and radial architecture.
2. Preserve zodiac sectors as equal 30-degree divisions.
3. Preserve Placidus house cusps as the actual unequal divisions supplied by the chart.
4. Represent planetary chart positions independently from the physical centers of accommodated settings.
5. Model each stone, bezel, glyph region, and relevant aspect route as a geometric footprint or constraint.
6. Calculate neighboring clearances and detect intersections.
7. Detect collisions with ring boundaries, labels, glyphs, and other chart information.
8. Evaluate candidate accommodations in a controlled order: dimensional reduction, adjacent paired placement, documented radial staggering or other permitted layout adjustment, and architecture review if no valid solution exists.
9. Re-route affected aspect connections to the correct physical setting boundaries without changing their chart-defined endpoints.
10. Reject a layout if required legibility, clearance, or structural plausibility cannot be achieved within approved constraints.

The close-placement/conjunction procedure in Section 14 of the parent protocol is the current procedural authority. Its logic must be translated into explicit calculations and tests before it can be called executable.

## 7. Validation and acceptance model

Validation must be layered. A pass at one layer does not imply a pass at another.

### Gate 1 — Source and chart-data validation
- Source chart is identified and accessible.
- Birth/chart assumptions are explicit.
- Ten planetary positions are captured and independently checked.
- ASC and MC are checked.
- Twelve house cusps are captured and checked.
- Sign and house derivations are consistent with the selected chart convention.
- Aspect inventory and inclusion rules are explicit.
- No unresolved source ambiguity is hidden.

### Gate 2 — Geometric validation
- Zodiac sectors are twelve unique, correctly ordered 30-degree sectors.
- House divisions match actual cusp longitudes.
- Planet and angle positions map correctly through the approved coordinate transform.
- Chart orientation and ASC/MC integration match the source and approved architecture.
- All aspect edges match the locked aspect inventory.
- No object is duplicated, omitted, or silently displaced.

### Gate 3 — Jewelry-layout validation
- Each planet has one and only one gemstone representation.
- Gemstone and glyph assignments are correct.
- Each glyph is legible and associated with the correct stone.
- Setting footprints and clearances pass specified constraints.
- Close-placement accommodations are documented and traceable.
- Aspect paths terminate at their correct objects.
- Ring boundaries, labels, and neighboring settings remain clear.
- Any failure is reported rather than concealed by visual decoration.

### Gate 4 — Presentation validation
- Presentation render is generated from the named validated construction revision.
- No chart geometry or object identity changes during material treatment.
- SVG/vector master and raster proof correspond to the same revision.
- Full-resolution inspection is completed.
- Presentation defects are logged and corrected in the editable construction or controlled rendering pipeline.

### Gate 5 — Manufacturing release
- Dimensioned drawings and tolerances exist.
- Stone sizes, shapes, and setting requirements are specified.
- Metal alloy, thickness, joining, finishing, and enamel specifications are stated.
- Bail, attachment, assembly, and structural details are documented.
- A qualified jeweler/manufacturer can assess the package without guessing missing critical dimensions.
- Production status is not claimed until these requirements are satisfied.

## 8. Regression and reference implementation

**Luna Medallion Geometric Master v2.4** is the governing geometric reference for the Luna prototype and the baseline for regression testing.

It is not a universal chart template. It is the reference implementation of the approved jewelry architecture and its geometry.

Before it can serve as a formal regression fixture, the exact v2.4 source artifact, revision identity, and checksum must be retrieved and verified. The original must remain immutable. All test and production work must use versioned copies.

Regression tests should cover:
- Known chart-to-coordinate transformations.
- Zodiac and house-cusp construction.
- ASC/MC integration.
- Planet uniqueness and glyph mapping.
- Aspect inventory and endpoint routing.
- Known close-placement cases.
- Bezel and ring-boundary clearance.
- Preservation of geometry through rendering.
- Reproducible output from identical inputs and engine versions.

Luna's Mercury–Venus and Saturn–Neptune conjunctions are test cases for the general accommodation procedure, not universal dimensions or offsets.

## 9. First independent production trial — Rick York

Rick York has volunteered as the next subject and first independent test case after the Luna reference medallion.

Recorded birth information available to the project:
- **Date:** 21 August 1953.
- **Time:** 3:48 PM local recorded birth time.
- **Place:** Omaha, Nebraska, USA.

These details are a starting input record, not a verified natal chart. Before chart calculation or construction, confirm the applicable historical time-zone/daylight-saving conversion and chart settings, acquire a trustworthy chart source, and independently validate all planetary positions, angles, and Placidus cusps.

The Rick test must not inherit Luna's planetary positions, aspect geometry, gemstone placements, conjunctions, or chart-specific dimensions.

The trial is intended to test whether the pipeline can accept a different natal chart and produce a valid, individually distinctive construction without repeating the discovery work required for the Luna prototype.

### Trial success criteria
- Rick's chart data are independently acquired and validated.
- The engine uses the same approved architecture while calculating Rick's own chart geometry.
- All chart-specific objects, aspects, and physical conflicts are derived anew.
- All accommodations are calculated and documented for Rick's actual layout.
- The construction passes the defined validation gates.
- The resulting work exposes gaps in the method without silently patching them.
- Lessons are incorporated into the reusable engine and protocol through versioned changes.

## 10. Implementation plan

The engine is not yet implemented. Development should proceed incrementally, with testable deliverables at each stage.

### Stage 0 — Preserve and audit existing work
- Confirm protocol and all referenced source assets.
- Retrieve and verify Luna v2.4 and the current approved editable construction.
- Inventory prior construction decisions, defects, and unresolved discrepancies.
- Establish a traceable project directory and version policy.

### Stage 1 — Formalize chart data
- Define the chart-data schema.
- Define source provenance and precision requirements.
- Define chart conventions and aspect rules explicitly.
- Build a validation fixture for the Luna chart using independently checked source values.

### Stage 2 — Implement coordinate geometry
- Formalize the chart-to-medallion coordinate transform.
- Implement zodiac, house-cusp, planet, ASC, and MC placement.
- Test known coordinates and orientation.
- Generate a geometry-only vector output.

### Stage 3 — Implement jewelry layout and collision handling
- Define gemstone, bezel, glyph, and clearance models.
- Implement collision detection.
- Implement accommodation candidate evaluation and logging.
- Implement aspect-line routing to physical settings.
- Test Luna's two conjunction cases and additional synthetic close-placement cases.

### Stage 4 — Implement validation and regression tests
- Turn protocol checklists into executable assertions wherever possible.
- Generate machine-readable and human-readable test reports.
- Establish pass/fail thresholds and tolerance policy.
- Confirm repeatability for identical input data and software versions.

### Stage 5 — Run Rick's independent test
- Acquire and validate Rick's chart.
- Run the pipeline without copying Luna-specific chart values or layout offsets.
- Record all defects, exceptions, manual interventions, and method changes.
- Revise the engine and tests based on evidence.

### Stage 6 — Presentation and manufacturing package
- Apply luxury material treatment to validated geometry.
- Produce dimensioned manufacturing drawings and material specifications.
- Obtain jeweler/manufacturer review before any production claim.

## 11. Status vocabulary

Use these terms precisely:
- **Recorded:** information preserved in a project record.
- **Source-verified:** checked against an identified authoritative source.
- **Calculated:** derived by a stated, reproducible method.
- **Geometrically verified:** coordinate construction passed its geometric tests.
- **Jewelry-layout verified:** settings, clearances, glyphs, and routing passed layout tests.
- **Presentation-ready:** luxury rendering inspected and matched to the validated construction.
- **Production-ready:** manufacturing package is sufficiently specified and reviewed for production.

A procedure written in a document is not an implemented algorithm. A proposed architecture is not a working engine. A visually convincing render is not proof of geometric correctness.

## 12. Project accounting and governing objective

The collaborative effort invested in the Luna Natal Jewelry project has been estimated at approximately **160 human–AI hours (80 hours each)**. This is a working estimate, not a time-sheet audit.

The objective is to make that investment compound in value. The second medallion should test and improve a reusable method, not require the team to rediscover the first medallion's engineering lessons.

**One validated method. Individually unique natal jewelry.**

The long-term test is whether the third, fourth, and subsequent commissions can be generated from validated chart data through a controlled, traceable pipeline, with no repeated rediscovery of foundational construction rules.

---

## 13. Open work and explicit limitations

At the time this blueprint was recorded:
- The existing protocol is a detailed procedural standard, not a fully executable algorithm.
- The four-component engine architecture is proposed, not implemented.
- A formal machine-readable chart schema has not yet been adopted.
- Deterministic coordinate-transform code has not yet been specified or tested.
- Collision detection and clearance calculations have not yet been implemented.
- Automated validation assertions and regression fixtures have not yet been built.
- The exact Luna v2.4 master artifact and checksum still require current-session retrieval and confirmation before formal fixture creation.
- Rick's birth information is recorded, but his complete natal chart has not yet been independently acquired and validated.
- No image-generation credits are required for the engineering stages; image generation is not a prerequisite for progress.
- Manufacturing readiness requires additional dimensions, tolerances, materials, and jeweler review.

These limitations are intentionally explicit. They prevent a documented intention from being mistaken for a completed capability.

**Current next executable step:** audit and retrieve the exact Luna v2.4 geometric master and its approved editable construction, then define the machine-readable chart-data schema against that verified reference.

## 14. The Natal Jewelry Accuracy Principle

**Birth data are inputs, not proof of chart accuracy.** The system must not infer certainty merely because a date, time, and birthplace have been supplied. Birth-data intake initiates verification; it does not certify the chart.

Before construction, the system must establish and preserve:

1. **Birth-data provenance** — the source of each date, time, and birthplace field; whether it is documented, recalled, rounded, estimated, or unknown; and the source artifact or record supporting it.
2. **Time accuracy** — whether the recorded birth time is exact, rounded, estimated, or uncertain; its stated precision; and any known uncertainty interval. An approximate time must never silently become an exact time.
3. **Historical time-zone verification** — the applicable historical time-zone identifier and rules for the birthplace and birth date, the UTC offset in force, and any daylight-saving or other civil-time adjustments. Preserve the conversion method and evidence.
4. **Chart conventions** — zodiac convention, house system, coordinate conventions, ephemeris or calculation source and version, and all calculation settings. Placidus is the project default unless another house system is explicitly selected and recorded.
5. **Independent chart verification** — independently cross-check planetary positions, Ascendant, Midheaven, and all twelve house cusps against a reliable independent calculation or source. Record the source, method, precision, discrepancies, and validation result.
6. **Uncertainty disclosure and impact analysis** — identify unresolved uncertainty and determine which downstream outputs it can affect. Birth-time uncertainty may materially affect the Ascendant, Midheaven, house cusps, house assignments, aspect relationships involving angles, and the resulting jewelry geometry. Do not conceal these effects behind a polished presentation.

### Required system behavior

**NO UNVERIFIED INPUT MAY SILENTLY BECOME VERIFIED OUTPUT.**

Every source value, assumption, time-zone conversion, calculation, and derived value must carry provenance and an explicit validation state. The system must preserve uncertainty, report its downstream impact, and block or qualify affected validation gates. It must not manufacture precision, silently substitute assumptions, or present uncertain chart features as certain.

Where uncertainty can be bounded computationally, the system should calculate and report the range of possible affected chart values and identify which jewelry features remain stable and which are conditional. Where it cannot be bounded reliably, the system must say so and withhold the affected accuracy claim.

### Accuracy certification and release condition

**NO MEDALLION MAY BE CERTIFIED AS GEOMETRICALLY ACCURATE UNTIL ITS SOURCE DATA, CALCULATIONS, AND CONSTRUCTION HAVE PASSED THEIR RESPECTIVE VALIDATION GATES.**

The project will not promise perfection until the Production Engine has passed independent test cases, including the Luna reference case and Rick's independent test case. Passing those cases is necessary evidence, not proof of infallibility. All accuracy claims must remain bounded by the tested inputs, conventions, calculation methods, tolerances, and construction revision.

The intended user experience remains simple: one set of birth data enters one repeatable process. That simplicity must not conceal the verification work required to establish whether the data and resulting chart are reliable.
