// LUNA STONE NATAL MEDALLION — 80 mm CORE-BODY ARCHITECTURE MODEL v0.1
// Source-corrected, dimension-neutral interface integration model.
// NOT a completed body solid, shop drawing, structural analysis, or fabrication release.
//
// Authorities:
// - Refinement 04 construction coordinates, as implemented in
//   Luna_Stone_Natal_Medallion_Ten_Setting_Construction_Assembly_v0.4.scad
// - Ten Setting Interface Assembly v0.2 for setting/stone/retainer construction.
// - Master Project Control v3.2 and 80 mm Core-Body Architecture Basis v0.2.
//
// Coordinate discipline:
// S = source-local setting frame; Z_S=0 is the source face plane.
// B = target body frame; front datum Z_BF=0 and rear datum Z_BR=-6.670 mm.
// Positive Z is outward/front; negative Z is inward/rearward into the core body.
// This matches the 120 mm master after translating its front face Z=10 to Z=0.
// Z_B = Z_S + delta. The earlier delta=0 value is retained ONLY as a named CAD convention preview. Physical delta remains undefined.
// XY setting coordinates are the active Refinement 04 construction coordinates.
// Reverse-face XY keying remains provisional and is not applied here.
//
// The source interfaces are modeled in S. The Ø80 x 6.670 mm body is a
// transparent target envelope only. No carrier/backing/return/portrait/bail
// structural solid is fabricated by this script.
//
// Units: mm.
$fn = 64;

// ---------------------------------------------------------------------------
// PROTECTED BODY DATUMS AND UNRESOLVED REGISTRATION
// ---------------------------------------------------------------------------
body_od = 80.000;
body_radius = body_od/2;
core_depth = 6.670;
body_front_z = 0.000;
body_rear_z = -core_depth;

// Convention preview only; sourced from the earlier Axial Projection Coordination Schedule v0.1.
design_convention_delta = 0.000;
// Physical datum transfer is NOT VERIFIED and must remain undefined.
physical_registration_delta = undef;
// Backward-compatible guard variable: never assign from the convention preview.
setting_source_to_body_delta = physical_registration_delta;

// Do not assign values merely to enable the preview or solid guard.
front_carrier_thickness = undef;
internal_cavity_depth = undef;
backing_plate_thickness = undef;
perimeter_return_section = undef;
perimeter_return_inner_boundary = undef;
reverse_cavity_intrusion = undef;

portrait_artwork_boundary = undef;
portrait_fired_enamel_boundary = undef;
portrait_enamel_thickness = undef;
portrait_support_plate_boundary = undef;
portrait_support_plate_thickness = undef;
portrait_bare_metal_retention_land = undef;
portrait_counter_enamel_thickness = undef;
portrait_receiving_shoulder = undef;
portrait_protective_wall = undef;
portrait_retention_geometry = undef;
portrait_assembly_clearance = undef;

bail_attachment_geometry = undef;
bail_joint_definition = undef;
bail_load_case = undef;

physical_front_reverse_keying_verified = false;
body_setting_xy_registration_verified = false;

// ---------------------------------------------------------------------------
// REFINEMENT 04 SETTING DATA — SOURCE-LOCAL COORDINATES
// [name, cx_svg, cy_svg, face_d_svg, outer_r_svg, gold_r_svg,
//  dark_r_svg, gem_r_svg, material_kind, total_depth_mm,
//  crown_or_dome_mm, pavilion_mm]
//
// Saturn and Neptune use the corrected Refinement 04 midpoint layout.
// Source values are not gemstone purchase specifications.
// ---------------------------------------------------------------------------
scale_mm = 80/1147;
chart_origin_x = 750;
chart_origin_y = 760;

sn_face_d = 3.000;
sn_face_gap = 0.400;
sn_setting_wall = 0.150;
sn_original_center_distance_svg = 42.0345500749;
sn_axis_x = 0.8914095651;
sn_axis_y = 0.4531986179;
sn_mid_x_svg = 623.465;
sn_mid_y_svg = 511.105;
sn_original_center_distance_mm = sn_original_center_distance_svg*scale_mm;
sn_center_offset_mm = (sn_face_d+sn_face_gap-sn_original_center_distance_mm)/2;
sn_half_new_center_distance_mm = sn_original_center_distance_mm/2+sn_center_offset_mm;

DATA = [
 ["Sun",     884.29,  994.23, 56.0, 37.0, 33.0, 29.2, 28.0, "brilliant", 2.383, 0.586, 1.680],
 ["Moon",    504.81,  873.05, 56.0, 37.0, 33.0, 29.2, 28.0, "pearl",     2.148, 0.781, 0],
 ["Mercury", 946.25,  906.56, 40.0, 26.0, 23.0, 21.2, 20.0, "brilliant", 1.702, 0.418, 1.200],
 ["Venus",  1005.03,  917.99, 40.0, 26.0, 23.0, 21.2, 20.0, "brilliant", 1.702, 0.418, 1.200],
 ["Mars",    586.76,  975.07, 48.0, 33.0, 29.0, 25.2, 24.0, "coral",     2.008, 0.837, 0],
 ["Jupiter", 656.89, 1013.44, 48.0, 33.0, 29.0, 25.2, 24.0, "brilliant", 2.042, 0.502, 1.440],
 ["Saturn",  604.73,  520.63, 29.2, 20.0, 18.0, 15.8, 14.6, "brilliant", 1.242, 0.305, 0.876],
 ["Uranus",  480.89,  738.05, 52.0, 35.0, 31.0, 27.2, 26.0, "inlay",     1.088, 0, 0],
 ["Neptune", 642.20,  501.58, 29.2, 20.0, 18.0, 15.8, 14.6, "inlay",     0.611, 0, 0],
 ["Pluto",   912.65,  544.49, 52.0, 35.0, 31.0, 27.2, 26.0, "inlay",     1.088, 0, 0]
];

function is_sn(row) = row[0]=="Saturn" || row[0]=="Neptune";
function face_d(row) = is_sn(row) ? sn_face_d : row[3]*scale_mm;
function gold_r(row) = is_sn(row) ? sn_face_d/2+sn_setting_wall : row[5]*scale_mm;
function outer_r(row) = is_sn(row) ? gold_r(row) : row[4]*scale_mm;
function pocket_r(row) = (face_d(row)+0.060)/2;
function aperture_r(row) = (face_d(row)-0.080)/2;
function total_depth(row) =
  row[0]=="Saturn" ? 0.61*sn_face_d :
  row[0]=="Neptune" ? 0.30*sn_face_d : row[9];
function crown(row) = row[0]=="Saturn" ? 0.15*sn_face_d : row[10];
function pavilion(row) = row[0]=="Saturn" ? 0.43*sn_face_d : row[11];
function ring_axial_depth(row) =
  total_depth(row)+(row[8]=="brilliant" ? 0.100 : row[8]=="inlay" ? 0.050 : 0);
function x_mm(row) =
  row[0]=="Saturn"
    ? (sn_mid_x_svg-chart_origin_x)*scale_mm-sn_axis_x*sn_half_new_center_distance_mm
  : row[0]=="Neptune"
    ? (sn_mid_x_svg-chart_origin_x)*scale_mm+sn_axis_x*sn_half_new_center_distance_mm
  : (row[1]-chart_origin_x)*scale_mm;
function y_mm(row) =
  row[0]=="Saturn"
    ? (chart_origin_y-sn_mid_y_svg)*scale_mm-sn_axis_y*sn_half_new_center_distance_mm
  : row[0]=="Neptune"
    ? (chart_origin_y-sn_mid_y_svg)*scale_mm+sn_axis_y*sn_half_new_center_distance_mm
  : (chart_origin_y-row[2])*scale_mm;
function lip_z(row) =
  row[0]=="Saturn" ? -0.15*sn_face_d :
  row[8]=="brilliant" ? -crown(row) :
  row[8]=="pearl" || row[8]=="coral" ? -row[10] : -0.040;

// ---------------------------------------------------------------------------
// SOURCE-LOCAL SETTING GEOMETRY — RETAINED AS SEPARATE COMPONENTS
// ---------------------------------------------------------------------------
module annulus(ro,ri,z0,h) {
  translate([0,0,z0]) difference() {
    cylinder(r=ro,h=h);
    translate([0,0,-0.01]) cylinder(r=ri,h=h+0.02);
  }
}
module brilliant_stone(d,total,crown_h,pavilion_h) {
  r=d/2;
  girdle=0.03*d;
  table_r=0.55*r;
  rotate_extrude(convexity=10)
    polygon(points=[
      [0,0],[table_r,0],[r,-crown_h],[r,-crown_h-girdle],
      [0.01*r,-total],[0,-total]
    ]);
}
module cabochon_stone(d,total,dome) {
  r=d/2;
  pts=concat([[0,0]],[for(i=[1:24]) let(t=i/24) [r*t,-dome*t*t]],[[r,-total],[0,-total]]);
  rotate_extrude(convexity=10) polygon(points=pts);
}
module inlay_stone(d,total) {
  translate([0,0,-total]) cylinder(d=d,h=total);
}
module setting_ring(row) {
  d=face_d(row);
  ro=gold_r(row);
  ri=pocket_r(row);
  h=ring_axial_depth(row);
  color([0.72,0.52,0.20]) annulus(ro,ri,-h,h);
  color([0.88,0.70,0.34]) annulus(ro,aperture_r(row),lip_z(row)-0.04,0.08);
}
module stone(row) {
  d=face_d(row);
  color(row[8]=="brilliant" ? [0.55,0.20,0.25] :
        row[8]=="pearl" ? [0.92,0.90,0.82] :
        row[8]=="coral" ? [0.70,0.18,0.12] : [0.12,0.12,0.14])
    if(row[8]=="brilliant") brilliant_stone(d,total_depth(row),crown(row),pavilion(row));
    else if(row[8]=="pearl" || row[8]=="coral") cabochon_stone(d,total_depth(row),crown(row));
    else inlay_stone(d,total_depth(row));
}
module setting_assembly(row) {
  translate([x_mm(row),y_mm(row),0]) {
    setting_ring(row);
    stone(row);
  }
}
module ten_setting_assemblies() {
  for(row=DATA) setting_assembly(row);
}

// ---------------------------------------------------------------------------
// BODY DATUM REFERENCE — GHOST ONLY, NEVER EXPORTED AS STRUCTURAL METAL
// ---------------------------------------------------------------------------
module body_target_envelope_reference() {
  %color([0.45,0.48,0.55,0.10])
    translate([0,0,body_rear_z]) cylinder(d=body_od,h=core_depth);
}

// ---------------------------------------------------------------------------
// PARAMETER COMPLETENESS GUARD — NO GAUGES OR PROFILES INVENTED
// ---------------------------------------------------------------------------
function body_core_stack_complete() =
  !is_undef(front_carrier_thickness) &&
  !is_undef(internal_cavity_depth) &&
  !is_undef(backing_plate_thickness);

function reverse_insert_stack_complete() =
  !is_undef(portrait_support_plate_boundary) &&
  !is_undef(portrait_support_plate_thickness) &&
  !is_undef(portrait_fired_enamel_boundary) &&
  !is_undef(portrait_enamel_thickness) &&
  !is_undef(portrait_counter_enamel_thickness) &&
  !is_undef(portrait_receiving_shoulder) &&
  !is_undef(portrait_protective_wall) &&
  !is_undef(portrait_retention_geometry);

module guarded_solid_mode() {
  assert(body_core_stack_complete(),
    "Blocked: front carrier, cavity and backing dimensions remain TBD.");
  assert(abs(front_carrier_thickness+internal_cavity_depth+backing_plate_thickness-core_depth)<0.0001,
    "Blocked: core axial partitions must close to 6.670 mm.");
  assert(!is_undef(setting_source_to_body_delta),
    "Blocked: setting source-to-body Z registration delta is unresolved.");
  assert(body_setting_xy_registration_verified,
    "Blocked: body/setting XY registration is not verified.");
  assert(physical_front_reverse_keying_verified,
    "Blocked: physical front/reverse keying is not verified.");
  assert(reverse_insert_stack_complete(),
    "Blocked: enamel/support/retention interfaces remain incomplete.");
  assert(!is_undef(perimeter_return_section) &&
         !is_undef(perimeter_return_inner_boundary),
    "Blocked: perimeter return remains undefined.");
  assert(!is_undef(bail_attachment_geometry) &&
         !is_undef(bail_joint_definition) &&
         !is_undef(bail_load_case),
    "Blocked: bail attachment/joint/load case remains undefined.");
  assert(false,
    "No structural solid generator exists in v0.1; this file remains an interface/reference model.");
}

// ---------------------------------------------------------------------------
// PLAN COORDINATION OVERLAY — BOTH PORTRAIT CANDIDATES, NOT SELECTED.
// Rectangles are nominal 35.560 x 53.400 mm envelopes, not insert boundaries.
module plan_setting_envelopes() {
  for(row=DATA) translate([x_mm(row),y_mm(row)]) circle(r=outer_r(row));
}
module portrait_plan_candidates() {
  color([0.20,0.65,0.70,0.45]) translate([-17.780,-26.700]) square([35.560,53.400]);
  color([0.80,0.42,0.22,0.45]) translate([-17.780,-22.950]) square([35.560,53.400]);
}
module plan_coordination_overlay() {
  color([0.35,0.38,0.43]) circle(r=body_radius);
  color([0.85,0.72,0.34]) plan_setting_envelopes();
  portrait_plan_candidates();
}

// ---------------------------------------------------------------------------
// DISPLAY MODE
// source_interfaces: actual ten-setting assemblies in their own source frame.
// registered_preview_convention: delta=0 CAD convention preview against ghost body; setting depths extend inward/rearward in negative Z; NOT physical registration.
// registered_preview_physical: intentionally blocked while physical delta is undefined.
// plan_coordination: 2D envelope overlay with both portrait candidates; neither selected.
// body_envelope: ghost Ø80 x 6.670 mm target only; interval Z=[-6.670,0], front at 0.
// solid: guarded and intentionally unavailable until all evidence exists.
// ---------------------------------------------------------------------------
show_mode = "source_interfaces";

if(show_mode=="source_interfaces") {
  ten_setting_assemblies();
}
else if(show_mode=="registered_preview_convention") {
  // This is a labelled design-coordinate convention, not physical datum verification.
  translate([0,0,design_convention_delta]) ten_setting_assemblies();
  body_target_envelope_reference();
}
else if(show_mode=="registered_preview_physical") {
  assert(!is_undef(physical_registration_delta),
    "Blocked: physical source-to-body datum transfer remains UNVERIFIED.");
  translate([0,0,physical_registration_delta]) ten_setting_assemblies();
  body_target_envelope_reference();
}
else if(show_mode=="plan_coordination") {
  plan_coordination_overlay();
}
else if(show_mode=="body_envelope") {
  body_target_envelope_reference();
}
else if(show_mode=="solid") {
  guarded_solid_mode();
}
else {
  assert(false,"Unknown show_mode.");
}

// Protected invariants and source corrections.
assert(body_od==80.000,"Protected body outside diameter changed.");
assert(core_depth==6.670,"Protected core-body depth changed.");
assert(abs(ring_axial_depth(DATA[0])-2.483)<0.0001,"Sun ring depth mismatch.");
assert(abs(ring_axial_depth(DATA[6])-1.930)<0.0001,"Saturn Refinement 04 ring depth mismatch.");
assert(abs(total_depth(DATA[6])-1.830)<0.0001,"Saturn stone depth mismatch.");
assert(abs(ring_axial_depth(DATA[8])-0.950)<0.0001,"Neptune ring depth mismatch.");
assert(abs(sqrt(pow(x_mm(DATA[6])-x_mm(DATA[8]),2)+pow(y_mm(DATA[6])-y_mm(DATA[8]),2))-3.400)<0.001,
  "Saturn-Neptune center spacing mismatch.");
