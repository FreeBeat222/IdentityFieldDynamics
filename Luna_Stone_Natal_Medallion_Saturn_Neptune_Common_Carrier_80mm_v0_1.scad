// LUNA STONE NATAL MEDALLION
// Saturn–Neptune common carrier — 80 mm edition
// Parametric construction study v0.1
// Units: mm. Digital geometry only; not a fabrication release.
//
// AUTHORITY
// Front-face coordinates: Refinement 04.
// Setting dimensions: adopted Saturn–Neptune study in Master Project Control.
// 80 mm core-body depth: 6.67 mm.
// This file creates the continuous common carrier envelope beneath the two
// independent setting assemblies. It does NOT merge the two seats or retainers.
//
// DERIVED VALUES
// Setting face diameter = 3.000
// Radial setting wall = 0.150
// Setting outer diameter = 3.300
// Face gap = 0.400
// Center spacing = 3.400
// Carrier footprint = convex hull of the two 3.300 mm setting envelopes.
// No additional bridge width, wall gauge, or transition thickness is invented.
//
// IMPORTANT DESIGN DISTINCTION
// The capsule-shaped carrier is a continuous shared structural volume.
// The two seat/retainer assemblies remain independent components and are
// referenced here only by their station datums. The 0.100 mm gap between the
// nominal outer setting envelopes is NOT used as a structural web.
//
// MATERIAL ALPHA TG/01
// This v0.1 file defines carrier geometry, not a solved material field.
// TG/01 compositional/phase topology is to be mapped onto this carrier volume
// after the full carrier/body interfaces are integrated. No material property
// values, strength claims, bond performance, or physical validation are implied.

$fn = 96;

body_depth = 6.67;             // adopted 80 mm nominal core-body depth
face_diameter = 3.000;
face_gap = 0.400;
setting_radial_wall = 0.150;
setting_outer_diameter = face_diameter + 2*setting_radial_wall;
setting_center_spacing = face_diameter + face_gap;

// Refinement 04 chart mapping; source SVG viewBox 1500 x 1500.
scale_mm = 80/1147;
chart_origin_x = 750;
chart_origin_y = 760;
sn_mid_x_svg = 623.465;
sn_mid_y_svg = 511.105;
sn_axis_x = 0.8914095651;
sn_axis_y = 0.4531986179;
sn_half_center_spacing = setting_center_spacing/2;

sn_mid_x = (sn_mid_x_svg-chart_origin_x)*scale_mm;
sn_mid_y = (chart_origin_y-sn_mid_y_svg)*scale_mm;

saturn_x = sn_mid_x - sn_axis_x*sn_half_center_spacing;
saturn_y = sn_mid_y - sn_axis_y*sn_half_center_spacing;
neptune_x = sn_mid_x + sn_axis_x*sn_half_center_spacing;
neptune_y = sn_mid_y + sn_axis_y*sn_half_center_spacing;

// Carrier footprint: exact convex hull of the two setting outer envelopes.
// This gives a continuous, tangent capsule without assigning an arbitrary
// neck width or relying on the 0.100 mm inter-setting clearance.
module common_carrier_footprint() {
    hull() {
        translate([saturn_x, saturn_y]) circle(d=setting_outer_diameter);
        translate([neptune_x, neptune_y]) circle(d=setting_outer_diameter);
    }
}

// Full-depth continuous carrier. Top datum is z=0; carrier extends rearward.
module common_carrier() {
    linear_extrude(height=body_depth)
        common_carrier_footprint();
}

// Independent seat station references. These are visual datums only;
// the production seat/retainer solids remain separately defined components.
module independent_setting_datums() {
    for (p = [[saturn_x,saturn_y],[neptune_x,neptune_y]]) {
        translate([p[0],p[1],0])
            %cylinder(d=setting_outer_diameter,h=0.20);
    }
}

module dimensions_and_axes() {
    %translate([saturn_x,saturn_y,0])
        cylinder(d=face_diameter,h=0.02);
    %translate([neptune_x,neptune_y,0])
        cylinder(d=face_diameter,h=0.02);
}

color([0.76,0.55,0.24]) common_carrier();
independent_setting_datums();
dimensions_and_axes();
