# Luna Stone Natal Medallion — Saturn–Neptune Integrated Common Carrier v0.2

**Status:** Parametric digital integration study; not a fabrication release, structural certification, or physical validation.

## Geometry carried forward

- Refinement 04 station datum and axis.
- Two 3.000 mm stone faces.
- 0.400 mm face-to-face gap.
- 3.300 mm setting-envelope diameter.
- 3.400 mm center-to-center spacing.
- 6.670 mm nominal core-body depth.
- Seat pocket diameter = face diameter + 0.060 mm = 3.060 mm.
- Saturn: 61% total depth (1.830 mm), 15% crown (0.450 mm), 3% girdle (0.090 mm), 43% pavilion (1.290 mm), 1% culet diameter (0.030 mm).
- Neptune: flat-backed mother-of-pearl inlay, 30% thickness (0.900 mm), plus 0.050 mm bedding allowance.

## Integration performed

The v0.1 carrier was a capsule envelope without stone-profile seat cavities. v0.2 changes it into one continuous 6.670 mm-deep capsule carrier with two independent seat cavities:

1. Saturn cavity: 3.060 mm girdle seat, profile-following pavilion relief, and 0.100 mm axial clearance beneath the culet.
2. Neptune cavity: 3.060 mm flat-sided inlay pocket and 0.050 mm bedding depth.

The two stone seats remain independent. Their retainer lips are separately parameterized and exported as two independent solids. The carrier remains continuous between the two seat cavities.

The axial convention is explicit: carrier front/girdle datum z=0; core body extends rearward to z=-6.670 mm; Saturn crown projects to z=+0.450 mm; Saturn pavilion extends rearward; Neptune's flat face is at z=0 and its inlay extends rearward.

## Derived geometric results — not structural allowables

- Available radial carrier section between the 3.300 mm envelope and 3.060 mm seat pocket: (3.300 - 3.060) / 2 = **0.120 mm**.
- Nominal inter-seat web in the full-diameter region: 3.400 - 3.060 = **0.340 mm**.

These are consequences of the current geometric inputs, not approved minimum wall/web gauges and not evidence of structural adequacy. The 0.120 mm radial section is particularly sensitive and must be evaluated against the selected material architecture, process capability, finishing, and loads. No stone, face geometry, or body-depth reduction is authorized to make the structure easier.

## Computational validation performed

OpenSCAD CGAL compilation completed successfully.

- Carrier-only STL: one connected solid; watertight; consistent winding.
- Stones STL: two separate connected solids; each watertight; consistent winding.
- Retainers STL: two separate connected solids; each watertight; consistent winding.
- Aggregate assembly STL: OpenSCAD reports a simple 3D object, but the aggregate STL is not a single watertight mesh because the retainers intentionally overlap their stone/seat contact zones. Treat it as an assembly visualization/export, not a single-body manufacturing mesh.

Carrier-only mesh:
- 1,836 triangular faces.
- Bounding-box extents: approximately 6.33084 × 4.84090 × 6.67000 mm (oriented local chart coordinates).
- Mesh volume: approximately 120.6932 mm³.

Stones mesh:
- Two solids, 1,528 triangular faces total.
- Combined bounding-box extents: approximately 6.03084 × 4.54090 × 1.82999 mm.

Retainers mesh:
- Two solids, 2,048 triangular faces total.
- Combined bounding-box extents: approximately 6.33084 × 4.84090 × 0.14000 mm.

## Not yet performed

- Integration of all ten settings into the full 80 mm face carrier.
- Integration with the perimeter return, backing, portrait interface, bail roots, or chain interface.
- TG/01 A/B/C material-field implementation or comparative topology analysis.
- Finite-element analysis, thermal analysis, fatigue/fretting analysis, corrosion/ingress modelling, or tolerance-stack simulation.
- Physical coupon manufacture, physical testing, procurement, or fabrication.

## Next operation

Extend the local Saturn–Neptune carrier into the full 80 mm core-body topology, integrating all ten setting assemblies while preserving the independent stone seats/retainers and the 6.670 mm nominal core-body depth. Then map TG/01 candidate material fields onto the integrated geometry. Keep unknown material/process parameters symbolic until supported by sources or explicit design decisions.
