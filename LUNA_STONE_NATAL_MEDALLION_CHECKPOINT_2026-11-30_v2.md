# LUNA STONE NATAL MEDALLION — PROJECT CHECKPOINT v2
**Checkpoint date:** 2026-11-30  
**Project:** Luna Stone Natal Medallion  
**Repository:** FreeBeat222/IdentityFieldDynamics  
**Branch:** main  
**Checkpoint type:** Progress continuation; supersedes the earlier same-date checkpoint's next-action statement, but does not replace its historical record.

## 1. Governing objective

**Create an exacting masterpiece of jewelry.**

The Digital Materials Laboratory is the material-design environment for the complete medallion. Its purpose is to define, combine, explore and optimize digital material systems for the finished object.

Governing sequence:
1. Define and develop digital material systems.
2. Experiment virtually with compositions, interfaces, layer architectures and visual behaviour.
3. Select and optimize systems for the actual medallion.
4. Integrate them into complete jewelry engineering.
5. Refine and deliver both the 120 mm digital master and 80 mm physical edition.

Do not redirect the design process into supplier searches, stock availability or conventional procurement constraints. Custom digital materials and model-defined properties are legitimate design objects.

**Scientific qualification:** simulated properties and virtual behaviour are model outputs. They are not empirical proof that a physical substance exists or will behave identically in manufacture. Keep predicted, assumed, sourced and measured values distinct.

## 2. Source portrait — identity and integrity

Selected source image: **Luna Crowned (CLOSEUP).png**
- Dimensions: 1024 × 1536 pixels.
- Colour mode: RGB.
- Embedded ICC profile: none.
- SHA-256: `334606660831aa28adbedb57b16149403b1b3d1b773e1b3f636d0e9955ae0b46`.

The source image was retrieved from the project Library in Tab 28. Its SHA-256 was checked against the project checkpoint value and matched. Preserve the original unchanged.

Important status distinction: source-image retrieval, metadata and hash were verified. Actual pixel segmentation, colour sampling, masks and atlas generation have **not** been performed in this chat-only work session.

## 3. Digital Materials Laboratory architecture

The laboratory has five functional stages:
1. Reference image and colour characterization.
2. Portrait segmentation.
3. Enamel and material-response modelling.
4. Prediction and comparison.
5. Optimization and selection for medallion integration.

The Portrait Colour Atlas is a core deliverable. Spectral reflectance is the preferred basis for optical comparison when spectra are available. CIELAB and CIEDE2000 provide useful colour-comparison measures under declared viewing conditions.

Every result must be classified:
- **SOURCE:** extracted from the original image.
- **TRANSFORMED:** converted using a declared colour-management assumption.
- **PREDICTED:** produced by a digital material model.
- **MEASURED:** obtained from a physical specimen with documented instrument and conditions.

Predicted and measured results must never be conflated.

## 4. Material-library schema — defined

Each material record is to include:
- Material ID and name.
- Material class and intended role.
- Composition and constituent proportions.
- Physical properties, values, units and conditions.
- Optical properties: spectral reflectance/transmittance, absorption, scattering and refractive index.
- Surface properties: roughness, gloss, texture and directional reflectance.
- Thermal and mechanical behaviour.
- Interface behaviour and compatibility assumptions.
- Parameter status: measured, sourced, reference, assumed, synthetic/model-defined or unknown.
- Provenance and source record.
- Uncertainty or confidence characterization.
- Experiment links, results and revision.

Unknown values remain explicitly unknown. Synthetic digital materials are permitted, with their properties labelled model-defined rather than experimentally established.

Initial material registry previously proposed:
- SUB-CU-01 — C10100 oxygen-free copper reference substrate.
- SUB-AG-01 — .999 fine silver reference substrate.
- SUB-AU-01 — Stuller RA08 18K yellow gold reference substrate.
- EN-BASE-01 — vitreous enamel base system.
- EN-COLOR-01 — pigmented colour enamel.
- EN-TRANS-01 — translucent enamel.
- EN-CLEAR-01 — clear optical enamel.
- IF-BOND-01 — enamel/substrate bonding interface.
- IF-ISO-01 — optical isolation interface.
- OPT-REF-01 — reflective optical underlayer.
- OPT-DIFF-01 — diffusion/scattering layer.
- FIN-SURF-01 — final surface finish.

These are initial library identities, not finalized formulations.

## 5. MLE-001 — initial matched-enamel experiment matrix

Initial architecture comparison: three reference substrates × five architecture families = **15 proposed trials**.

Architecture families:
- A — Direct: enamel directly on substrate.
- B — Isolation: substrate / optical isolation / enamel.
- C — Reflective: substrate / reflective layer / enamel.
- D — Diffusive: substrate / diffusion layer / enamel.
- E — Multilayer: substrate / interface / colour enamel / translucent enamel / clear finish.

Trial groups:
- MLE-001-01 through -05: C10100, architectures A–E.
- MLE-001-06 through -10: fine silver, architectures A–E.
- MLE-001-11 through -15: RA08 18K gold, architectures A–E.

These are architecture families, not fixed recipes. Composition, thickness, optical constants and interface properties remain adjustable design variables. No simulation has yet been run.

## 6. Portrait segmentation architecture — proposed

Three levels:

**Level 1 — identity regions**
- PA-01 Facial complexion — critical.
- PA-02 Eyes — critical.
- PA-03 Hair — critical.
- PA-04 Lips — high.
- PA-05 Crown — high.
- PA-06 Earring and jewelry — high.
- PA-07 Garment — medium.
- PA-08 Background — medium.

**Level 2 — optical subregions**

Examples include complexion highlights, midtones and shadows; crown bright metallic highlights, warm gold body colour, dark gold shadows, gemstone colours and dark separations; and corresponding optical subdivisions for the other regions.

**Level 3 — transition regions**

Soft gradients, hard boundaries, translucent transitions, fine dark outlines and localized reflective highlights. Transitions are explicit material-design requirements, not incidental details.

This segmentation hierarchy is a design specification only. Actual masks, coordinates and pixel-level segmentation remain pending.

## 7. Regional material architecture

A modular composite optical stack is proposed:
- L0 — Substrate: structural foundation.
- L1 — Interface: bonding and compatibility.
- L2 — Optical foundation: controls substrate influence.
- L3 — Colour body: principal colour.
- L4 — Optical modulation: depth, scattering and translucency.
- L5 — Detail layer: fine boundaries and localized features.
- L6 — Protective surface: gloss, reflection and surface character.

Not every region requires every layer. Facial complexion, eyes, hair and crown may require distinct layer sequences and thicknesses.

### Regional material specifications

**PA-01 Facial complexion:** neutral optical foundation; primary complexion colour body; warm/cool tonal modulation; smooth transitions; controlled surface reflection. Variables include hue, chroma, lightness, absorption, scattering, translucency, roughness and highlight-shadow transitions.

**PA-02 Eyes:** dark foundation; iris colour body; localized detail; controlled transparency/depth; localized highlights. Variables include absorption, transparency, scattering, contrast, boundary sharpness and highlight intensity.

**PA-03 Hair:** deep colour foundation; principal colour body; directional tonal modulation; localized highlights; controlled gloss. Variables include absorption, reflectance, directional response, scattering, highlight width and texture.

**PA-04 Lips:** controlled foundation; primary lip colour; localized tonal modulation; controlled specular surface. Variables include hue, chroma, lightness, transparency, gloss and edge definition.

**PA-05 Crown:** reflective optical foundation; warm gold appearance layer; bright/dark modulation; ornamental detail; reflective finish. Variables include reflectance spectrum, metallic appearance model, roughness, directional reflection, transparency and microtexture. Compare layered enamel-metallic appearance models with actual metallic-surface models.

**PA-06 Earring and jewelry:** multiple local material identities may coexist: reflective metal, coloured or transparent gemstone, dark setting boundaries and localized highlights. Feature-size limits and perceptual legibility are explicit questions.

**PA-07 Garment:** broad colour fields, texture and illuminated/shadowed relationships. Variables include absorption, scattering, texture, directional reflectance, opacity and boundary transitions.

**PA-08 Background:** atmospheric colour distribution, spatial gradients, scattering, translucency and silhouette contrast. Preserve the background's contribution to visual separation and atmosphere.

All regional formulations are proposed design hypotheses, not measured or validated recipes.

## 8. Proposed principle — REGIONAL MATERIAL SOVEREIGNTY

**A visual region may have its own independently optimized material composition and optical architecture, provided its integration preserves the coherence of the complete portrait.**

Research question: Can independently optimized regional materials reproduce the portrait more faithfully than one uniform enamel system?

This is a proposed working principle, not yet an experimentally demonstrated conclusion.

## 9. MLE-001-GEN — regional material generation

Proposed next experiment family: generate three candidate architectures for each of the eight portrait regions, producing **24 initial candidate systems**.

- GEN-A — Minimal architecture: fewest necessary layers.
- GEN-B — Multilayer architecture: independently controlled optical functions.
- GEN-C — Advanced architecture: maximum regional control and complexity.

These are candidate-generation strategies, not rankings. A minimal architecture may outperform a complex one. No candidates have yet been simulated or experimentally evaluated.

## 10. Common parameter vocabulary

Every material candidate uses a common seven-group parameter system:

| Group | Parameters |
|---|---|
| C — Colour | Hue, chroma, lightness, spectral absorption |
| O — Optics | Reflectance, transmittance, scattering, refractive index |
| S — Surface | Roughness, gloss, texture, directional reflection |
| T — Thermal | Expansion, conductivity, heat capacity, temperature limits |
| M — Mechanical | Modulus, hardness, brittleness, residual stress |
| I — Interface | Adhesion, compatibility, interdiffusion, bonding |
| G — Geometry | Layer thickness, feature dimensions, curvature, boundary shape |

Parameter relevance is region- and material-dependent. Inapplicable parameters may be marked not applicable; unknown parameters must not be silently filled with invented values.

## 11. Evaluation framework — colour fidelity versus appearance fidelity

Evaluate two distinct dimensions:

**CF — Colour Fidelity**
- Regional colour agreement.
- CIELAB under declared illuminant and observer.
- CIEDE2000 ΔE00.
- Spectral reflectance difference where comparable spectra exist.

**AF — Appearance Fidelity**
- Spatial colour relationships.
- Highlight and shadow structure.
- Gloss and directional reflection.
- Translucency and optical depth.
- Scattering and texture.
- Boundary and transition fidelity.
- Appearance under multiple illuminants.

A low ΔE00 alone does not establish successful portrait reproduction. Do not set arbitrary pass/fail thresholds before the first simulation results. CF and AF remain separate evaluation dimensions; no final combined score has been defined.

## 12. Current project engineering controls

Preserve:
- **Refinement 03** as immutable astronomical geometry authority.
- All setting centres, envelopes, circles, aspect lines, planetary identities and chart geometry.
- **Ten-setting interface CAD v0.2**.
- Concurrent 80 mm physical edition and 120 mm digital master.
- Nominal core-body depths: 6.67 mm for the 80 mm edition and 10.00 mm for the 120 mm edition. These are not complete-object thickness limits.

The 80 mm integrated body CAD is not confirmed complete. No final core depth is selected; 7.50 mm and 8.00 mm comparison configurations were previously open. Do not treat proposed gauges, stone seats, walls, backing, carriers, retention, bail or structural dimensions as approved facts until selected and verified. Keep SVG visual envelopes, physical setting rings, stone profiles and structural body boundaries distinct.

No CAD geometry was changed during the work recorded in this checkpoint.

## 13. Current status ledger

| Work item | Status |
|---|---|
| Canonical project checkpoint recovered | Verified in Tab 28 |
| Source portrait retrieved | Verified in Tab 28 |
| Source portrait SHA-256 matched | Verified in Tab 28 |
| Material-library schema | Defined |
| Initial 15-trial MLE-001 matrix | Defined |
| Three-level portrait segmentation hierarchy | Defined |
| Eight regional material specifications | Defined |
| Seven common parameter groups | Defined |
| Regional Material Sovereignty | Proposed |
| 24-candidate MLE-001-GEN plan | Proposed |
| CF / AF evaluation distinction | Defined |
| Actual pixel segmentation and masks | Pending |
| Portrait Colour Atlas populated with sampled values | Pending |
| Regional formulations fully parameterized | Pending |
| Optical/material-response simulations | Pending |
| Candidate optimization and ranking | Pending |
| Physical specimen validation | Pending |
| Integration into complete medallion | Pending |

This work was advanced in chat because data-analysis capability was unavailable. No data-analysis or image-processing operation was performed to create the above specifications.

## 14. Exact next executable action

**Create the Portrait Material Architecture Map.**

For each PA-01 through PA-08:
1. Identify its required optical subregions.
2. Assign the proposed L0–L6 layer sequence, omitting unnecessary layers.
3. Identify which layers can be shared across regions and which must remain independently configurable.
4. Specify optical boundary and transition requirements between adjacent regions.
5. Define the material parameters that must be optimized first.
6. Record all unmeasured or model-defined values as such.

Then develop the first detailed candidate architectures for PA-01 facial complexion, PA-02 eyes, PA-03 hair and PA-05 crown.

The map must preserve whole-portrait coherence while allowing independent regional optimization.

**Project principle:** Optimize the materials around the jewelry, not the jewelry around the limitations of materials.

---
*This checkpoint records the work and decisions available in the 2026-11-30 Tab 28 continuation. It does not claim that pixel segmentation, material simulations, physical tests or CAD modifications have been completed.*
