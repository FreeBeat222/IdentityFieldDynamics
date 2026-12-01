// LUNA STONE NATAL MEDALLION
// Saturn–Neptune integrated common carrier — 80 mm edition
// Parametric CAD integration study v0.2
// Units: mm. Digital geometry only; NOT a fabrication release.
//
// AUTHORITIES
// Refinement 04; 3.000 mm faces; 0.400 mm face gap; 0.150 mm radial
// envelope allowance; 3.300 mm setting OD; 3.400 mm center spacing.
// Seat pocket = face diameter + 0.060 mm. Core-body depth = 6.670 mm.
// Saturn: 61% total depth, 15% crown, 43% pavilion, 3% girdle.
// Neptune: flat-backed mother-of-pearl inlay, 30% total depth.
//
// INTEGRATION CHANGE FROM v0.1
// One continuous capsule-shaped 6.670 mm carrier with TWO independent,
// profile-derived seat cavities. Separate retaining lips remain independently
// parameterized. No 0.100 mm setting-wall gap is used as a structural web.
//
// DERIVED GEOMETRY (not structural allowables)
// Seat pocket diameter = 3.060 mm.
// Radial carrier section = (3.300-3.060)/2 = 0.120 mm.
// Full-diameter inter-seat web = 3.400-3.060 = 0.340 mm.
// These are geometric consequences, NOT approved minimum gauges or evidence
// of structural adequacy. Material/process, tolerances and load cases unresolved.
//
// COORDINATES
// Carrier front/girdle datum z=0; core extends to z=-6.670 mm.
// Saturn crown projects to z=+0.450 mm; girdle/pavilion extend rearward.
// Neptune face is at z=0; flat back extends rearward.

$fn = 128;
body_depth = 6.670;
face_d = 3.000;
face_gap = 0.400;
setting_radial_envelope = 0.150;
setting_od = face_d + 2*setting_radial_envelope;
center_spacing = face_d + face_gap;
seat_d = face_d + 0.060;
seat_r = seat_d/2;
setting_r = setting_od/2;

saturn_total = 0.61*face_d;
saturn_crown = 0.15*face_d;
saturn_girdle = 0.03*face_d;
saturn_pavilion = 0.43*face_d;
saturn_culet_d = 0.01*face_d;
saturn_axial_clearance = 0.100;
neptune_total = 0.30*face_d;
neptune_bedding = 0.050;

// Refinement 04 shared station and axis.
scale_mm = 80/1147;
chart_origin_x = 750;
chart_origin_y = 760;
sn_mid_x_svg = 623.465;
sn_mid_y_svg = 511.105;
sn_axis_x = 0.8914095651;
sn_axis_y = 0.4531986179;
sn_mid_x = (sn_mid_x_svg-chart_origin_x)*scale_mm;
sn_mid_y = (chart_origin_y-sn_mid_y_svg)*scale_mm;
saturn_x = sn_mid_x - sn_axis_x*center_spacing/2;
saturn_y = sn_mid_y - sn_axis_y*center_spacing/2;
neptune_x = sn_mid_x + sn_axis_x*center_spacing/2;
neptune_y = sn_mid_y + sn_axis_y*center_spacing/2;

// z=0 is the carrier front/girdle datum. Saturn crown rises to +0.450 mm.
module saturn_stone() {
    r=face_d/2;
    table_r=0.55*r;
    culet_r=saturn_culet_d/2;
    color([0.12,0.24,0.62])
    rotate_extrude(convexity=10)
        polygon(points=[
            [0,saturn_crown], [table_r,saturn_crown],
            [r,0], [r,-saturn_girdle],
            [culet_r,-saturn_girdle-saturn_pavilion],
            [0,-saturn_girdle-saturn_pavilion]
        ]);
}

module neptune_stone() {
    color([0.08,0.09,0.13])
        translate([0,0,-neptune_total]) cylinder(d=face_d,h=neptune_total);
}

// Two independent cavities in the same continuous carrier.
module saturn_seat_cavity() {
    union() {
        translate([0,0,-saturn_girdle])
            cylinder(d=seat_d,h=saturn_girdle+0.002);
        rotate_extrude(convexity=10)
            polygon(points=[
                [0,-saturn_girdle], [seat_r,-saturn_girdle],
                [saturn_culet_d/2+0.030,-saturn_girdle-saturn_pavilion-saturn_axial_clearance],
                [0,-saturn_girdle-saturn_pavilion-saturn_axial_clearance]
            ]);
    }
}

module neptune_seat_cavity() {
    translate([0,0,-neptune_total-neptune_bedding])
        cylinder(d=seat_d,h=neptune_total+neptune_bedding+0.002);
}

module carrier_footprint() {
    hull() {
        translate([saturn_x,saturn_y]) circle(d=setting_od);
        translate([neptune_x,neptune_y]) circle(d=setting_od);
    }
}

module common_carrier() {
    difference() {
        translate([0,0,-body_depth])
            linear_extrude(height=body_depth) carrier_footprint();
        translate([saturn_x,saturn_y,0]) saturn_seat_cavity();
        translate([neptune_x,neptune_y,0]) neptune_seat_cavity();
    }
}

module annular_lip(ro,ri,z0,h) {
    translate([0,0,z0]) difference() {
        cylinder(r=ro,h=h);
        translate([0,0,-0.002]) cylinder(r=ri,h=h+0.004);
    }
}

module saturn_retainer() {
    // Aperture = face D - 0.080 mm; nominal radial overlap = 0.040 mm.
    color([0.88,0.70,0.34])
        annular_lip(setting_r,(face_d-0.080)/2,-0.020,0.080);
}

module neptune_retainer() {
    color([0.88,0.70,0.34])
        annular_lip(setting_r,(face_d-0.080)/2,-0.080,0.080);
}

show_part = "assembly"; // assembly | carrier | stones | retainers

module assembly() {
    color([0.76,0.55,0.24]) common_carrier();
    translate([saturn_x,saturn_y,0]) saturn_stone();
    translate([neptune_x,neptune_y,0]) neptune_stone();
    translate([saturn_x,saturn_y,0]) saturn_retainer();
    translate([neptune_x,neptune_y,0]) neptune_retainer();
}

if (show_part=="assembly") assembly();
else if (show_part=="carrier") color([0.76,0.55,0.24]) common_carrier();
else if (show_part=="stones") {
    translate([saturn_x,saturn_y,0]) saturn_stone();
    translate([neptune_x,neptune_y,0]) neptune_stone();
}
else if (show_part=="retainers") {
    translate([saturn_x,saturn_y,0]) saturn_retainer();
    translate([neptune_x,neptune_y,0]) neptune_retainer();
}

assert(body_depth==6.670,"80 mm core-body depth changed unexpectedly.");
assert(abs(setting_od-3.300)<0.000001,"Setting envelope must remain 3.300 mm.");
assert(abs(center_spacing-3.400)<0.000001,"Center spacing must remain 3.400 mm.");
assert(abs(seat_d-3.060)<0.000001,"Seat pocket diameter must remain face D + 0.060 mm.");
assert(center_spacing>seat_d,"Independent seat cavities must not intersect in plan.");
