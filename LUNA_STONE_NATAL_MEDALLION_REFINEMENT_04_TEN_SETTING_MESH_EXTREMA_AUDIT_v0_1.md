# Luna Stone Natal Medallion — Refinement 04 Ten-Setting Mesh Extrema Audit v0.1

**Date:** 2026-12-02  
**Status:** Digital geometry audit; not a fabrication release, structural validation, or physical registration verification.

## 1. Source and execution basis

Controlling setting source: `Luna_Stone_Natal_Medallion_Ten_Setting_Construction_Assembly_v0.4.scad`  
GitHub blob SHA: `a13fdfb330a7f24cf6f2b4b0609565c5371de1b`  
(The authoritative source blob SHA is recorded in repository listing as `a13fdfb330a7f24cf6f2a6b4b0609565c5371de1b`; use the latter exact SHA for provenance.)  
Source URL: https://github.com/FreeBeat222/IdentityFieldDynamics/blob/main/Luna_Stone_Natal_Medallion_Ten_Setting_Construction_Assembly_v0.4.scad

The source was fetched and inspected through the GitHub connector. Because connector retrieval did not provide a directly mounted local source file, the ten-setting geometry was transcribed into a local OpenSCAD-equivalent audit driver from the fetched source: same Refinement 04 data rows, coordinate transforms, Saturn–Neptune derived centers, face diameters, ring radii, seat/aperture rules, depth functions, crown/pavilion values, annuli, and stone-profile construction. The audit driver was rendered with OpenSCAD CGAL at $fn=64, matching the source tessellation setting. The generated STL was inspected with Trimesh 4.11.1.

**Important execution distinction:** OpenSCAD successfully compiled the source-equivalent audit driver, not the original repository file as a directly downloaded file. The results below are a reproduced computational audit of the fetched source definitions, not a claim that the repository source itself was directly compiled in place.

## 2. Global mesh results

- OpenSCAD CGAL: successful; top-level object reported a simple 3D object.
- Trimesh connected components: 10.
- Combined mesh watertight: yes.
- Consistent winding: yes.
- Combined mesh volume: 153.2372998898 mm³.
- Global bounds:
  - X: −20.9318 to +19.3918 mm
  - Y: −19.6994 to +19.7802 mm
  - Z: −2.4830 to 0.0000 mm
- Global extents: 40.3236 × 39.4796 × 2.4830 mm.

All ten components were individually watertight in this reproduced mesh.

## 3. Per-setting mesh bounds

Bounds below are in the source model's construction coordinate frame. Values are in mm. They are axis-aligned mesh bounds, not tolerance envelopes.

| Setting | X min | X max | Y min | Y max | Z min | Z max |
|---|---:|---:|---:|---:|---:|---:|
| Sun | 7.06469 | 11.66800 | −18.63850 | −14.03520 | −2.483 | 0 |
| Moon | −19.40300 | −14.79970 | −10.18660 | −5.58326 | −2.148 | 0 |
| Mercury | 12.08370 | 15.29210 | −11.82630 | −8.61796 | −1.802 | 0 |
| Venus | 16.18340 | 19.39180 | −12.62350 | −9.41517 | −1.802 | 0 |
| Mars | −13.40820 | −9.36286 | −17.02320 | −12.97790 | −2.008 | 0 |
| Jupiter | −8.51683 | −4.47149 | −19.69940 | −15.65410 | −2.142 | 0 |
| Saturn | −11.99090 | −8.69085 | 14.93930 | 18.23930 | −1.930 | 0 |
| Uranus | −20.93180 | −16.60750 | −0.631212 | 3.69311 | −1.138 | 0 |
| Neptune | −8.96006 | −5.66006 | 16.48020 | 19.78020 | −0.950 | 0 |
| Pluto | 9.18221 | 13.50650 | 12.86910 | 17.19340 | −1.138 | 0 |

Global deepest point: Sun at Z = −2.483 mm.  
Global positive-Z maximum: 0 mm, the defined face datum.  
Global X extrema: Uranus minimum, Venus maximum.  
Global Y extrema: Jupiter minimum, Neptune maximum.

## 4. Comparison with Saturn–Neptune common carrier interface

The integrated common-carrier source defines:
- Saturn–Neptune center spacing: 3.400 mm.
- Setting outside diameter: 3.300 mm.
- Seat pocket diameter: 3.060 mm.
- Carrier depth: 6.670 mm.
- Carrier footprint: capsule hull around two 3.300 mm setting-envelope circles.
- Two independent seat cavities.

Using the active Refinement 04 centers from the ten-setting construction source, the capsule carrier's nominal plan bounds are:
- X: −11.990854 to −5.660061 mm.
- Y: +14.939283 to +19.780159 mm.
- Z: −6.670 to 0 mm.

The Saturn and Neptune setting component bounds lie at the corresponding two ends of this capsule. Their source ring outer radii are 1.650 mm, matching the carrier footprint radius. Their source pocket radii are 1.530 mm, matching the common-carrier seat radius.

**Interface finding:** The plan-envelope and center-coordinate definitions are consistent. However, the ten-setting assembly's separate Saturn/Neptune annular setting rings occupy the radial band from 1.530 to 1.650 mm. The integrated carrier occupies the same outer capsule footprint and removes only the seat-pocket volumes. If the annular rings and carrier are treated as separate physical solids, their radial bands are coincident/overlapping rather than a demonstrated clearance fit. The integrated carrier model instead uses the carrier itself as the common structural body with two independent cavities and separate retainers; it does not establish that the separate v0.4 setting-ring solids can be inserted unchanged.

Therefore, do not combine the complete v0.4 Saturn/Neptune ring solids with the integrated carrier as separate parts without revising or explicitly merging the interface definition. The shared carrier architecture and the standalone ten-setting ring representation are two alternative representations at this interface until a part-boundary decision is made.

The other eight settings have no equivalent common-carrier interface yet; the current audit provides their mesh envelopes only.

## 5. What this audit establishes

Established computationally for the source-equivalent model:
1. Ten connected setting assemblies are generated.
2. All ten mesh components are watertight and consistently wound.
3. Their mesh extrema are quantified in the source construction frame.
4. The deepest setting relief is Sun at 2.483 mm.
5. Saturn–Neptune center and outer-envelope placement match the integrated carrier's nominal plan coordinates and outer footprint.
6. The standalone Saturn/Neptune ring solids are not demonstrated as separate insertable parts in the integrated carrier because their outer radial bands coincide with carrier material.

Not established:
- Direct compilation of the original repository file itself.
- Full 80 mm body interference or remaining-section values.
- Physical datum transfer or front/reverse keying.
- Carrier-to-eight-other-settings structural integration.
- Portrait support/enamel/retention stack clearance.
- Assembly access, serviceability, load capacity, or material/process suitability.
- Physical fit, tolerance capability, fabrication readiness, or certification.

## 6. Next executable operation

Resolve the Saturn–Neptune part boundary explicitly: either treat the common carrier as the integrated setting body and suppress the two standalone annular ring solids in that assembly, or redesign the carrier pockets/retention boundaries to accommodate separate rings. Do not assume both geometries coexist as separate parts.

Then export and audit the complete ten-setting interface plus the 80 mm body as a single parameterized assembly, keeping unresolved front-carrier, backing, perimeter return, portrait insert stack, and bail interfaces as unassigned parameters. Run pairwise mesh intersections and local remaining-section maps only where actual solid boundaries exist. Report geometry-only findings separately from physical-evidence requirements.

No material/process selection, procurement, fabrication, physical testing, or external transmission is authorized by this audit.
