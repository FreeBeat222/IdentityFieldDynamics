// Luna Stone Natal Medallion — Ten Setting Interface Assembly v0.2
// Preliminary parametric CAD source. Units: mm.
// Plan-view coordinates and concentric radii derive from immutable Refinement 03 SVG.
// Saturn/Neptune physical settings use the verified Refinement 04 midpoint layout.
// Their original station midpoint and original graphic envelopes remain independent references.
// This is a setting-interface study model, NOT a fabrication release.
// Decorative SVG edge-pad circles are intentionally not modeled as physical keeper tabs.
// The SVG pad circles extend beyond some first-circle envelopes; new retainers remain inside gold-ring boundaries.

$fn = 48;
scale_mm = 80/1147;
show_outer_envelopes = true;
show_setting_rings = true;
show_custom_stones = true;

// Saturn–Neptune alternate physical setting layout (80 mm edition).
sn_face_d = 3.000;
sn_clear_gap = 0.400;
sn_setting_wall = 0.150;
sn_original_center_distance = 42.0345500749*scale_mm;
sn_axis_x = 0.8914095651;
sn_axis_y = 0.4531986179;
sn_mid_x = (623.465-750)*scale_mm;
sn_mid_y = (750-511.105)*scale_mm;
sn_center_offset = (sn_face_d+sn_clear_gap-sn_original_center_distance)/2;

// Each row: [name, cx_svg, cy_svg, face_d_svg, outer_r_svg, gold_r_svg,
//            dark_r_svg, gem_r_svg, material_kind, total_depth_mm,
//            crown_or_dome_mm, pavilion_mm]
DATA = [
 ["Sun",     884.29, 994.23, 56.0, 37.0, 33.0, 29.2, 28.0, "brilliant", 2.383, 0.586, 1.680],
 ["Moon",    504.81, 873.05, 56.0, 37.0, 33.0, 29.2, 28.0, "pearl",     2.148, 0.781, 0],
 ["Mercury", 946.25, 906.56, 40.0, 26.0, 23.0, 21.2, 20.0, "brilliant", 1.702, 0.418, 1.200],
 ["Venus",  1005.03, 917.99, 40.0, 26.0, 23.0, 21.2, 20.0, "brilliant", 1.702, 0.418, 1.200],
 ["Mars",    586.76, 975.07, 48.0, 33.0, 29.0, 25.2, 24.0, "coral",     2.008, 0.837, 0],
 ["Jupiter", 656.89,1013.44, 48.0, 33.0, 29.0, 25.2, 24.0, "brilliant", 2.042, 0.502, 1.440],
 ["Saturn",  604.73, 520.63, 29.2, 20.0, 18.0, 15.8, 14.6, "brilliant", 1.242, 0.305, 0.876],
 ["Uranus",  480.89, 738.05, 52.0, 35.0, 31.0, 27.2, 26.0, "inlay",     1.088, 0, 0],
 ["Neptune", 642.20, 501.58, 29.2, 20.0, 18.0, 15.8, 14.6, "inlay",     0.611, 0, 0],
 ["Pluto",   912.65, 544.49, 52.0, 35.0, 31.0, 27.2, 26.0, "inlay",     1.088, 0, 0]
];

function is_sn(row) = row[0]=="Saturn" || row[0]=="Neptune";
function D(row) = is_sn(row) ? sn_face_d : row[3]*scale_mm;
function outer_r(row) = row[4]*scale_mm;
function gold_r(row) = is_sn(row) ? sn_face_d/2+sn_setting_wall : row[5]*scale_mm;
function pocket_r(row) = (D(row)+0.060)/2;
function aperture_r(row) = (D(row)-0.080)/2;
function total_depth(row) = row[0]=="Saturn" ? 0.61*sn_face_d : row[0]=="Neptune" ? 0.30*sn_face_d : row[9];
function crown(row) = row[0]=="Saturn" ? 0.15*sn_face_d : row[10];
function pavilion(row) = row[0]=="Saturn" ? 0.43*sn_face_d : row[11];
function relief(row) = total_depth(row) + (row[8]=="brilliant" ? 0.100 : row[8]=="inlay" ? 0.050 : 0);
function x_mm(row) = row[0]=="Saturn" ? sn_mid_x-sn_axis_x*(sn_original_center_distance/2+sn_center_offset) : row[0]=="Neptune" ? sn_mid_x+sn_axis_x*(sn_original_center_distance/2+sn_center_offset) : (row[1]-750)*scale_mm;
function y_mm(row) = row[0]=="Saturn" ? sn_mid_y-sn_axis_y*(sn_original_center_distance/2+sn_center_offset) : row[0]=="Neptune" ? sn_mid_y+sn_axis_y*(sn_original_center_distance/2+sn_center_offset) : (750-row[2])*scale_mm;
function lip_z(row) = row[0]=="Saturn" ? -0.15*sn_face_d : row[8]=="brilliant" ? -row[10] : row[8]=="pearl" || row[8]=="coral" ? -row[10] : -0.040;

module annulus(ro, ri, z0, h) {
  translate([0,0,z0]) difference() {
    cylinder(r=ro,h=h);
    translate([0,0,-0.01]) cylinder(r=ri,h=h+0.02);
  }
}

module brilliant_stone(d, total, crown, pavilion) {
  r=d/2;
  girdle=0.03*d;
  table_r=0.55*r;
  // Revolved section: table, crown, girdle, pavilion and small culet.
  rotate_extrude(convexity=10)
    polygon(points=[
      [0,0], [table_r,0], [r,-crown], [r,-crown-girdle],
      [0.01*r,-total], [0,-total]
    ]);
}

module cabochon_stone(d,total,dome) {
  r=d/2;
  // Smooth parabolic dome from apex to full-diameter edge, then flat back.
  pts = concat([[0,0]], [for(i=[1:24]) let(t=i/24) [r*t,-dome*t*t]], [[r,-total],[0,-total]]);
  rotate_extrude(convexity=10) polygon(points=pts);
}

module inlay_stone(d,total) {
  translate([0,0,-total]) cylinder(d=d,h=total);
}

module setting_ring(row) {
  // Ring wall and retaining lip remain inside the SVG gold-ring radius. Existing decorative pad circles are excluded from physical retention.
  d=D(row); ro=gold_r(row); ri=pocket_r(row); h=relief(row);
  // Continuous annular wall / seat surround.
  color([0.72,0.52,0.20]) annulus(ro,ri,-h,h);
  // Retaining lip at the material-specific edge datum.
  // This overlaps the stone edge by 0.040 mm nominally; intentional contact is not a clearance.
  color([0.88,0.70,0.34]) annulus(ro,aperture_r(row),lip_z(row)-0.04,0.08);
}

module stone(row) {
  d=D(row);
  color(row[8]=="brilliant" ? [0.55,0.20,0.25] : row[8]=="pearl" ? [0.92,0.90,0.82] : row[8]=="coral" ? [0.70,0.18,0.12] : [0.12,0.12,0.14])
  if(row[8]=="brilliant") brilliant_stone(d,total_depth(row),crown(row),pavilion(row));
  else if(row[8]=="pearl" || row[8]=="coral") cabochon_stone(d,total_depth(row),crown(row));
  else inlay_stone(d,total_depth(row));
}

module envelope_reference(row) {
  %color([0.2,0.7,0.9,0.25]) cylinder(r=outer_r(row),h=0.02,center=true);
}

module position_assembly(row) {
  translate([x_mm(row),y_mm(row),0]) {
    if(show_outer_envelopes) envelope_reference(row);
    if(show_setting_rings) setting_ring(row);
    if(show_custom_stones) stone(row);
  }
}

// Ten independent setting assemblies; Saturn/Neptune physical centers follow Refinement 04.
for (row=DATA) position_assembly(row);