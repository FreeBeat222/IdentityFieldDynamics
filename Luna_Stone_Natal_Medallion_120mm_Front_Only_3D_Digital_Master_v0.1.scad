// LUNA STONE NATAL MEDALLION
// 120 mm FRONT-ONLY 3D DIGITAL MASTER — v0.1
// Purpose: visual-fidelity model for digital rendering, NOT physical manufacture.
// Source authority: Conjunction Refinement 04 SVG (blob
// cdac165886a17d3c707dfc6e9f3bfc1a41b49484).
// Coordinate mapping: SVG center (750,760), SVG body radius 565 px = 60.00 mm.
// All feature heights below are visual relief parameters, not manufacturing gauges.
// No reverse plate, internal cavity, structural carrier, retainers, or load paths.

$fn = 160;

// ---------- MASTER DISPLAY PARAMETERS ----------
body_diameter = 120;
body_radius = body_diameter/2;
face_substrate_depth = 0.80;   // visual foundation only
relief_z = face_substrate_depth;
px_to_mm = 120/1130;           // 565 px radius maps to 60 mm
show_bail = true;
show_settings = true;
show_decorative_rings = true;
show_gemstones = true;

// SVG front datum: (750,760). SVG Y increases downward.
function sx(px) = (px-750)*px_to_mm;
function sy(py) = (760-py)*px_to_mm;
function sr(rpx) = rpx*px_to_mm;

module annulus(r_outer, r_inner, h, z=relief_z) {
    translate([0,0,z])
        difference() {
            cylinder(h=h, r=r_outer);
            translate([0,0,-0.02]) cylinder(h=h+0.04, r=r_inner);
        }
}

module face_substrate() {
    color([0.075,0.065,0.050])
        cylinder(h=face_substrate_depth, r=body_radius);
}

module decorative_rings() {
    // Radii are mapped directly from the approved Refinement 04 front SVG.
    color([0.78,0.58,0.24]) {
        annulus(sr(565), sr(558), 0.42);
        annulus(sr(555), sr(552), 0.20, relief_z+0.02);
        annulus(sr(548), sr(546), 0.18, relief_z+0.02);
        annulus(sr(445), sr(442), 0.34);
        annulus(sr(438), sr(436), 0.20, relief_z+0.02);
        annulus(sr(430), sr(427), 0.30);
        annulus(sr(425), sr(423), 0.18, relief_z+0.02);
    }
}

module gem_cap(x, y, r, gem_color) {
    // Low domed digital gemstone; faceting/refraction remains a later rendering pass.
    translate([x,y,relief_z+0.48])
        color(gem_color)
            intersection() {
                scale([r*0.78, r*0.78, r*0.42]) sphere(r=1, $fn=48);
                translate([-r,-r,0]) cube([2*r,2*r,r*0.42]);
            }
}

module setting(px, py, outer_r_px, gem_r_px, gem_color) {
    x=sx(px); y=sy(py);
    ro=sr(outer_r_px);
    ri=sr(gem_r_px);
    translate([x,y,0]) {
        // Dark shadow/recess halo and raised gold bezel.
        color([0.035,0.030,0.022])
            translate([0,0,relief_z]) cylinder(h=0.36,r=ro*1.10);
        color([0.80,0.61,0.27])
            translate([0,0,relief_z+0.12])
                difference() {
                    cylinder(h=0.58,r=ro);
                    translate([0,0,-0.02]) cylinder(h=0.62,r=ro*0.82);
                }
        color([0.10,0.075,0.040])
            translate([0,0,relief_z+0.13])
                cylinder(h=0.16,r=ro*0.80);
    }
    if (show_gemstones) gem_cap(x,y,ri,gem_color);
}

module planetary_settings() {
    // Centers and setting/gem radii transcribed from Refinement 04 SVG.
    setting(884.29, 994.23, 37, 28, [0.72,0.08,0.13]); // Sun
    setting(504.81, 873.05, 37, 28, [0.86,0.84,0.76]); // Moon
    setting(946.25, 906.56, 26, 20, [0.04,0.55,0.28]); // Mercury
    setting(1005.03,917.99, 26, 20, [0.78,0.86,0.96]); // Venus
    setting(586.76, 975.07, 33, 24, [0.70,0.20,0.10]); // Mars
    setting(656.89,1013.44, 33, 24, [0.88,0.66,0.12]); // Jupiter
    // Refinement 04 applies a 1.47303082 SVG group transform to each setting.
    // Use the transformed center and radii, not the source coordinates inside the group.
    setting(601.73801, 522.15115, 23.65,21.50,[0.10,0.28,0.72]); // Saturn (transformed)
    setting(480.89, 738.05, 35, 26, [0.08,0.22,0.27]); // Uranus
    setting(645.19199, 500.05885, 23.65,21.50,[0.10,0.30,0.34]); // Neptune (transformed)
    setting(912.65, 544.49, 35, 26, [0.10,0.22,0.30]); // Pluto
}

module bail_visual() {
    // Simplified raised front-view bail loop, dimensioned from the SVG silhouette.
    // It is a presentation feature; the chain artwork is not yet modeled.
    translate([0,67.5,0]) {
        color([0.79,0.59,0.25])
            translate([0,0,relief_z])
                difference() {
                    scale([7.45,8.4,1]) cylinder(h=0.85,r=1);
                    translate([0,0,-0.02])
                        scale([4.15,5.8,1]) cylinder(h=0.90,r=1);
                }
        color([0.93,0.79,0.48])
            translate([0,0,relief_z+0.86])
                cylinder(h=0.12,r=1.0);
    }
}

module front_master() {
    face_substrate();
    if (show_decorative_rings) decorative_rings();
    if (show_settings) planetary_settings();
    if (show_bail) bail_visual();
}

front_master();

// ---------- SOURCE-BASED CHECKS ----------
assert(body_diameter == 120, "120 mm digital master diameter must remain fixed.");
assert(px_to_mm*565 == 60, "SVG body radius mapping must remain 60 mm.");
