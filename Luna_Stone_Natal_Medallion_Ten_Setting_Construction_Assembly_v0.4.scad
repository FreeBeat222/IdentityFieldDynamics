// Luna Stone Natal Medallion — Ten Setting Construction Assembly v0.4
// Units: mm. Active Refinement 04 construction-coordinate study; NOT a fabrication release.
//
// PURPOSE
// Side-by-side comparison of:
//   A) archived Refinement 03 historical reference arrangement;
//   B) current Refinement 04 construction arrangement with 3 mm Saturn-Neptune settings.
//
// AUTHORITY
// Refinement 04 is the current authorized construction geometry by Rick's explicit direction.
// Refinement 03 is retained as historical source/baseline only; it does not constrain the updated Refinement 04 construction specification.
// The active default is Refinement 04. The historical Refinement 03 arrangement remains available only as a comparison reference.
//
// CORRECTIONS / EXPLICIT ASSUMPTIONS RELATIVE TO v0.2
// - Uses the audited chart origin (750,760), not the v0.2 y-origin value 750.
// - The alternate Saturn/Neptune setting outer envelope is the actual 3.3 mm OD
//   (3.0 mm face + 0.15 mm radial wall each side), not the smaller original SVG envelope.
// - All other setting source centers and original plan radii remain unchanged.
// - The alternate configuration changes only Saturn/Neptune placement and physical setting dimensions.
// - No front-face source SVG is edited.
//
// $fn controls tessellation only; it is not a manufacturing tolerance.

$fn = 64;

// ACTIVE DEFAULT: render the adopted Refinement 04 construction geometry.
// Set comparison_mode=true to display the historical Refinement 03 baseline beside it.
// Set configuration="refinement03_reference" only for provenance comparison.
comparison_mode = false;
configuration = "refinement04_active";

scale_mm = 80/1147;
chart_origin_x = 750;
chart_origin_y = 760;

// Current Refinement 04 Saturn-Neptune construction parameters.
sn_face_d_alt = 3.000;
sn_face_gap_alt = 0.400;
sn_setting_wall_alt = 0.150;
sn_scale_svg = 1.47303082;
sn_original_center_distance_svg = 42.0345500749;
sn_axis_x = 0.8914095651;
sn_axis_y = 0.4531986179;
sn_mid_x_svg = 623.465;
sn_mid_y_svg = 511.105;
sn_original_center_distance_mm = sn_original_center_distance_svg*scale_mm;
sn_center_offset_mm = (sn_face_d_alt+sn_face_gap_alt-sn_original_center_distance_mm)/2;
sn_half_new_center_distance_mm = sn_original_center_distance_mm/2+sn_center_offset_mm;

// DATA row:
// [name, cx_svg, cy_svg, face_d_svg, outer_r_svg, gold_r_svg,
//  dark_r_svg, gem_r_svg, material_kind, total_depth_mm,
//  crown_or_dome_mm, pavilion_mm]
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
function is_alt(layout) = layout=="refinement04_active";

function face_d(row, layout) =
  is_sn(row) && is_alt(layout) ? sn_face_d_alt : row[3]*scale_mm;

function gold_r(row, layout) =
  is_sn(row) && is_alt(layout)
    ? sn_face_d_alt/2 + sn_setting_wall_alt
    : row[5]*scale_mm;

function outer_r(row, layout) =
  is_sn(row) && is_alt(layout)
    ? gold_r(row,layout)
    : row[4]*scale_mm;

function pocket_r(row, layout) = (face_d(row,layout)+0.060)/2;
function aperture_r(row, layout) = (face_d(row,layout)-0.080)/2;

function total_depth(row, layout) =
  is_sn(row) && is_alt(layout)
    ? (row[0]=="Saturn" ? 0.61*sn_face_d_alt : 0.30*sn_face_d_alt)
    : row[9];

function crown(row, layout) =
  is_sn(row) && is_alt(layout)
    ? (row[0]=="Saturn" ? 0.15*sn_face_d_alt : 0)
    : row[10];

function pavilion(row, layout) =
  is_sn(row) && is_alt(layout)
    ? (row[0]=="Saturn" ? 0.43*sn_face_d_alt : 0)
    : row[11];

function relief(row, layout) =
  total_depth(row,layout)
  + (row[8]=="brilliant" ? 0.100 : row[8]=="inlay" ? 0.050 : 0);

function x_mm(row, layout) =
  row[0]=="Saturn" && is_alt(layout)
    ? (sn_mid_x_svg-chart_origin_x)*scale_mm - sn_axis_x*sn_half_new_center_distance_mm
  : row[0]=="Neptune" && is_alt(layout)
    ? (sn_mid_x_svg-chart_origin_x)*scale_mm + sn_axis_x*sn_half_new_center_distance_mm
  : (row[1]-chart_origin_x)*scale_mm;

function y_mm(row, layout) =
  row[0]=="Saturn" && is_alt(layout)
    ? (chart_origin_y-sn_mid_y_svg)*scale_mm - sn_axis_y*sn_half_new_center_distance_mm
  : row[0]=="Neptune" && is_alt(layout)
    ? (chart_origin_y-sn_mid_y_svg)*scale_mm + sn_axis_y*sn_half_new_center_distance_mm
  : (chart_origin_y-row[2])*scale_mm;

function lip_z(row, layout) =
  is_sn(row) && is_alt(layout) && row[0]=="Saturn"
    ? -0.15*sn_face_d_alt
    : row[8]=="brilliant" ? -crown(row,layout)
    : row[8]=="pearl" || row[8]=="coral" ? -row[10]
    : -0.040;

module annulus(ro, ri, z0, h) {
  translate([0,0,z0]) difference() {
    cylinder(r=ro,h=h);
    translate([0,0,-0.01]) cylinder(r=ri,h=h+0.02);
  }
}

module brilliant_stone(d, total, crown_h, pavilion_h) {
  r=d/2;
  girdle=0.03*d;
  table_r=0.55*r;
  rotate_extrude(convexity=10)
    polygon(points=[
      [0,0], [table_r,0], [r,-crown_h], [r,-crown_h-girdle],
      [0.01*r,-total], [0,-total]
    ]);
}

module cabochon_stone(d,total,dome) {
  r=d/2;
  pts = concat([[0,0]], [for(i=[1:24]) let(t=i/24) [r*t,-dome*t*t]], [[r,-total],[0,-total]]);
  rotate_extrude(convexity=10) polygon(points=pts);
}

module inlay_stone(d,total) {
  translate([0,0,-total]) cylinder(d=d,h=total);
}

module setting_ring(row, layout) {
  d=face_d(row,layout);
  ro=gold_r(row,layout);
  ri=pocket_r(row,layout);
  h=relief(row,layout);
  color([0.72,0.52,0.20]) annulus(ro,ri,-h,h);
  color([0.88,0.70,0.34]) annulus(ro,aperture_r(row,layout),lip_z(row,layout)-0.04,0.08);
}

module stone(row, layout) {
  d=face_d(row,layout);
  color(row[8]=="brilliant" ? [0.55,0.20,0.25] :
        row[8]=="pearl" ? [0.92,0.90,0.82] :
        row[8]=="coral" ? [0.70,0.18,0.12] : [0.12,0.12,0.14])
    if(row[8]=="brilliant") brilliant_stone(d,total_depth(row,layout),crown(row,layout),pavilion(row,layout));
    else if(row[8]=="pearl" || row[8]=="coral") cabochon_stone(d,total_depth(row,layout),crown(row,layout));
    else inlay_stone(d,total_depth(row,layout));
}

module envelope_reference(row, layout) {
  %color([0.2,0.7,0.9,0.25]) cylinder(r=outer_r(row,layout),h=0.02,center=true);
}

module position_assembly(row, layout) {
  translate([x_mm(row,layout),y_mm(row,layout),0]) {
    envelope_reference(row,layout);
    setting_ring(row,layout);
    stone(row,layout);
  }
}

module ten_setting_configuration(layout) {
  for (row=DATA) position_assembly(row,layout);
}

// Optional side-by-side provenance view: 94 mm separation between displayed configurations.
if (comparison_mode) {
  translate([-47,0,0]) ten_setting_configuration("refinement03_reference");
  translate([47,0,0]) ten_setting_configuration("refinement04_active");
} else {
  ten_setting_configuration(configuration);
}
