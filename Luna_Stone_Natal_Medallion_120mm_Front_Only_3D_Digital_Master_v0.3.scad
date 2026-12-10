// LUNA STONE NATAL MEDALLION
// 120 mm FRONT-ONLY 3D DIGITAL MASTER — v0.3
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
show_bail = false;          // excluded from final circular-face presentation
show_chain = false;         // excluded from final circular-face presentation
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
    // Relational and coordinate linework is placed below the planetary objects.
    source_linework();
    portrait_bezel();
    if (show_settings) planetary_settings();
    // Glyphs and labels remain above the settings for legibility.
    source_typography();
    if (show_chain) source_chain();
    if (show_bail) source_bail();
}

front_master();



// ---------- REFINEMENT 04 FRONT-FACE LINEWORK + TYPOGRAPHY ----------
// All 55 SVG line elements are retained as source-coordinate segments.
// Line color index: 0 gold divider, 1 muted gold/dashed, 2 ivory axis,
// 3 blue aspect, 4 red aspect. Stroke widths and dash patterns map from SVG.
source_lines = [
    [598.90, 341.44, 561.54, 237.98, 3.00, 0, 0, 0],
    [409.86, 473.07, 325.78, 402.14, 3.00, 0, 0, 0],
    [311.96, 681.58, 203.69, 662.19, 3.00, 0, 0, 0],
    [331.44, 911.10, 227.98, 948.46, 3.00, 0, 0, 0],
    [463.07, 1100.14, 392.14, 1184.22, 3.00, 0, 0, 0],
    [671.58, 1198.04, 652.19, 1306.31, 3.00, 0, 0, 0],
    [901.10, 1178.56, 938.46, 1282.02, 3.00, 0, 0, 0],
    [1090.14, 1046.93, 1174.22, 1117.86, 3.00, 0, 0, 0],
    [1188.04, 838.42, 1296.31, 857.81, 3.00, 0, 0, 0],
    [1168.56, 608.90, 1272.02, 571.54, 3.00, 0, 0, 0],
    [1036.93, 419.86, 1107.86, 335.78, 3.00, 0, 0, 0],
    [828.42, 321.96, 847.81, 213.69, 3.00, 0, 0, 0],
    [435.00, 760.00, 320.00, 760.00, 2.00, 1, 7, 7],
    [455.82, 872.63, 348.43, 913.75, 2.00, 1, 7, 7],
    [506.30, 959.59, 417.33, 1032.45, 2.00, 1, 7, 7],
    [591.15, 1032.02, 533.16, 1131.32, 2.00, 1, 7, 7],
    [734.61, 1074.62, 728.99, 1189.49, 2.00, 1, 7, 7],
    [949.23, 1003.99, 1021.97, 1093.07, 2.00, 1, 7, 7],
    [1065.00, 760.00, 1180.00, 760.00, 2.00, 1, 7, 7],
    [1044.18, 647.37, 1151.57, 606.25, 2.00, 1, 7, 7],
    [993.70, 560.41, 1082.67, 487.55, 2.00, 1, 7, 7],
    [908.85, 487.98, 966.84, 388.68, 2.00, 1, 7, 7],
    [765.39, 445.38, 771.01, 330.51, 2.00, 1, 7, 7],
    [550.77, 516.01, 478.03, 426.93, 2.00, 1, 7, 7],
    [520.00, 760.00, 195.00, 760.00, 4.00, 2, 0, 0],
    [980.00, 760.00, 1305.00, 760.00, 4.00, 2, 0, 0],
    [865.98, 561.39, 1029.87, 280.73, 4.00, 2, 0, 0],
    [634.02, 958.61, 470.13, 1239.27, 4.00, 2, 0, 0],
    [849.04, 982.97, 540.06, 884.31, 3.20, 3, 0, 0],
    [865.48, 962.37, 623.47, 511.11, 3.20, 3, 0, 0],
    [853.06, 974.39, 510.44, 756.81, 3.20, 4, 0, 0],
    [867.97, 961.02, 623.47, 511.11, 3.20, 3, 0, 0],
    [541.70, 875.85, 920.33, 904.59, 3.20, 4, 0, 0],
    [541.66, 876.36, 979.13, 915.67, 3.20, 4, 0, 0],
    [517.64, 838.35, 623.47, 511.11, 3.20, 3, 0, 0],
    [971.77, 911.53, 979.50, 913.03, 3.20, 4, 0, 0],
    [920.71, 911.43, 619.18, 968.89, 3.20, 3, 0, 0],
    [943.85, 880.67, 915.88, 579.34, 3.20, 3, 0, 0],
    [979.26, 921.51, 619.46, 970.61, 3.20, 3, 0, 0],
    [998.78, 892.75, 921.05, 578.47, 3.20, 3, 0, 0],
    [573.30, 944.94, 495.16, 770.01, 3.20, 4, 0, 0],
    [590.60, 942.29, 623.47, 511.11, 3.20, 4, 0, 0],
    [606.68, 948.76, 891.53, 572.40, 3.20, 3, 0, 0],
    [500.61, 709.14, 623.47, 511.11, 3.20, 4, 0, 0],
    [512.83, 723.73, 880.71, 558.81, 3.20, 4, 0, 0],
    [623.47, 511.11, 878.08, 539.01, 3.20, 4, 0, 0],
    [853.84, 973.21, 558.17, 769.09, 3.20, 4, 0, 0],
    [623.47, 511.11, 548.87, 744.48, 3.20, 4, 0, 0],
    [514.00, 749.39, 529.86, 754.82, 3.20, 4, 0, 0],
    [881.52, 957.33, 854.58, 598.92, 3.20, 4, 0, 0],
    [994.30, 894.31, 860.04, 597.52, 3.20, 3, 0, 0],
    [605.32, 947.78, 844.38, 596.20, 3.20, 3, 0, 0],
    [623.47, 511.11, 837.86, 579.08, 3.20, 4, 0, 0],
    [513.20, 724.60, 838.61, 589.12, 3.20, 4, 0, 0],
    [883.29, 563.55, 866.80, 574.26, 3.20, 4, 0, 0]
];

source_text = [
    ["♈", 464.29000, 349.67000, 40, 0],
    ["♉", 297.40000, 547.51000, 40, 0],
    ["♊", 251.79000, 802.27000, 40, 0],
    ["♋", 339.67000, 1045.71000, 40, 0],
    ["♌", 537.51000, 1212.60000, 40, 0],
    ["♍", 792.27000, 1258.21000, 40, 0],
    ["♎", 1035.71000, 1170.33000, 40, 0],
    ["♏", 1202.60000, 972.49000, 40, 0],
    ["♐", 1248.21000, 717.73000, 40, 0],
    ["♑", 1160.33000, 474.29000, 40, 0],
    ["♒", 962.49000, 307.40000, 40, 0],
    ["♓", 707.73000, 261.79000, 40, 0],
    ["1", 384.20000, 827.63000, 27, 0],
    ["2", 428.27000, 946.75000, 27, 0],
    ["3", 508.49000, 1042.94000, 27, 0],
    ["4", 644.09000, 1116.60000, 27, 0],
    ["5", 866.29000, 1113.36000, 27, 0],
    ["6", 1086.09000, 919.47000, 27, 0],
    ["7", 1115.80000, 692.37000, 27, 0],
    ["8", 1071.73000, 573.25000, 27, 0],
    ["9", 991.51000, 477.06000, 27, 0],
    ["10", 855.91000, 403.40000, 27, 0],
    ["11", 633.71000, 406.64000, 27, 0],
    ["12", 413.91000, 600.53000, 27, 0],
    ["ASC", 160.00000, 760.00000, 22, 0],
    ["DSC", 1340.00000, 760.00000, 22, 0],
    ["MC", 1047.52000, 250.51000, 22, 0],
    ["IC", 452.48000, 1269.49000, 22, 0],
    ["ASC", 545.00000, 760.50000, 11, 0],
    ["MC", 853.38000, 583.47000, 11, 0],
    ["☉", 884.29000, 995.03000, 23, 1],
    ["☾", 504.81000, 873.85000, 23, 1],
    ["☿", 946.25000, 907.19000, 18, 1],
    ["♀", 1005.03000, 918.62000, 18, 1],
    ["♂", 586.76000, 975.81000, 21, 1],
    ["♃", 656.89000, 1014.18000, 21, 1],
    ["♄", 601.73801, 522.88770, 17, 1],
    ["♅", 480.89000, 738.82000, 22, 1],
    ["♆", 645.19199, 500.79537, 17, 1],
    ["♇", 912.65000, 545.26000, 22, 1]
];

module source_segment(x1,y1,x2,y2,width_px,z=relief_z+0.30) {
    // Rounded 2D stroke rendered as a shallow raised metal trace.
    hull() {
        translate([sx(x1),sy(y1),z]) cylinder(h=0.055,r=sr(width_px/2),$fn=12);
        translate([sx(x2),sy(y2),z]) cylinder(h=0.055,r=sr(width_px/2),$fn=12);
    }
}

module source_linework() {
    colors = [ [0.78,0.58,0.24], [0.68,0.52,0.28], [1.00,0.91,0.70], [0.30,0.56,0.85], [0.85,0.29,0.27] ];
    for (v = source_lines) {
        color(colors[v[5]]) {
            dx=v[2]-v[0]; dy=v[3]-v[1]; len=sqrt(dx*dx+dy*dy);
            if (v[6] > 0 && v[7] > 0) {
                count=ceil(len/(v[6]+v[7]));
                for (i=[0:count-1]) {
                    t0=i*(v[6]+v[7])/len;
                    t1=min((i*(v[6]+v[7])+v[6])/len,1);
                    if (t0 < 1) source_segment(v[0]+dx*t0,v[1]+dy*t0,v[0]+dx*t1,v[1]+dy*t1,v[4]);
                }
            } else source_segment(v[0],v[1],v[2],v[3],v[4]);
        }
    }
}

module source_typography() {
    for (v = source_text) {
        // The final field flags planetary glyphs; all source glyphs remain upright.
        color(v[4] == 1 ? [0.96,0.88,0.68] : [0.91,0.79,0.52])
            translate([sx(v[1]),sy(v[2]),relief_z+0.37])
                linear_extrude(height=0.055)
                    text(v[0],size=sr(v[3]),font="DejaVu Sans:style=Bold",halign="center",valign="center");
    }
}



// ---------- SOURCE-MAPPED PORTRAIT BEZEL + CHAIN ----------
// Refinement 04 center medallion: circular dark portrait/enamel field, r=230 px.
module portrait_bezel() {
    color([0.035,0.032,0.026])
        translate([0,0,relief_z+0.025]) cylinder(h=0.10,r=sr(230));
    color([0.78,0.58,0.24])
        annulus(sr(230),sr(226),0.34,relief_z+0.13);
    color([0.96,0.86,0.62])
        annulus(sr(224),sr(222.8),0.12,relief_z+0.15);
}

// Chain ellipses are copied from the SVG's 32 individual link centers/angles.
chain_links = [
    [380.0, 55.0, 47.0],
    [398.8, 74.1, 43.9],
    [417.9, 91.4, 40.6],
    [437.2, 107.0, 37.0],
    [456.8, 120.8, 33.2],
    [476.7, 132.8, 29.1],
    [496.8, 143.0, 24.7],
    [517.2, 151.4, 20.2],
    [537.9, 158.1, 15.5],
    [558.8, 163.0, 10.8],
    [580.0, 166.1, 5.9],
    [601.5, 167.4, 1.2],
    [623.2, 167.0, -3.5],
    [645.2, 164.8, -8.0],
    [667.5, 160.8, -12.3],
    [690.0, 155.0, -16.4],
    [1120.0, 55.0, 133.0],
    [1101.2, 74.1, 136.1],
    [1082.1, 91.4, 139.4],
    [1062.8, 107.0, 143.0],
    [1043.2, 120.8, 146.8],
    [1023.3, 132.8, 150.9],
    [1003.2, 143.0, 155.3],
    [982.8, 151.4, 159.8],
    [962.1, 158.1, 164.5],
    [941.2, 163.0, 169.2],
    [920.0, 166.1, 174.1],
    [898.5, 167.4, 178.8],
    [876.8, 167.0, -176.5],
    [854.8, 164.8, -172.0],
    [832.5, 160.8, -167.7],
    [810.0, 155.0, -163.6]
];
module source_chain() {
    color([0.79,0.59,0.25])
        for (v=chain_links)
            translate([sx(v[0]),sy(v[1]),relief_z+0.12])
                rotate([0,0,-v[2]])
                    difference() {
                        scale([sr(12),sr(6.5),1]) cylinder(h=0.62,r=1,$fn=32);
                        translate([0,0,-0.02])
                            scale([sr(8.5),sr(3.0),1]) cylinder(h=0.66,r=1,$fn=32);
                    }
}



// ---------- REFINEMENT 04 BAIL SILHOUETTE ----------
// Polygon samples follow the source SVG cubic Bezier bail silhouette.
bail_outline = [
        [-7.43363, 59.89381],
        [-7.5672, 61.98908],
        [-7.46681, 64.05199],
        [-7.09762, 66.08006],
        [-6.42478, 68.0708],
        [-5.41344, 70.02171],
        [-4.02876, 71.93031],
        [-2.2359, 73.79411],
        [0, 75.61062],
        [2.2359, 73.79411],
        [4.02876, 71.93031],
        [5.41344, 70.02171],
        [6.42478, 68.0708],
        [7.09762, 66.08006],
        [7.46681, 64.05199],
        [7.5672, 61.98908],
        [4.0354, 59.89381],
        [4.07107, 61.71343],
        [3.94248, 63.36007],
        [3.65459, 64.8499],
        [3.21239, 66.19912],
        [2.62085, 67.42388],
        [1.88496, 68.54038],
        [1.00968, 69.56478],
        [0, 70.51327],
        [-1.00968, 69.56478],
        [-1.88496, 68.54038],
        [-2.62085, 67.42388],
        [-3.21239, 66.19912],
        [-3.65459, 64.8499],
        [-3.94248, 63.36007],
        [-4.07107, 61.71343],
        [-7.433628318584071, 59.89380530973451]
];
module source_bail() {
    color([0.72,0.51,0.20])
        translate([0,0,relief_z]) linear_extrude(height=0.95) polygon(points=bail_outline);
    // Highlight rails follow the inner arch and lower crossbar in the source SVG.
    color([0.96,0.88,0.66]) {
        hull() {
            translate([sx(699),sy(190),relief_z+0.96]) cylinder(h=0.045,r=sr(1.5),$fn=12);
            translate([sx(698),sy(142),relief_z+0.96]) cylinder(h=0.045,r=sr(1.5),$fn=12);
        }
        hull() {
            translate([sx(698),sy(142),relief_z+0.96]) cylinder(h=0.045,r=sr(1.5),$fn=12);
            translate([sx(750),sy(78),relief_z+0.96]) cylinder(h=0.045,r=sr(1.5),$fn=12);
        }
        hull() {
            translate([sx(750),sy(78),relief_z+0.96]) cylinder(h=0.045,r=sr(1.5),$fn=12);
            translate([sx(801),sy(190),relief_z+0.96]) cylinder(h=0.045,r=sr(1.5),$fn=12);
        }
    }
}

// ---------- SOURCE-BASED CHECKS ----------
assert(body_diameter == 120, "120 mm digital master diameter must remain fixed.");
assert(px_to_mm*565 == 60, "SVG body radius mapping must remain 60 mm.");
