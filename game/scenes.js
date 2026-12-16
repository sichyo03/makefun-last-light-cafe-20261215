// Three giant-shape scenes. Each returns one SVG picture; side B flips
// exactly seven large, fair differences listed in `diffs` (percent coords).
function rect(x,y,w,h,f,r){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f}"/>`;}
function circ(x,y,r,f){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;}
function tri(x,y,w,h,f){return `<polygon points="${x},${y+h} ${x+w/2},${y} ${x+w},${y+h}" fill="${f}"/>`;}
function emoji(x,y,size,ch){return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle">${ch}</text>`;}
function cloud(x,y,s){return circ(x,y,42*s,"#ffffff")+circ(x+55*s,y+8*s,34*s,"#ffffff")+circ(x-55*s,y+10*s,32*s,"#ffffff");}
function sun(x,y,r,f){let rays="";for(let i=0;i<8;i++){const a=i*Math.PI/4;rays+=`<line x1="${x+Math.cos(a)*(r+8)}" y1="${y+Math.sin(a)*(r+8)}" x2="${x+Math.cos(a)*(r+34)}" y2="${y+Math.sin(a)*(r+34)}" stroke="${f}" stroke-width="13" stroke-linecap="round"/>`;}return rays+circ(x,y,r,f);}

function harborScene(b){
  const s=[];
  s.push(rect(0,0,800,600,b?"#8ed8ff":"#57b8ff"));
  s.push(sun(105,105,52,b?"#ff8c00":"#ffd60a"));                    // 1 sun colour
  s.push(cloud(330,95,1)); s.push(cloud(620,80,.85));
  if(!b) s.push(emoji(470,190,74,"🕊️"));                            // 2 bird missing
  s.push(rect(0,430,800,170,"#0077b6"));
  s.push(rect(0,430,800,16,"#90e0ef"));
  // lighthouse, huge on the right
  s.push(rect(620,190,95,250,"#ffffff"));
  s.push(rect(620,240,95,42,"#e63946")); s.push(rect(620,330,95,42,"#e63946"));
  s.push(tri(605,120,125,75,"#101828"));
  s.push(circ(667,205,24,b?"#7CFC00":"#ffd60a"));                   // 3 lamp colour
  s.push(rect(645,385,46,55,"#101828"));
  // big boat centre-left
  s.push(`<polygon points="120,455 430,455 380,535 175,535" fill="${b?"#9d4edd":"#e63946"}"/>`); // 4 hull colour
  s.push(rect(262,285,16,175,"#6f4518"));
  s.push(`<polygon points="286,292 286,448 405,448" fill="#ffffff"/>`);
  s.push(`<polygon points="254,310 254,448 155,448" fill="${b?"#ffd60a":"#ffffff"}"/>`);        // 5 sail colour
  s.push(emoji(270,272,58,b?"🏴‍☠️":"🚩"));                          // 6 flag
  s.push(circ(225,492,20,"#ffffff")); s.push(circ(300,492,20,"#ffffff"));
  if(b) s.push(circ(375,492,20,"#ffffff"));                         // 7 extra porthole
  s.push(emoji(90,545,66,"🐙")); s.push(emoji(540,560,60,"🐢"));
  s.push(rect(455,400,120,34,"#ffb703")); s.push(rect(478,366,74,34,"#fb8500"));
  return s.join("");
}

function rocketScene(b){
  const s=[];
  s.push(rect(0,0,800,600,b?"#1b1035":"#241447"));
  const stars=[[70,80],[180,150],[650,70],[730,180],[520,110],[90,280],[700,320]];
  stars.forEach((p,i)=>{ if(b&&i===3) return; s.push(emoji(p[0],p[1],52,"⭐")); }); // 1 star missing
  s.push(circ(690,105,b?38:58,"#f1fa8c"));                          // 2 moon shrinks
  s.push(circ(672,92,12,"#d9d98a")); s.push(circ(706,122,9,"#d9d98a"));
  s.push(emoji(120,120,84,b?"🪐":"🌍"));                            // 3 planet swaps
  s.push(rect(0,500,800,100,"#3a2a6b"));
  s.push(circ(120,545,34,"#574b90")); s.push(circ(660,555,42,"#574b90"));
  // giant rocket centre
  s.push(`<path d="M400 60 C490 170 495 330 470 455 L330 455 C305 330 310 170 400 60Z" fill="#f8f9fa"/>`);
  s.push(`<path d="M400 60 C445 120 470 190 480 260 L320 260 C330 190 355 120 400 60Z" fill="${b?"#00c2ff":"#e63946"}"/>`); // 4 nose colour
  s.push(circ(400,330,52,"#101828")); s.push(circ(400,330,40,b?"#7CFC00":"#57b8ff"));           // 5 window colour
  s.push(`<polygon points="332,390 250,500 345,470" fill="#e63946"/>`);
  s.push(`<polygon points="468,390 550,500 455,470" fill="${b?"#ffd60a":"#e63946"}"/>`);        // 6 fin colour
  s.push(tri(360,455,80,95,"#ff8c00")); s.push(tri(378,455,44,62,"#ffd60a"));
  s.push(emoji(180,470,92,"👨‍🚀"));
  if(!b) s.push(emoji(625,475,84,"🤖"));                            // 7 robot missing
  s.push(rect(560,420,90,60,"#ffb703")); s.push(emoji(605,468,46,"📦"));
  return s.join("");
}

function farmScene(b){
  const s=[];
  s.push(rect(0,0,800,600,"#8ed8ff"));
  s.push(sun(705,100,50,"#ffd60a"));
  s.push(cloud(180,90,1)); s.push(cloud(450,70,.8));
  s.push(rect(0,400,800,200,"#38b000"));
  s.push(rect(0,400,800,18,"#70e000"));
  // giant barn left
  s.push(rect(60,240,270,210,b?"#4361ee":"#d90429"));               // 1 barn colour
  s.push(tri(40,150,310,100,"#6f4518"));
  s.push(rect(150,330,95,120,"#ffffff")); s.push(rect(163,343,69,107,"#6f4518"));
  s.push(rect(95,270,55,55,"#ffd60a")); s.push(rect(245,270,55,55,b?"#101828":"#ffd60a"));       // 2 window dark
  s.push(emoji(195,225,64,b?"🐷":"🐓"));                            // 3 roof animal
  // giant tree right
  s.push(rect(640,320,42,140,"#6f4518"));
  s.push(circ(660,250,105,"#2d9d2d")); s.push(circ(585,300,66,"#38b000")); s.push(circ(735,300,66,"#38b000"));
  s.push(circ(620,225,17,"#e63946")); s.push(circ(700,270,17,"#e63946"));
  if(!b) s.push(circ(660,315,17,"#e63946"));                        // 4 apple missing
  s.push(emoji(455,470,110,"🐄"));
  s.push(emoji(545,545,76,b?"🐑":"🐖"));                            // 5 animal swaps
  s.push(emoji(105,545,72,"🌻")); s.push(emoji(185,560,60,"🌻"));
  if(b) s.push(emoji(265,545,72,"🌻"));                             // 6 extra sunflower
  s.push(rect(380,300,150,26,"#ffb703")); s.push(rect(395,326,18,80,"#6f4518")); s.push(rect(497,326,18,80,"#6f4518"));
  s.push(emoji(455,292,62,b?"🎃":"🧺"));                            // 7 basket -> pumpkin
  return s.join("");
}

const SCENES=[
 {name:"⚓ HARBOR",draw:harborScene,diffs:[
   {x:13,y:17,label:"sun turned orange"},{x:59,y:27,label:"bird vanished"},
   {x:83,y:34,label:"lighthouse lamp turned green"},{x:34,y:82,label:"boat hull turned purple"},
   {x:26,y:63,label:"small sail turned yellow"},{x:34,y:42,label:"flag turned pirate"},
   {x:47,y:82,label:"extra porthole appeared"}]},
 {name:"🚀 ROCKET YARD",draw:rocketScene,diffs:[
   {x:91,y:27,label:"a star vanished"},{x:86,y:17,label:"moon shrank"},
   {x:15,y:17,label:"Earth became Saturn"},{x:50,y:30,label:"rocket nose turned blue"},
   {x:50,y:55,label:"window turned green"},{x:62,y:74,label:"right fin turned yellow"},
   {x:78,y:76,label:"robot vanished"}]},
 {name:"🌻 BIG FARM",draw:farmScene,diffs:[
   {x:24,y:57,label:"barn turned blue"},{x:34,y:50,label:"barn window went dark"},
   {x:24,y:35,label:"rooster became a pig"},{x:82,y:52,label:"an apple vanished"},
   {x:68,y:88,label:"pig became a sheep"},{x:33,y:88,label:"extra sunflower grew"},
   {x:57,y:46,label:"basket became a pumpkin"}]}
];
