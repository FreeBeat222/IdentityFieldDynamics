// LUNA STONE NATAL MEDALLION — 80 mm TEN-SETTING CORE INTEGRATION STUDY v0.1
// Digital geometry / interface envelope only. NOT a fabrication release.
// Units: mm. Refinement 04 is the sole active face-geometry authority.
// Core envelope: 80.000 mm OD x 6.670 mm nominal depth.
// The envelope is a spatial reference, NOT an approved solid-body architecture.
// Face-carrier thickness, perimeter-return section, backing thickness, joints,
// and all minimum structural sections remain TBD. No gauge is invented here.
//
// Interface basis: Ten 3D Setting Interface Engineering Basis v0.2.
// Saturn/Neptune override: 3.000 mm faces, 0.400 mm face gap, 3.300 mm
// setting OD, 3.400 mm center spacing, separate 3.060 mm seats and 2.920 mm
// retaining apertures.

$fn = 96;
body_od = 80.000;
core_depth = 6.670;
scale_mm = 80/1147;
chart_origin_x = 750;
chart_origin_y = 760;
sn_mid_x_svg = 623.465;
sn_mid_y_svg = 511.105;
sn_axis_x = 0.8914095651;
sn_axis_y = 0.4531986179;
sn_face_d = 3.000;
sn_face_gap = 0.400;
sn_setting_od = 3.300;
sn_center_spacing = 3.400;
sn_seat_d = 3.060;
sn_aperture_d = 2.920;
sn_saturn_relief = 1.480;
sn_neptune_relief = 0.950;
sn_mid_x = (sn_mid_x_svg-chart_origin_x)*scale_mm;
sn_mid_y = (chart_origin_y-sn_mid_y_svg)*scale_mm;
saturn_x = sn_mid_x - sn_axis_x*sn_center_spacing/2;
saturn_y = sn_mid_y - sn_axis_y*sn_center_spacing/2;
neptune_x = sn_mid_x + sn_axis_x*sn_center_spacing/2;
neptune_y = sn_mid_y + sn_axis_y*sn_center_spacing/2;

// [name, x_svg, y_svg, face_D, pocket_D, aperture_D, relief_depth,
//  outer_envelope_D, gold_ring_D, material]
DATA = [
 ["Sun",     884.29,  994.23, 3.9058, 3.966, 3.826, 2.483, 5.161, 4.603, "brilliant"],
 ["Moon",    504.81,  873.05, 3.9058, 3.966, 3.826, 2.148, 5.161, 4.603, "pearl"],
 ["Mercury", 946.25,  906.56, 2.7899, 2.850, 2.710, 1.802, 3.627, 3.208, "brilliant"],
 ["Venus",  1005.03,  917.99, 2.7899, 2.850, 2.710, 1.802, 3.627, 3.208, "brilliant"],
 ["Mars",    586.76,  975.07, 3.3479, 3.408, 3.268, 2.008, 4.603, 4.045, "coral"],
 ["Jupiter", 656.89, 1013.44, 3.3479, 3.408, 3.268, 2.142, 4.603, 4.045, "brilliant"],
 ["Saturn",  0,0, 3.000, 3.060, 2.920, 1.480, 3.300, 3.300, "brilliant"],
 ["Uranus",  480.89,  738.05, 3.6269, 3.687, 3.547, 1.138, 4.882, 4.324, "inlay"],
 ["Neptune", 0,0, 3.000, 3.060, 2.920, 0.950, 3.300, 3.300, "inlay"],
 ["Pluto",   912.65,  544.49, 3.6269, 3.687, 3.547, 1.138, 4.882, 4.324, "inlay"]
];

function px(row) = row[0]=="Saturn" ? saturn_x : row[0]=="Neptune" ? neptune_x : (row[1]-chart_origin_x)*scale_mm;
function py(row) = row[0]=="Saturn" ? saturn_y : row[0]=="Neptune" ? neptune_y : (chart_origin_y-row[2])*scale_mm;
function pface(row) = row[0]=="Saturn" || row[0]=="Neptune" ? 3.000 : row[3];
function ppocket(row) = row[0]=="Saturn" || row[0]=="Neptune" ? 3.060 : row[4];
function paperture(row) = row[0]=="Saturn" || row[0]=="Neptune" ? 2.920 : row[5];
function prel(row) = row[0]=="Saturn" ? sn_saturn_relief : row[0]=="Neptune" ? sn_neptune_relief : row[6];
function pouter(row) = row[0]=="Saturn" || row[0]=="Neptune" ? 3.300 : row[7];
function pgold(row) = row[0]=="Saturn" || row[0]=="Neptune" ? 3.300 : row[8];

module body_envelope() {
    // Reference boundary only. No material allocation or wall schedule implied.
    %color([0.65,0.65,0.68,0.10]) translate([0,0,-core_depth]) cylinder(d=body_od,h=core_depth);
}

module setting_location(row) {
    x=px(row); y=py(row);
    translate([x,y,0]) {
        // Setting envelope and gold-ring boundary as reference cylinders.
        %color([0.85,0.67,0.28,0.18]) cylinder(d=pouter(row),h=0.04,center=true);
        %color([0.95,0.78,0.35,0.24]) cylinder(d=pgold(row),h=0.06,center=true);
        // Pocket envelope from front datum rearward; not a finished toolpath.
        color([0.20,0.55,0.85,0.25]) translate([0,0,-prel(row)]) cylinder(d=ppocket(row),h=prel(row));
        // Retaining aperture reference ring; section/gauge remains TBD.
        color([0.88,0.68,0.27,0.85]) difference() {
            cylinder(d=pgold(row),h=0.08);
            translate([0,0,-0.001]) cylinder(d=paperture(row),h=0.082);
        }
    }
}

module sn_common_carrier_plan() {
    // Plan-view shared carrier footprint only; thickness and section TBD.
    color([0.78,0.55,0.22,0.35]) hull() {
        translate([saturn_x,saturn_y,0]) cylinder(d=sn_setting_od,h=0.05);
        translate([neptune_x,neptune_y,0]) cylinder(d=sn_setting_od,h=0.05);
    }
}

module assembly() {
    body_envelope();
    for (row=DATA) setting_location(row);
    sn_common_carrier_plan();
}

show_part = "assembly"; // assembly | body_envelope | settings | sn_plan
if (show_part=="assembly") assembly();
else if (show_part=="body_envelope") body_envelope();
else if (show_part=="settings") for (row=DATA) setting_location(row);
else if (show_part=="sn_plan") sn_common_carrier_plan();

assert(body_od==80.000,"Body OD is protected at 80.000 mm.");
assert(core_depth==6.670,"Nominal core-body depth is protected at 6.670 mm.");
assert(abs(sqrt(pow(saturn_x-neptune_x,2)+pow(saturn_y-neptune_y,2))-3.400)<0.00001,"Saturn-Neptune center spacing mismatch.");
assert(abs(sqrt(pow(saturn_x-sn_mid_x,2)+pow(saturn_y-sn_mid_y,2))-1.700)<0.00001,"Saturn station offset mismatch.");
