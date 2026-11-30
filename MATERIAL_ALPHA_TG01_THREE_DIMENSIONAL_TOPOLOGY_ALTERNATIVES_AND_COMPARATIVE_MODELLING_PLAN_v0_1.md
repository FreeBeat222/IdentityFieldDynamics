# MATERIAL ALPHA™ TG/01
## Three-Dimensional Topology Alternatives & Comparative Modelling Plan
### Digital Laboratory Design Record v0.1

**Date:** 2026-11-30  
**Parent architecture:** `MATERIAL_ALPHA_TG01_FUNCTIONALLY_GRADED_TITANIUM_GOLD_ARCHITECTURE_v0_1.md`  
**Parent specification blob SHA:** `6d21a66509b167adebdeeab6fed7fa39133b8f9f`  
**Master control record:** `LUNA_STONE_NATAL_MEDALLION_MASTER_PROJECT_CONTROL_CONTINUITY_RECORD_v1_8.md`, updated in place to revision v1.9; incorporation entry Section 60.  
**Status:** Designed alternatives and modelling protocol. No numerical simulation has yet been executed; no candidate is ranked by measured or simulated performance.

---

## 1. Purpose and design rule

Define three genuinely distinct three-dimensional titanium/gold transition topologies for TG/01. Each must preserve the five-region architecture:

- A: titanium-rich structural backbone;
- B: titanium-rich graded transition;
- C: interpenetrating metallurgical transition;
- D: gold-rich structural carrier;
- E: continuous gold-rich environmental envelope.

The candidates differ in the topology of Region C, not merely in surface texture or naming. The material field must be spatially resolved in 3D. The topology is a design variable. No conventional manufacturing limitation is allowed to pre-empt conceptual design; manufacturing route and process control are later engineering problems.

All geometry dimensions remain symbolic design variables until derived from the integrated medallion solids. No arbitrary wall gauges, transition widths, domain scales, or material property values are assigned here.

## 2. Shared coordinate system and field representation

Let the transition occupy a 3D design domain \(\Omega_C\), bounded by a titanium-side interface \(\Gamma_A\) and a gold-side interface \(\Gamma_D\). The local coordinate \(s\in[0,1]\) is a normalized signed-distance coordinate running from the titanium-rich side to the gold-rich side. Tangential coordinates are \((u,v)\).

Define a local gold volume fraction field \(g(\mathbf{x})\in[0,1]\), with titanium fraction \(1-g(\mathbf{x})\), plus optional reaction-phase indicator fields \(r_k(\mathbf{x})\). These are geometric/compositional descriptors, not measured alloy compositions. A smooth baseline gradient may be written symbolically as:

\[
g_0(s)=S(s;\boldsymbol{p})
\]

where \(S\) is a selectable monotone profile family and \(\boldsymbol{p}\) contains profile parameters. The field must be continuous across the transition; local topology modulates the baseline field.

For each candidate, retain:
- connected-component count and percolation/connectivity of both principal phases;
- interfacial area per transition volume;
- local curvature and feature-size distributions;
- tortuosity of plausible crack paths;
- minimum and distribution of envelope cover;
- connectivity of any void/defect or environmental ingress paths;
- spatial gradients in effective stiffness, thermal response, and fracture/damage fields.

The effective constitutive field is symbolic until sourced or calibrated:
\[
\mathsf{C}(\mathbf{x}),\quad \boldsymbol{\alpha}(\mathbf{x}),\quad
\mathsf{D}(\mathbf{x}),\quad \mathsf{K}(\mathbf{x})
\]
represent elastic/plastic constitutive response, thermal expansion response, damage/fracture response, and environmental transport response respectively. No numerical values are implied.

## 3. Candidate TG/01-A — Branching interpenetrating transition

### 3.1 Topological concept

A continuous titanium-rich backbone sends a hierarchy of branching arms into a continuous gold-rich carrier. Complementary gold-rich branches penetrate toward the titanium-rich side. The two phase networks remain 3D-connected over the complete load-transfer volume. Branches split, merge, and change cross-section progressively; the topology is volumetric and non-periodic or weakly periodic rather than a single repeated planar pattern.

The key distinction is a **branch-network topology**: load transfer is distributed through a family of branching paths with multiple paths around local damage, rather than through a single interface surface.

### 3.2 Parameterization

Use a 3D implicit branching field or graph embedded in \(\Omega_C\). Parameters include:
- root density and root placement on the Ti-rich backbone;
- branch-generation depth and branching order;
- branch angle distribution and directional bias relative to principal medallion load paths;
- branch splitting/merging rules;
- branch-radius and spacing distributions;
- local gradient thickness around each branch;
- minimum neck connectivity constraints for each phase;
- stochastic seed or deterministic branching grammar, recorded for reproducibility.

All parameters remain symbolic or normalized. Dimensional realization is derived only after the integrated carrier/body and load-path geometry is available.

### 3.3 Load transfer and damage hypothesis

The Ti-rich branch tree transmits backbone loads into the hybrid transition at many distributed locations. Gold-rich branches provide reciprocal continuity into Region D. Branch splitting and merging may redistribute local stress and create alternate paths around a damaged branch. The hypothesis is that distributed load paths reduce dependence on a single planar boundary and may increase crack-path tortuosity.

Potential failure mode to test: branch roots or narrow necks may create local stress concentration. The topology must therefore be evaluated for neck sensitivity, root curvature, and loss of percolation after local damage.

### 3.4 Envelope and sealing

Region E is a separately constrained, continuous gold-rich exterior envelope around every titanium-bearing branch and backbone surface exposed to the environment. The envelope must close around the full 3D assembly, including edges, apertures, setting-carrier transitions, perimeter return, and bail-root regions. A branch may not puncture or terminate at an exposed exterior surface unless it remains fully enclosed by the envelope.

## 4. Candidate TG/01-B — Bicontinuous graded transition

### 4.1 Topological concept

Both titanium-rich and gold-rich domains form interwoven, continuous 3D networks throughout Region C. Neither phase is merely a collection of isolated inclusions. The local composition changes progressively across the transition while both networks remain percolating over a defined design range.

The key distinction is **co-continuous topology**: two mutually interwoven, volume-spanning networks share a distributed internal boundary. The structure is not a branching tree embedded in a dominant matrix; both networks have independent 3D continuity.

### 4.2 Parameterization

Generate two interpenetrating implicit networks using a level-set or triply periodic minimal-surface-inspired field, but do not assume a specific minimal surface is automatically optimal. The design variables include:
- base field family and topology class;
- network phase offset and orientation;
- local wavelength/feature-scale field;
- wall/strut thickness distribution;
- connectivity and percolation thresholds;
- gradient modulation along \(s\);
- anisotropy aligned with principal load paths;
- controlled topology transitions at Regions B and D.

The field family must support both deterministic reproducibility and controlled perturbation studies. The final candidate must be checked for unintended isolated islands, bottlenecks, and connected planar weak paths.

### 4.3 Load transfer and damage hypothesis

The two continuous networks provide parallel, interwoven load paths. Distributed internal boundaries may spread transfer over a large volume and prevent a single planar separation path from dominating. Crack propagation may be forced to branch, curve, or repeatedly cross a changing local composition field.

Potential failure mode to test: excessive internal interfacial area or narrow network necks may increase sensitivity to defects, local reaction phases, or cyclic damage. Evaluate connectivity loss and effective stiffness degradation as a function of controlled local damage.

### 4.4 Envelope and sealing

The gold-rich outer envelope is continuous and topologically separate from the internal bicontinuous transition. The gold network must connect to Region D without creating an exposed route to titanium. The envelope is a closed boundary condition on the material architecture, not merely a coating thickness applied after topology generation.

## 5. Candidate TG/01-C — Hierarchical cellular transition

### 5.1 Topological concept

A multi-scale cellular architecture spans Region C. Titanium-rich and gold-rich constituents occupy interpenetrating cellular walls, nodes, and graded junctions. Cell size, orientation, wall allocation, and connectivity vary through the transition. The hierarchy contains larger load-distribution cells and smaller sub-cell structures that distribute local deformation and redirect cracks.

The key distinction is **hierarchical cellular topology**: load paths are organized through a nested network of cells and junctions rather than a tree-like branch field or a bicontinuous pair of networks.

### 5.2 Parameterization

Use a spatially varying cellular graph or implicit cell complex. Parameters include:
- primary and secondary cell-scale fields;
- cell topology family and local orientation;
- node coordination and connectivity;
- wall allocation between Ti-rich and Au-rich domains;
- graded cell distortion and cell-size transition;
- node/strut junction curvature;
- local sub-cell hierarchy and controlled defect-tolerance features;
- directional reinforcement aligned with load-transfer routes.

Cell dimensions are normalized and symbolic at this stage. The cell field must transition smoothly into the solid backbone and carrier; abrupt cell termination at a region boundary is prohibited.

### 5.3 Load transfer and damage hypothesis

The cellular network distributes loads through multiple nodes and struts. Hierarchical scales may allow local damage to remain localized while larger-scale paths continue carrying load. Junction geometry and cell orientation can be optimized for the medallion's actual multi-axial load field.

Potential failure mode to test: cellular nodes may concentrate stress; thin walls may buckle or localize strain; hierarchical scales may introduce manufacturing-sensitive features. Evaluate node hot spots, local instability where the constitutive model supports it, and progressive connectivity loss.

### 5.4 Envelope and sealing

The external gold-rich envelope remains continuous and independent of the internal cell void/phase topology. No open cell, pore, or cellular channel may connect the external environment to titanium-bearing material. Any intended internal void is a separate design variable and must not be treated as harmless by default.

## 6. Common comparison architectures

Every TG/01 candidate is compared under matched external geometry, overall load-transfer envelope, boundary conditions, and material-data assumptions against:

**Control 1 — Abrupt Ti/Au interface:** a planar dissimilar-material boundary with the same overall component envelope. This establishes the baseline response of a conventional sharp interface.

**Control 2 — Mechanical interlock:** a mechanically captive interlocking geometry without claiming metallurgical continuity. This preserves the earlier fallback concept as a comparator.

**Control 3 — Precious-metal-only architecture:** a continuous gold-alloy structural carrier with no titanium backbone. This measures the trade between hybrid structural efficiency and an all-precious-metal system.

The controls must not be artificially weakened. Use equivalent geometry, identical applied loads, consistent mesh/solver quality, and the best defensible material data available for each architecture. Where equal mass or equal stiffness comparisons are useful, report them as separate comparison bases rather than conflating them.

## 7. Shared computational experiment

### 7.1 Model hierarchy

**Stage 0 — Geometry and topology verification**
- Construct Regions A–E as closed, explicit 3D volumes/fields.
- Verify phase connectivity, envelope closure, absence of unintended voids, and absence of a designed sliding plane.
- Record mesh-independent geometric descriptors before structural analysis.

**Stage 1 — Linear field screening**
- Use symbolic or bounded property fields to compare load-path continuity and stress-transfer distribution.
- Run sensitivity envelopes rather than single arbitrary property assignments.
- This stage screens topology; it is not a strength certification.

**Stage 2 — Nonlinear constitutive analysis**
- Introduce sourced or explicitly bounded elastic/plastic, thermal, cohesive, and damage laws.
- Evaluate stress/strain localization, local yielding, interface separation, and progressive damage.
- Keep model assumptions and calibration status visible.

**Stage 3 — Cyclic and thermal response**
- Apply matched cyclic and thermal histories.
- Quantify relative displacement, local cyclic slip, accumulated damage, and differential thermal strain.
- A numerical no-slip result is a model result, not a physical fretting test.

**Stage 4 — Environmental ingress**
- Treat Region E as a closed material boundary and separately test defects, edge discontinuities, apertures, and hypothetical envelope breaches.
- Map connected ingress paths to titanium-bearing regions.
- Distinguish ideal geometric isolation from realistic permeability/corrosion behavior, which requires material data.

### 7.2 Common outputs

For each candidate and control, report:
- relative displacement across the transition;
- cyclic displacement/slip amplitude at internal material boundaries;
- peak and percentile stress/strain fields;
- volume and location of yielded/damaged material;
- load-transfer uniformity;
- phase connectivity and percolation before/after damage;
- crack-path tortuosity under defined initiation scenarios;
- environmental envelope closure and ingress connectivity;
- thermal strain mismatch distribution;
- sensitivity to mesh, topology perturbation, and uncertain material parameters.

No result may be reduced to a single unexplained score. Preserve field plots, numerical summaries, model inputs, solver settings, and uncertainty ranges.

## 8. Multi-objective ranking

The Pareto search minimizes:
1. relative displacement across the transition;
2. cyclic interfacial slip amplitude;
3. stress/strain localization;
4. connected ingress paths to titanium;
5. crack-path continuity and damage concentration;
6. mass, only where mass is an explicit project objective and not at the expense of protected geometry.

It maximizes:
1. 3D connectivity of both load-bearing constituents;
2. load-transfer uniformity;
3. environmental-envelope closure/continuity;
4. crack deflection and damage tolerance;
5. retention of protected geometry;
6. robustness to uncertainty and bounded parameter variation.

Candidate selection must disclose weighting or use Pareto dominance. Do not declare a winner from aesthetic preference or from one metric alone. A candidate that fails envelope closure or phase connectivity is disqualified regardless of its aggregate score.

## 9. Integration into medallion geometry

The selected topology is to be mapped into the integrated Refinement 04 medallion model without changing:
- 80.00 mm body OD / 6.67 mm nominal core-body depth;
- 120.00 mm digital-master OD / 10.00 mm nominal core-body depth / 2+6+2 mm stack;
- ten gemstone positions and dimensions;
- separate seats and retainers;
- Saturn–Neptune common carrier;
- enamel portrait medium and separate firing process;
- decorative relief, inscriptions, visible precious-metal surfaces;
- perimeter and bail/chain interface.

The material field must connect the titanium backbone to the actual carrier, perimeter return, and bail-root load paths. No unsupported local thickness or minimum section may be inserted to make the model pass. Geometry-derived sections are to be measured from the integrated solid.

## 10. Data integrity and evidence status

- Topology descriptions in this document are design proposals.
- No numerical solver has been run for these three candidates in this record.
- No constitutive property set is claimed as sourced or validated here.
- No physical specimen exists by virtue of this document.
- No physical superiority claim is permitted until matched physical comparative evidence meets predeclared criteria.
- No procurement, physical coupon manufacture, testing, or fabrication is authorized.

## 11. Immediate next executable actions

1. Build reproducible parameterized geometry generators for A, B, and C.
2. Run topology-only validation first: closed volumes, phase percolation, envelope continuity, and protected-envelope preservation.
3. Generate matched control geometries.
4. Establish the medallion-specific load cases from the integrated 3D assembly rather than inventing them.
5. Select an available computational method appropriate to the validated geometry and property-data state.
6. Execute the first bounded screening study and publish inputs, outputs, limitations, and a non-final Pareto comparison.

**MATERIAL ALPHA™ — A MATERIAL INVENTION OF THE IFD DIGITAL LABORATORY — MORE REAL THAN REAL.**
