// LUNA STONE NATAL MEDALLION — FRONT/REVERSE COORDINATION v0.2
// 2D coordinate reference only; NOT structural CAD or fabrication geometry.
// Authorities: Refinement 04 SVG + Ten-Setting Construction Assembly v0.4.
// Current chart origin (750,760); scale 80/1147 mm per SVG unit.
// Provisional reverse view: x_r=-x_f; y_r=+y_f. Physical keying unverified.
// Both nominal portrait envelopes shown; neither candidate selected.
$fn=96;
body_r=40;
DATA=[
 ["Sun",-9.366347,-16.336879,2.580645],
 ["Moon",17.101308,-7.884917,2.580645],
 ["Mercury",-13.687881,-10.222145,1.813426],
 ["Venus",-17.787620,-11.019355,1.813426],
 ["Mars",11.385527,-15.000523,2.301656],
 ["Jupiter",6.494159,-17.676722,2.301656],
 ["Saturn",10.340854,16.589283,1.650000],
 ["Uranus",18.769660,1.530950,2.441151],
 ["Neptune",7.310061,18.130159,1.650000],
 ["Pluto",-11.344377,15.031212,2.441151]
];
module body(){circle(r=body_r);}
module settings(){for(p=DATA) translate([p[1],p[2]]) circle(r=p[3]);}
module portrait_A(){translate([-17.780,-26.700]) square([35.560,53.400]);}
module portrait_B(){translate([-17.780,-22.950]) square([35.560,53.400]);}
module bail_reference(){for(p=[[-9.417,34.417],[-4.667,31.417],[4.667,31.417],[9.417,34.417],[-4.667,32.917],[4.667,32.917]]) translate(p) circle(r=0.20);}
color("#b98e37") body();
color("#d8bd72") settings();
color("#369c91") portrait_A();
color("#c27a48") portrait_B();
color("#e98755") bail_reference();
assert(body_r==40,"Body radius must remain 40 mm.");
