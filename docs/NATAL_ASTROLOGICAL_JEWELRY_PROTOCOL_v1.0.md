# NATAL ASTROLOGICAL JEWELRY
## Canonical Design, Construction, and Quality-Control Protocol
**Protocol version:** 1.0  
**Established:** 2026-11-28  
**Project origin:** Luna Stone Natal Medallion  
**Status:** Working production standard; chart-specific source assets remain controlling.

---

## 1. Purpose and governing principle

This document preserves the reusable method developed during the Luna Stone Natal Medallion project. It is intended to support a repeatable collection of bespoke Natal Astrological Jewelry.

**THE GEOMETRY IS NOT AN INGREDIENT IN THE DESIGN. THE GEOMETRY IS THE DESIGN.**

**One verified geometry. Many individual identities.**

The chart is the source data. The construction system translates that data into a controlled geometric object. Gemstones, precious metals, enamel, settings, and finishing express the object as fine jewelry without altering the chart.

The governing production principle is:

> **The jeweler accommodates the planets. The planets do not move to accommodate the jeweler.**

The Source Formula / Zeroid analogy is a useful conceptual shorthand for repeatable generation: one validated construction method can produce many individually specified pieces. It does not imply that different natal charts share the same geometry.

## 2. Authority hierarchy — never reverse it

When sources or outputs disagree, use this hierarchy:

1. **Original natal chart source** — the actual chart image and its underlying verified chart data control astronomical placement, zodiac, houses, and angles.
2. **Approved geometric master** — Luna Medallion Geometric Master v2.4 is the authorized geometric standard for the Luna Stone prototype. Preserve it unchanged as the reference master.
3. **Validated editable construction file** — the working SVG is the deterministic construction artifact. It must be checked against the chart source and v2.4.
4. **Approved jewelry architecture** — Concept 03 and the Saturn–Neptune Conjunction Refinement 01 record design decisions about single-planet presentation, aspectarian routing, and conjunction settings. They do not supersede natal coordinates.
5. **Gemstone craftsmanship reference** — “The Luna Astrological Medallion.png” is a visual reference for gemstone appearance, gold glyph treatment, settings, brilliance, and finish only. **Do not borrow its chart layout.**
6. **Decorative presentation renders** — these are subordinate illustrations. They never become geometry authorities.

Known source assets recorded in the project:
- Original natal chart: `luna_stone.Natal Chart.png` (Astro-Dienst, Placidus).
- Approved geometric standard: `Luna_Medallion_Geometric_Master_v2.svg` and matching `.png` were recorded in the Library; the user subsequently authorized v2.4 as the governing standard. Confirm the exact v2.4 Library filename/version before editing.
- Gemstone craft reference: `The Luna Astrological Medallion.png`.
- The original geometric master must remain immutable. Work on a versioned copy.

Do not claim an asset was opened, verified, or edited unless it was actually accessed in the current work session.

## 3. Natal data — Luna Stone prototype

The following values were transcribed in the project from the original Astro-Dienst Placidus chart and are retained here as the working chart-data record. Before production release, independently compare every value against the original chart image or a trusted chart export.

| Body / angle | Position | Placidus house | Gemstone / material |
|---|---|---:|---|
| Sun | 9°58′37″ Libra | 5 | Ruby |
| Moon | 4°54′08″ Cancer | 2 | Pearl |
| Mercury | 3°30′32″ Scorpio | 6 | Emerald |
| Venus | 8°29′27″ Scorpio | 6 | Diamond |
| Mars | 2°57′03″ Leo | 3 | Red coral |
| Jupiter | 19°58′39″ Leo | 4 | Yellow sapphire |
| Saturn | 11°24′28″ Aries | 11 | Blue sapphire |
| Uranus | 5°29′16″ Gemini | 12 | Black mother-of-pearl |
| Neptune | 2°48′08″ Aries | 11 | Black mother-of-pearl |
| Pluto | 3°06′30″ Aquarius | 9 | Black mother-of-pearl |
| Ascendant | 10°09′ Gemini | — | Chart angle; not a planet |
| Midheaven | 9°52′ Aquarius | — | Chart angle; not a planet |

The chart's exact Placidus cusp table must be transcribed from the original source for each production build. Do not infer or equalize house cusps. The zodiac divisions are equal 30-degree sectors; Placidus house divisions are unequal and independent.

### Important chart distinctions

- Mercury and Venus are both in Scorpio, House 6, and form a conjunction.
- Saturn and Neptune are both in Aries, House 11, and form a conjunction.
- The Ascendant is approximately 10° Gemini; the recorded chart value is 10°09′ Gemini.
- The Midheaven is recorded as 9°52′ Aquarius.
- Do not confuse zodiac sign, house number, or ring location.
- Do not use a simplified or rounded position where the source provides degrees, minutes, and seconds.

## 4. Standard medallion architecture

The established design is a controlled multi-ring chart construction, not a generic horoscope ornament.

Required systems:
1. **Zodiac ring:** twelve unique signs, in correct zodiac order, each occupying one equal 30-degree sector.
2. **Placidus house ring:** twelve unequal house divisions placed at their actual cusps. House numbering must be unique and correctly associated with each sector.
3. **Planetary gemstone ring:** ten planets, each represented once, placed according to exact natal longitude and chart orientation.
4. **Central aspectarian:** the aspect relationship network, without a second set of planetary symbols or duplicate planetary stones.
5. **Chart angles:** ASC and MC are explicitly identified and accurately placed; their aspect relationships remain represented.

The exact radial ordering and dimensions are governed by the approved v2.4 master. Any change to ring radii, typography, or ornament must preserve the underlying angular geometry and house-cusp geometry.

### Single-planet rule

Each planet appears exactly once as a planetary body: one gemstone, one correctly engraved glyph, one natal longitude. Do not duplicate planets in the central aspectarian.

The central aspectarian expresses relationships. It is not a second planetary display.

### Aspect-line rule

- Construct aspect connections from the verified aspect list and chart data.
- Route each planetary aspect line to its corresponding gemstone setting.
- Terminate lines cleanly at the relevant bezel/setting boundary, not through the gemstone face.
- Keep ASC and MC as distinct chart-angle nodes; do not mislabel them as planets.
- Never invent a symmetrical web, starburst, or decorative aspect pattern.
- The count and endpoints must be computed from the verified aspect inventory. A previously discussed count of 27 connections is a design-session record, not a substitute for independently auditing the actual list.

## 5. Planetary gemstone and glyph standard

Every one of the ten planetary gemstones must carry its own correct planetary glyph engraved or inlaid in gold directly on the gemstone surface.

| Planet | Stone | Glyph |
|---|---|---|
| Sun | Ruby | ☉ |
| Moon | Pearl | ☽ |
| Mercury | Emerald | ☿ |
| Venus | Diamond | ♀ |
| Mars | Red coral | ♂ |
| Jupiter | Yellow sapphire | ♃ |
| Saturn | Blue sapphire | ♄ |
| Uranus | Black mother-of-pearl | ♅ |
| Neptune | Black mother-of-pearl | ♆ |
| Pluto | Black mother-of-pearl | ♇ |

Glyph requirements:
- Correct glyph, not a decorative approximation.
- Gold engraving, gold inlay, or technically credible gold-filled treatment.
- Legible at the intended viewing scale.
- Consistent design language across all ten planetary bodies.
- Glyph belongs on the gemstone itself, not merely on the bezel or nearby ring.
- Each glyph must be individually checked for correctness and orientation.

The three outer planets—Uranus, Neptune, and Pluto—each receive a separate black mother-of-pearl stone. They are not one shared stone and must never be duplicated.

The reference image supplies the desired gemstone craftsmanship: saturated color, depth, faceting/luster appropriate to each material, luminous highlights, substantial gold bezels, and an integrated gold-glyph treatment. It does not supply chart positions or layout.

## 6. Conjunction treatment and physical spacing

A conjunction is a meaningful chart relationship and should be visually legible as a paired feature without merging the planets into one object.

### Mercury–Venus conjunction
- Mercury: emerald with gold Mercury glyph.
- Venus: diamond with gold Venus glyph.
- Both are Scorpio, House 6.
- Place the two settings immediately adjacent as a visually coherent pair.
- Modestly reduce their setting sizes if required for physical clearance.
- Preserve their individual identity, correct glyph, and separate gemstone.
- Preserve exact natal longitudes in the chart data. Any slight visual offset used to prevent bezel collision must be documented as a **setting-layout accommodation**, never represented as a changed natal position.
- Keep the conjunction aspect connection accurate.

### Saturn–Neptune conjunction
- Saturn: blue sapphire with gold Saturn glyph.
- Neptune: black mother-of-pearl with gold Neptune glyph.
- Both are Aries, House 11.
- Use a compact adjacent pair, with both settings fully contained within the intended planetary band.
- Reduce both settings as needed to achieve physical clearance.
- Do not allow either bezel to straddle the boundary between the planetary ring and house ring.
- Preserve natal longitudes; any physical offset is a documented setting accommodation.
- Reroute all affected aspect lines to the actual revised bezel boundaries.

The same general rule applies to any future close planetary placements: solve physical setting clearance through controlled setting dimensions and documented layout accommodations, not by falsifying chart coordinates.


### General Conjunction and Close-Placement Accommodation Procedure

The Mercury–Venus and Saturn–Neptune conjunctions in the Luna Stone chart are chart-specific instances. Their particular planetary pairs, positions, and resulting layouts are not universal templates. The engineering method used to prevent physical overlap while preserving chart geometry is a reusable production procedure applicable to any natal chart.

This procedure applies whenever two or more planetary settings, glyphs, aspect routes, labels, or other physical elements are sufficiently close that the intended jewelry architecture may produce a collision, inadequate clearance, or loss of legibility. Do not assume that every conjunction requires the same treatment, or that every close placement is an astrological conjunction.

**Governing rule: Astronomical geometry is immutable; jewelry architecture is adaptable.**

1. **Detect**
   - Identify close planetary angular separations from the locked chart data.
   - Determine whether proposed gemstone, glyph, and bezel footprints physically overlap or violate required clearances.
   - Evaluate available circumferential and radial space.
   - Check potential conflicts with ring boundaries, labels, aspect routes, and neighboring settings.
2. **Calculate**
   - Establish candidate gemstone and bezel dimensions from the selected materials and manufacturing constraints.
   - Calculate minimum clearances using actual object footprints, not merely center-point spacing.
   - Identify all affected geometry, text, settings, and aspect routes.
   - Record the constraints and tolerances used.
3. **Accommodate**
   - Reduce gemstone or bezel dimensions where technically and aesthetically appropriate.
   - Arrange close settings as adjacent paired features where feasible, without merging distinct planetary identities.
   - Evaluate controlled radial staggering or other explicitly permitted layout adjustments when adjacency is insufficient.
   - Reassess available ring and aspectarian dimensions if necessary.
   - If no valid layout satisfies the constraints, reject the layout and escalate for architecture review rather than forcing a collision or distorting the chart.
4. **Preserve**
   - Never alter natal planetary longitudes to solve a jewelry-engineering problem.
   - Never misrepresent zodiac or house placement, chart angles, or aspect relationships.
   - Never omit or falsify an aspect connection to make the layout easier.
   - Preserve the distinction between chart coordinates and any physical setting-layout accommodation.
   - Document every accommodation, its reason, its dimensions, and its effect on the physical layout.
5. **Verify**
   - Test setting-to-setting, setting-to-ring, setting-to-label, and setting-to-route clearances.
   - Confirm each planet remains separately identifiable and correctly represented.
   - Confirm aspect lines terminate at the correct physical setting boundaries.
   - Re-render from the revised editable construction and inspect it against the locked chart data and geometric master.
   - Record pass/fail results and unresolved issues. A visual impression alone is not a clearance calculation.

The Luna Mercury–Venus and Saturn–Neptune settings are reference cases for testing this general procedure. Their specific dimensions, pairings, offsets, or accommodations must not be hard-coded as universal rules. Each new chart requires its own collision analysis and documented solution.

The procedure is reusable; the spatial problem and its solution are chart- and design-dependent. The chart defines where the planets are. The jewelry engineer determines how to construct the settings around those positions without changing them.

## 7. Deterministic construction workflow

### Phase A — Source acquisition and data lock
1. Obtain the original natal chart image or trusted chart export.
2. Record birth data, zodiac system, house system, location, and time zone where applicable.
3. Transcribe all ten planetary longitudes, ASC, MC, and all twelve house cusps.
4. Independently cross-check the transcription.
5. Create a structured chart-data table with source provenance.
6. Lock the chart data before drawing.

No geometry work begins from memory, a decorative reference image, or rounded placements.

### Phase B — Geometric construction
1. Start from a copy of the approved geometric master.
2. Establish the chart orientation and angular mapping from the original chart.
3. Construct the twelve equal zodiac sectors.
4. Construct the twelve actual Placidus house divisions independently.
5. Place the ten planets at their exact ecliptic longitudes.
6. Place and label ASC and MC.
7. Construct the aspectarian from the verified aspect inventory.
8. Check that each sign appears once and only once.
9. Check that each planet appears once and only once.
10. Check house numbers, cusp labels, and axis labels for duplication, omission, and misplacement.

### Phase C — Jewelry architecture
1. Establish the planetary gemstone ring and central aspectarian.
2. Remove duplicate planets from the core.
3. Route aspect lines to the corresponding planetary gemstones.
4. Size each stone and bezel according to available space and desired visual hierarchy.
5. Resolve close conjunctions as adjacent paired settings.
6. Check all bezels against ring boundaries and neighboring settings.
7. Preserve chart angles and house geometry while adjusting radial dimensions.

### Phase D — Materials and craftsmanship
1. Apply the gemstone assignments.
2. Apply gold planetary glyphs to all ten stones.
3. Specify gold bezels and credible setting construction.
4. Apply the black enamel and gold architectural aesthetic.
5. Add gemstone facets, mother-of-pearl iridescence, diamond brilliance, metal reflections, and controlled decorative accents.
6. Add bail, perimeter, and structural jewelry elements.
7. Ensure decorative additions do not obscure chart information or alter chart geometry.

### Phase E — Rendering and inspection
1. Render directly from the approved editable vector construction.
2. Inspect the rendered output at full resolution.
3. Compare it side-by-side with the original natal chart and v2.4 master.
4. Run the complete validation checklist below.
5. Reject any rendering that changes chart data, omits required systems, duplicates signs or planets, or obscures required glyphs.
6. Only after passing inspection may the piece be described as a final presentation rendering.
7. A production drawing for a jeweler is a separate deliverable and must include dimensions, tolerances, stone measurements, setting details, metal specifications, and assembly information.

## 8. Mandatory quality-control gates

No phase passes by visual impression or by the designer's assertion. It passes only when checked.

### Astronomical and geometric audit
- [ ] Original natal chart source identified and accessible.
- [ ] Birth data and chart system recorded.
- [ ] All ten planetary longitudes independently verified.
- [ ] ASC and MC independently verified.
- [ ] All twelve Placidus cusps independently verified.
- [ ] Twelve zodiac signs present exactly once and in correct order.
- [ ] Zodiac divisions are equal 30-degree sectors.
- [ ] Placidus divisions remain unequal where the source requires.
- [ ] House labels 1–12 each appear exactly once.
- [ ] All planetary positions match their correct signs and houses.
- [ ] No planet has been moved to accommodate decoration.
- [ ] Aspect inventory and every line endpoint independently checked.
- [ ] No invented, missing, or duplicated aspect connections.

### Jewelry and material audit
- [ ] Exactly ten planetary gemstones.
- [ ] Each planet appears exactly once.
- [ ] Every gemstone has the correct material/color assignment.
- [ ] Every gemstone carries its correct gold planetary glyph.
- [ ] Glyphs are legible, correctly oriented, and on the gemstone surface.
- [ ] Uranus, Neptune, and Pluto each have separate black mother-of-pearl stones.
- [ ] Mercury–Venus conjunction is paired and individually identifiable.
- [ ] Saturn–Neptune conjunction is paired and individually identifiable.
- [ ] All bezels clear neighboring settings.
- [ ] No bezel straddles an unintended ring boundary.
- [ ] Aspect lines terminate at the correct setting boundaries.
- [ ] Gold, enamel, and decorative treatments do not obscure chart information.
- [ ] Bail and perimeter are structurally plausible.

### Release audit
- [ ] Editable SVG opens and renders correctly.
- [ ] Raster proof is generated from that exact SVG revision.
- [ ] SVG and raster proof correspond to the same version.
- [ ] Original geometric master remains unchanged.
- [ ] Revision notes record every intentional adjustment.
- [ ] All unresolved discrepancies are listed; none are concealed.
- [ ] Final status is assigned accurately: draft, geometrically verified, jewelry-layout verified, presentation-ready, or production-ready.

## 9. Image-generation policy

Generative image systems are not geometric construction authorities.

They may be used only as subordinate visual exploration tools when explicitly appropriate. They must never be relied upon to reproduce or determine:
- Planetary coordinates.
- Zodiac order or sector positions.
- House cusps or house numbering.
- ASC/MC positions.
- Aspect connections.
- Planet count or glyph correctness.
- Conjunction geometry.

A generated image that looks beautiful but changes any of these is rejected, regardless of aesthetic quality.

The preferred final presentation workflow is to apply controlled material, lighting, shading, and dimensional treatments to the validated vector construction. If a tool cannot preserve the geometry, do not use it for the final object.

**No speculative image generation to solve a deterministic geometry problem. No repeated image credits spent asking a probabilistic system to obey exact chart specifications.**

## 10. Designer's obligation — Rule One

The designer remains responsible for meticulous attention to detail through every phase.

The designer must:
1. Inspect the actual construction.
2. Verify chart data and geometry.
3. Evaluate proportions, clearances, settings, and structural plausibility.
4. Identify defects before presenting work.
5. Correct defects in the editable master.
6. Compare each revision against the approved standard.
7. Document changes and unresolved issues.
8. Never hand off judgment or verification to an unconscious generative system.
9. Never claim a result is verified, saved, or production-ready unless the evidence supports that claim.

A failed experiment is useful only when its lesson is preserved. Maintain a defect log so known failure modes are not repeated.

## 11. Versioning and artifact discipline

- Preserve v2.4 as the protected geometric authority.
- Work only in clearly named versioned copies.
- Never overwrite the original chart source or approved master.
- Keep editable SVG, chart-data record, validation report, and raster proof together.
- Each release must identify its source master, revision, date, and validation status.
- Distinguish a geometric master from a jewelry layout, a presentation render, and a manufacturing drawing.
- Never describe an SVG alone as a finished piece of jewelry; it is a construction artifact unless and until it has the required material and craftsmanship rendering.
- Never describe a presentation render as manufacturing-ready without the relevant technical drawings and tolerances.

## 12. Collection-level principle

The repeatable method is universal; each individual's chart data is unique.

**THE GEOMETRY IS UNIVERSAL. THE IDENTITY IS INDIVIDUAL. THE CRAFTSMANSHIP MAKES IT PERSONAL.**

Each new commission follows the same validated pipeline:
**verified natal data → geometric construction → aspect architecture → gemstone mapping → jewelry engineering → materials and finishing → inspection → production specification.**

The method is reusable. The chart is never generic.

---

## 13. Current Luna Stone project status and open verification items

Decisions preserved from the design sessions:
- v2.4 is the governing geometric standard for all Natal Astrological Jewelry.
- The original chart, not a generated jewelry image, controls geometry.
- The central aspectarian contains relationships only; planets are represented once in the planetary ring.
- Aspect lines route to the corresponding gemstones.
- All ten planets receive gemstones and gold glyphs.
- Uranus, Neptune, and Pluto use separate black mother-of-pearl stones.
- Mercury–Venus and Saturn–Neptune are treated as paired conjunction settings.
- Saturn and Neptune must remain fully within the planetary band.
- The gemstone reference image governs visual craftsmanship only.
- Black enamel and gold remain the architectural aesthetic.
- The final result must be a finished jewelry presentation, not merely an SVG.

Items that must be verified from source artifacts before claiming production readiness:
- Exact current v2.4 file path/name and immutable master checksum.
- Exact full Placidus cusp table.
- Exact aspect inventory and count.
- Exact radial dimensions, orientation, and scale from v2.4.
- Current approved working SVG after the Saturn–Neptune refinement.
- Full-resolution gemstone reference image and its precise setting/glyph treatment.
- Physical stone dimensions, bezel dimensions, tolerances, metal alloy, enamel process, bail dimensions, and manufacturing method.

Do not silently promote a remembered filename, assistant-generated preview, or unverified intermediate SVG to canonical status.

**The objective is not to produce another beautiful approximation. It is to produce a beautiful, chart-faithful, technically inspectable piece of Natal Astrological Jewelry—and a repeatable method for producing many more.**


## 14. General procedure — close-placement and conjunction accommodation

**This is a reusable jewelry-engineering procedure, not a Luna-specific chart feature.**

Mercury–Venus and Saturn–Neptune are conjunctions in the Luna Stone natal chart. Those particular planetary pairs, signs, houses, and angular separations belong only to that chart. The method used to accommodate closely positioned stones and settings is general and must be evaluated afresh for every natal chart.

The procedure applies whenever two or more planetary settings, glyphs, bezels, or their associated aspect-line routes risk colliding or becoming visually ambiguous. It is not limited to astrologically defined conjunctions: any close angular spacing or physical-layout conflict can trigger it.

### 14.1 Detect and diagnose
1. Read exact planetary longitudes from the locked chart-data record.
2. Calculate angular separations using the chart's actual zodiacal coordinates.
3. Map the planetary centers onto the approved chart geometry.
4. Compare proposed gemstone and bezel footprints, not just their center points.
5. Identify collisions with neighboring settings, ring boundaries, glyphs, aspect lines, and other chart information.
6. Record the conflict and the affected objects before changing the layout.

### 14.2 Develop an accommodation
Evaluate, in order, the least geometry-disruptive options:
1. Reduce the affected gemstone and/or bezel dimensions while maintaining legibility and credible setting construction.
2. Place the settings immediately adjacent where their footprints and required clearances permit.
3. Apply a small, controlled radial stagger or other documented physical-layout adjustment where adjacency alone is insufficient.
4. Rebalance the available aspectarian or ring dimensions only where the approved master permits, and only while preserving all chart-defining angular relationships and boundaries.
5. If no safe, legible solution exists within the current architecture, stop and revise the jewelry architecture rather than falsifying the chart.

A visual accommodation must never silently change the underlying natal longitude, sign, house, cusp, axis, or aspect.

### 14.3 Preserve the distinction between chart coordinates and setting coordinates
Maintain two explicitly distinguished data layers:
- **Natal/chart coordinates:** immutable source values used to define the astronomical chart.
- **Jewelry/layout coordinates:** physical center, footprint, bezel, and clearance values used to manufacture and render the settings.

If a gemstone center is visually offset from its mathematically exact chart point to prevent a physical collision, retain the exact chart point in the geometric data and document the offset as a setting-layout accommodation. The chart point, leader/connector logic, and aspect routing must remain traceable to the correct planet. Never present the accommodated stone center as a changed natal position.

Where the design uses a paired-setting treatment, both planets remain separate objects with their own stones, glyphs, identities, and data records. A conjunction does not merge two planets into one stone.

### 14.4 Re-route and validate
1. Recalculate affected aspect-line paths after any setting-layout change.
2. Terminate each line at the correct gemstone/bezel boundary or at its designated chart-angle node.
3. Ensure lines do not pass through gemstone faces, glyphs, or unrelated settings.
4. Check that no bezel crosses a ring boundary unintentionally.
5. Check physical clearance between all neighboring settings.
6. Inspect at both full presentation scale and expected manufacturing scale.
7. Compare chart coordinates against the untouched source data.
8. Record all offsets, dimension changes, and affected connections in the revision log.

### 14.5 General acceptance criteria
- [ ] The close-placement conflict is identified from measured geometry, not visual guesswork.
- [ ] Original natal coordinates remain unchanged and independently recoverable.
- [ ] Every planet remains separately represented with its own correct gemstone and glyph.
- [ ] No gemstone or bezel overlaps another setting.
- [ ] No setting unintentionally crosses a ring boundary.
- [ ] Aspect lines remain correct, legible, and connected to the proper object.
- [ ] Any radial stagger or other layout accommodation is documented.
- [ ] The final render is generated from the revised deterministic construction and inspected.
- [ ] The chart and jewelry/layout coordinate layers are both retained.

**General rule: astronomical geometry is immutable; jewelry architecture is adaptable.** The exact accommodation is case-dependent. The procedure is reusable; the solution is calculated for each chart.

### 14.6 Luna Stone examples — case studies, not templates
- **Mercury–Venus:** Luna's emerald and diamond settings in Scorpio, House 6. Their adjacent paired treatment demonstrates one possible response to a close planetary placement.
- **Saturn–Neptune:** Luna's blue sapphire and black mother-of-pearl settings in Aries, House 11. Their reduced, adjacent placement within the planetary band demonstrates another application of the procedure.

These examples document decisions for Luna's medallion only. Do not copy their dimensions, radial offsets, or layout into another person's jewelry without recalculating that person's natal geometry and physical setting requirements.


## 15. Production Engine development record

The protocol above preserves the current procedural standard. It must not be mistaken for a fully executable algorithm or implemented software engine.

The next engineering deliverable is the **Natal Astrological Jewelry Production Engine**: a deterministic, testable, traceable system that converts independently validated natal-chart data into individually accurate jewelry construction.

The architecture, staged pipeline, proposed data contracts, validation gates, implementation plan, Rick York independent test case, current limitations, and next executable step are preserved in the companion document:

**[NATAL_ASTROLOGICAL_JEWELRY_PRODUCTION_ENGINE_BLUEPRINT_v0.1.md](NATAL_ASTROLOGICAL_JEWELRY_PRODUCTION_ENGINE_BLUEPRINT_v0.1.md)**

The blueprint is a development specification, not a claim that the engine has already been implemented. The current protocol remains the governing procedural standard; the blueprint defines how that standard is to be translated into executable capability.

The collaborative effort invested in the Luna project is estimated at approximately 160 human–AI hours (80 hours each; working estimate, not an audited time record). The objective is to preserve and compound that work through a repeatable production method.


## 16. Input uncertainty, verification, and accuracy claims

**Birth data are inputs, not proof of chart accuracy.**

No production workflow may treat a supplied date, time, and birthplace as sufficient evidence that the resulting natal chart is correct. Before chart construction, the system must establish and preserve:

1. **Birth-data provenance:** the source of the recorded date, time, and birthplace, including whether the time is documented, recalled, rounded, estimated, or otherwise uncertain.
2. **Birth-time accuracy:** the stated precision and known uncertainty range. Do not silently convert an approximate or rounded time into an exact timestamp.
3. **Historical time-zone verification:** the applicable historical time-zone rules and UTC offset at the birthplace and birth date, including daylight-saving observance or other civil-time changes.
4. **Chart conventions:** the zodiac convention, house system, location/coordinate basis, ephemeris or calculation source, and relevant calculation settings. Placidus is the project default unless explicitly changed and recorded.
5. **Independent chart verification:** planetary positions, ASC, MC, and all twelve house cusps must be checked against a reliable independent calculation or source before geometric construction is approved.
6. **Uncertainty disclosure:** identify which chart values and jewelry features may be affected by uncertainty. In particular, time uncertainty may materially affect the Ascendant, Midheaven, house cusps, house assignments, and any geometry dependent on them.

### Non-silent uncertainty rule

**NO UNVERIFIED INPUT MAY SILENTLY BECOME VERIFIED OUTPUT.**

Every input and derived value must carry an appropriate provenance and status. Where uncertainty cannot be resolved, preserve it, report it, and determine whether it blocks or limits the relevant validation gate. Do not conceal uncertainty through precision formatting, decorative presentation, or an unsupported claim of accuracy.

### Accuracy and release claims

**NO MEDALLION MAY BE CERTIFIED AS GEOMETRICALLY ACCURATE UNTIL ITS SOURCE DATA, CALCULATIONS, AND CONSTRUCTION HAVE PASSED THEIR RESPECTIVE VALIDATION GATES.**

The project will not promise perfection before the Production Engine has passed independent test cases, including the Luna reference case and Rick's independent test case. Passing one test case does not establish universal correctness. Claims must be limited to the specific inputs, conventions, tolerances, tests, and construction revision actually verified.

A birth-data intake is therefore the beginning of a traceable verification process—not a guarantee of a correct chart or finished object.

---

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

