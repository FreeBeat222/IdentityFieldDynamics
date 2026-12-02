// LUNA STONE NATAL MEDALLION — 80 mm DIMENSION-NEUTRAL BODY TOPOLOGY v0.1
// Status: coordination topology / datum model only. NOT a structural solid,
// dimensioned shop drawing, fabrication release, or structural validation.
//
// Governing controls:
// - Refinement 04 is the active astronomical/front-face authority.
// - Body OD = 80.000 mm.
// - Nominal core-body depth = 6.670 mm.
// - Reverse plan datum: origin at body center; +X right, +Y toward bail.
// - Front/reverse physical keying remains provisional.
// - Both portrait candidates remain active; neither is selected.
// - All material sections, alloys, joints, tolerances and process parameters TBD.
//
// This file deliberately renders only coordinate envelopes and reference
// boundaries. It does NOT invent front-carrier, backing, return, portrait
// retention, or bail geometry. The 6.670 mm cylinder is a translucent datum
// envelope only, not a solid-body proposal.
//
// Units: mm.

$fn = 120;

// ---------------------------------------------------------------------------
// PROTECTED BODY DATUMS
// ---------------------------------------------------------------------------
body_od = 80.000;
body_radius = body_od/2;
core_depth = 6.670;

// Reverse-view coordinate system from the controlled R1 datum schedule.
body_origin = [0,0];

// ---------------------------------------------------------------------------
// UNRESOLVED ARCHITECTURAL PARAMETERS — INTENTIONALLY UNASSIGNED
// Assign only after supported section and interface evidence exists.
// ---------------------------------------------------------------------------
front_carrier_section = undef;
backing_section = undef;
perimeter_return_section = undef;
perimeter_return_inner_radius = undef;
backing_inner_boundary = undef;
internal_cavity_depth = undef;

portrait_support_plate_thickness = undef;
portrait_enamel_thickness = undef;
portrait_counter_enamel_thickness = undef;
portrait_insert_outside_contour = undef;
portrait_retention_boundary = undef;
portrait_receiving_shoulder = undef;
portrait_protective_wall = undef;
portrait_assembly_clearance = undef;

bail_attachment_geometry = undef;
bail_joint_definition = undef;
bail_load_case = undef;

front_to_body_transform_verified = false;
reverse_to_body_transform_verified = false;

// ---------------------------------------------------------------------------
// TEN SETTING ENVELOPES — REVERSE DATUM COORDINATES
// Centers and radii from the current ten-setting interface / reverse
// reconciliation records. These are plan-envelope references, not complete
// three-dimensional gemstone or setting solids.
//
// [name, x, y, envelope_radius]
// ---------------------------------------------------------------------------
SETTINGS = [
    ["Sun",      -9.366347, -16.336879, 2.580645],
    ["Moon",     17.101308,  -7.884917, 2.580645],
    ["Mercury", -13.687881, -10.222145, 1.813426],
    ["Venus",   -17.787620, -11.019355, 1.813426],
    ["Mars",     11.385527, -15.000523, 2.301656],
    ["Jupiter",   6.494159, -17.676722, 2.301656],
    ["Saturn",   10.340854,  16.589283, 1.650000],
    ["Uranus",   18.769660,   1.530950, 2.441151],
    ["Neptune",   7.310061,  18.130159, 1.650000],
    ["Pluto",   -11.344377,  15.031212, 2.441151]
];

// ---------------------------------------------------------------------------
// PORTRAIT ENVELOPES — TWO DISTINCT VARIANTS
// Nominal 35.56 x 53.40 mm coordination envelopes only.
// They are NOT the native-alpha artwork contour or manufactured insert edge.
// ---------------------------------------------------------------------------
portrait_width = 35.560;
portrait_height = 53.400;
portrait_A_center = [0.000, 0.000];
portrait_B_center = [0.000, 3.750];

// Schematic bail reference points from the reverse datum schedule.
// These are not attachment centers, lug boundaries, or engineered geometry.
BAIL_REFERENCE_POINTS = [
    [-9.417,34.417],
    [-4.667,31.417],
    [ 4.667,31.417],
    [ 9.417,34.417],
    [-4.667,32.917],
    [ 4.667,32.917]
];

// ---------------------------------------------------------------------------
// DISPLAY CONTROLS
// ---------------------------------------------------------------------------
show_mode = "plan"; // plan | core_envelope
show_settings = true;
show_portrait_A = true;
show_portrait_B = true;
show_bail_reference = true;
show_center_axes = true;

// ---------------------------------------------------------------------------
// REFERENCE GEOMETRY
// ---------------------------------------------------------------------------
module body_boundary_2d() {
    // Draw the body perimeter as a ring, not a filled disk that masks overlays.
    difference() {
        circle(r=body_radius);
        circle(r=body_radius-0.10);
    }
}

module center_axes_2d() {
    color([0.55,0.55,0.55,0.75]) {
        square([body_od,0.08], center=true);
        square([0.08,body_od], center=true);
    }
}

module setting_envelopes_2d() {
    for (p = SETTINGS) {
        color([0.82,0.62,0.24,0.85])
            translate([p[1],p[2]]) circle(r=p[3]);
        color([0.25,0.55,0.85,0.9])
            translate([p[1],p[2]]) circle(r=0.18);
    }
}

module portrait_envelope_A_2d() {
    color([0.15,0.65,0.60,0.35])
        translate(portrait_A_center)
            scale([portrait_width/2, portrait_height/2])
                circle(r=1);
}

module portrait_envelope_B_2d() {
    color([0.85,0.42,0.20,0.35])
        translate(portrait_B_center)
            scale([portrait_width/2, portrait_height/2])
                circle(r=1);
}

module bail_reference_2d() {
    color([0.90,0.35,0.20,0.9])
        for (p = BAIL_REFERENCE_POINTS)
            translate(p) circle(r=0.20);
}

module plan_datum() {
    if (show_center_axes) center_axes_2d();
    color([0.75,0.60,0.30,0.9]) body_boundary_2d();
    if (show_settings) setting_envelopes_2d();
    if (show_portrait_A) portrait_envelope_A_2d();
    if (show_portrait_B) portrait_envelope_B_2d();
    if (show_bail_reference) bail_reference_2d();
}

module core_envelope_reference() {
    // Transparent reference envelope only; not a proposed solid body.
    %color([0.55,0.58,0.64,0.12])
        translate([0,0,-core_depth])
            cylinder(d=body_od,h=core_depth);
}

// ---------------------------------------------------------------------------
// AXIAL ACCOUNTING — SYMBOLIC, NOT A SECTION ALLOCATION
// Required future relationship:
// front_carrier_section + internal_cavity_depth + backing_section
//     = core_depth
// All three component values remain undefined.
// ---------------------------------------------------------------------------
function axial_accounting_complete() =
    !is_undef(front_carrier_section) &&
    !is_undef(internal_cavity_depth) &&
    !is_undef(backing_section);

module guarded_future_solid_mode() {
    assert(axial_accounting_complete(),
        "Solid mode blocked: front carrier, cavity depth and backing section are TBD.");
    assert(front_to_body_transform_verified && reverse_to_body_transform_verified,
        "Solid mode blocked: physical front/reverse keying transforms are unverified.");
    assert(!is_undef(perimeter_return_section) &&
           !is_undef(perimeter_return_inner_radius),
        "Solid mode blocked: perimeter-return section and inner boundary are TBD.");
    assert(!is_undef(portrait_support_plate_thickness) &&
           !is_undef(portrait_retention_boundary),
        "Solid mode blocked: portrait support/retention geometry is TBD.");
    assert(!is_undef(bail_attachment_geometry) && !is_undef(bail_joint_definition),
        "Solid mode blocked: bail attachment geometry and joint are TBD.");
    assert(abs(front_carrier_section + internal_cavity_depth +
               backing_section - core_depth) < 0.0001,
        "Axial allocation must close to the protected 6.670 mm core depth.");
}

// ---------------------------------------------------------------------------
// OUTPUT
// ---------------------------------------------------------------------------
if (show_mode == "plan") {
    plan_datum();
}
else if (show_mode == "core_envelope") {
    core_envelope_reference();
    plan_datum();
}
else if (show_mode == "solid") {
    // Deliberately unavailable until all guarded parameters are evidenced.
    guarded_future_solid_mode();
}
else {
    assert(false, "Unknown show_mode. Use plan, core_envelope, or solid.");
}

// Protected datum assertions.
assert(body_od == 80.000, "Body OD is a protected 80.000 mm datum.");
assert(core_depth == 6.670, "Nominal core-body depth is a protected 6.670 mm datum.");
assert(abs(portrait_width-35.560) < 0.0001 &&
       abs(portrait_height-53.400) < 0.0001,
       "Portrait coordination envelope dimensions changed.");
