// LUNA STONE NATAL MEDALLION — 120 mm DIGITAL MASTER
// Parametric body architecture prototype v0.1
// Source basis: Digital Engineering Drawing 120mm v1.0
// Front authority: Conjunction Refinement 03 (unchanged; integration pending)
//
// IMPORTANT STATUS:
// - This is an editable parametric CAD source for the core body architecture.
// - 2/6/2 mm stack, 2 mm return wall, 8x12x2 mm lug pads are the drawing's
//   selected DIGITAL design parameters, not certified physical specifications.
// - Lug pad placement is an approximate interpretation of the reverse-view
//   schematic and remains a provisional location pending coordinate definition.
// - Portrait aperture uses the native image alpha silhouette, scaled to 53.34 x 80.10 mm.
//   It remains a candidate fit profile, not final approval.
// - No gemstone seats, retention geometry, reliefs, inscriptions, or load-rated bail
//   are represented in this first body-architecture model.
// - Units: millimetres.

$fn = 192;

// ---------- MASTER PARAMETERS ----------
body_diameter = 120.00;
back_plate_thickness = 2.00;
return_wall_radial = 2.00;
return_wall_axial = 6.00;
face_carrier_thickness = 2.00;

portrait_aperture_width = 53.34;
portrait_aperture_height = 80.10;
portrait_aperture_enabled = true;

// Lug pad envelope from drawing schedule. Positions are provisional.
lug_pad_width = 8.00;
lug_pad_length = 12.00;
lug_pad_thickness = 2.00;
lug_pad_center_x = 13.33;      // PROVISIONAL placement from reverse schematic
lug_pad_center_y = 53.00;      // PROVISIONAL placement from reverse schematic
lug_pad_enabled = true;

// Select: "assembly", "back_plate", "return_wall", "face_carrier", "lug_pads"
show_part = "assembly";

// ---------- DERIVED PARAMETERS ----------
body_radius = body_diameter / 2;
cavity_radius = body_radius - return_wall_radial;
core_depth = back_plate_thickness + return_wall_axial + face_carrier_thickness;

// ---------- GEOMETRY MODULES ----------
module portrait_cutout_2d() {
    // Derived from the native PNG alpha contour (alpha >= 128), simplified to 1 px.
    // Profile SVG uses mm dimensions and is centered on the body datum.
    translate([-portrait_aperture_width/2, -portrait_aperture_height/2])
        import("portrait_oval_candidate_native_aperture_profile_v0.1.svg");
}

module back_plate() {
    difference() {
        cylinder(h=back_plate_thickness, r=body_radius);
        if (portrait_aperture_enabled)
            translate([0, 0, -0.05])
                linear_extrude(height=back_plate_thickness+0.10)
                    portrait_cutout_2d();
    }
}

module perimeter_return() {
    // Annular wall joins the back plate to the face carrier.
    translate([0, 0, back_plate_thickness])
        difference() {
            cylinder(h=return_wall_axial, r=body_radius);
            translate([0, 0, -0.05])
                cylinder(h=return_wall_axial+0.10, r=cavity_radius);
        }
}

module face_carrier() {
    // Full circular carrier. Front artwork and setting apertures are later layers.
    translate([0, 0, back_plate_thickness + return_wall_axial])
        cylinder(h=face_carrier_thickness, r=body_radius);
}

module lug_pad_pair() {
    // Pads are separate modeled features pending exact attachment/position engineering.
    for (sx = [-1, 1]) {
        translate([sx*lug_pad_center_x - lug_pad_width/2,
                   lug_pad_center_y - lug_pad_length/2,
                   back_plate_thickness - 0.20])
            cube([lug_pad_width, lug_pad_length, lug_pad_thickness]);
    }
}

module assembly() {
    union() {
    color("silver") back_plate();
    color("dimgray") perimeter_return();
    color("gainsboro") face_carrier();
    if (lug_pad_enabled)
        color("gold") lug_pad_pair();
    }
}

// ---------- OUTPUT ----------
if (show_part == "assembly") assembly();
else if (show_part == "back_plate") back_plate();
else if (show_part == "return_wall") perimeter_return();
else if (show_part == "face_carrier") face_carrier();
else if (show_part == "lug_pads") lug_pad_pair();

// ---------- DESIGN-BASIS ASSERTIONS ----------
assert(body_diameter == 120.00, "This file is the 120 mm digital master.");
assert(core_depth == 10.00, "Core stack must remain 10 mm in this revision.");
assert(cavity_radius > 0, "Return wall leaves no internal cavity.");
