/* Forge pictures: simple drawings used by lessons ({k:'learn'} cards and questions with pic:'name').
   Parts are marked data-p="name" so a lesson can highlight one in orange (hl:'name').
   Labels are in class="lbl": shown on teaching cards, hidden on questions unless the question sets lbl:1. */
const PICS={};
{
const W='<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" font-family="Nunito,Arial,sans-serif" font-weight="800"><rect width="320" height="200" rx="14" fill="#eef2f6"/>';
const E='</svg>';
const ST=' fill="#9aa6b2" stroke="#4b5561" stroke-width="1.5"';
const LT=' fill="#c5cdd5" stroke="#4b5561" stroke-width="1.5"';
const CON=' fill="#cfc9bf" stroke="#a39c90"';
const T=(x,y,s,a,sz)=>'<text x="'+x+'" y="'+y+'" font-size="'+(sz||13)+'" fill="#1f2a36" stroke="#eef2f6" stroke-width="4" paint-order="stroke" text-anchor="'+(a||'start')+'">'+s+'</text>';
const LN=(x1,y1,x2,y2)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#1f2a36" stroke-width="1.2"/>';
const L=s=>'<g class="lbl">'+s+'</g>';
const P=(n,s)=>'<g data-p="'+n+'">'+s+'</g>';
const R=(x,y,w,h,st)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(st||ST)+'/>';
const BAR=(x1,y1,x2,y2,w)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#9aa6b2" stroke-width="'+(w||5)+'" stroke-linecap="round"/>';

/* ---------- steel pieces ---------- */
PICS.frame=W+R(36,172,80,20,CON)+R(204,172,80,20,CON)+
 P('anchor',R(62,158,4,26,' fill="#59636e"')+R(86,158,4,26,' fill="#59636e"')+R(230,158,4,26,' fill="#59636e"')+R(254,158,4,26,' fill="#59636e"'))+
 P('baseplate',R(56,165,40,7)+R(224,165,40,7))+
 P('column',R(69,46,14,119)+R(237,46,14,119))+
 P('beam',R(52,32,216,14))+
 P('brace',BAR(84,156,236,58,6))+
 L(T(160,24,'Beam','middle')+T(258,110,'Column')+T(170,132,'Brace')+T(100,160,'Base plate')+T(122,190,'Anchor bolts')+LN(120,186,92,178))+E;

PICS.conn=W+P('column',R(30,12,22,176)+R(52,12,10,176,LT))+
 P('beam',R(74,70,236,10)+R(74,80,236,44,LT)+R(74,124,236,10))+
 P('clip',R(62,84,40,36))+
 P('bolt','<circle cx="86" cy="94" r="5" fill="#3e4751"/><circle cx="86" cy="110" r="5" fill="#3e4751"/>')+
 L(T(46,198,'Column','middle')+T(220,108,'Beam','middle')+T(112,52,'Clip angle')+LN(116,56,92,84)+T(112,166,'Bolts')+LN(114,156,90,114))+E;

PICS.base=W+R(40,140,240,52,CON)+
 P('grout',R(80,132,160,8,' fill="#e6e1d8" stroke="#a39c90"'))+
 P('anchor',R(100,100,6,84,' fill="#3e4751"')+R(214,100,6,84,' fill="#3e4751"')+R(94,112,18,8,' fill="#3e4751"')+R(208,112,18,8,' fill="#3e4751"'))+
 P('baseplate',R(84,120,152,12))+
 P('column',R(136,14,48,106))+
 L(T(196,60,'Column')+T(246,112,'Base plate')+LN(248,116,234,124)+T(16,96,'Anchor bolt')+LN(60,100,98,112)+T(246,148,'Grout')+LN(248,144,236,136)+T(160,176,'Concrete','middle'))+E;

PICS.stair=W+R(10,182,110,6,' fill="#b7b0a5"')+R(232,64,82,6,' fill="#b7b0a5"')+
 P('stringer','<polygon points="28,182 52,182 232,84 232,62"'+ST+'/>')+
 P('tread',[[52,163],[78,149],[104,135],[130,121],[156,107],[182,93],[208,79]].map(p=>R(p[0],p[1],28,6)).join(''))+
 P('landing',R(232,56,82,8))+
 P('post',BAR(56,166,56,116,4)+BAR(144,115,144,66,4)+BAR(230,64,230,16,4))+
 P('handrail',BAR(40,126,236,13,5))+
 L(T(160,152,'Stringer')+T(14,150,'Treads')+LN(40,154,56,162)+T(272,88,'Landing','middle')+T(84,82,'Handrail')+T(150,96,'Post'))+E;

PICS.rail=W+R(14,172,292,8,' fill="#b7b0a5"')+
 P('baseplate',R(38,166,24,6)+R(148,166,24,6)+R(258,166,24,6))+
 P('picket',[66,82,98,114,130,176,192,208,224,240,256].map(x=>BAR(x,50,x,154,3)).join(''))+
 P('bottomrail',R(54,152,212,6))+
 P('post',R(46,40,8,126)+R(156,40,8,126)+R(266,40,8,126))+
 P('handrail','<rect x="44" y="84" width="232" height="6" rx="3" fill="#7d8894" stroke="#4b5561"/>')+
 P('toprail',R(40,32,240,10))+
 L(T(160,25,'Top rail','middle')+T(100,78,'Handrail','middle')+T(214,120,'Pickets','middle')+T(304,140,'Post','end')+LN(286,136,276,130)+LN(24,34,24,170)+'<text transform="rotate(-90 18 104)" x="18" y="104" font-size="12" fill="#1f2a36" text-anchor="middle">1070 mm</text>')+E;

PICS.ladder=W+R(14,190,292,4,' fill="#b7b0a5"')+
 P('cage','<path d="M118 22 C 64 22 64 122 118 130 M202 22 C 256 22 256 122 202 130" fill="none" stroke="#9aa6b2" stroke-width="5"/>'+BAR(78,40,242,40,3)+BAR(74,80,246,80,3)+BAR(84,118,236,118,3))+
 P('rung',[30,58,86,114,142,170].map(y=>R(126,y,68,5)).join(''))+
 P('rail',R(118,12,8,178)+R(194,12,8,178))+
 L(T(160,104,'Rung','middle')+T(212,170,'Side rail')+T(244,146,'Safety cage','middle'))+E;

PICS.platform=W+R(14,186,292,6,' fill="#b7b0a5"')+
 P('post',R(52,106,12,80)+R(256,106,12,80))+
 P('beam',R(40,96,240,12))+
 P('grating',R(40,86,240,10,LT)+Array.from({length:30},(_,i)=>'<line x1="'+(44+i*8)+'" y1="86" x2="'+(44+i*8)+'" y2="96" stroke="#4b5561"/>').join(''))+
 P('toeplate',R(280,70,5,26))+
 P('guard',BAR(46,84,46,34,5)+BAR(274,84,274,34,5)+BAR(46,36,274,36,5)+BAR(46,60,274,60,5))+
 L(T(160,28,'Guard','middle')+T(160,80,'Grating','middle')+T(306,62,'Toe plate','end')+T(160,124,'Beam','middle')+T(72,150,'Post'))+E;

PICS.embed=W+R(30,16,110,170,CON)+
 P('stud',[66,96,126].map(y=>R(98,y,38,5,' fill="#3e4751"')+R(92,y-4,7,13,' fill="#3e4751"')).join(''))+
 P('embed',R(136,50,10,100))+
 P('clip',R(146,90,60,9)+R(146,99,9,30))+
 L(T(160,40,'Embed plate')+T(64,48,'Studs','middle')+T(214,96,'Welded on')+T(214,112,'later')+T(85,176,'Concrete','middle'))+E;

PICS.lintel=W+'<defs><pattern id="brk" width="40" height="24" patternUnits="userSpaceOnUse"><rect width="40" height="24" fill="#c98b6b"/><path d="M0 12H40M0 24H40M20 0V12M0 12V24M40 12V24" stroke="#ecdcd0" stroke-width="2"/></pattern></defs>'+
 '<rect x="20" y="16" width="280" height="176" fill="url(#brk)"/><rect x="112" y="96" width="96" height="96" fill="#eef2f6"/>'+
 P('lintel',R(96,86,128,10))+
 L(T(160,78,'Lintel (steel angle)','middle')+T(160,150,'Door or window','middle'))+E;

PICS.bolt=W+P('plates',R(80,70,160,22)+R(80,92,160,22))+
 P('bolt',R(150,48,20,100,' fill="#7d8894" stroke="#3e4751"')+R(134,52,52,18,' fill="#7d8894" stroke="#3e4751"'))+
 P('washer',R(130,114,60,6,' fill="#b9c2cb" stroke="#3e4751"'))+
 P('nut',R(138,120,44,20,' fill="#7d8894" stroke="#3e4751"'))+
 L(T(194,64,'Bolt head')+T(248,96,'Plates')+T(196,118,'Washer')+T(196,138,'Nut'))+E;

/* ---------- shapes ---------- */
PICS.wbeam=W+P('flange',R(100,30,120,16)+R(100,154,120,16))+P('web',R(153,46,14,108))+
 L(T(228,42,'Flange')+T(228,166,'Flange')+T(176,104,'Web')+LN(80,30,80,170)+LN(74,30,86,30)+LN(74,170,86,170)+T(72,104,'Depth','end'))+E;
PICS.channel=W+P('channel','<polygon points="110,30 210,30 210,46 128,46 128,154 210,154 210,170 110,170"'+ST+'/>')+
 L(T(218,42,'Flange')+T(218,166,'Flange')+T(102,104,'Web','end'))+E;
PICS.angle=W+P('angle','<polygon points="110,30 128,30 128,152 230,152 230,170 110,170"'+ST+'/>')+
 L(T(136,90,'Leg')+T(180,146,'Leg','middle')+T(238,166,'Thickness'))+E;
PICS.hss=W+P('hss','<path d="M100 30H220V170H100Z M112 42V158H208V42Z" fill-rule="evenodd"'+ST+'/>')+
 L(T(160,104,'Hollow inside','middle')+T(228,104,'Wall')+LN(226,100,214,100))+E;
PICS.tubebar=W+P('tube','<path d="M39 96a56 56 0 1 0 112 0a56 56 0 1 0 -112 0Z M53 96a42 42 0 1 0 84 0a42 42 0 1 0 -84 0Z" fill-rule="evenodd"'+ST+'/>')+
 P('bar','<circle cx="234" cy="96" r="50"'+ST+'/>')+
 L(T(95,180,'Round tube or pipe (hollow)','middle',12)+T(234,180,'Round bar (solid)','middle',12))+E;
PICS.flats=W+P('plate','<polygon points="30,74 140,74 160,54 50,54"'+LT+'/>'+R(30,74,110,20))+
 P('sheet','<polygon points="176,80 290,80 306,62 192,62"'+LT+'/>'+R(176,80,114,4))+
 P('flatbar','<polygon points="40,150 280,150 290,138 50,138"'+LT+'/>'+R(40,150,240,10))+
 L(T(90,116,'Plate (thick)','middle')+T(240,106,'Sheet (thin)','middle')+T(165,184,'Flat bar (narrow strip)','middle'))+E;
PICS.checker=W+'<defs><pattern id="chk" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#9aa6b2"/><rect x="4" y="9" width="14" height="4" rx="2" transform="rotate(45 11 11)" fill="#d3dae0"/></pattern></defs>'+
 P('checker','<rect x="40" y="26" width="240" height="134" fill="url(#chk)" stroke="#4b5561" stroke-width="1.5"/>')+
 L(T(160,184,'Checker (floor) plate: raised pattern for grip','middle',12))+E;
PICS.grating=W+P('cross',[50,90,130].map(y=>BAR(46,y,274,y,3)).join(''))+
 P('bearing',Array.from({length:21},(_,i)=>'<line x1="'+(50+i*11)+'" y1="30" x2="'+(50+i*11)+'" y2="150" stroke="#5d6976" stroke-width="4"/>').join(''))+
 P('band','<rect x="44" y="28" width="232" height="124" fill="none" stroke="#4b5561" stroke-width="4"/>')+
 L(T(160,20,'Bearing bars carry the load','middle',12)+T(160,174,'Cross bars hold them in place','middle',12)+T(160,192,'Banding closes the edges','middle',12))+E;
PICS.sizelabel=W+'<text x="160" y="58" font-size="40" fill="#1f2a36" text-anchor="middle">W310<tspan fill="#8a96a3">×</tspan>39</text>'+
 T(40,104,'<tspan fill="#f2661b">W</tspan>   = wide-flange (I shape)')+T(40,134,'<tspan fill="#f2661b">310</tspan> = about 310 mm deep')+T(40,164,'<tspan fill="#f2661b">39</tspan>  = 39 kg per metre')+E;
PICS.stock=W+P('part',R(20,84,88,24)+R(112,84,86,24)+R(202,84,66,24))+
 P('drop','<rect x="272" y="84" width="28" height="24" fill="#e0a88a" stroke="#4b5561" stroke-width="1.5"/>')+
 LN(20,66,300,66)+LN(20,60,20,72)+LN(300,60,300,72)+T(160,56,'40 ft stock length','middle')+
 L(T(64,128,'Part A','middle')+T(155,128,'Part B','middle')+T(235,128,'Part C','middle')+T(286,148,'Drop','middle')+T(160,176,'Each saw cut also eats a few mm (kerf)','middle',12))+E;

/* ---------- metals ---------- */
PICS.swatch=W+P('carbon','<rect x="30" y="22" width="260" height="32" rx="5" fill="#4f575f"/>')+
 P('stainless','<rect x="30" y="62" width="260" height="32" rx="5" fill="#dfe4e8"/><path d="M60 64l30 28M110 64l30 28M200 64l30 28" stroke="#fff" stroke-width="6" opacity=".8"/>')+
 P('alu','<rect x="30" y="102" width="260" height="32" rx="5" fill="#ecebe6"/>')+
 P('galv','<rect x="30" y="142" width="260" height="32" rx="5" fill="#a9b2b8"/><g fill="#c3cacf"><ellipse cx="58" cy="152" rx="12" ry="6"/><ellipse cx="92" cy="164" rx="9" ry="5"/><ellipse cx="232" cy="150" rx="11" ry="5"/><ellipse cx="266" cy="164" rx="10" ry="5"/></g>')+
 L(T(160,43,'Carbon steel','middle')+T(160,83,'Stainless steel','middle')+T(160,123,'Aluminum','middle')+T(160,163,'Galvanized steel','middle'))+E;
PICS.magnet=W+P('steel',R(50,134,220,28,' fill="#4f575f"'))+
 '<path d="M120 122 V76 A40 40 0 0 1 200 76 V122 H180 V76 A20 20 0 0 0 140 76 V122 Z" fill="#d23a3a"/>'+R(120,114,20,12,' fill="#dcdcdc"')+R(180,114,20,12,' fill="#dcdcdc"')+
 L(T(160,186,'A magnet sticks to carbon steel','middle'))+E;
PICS.rust=W+P('steel',R(40,76,240,50,' fill="#5f676f"'))+
 P('rustspots','<ellipse cx="90" cy="96" rx="24" ry="12" fill="#b5562a"/><ellipse cx="170" cy="110" rx="30" ry="10" fill="#c96a34"/><ellipse cx="236" cy="92" rx="18" ry="9" fill="#a84d25"/>')+
 '<path d="M110 40c6 10 10 16 10 21a10 10 0 0 1-20 0c0-5 4-11 10-21zM200 30c6 10 10 16 10 21a10 10 0 0 1-20 0c0-5 4-11 10-21z" fill="#4a90d9"/>'+
 L(T(160,160,'Rust = iron + water + oxygen','middle'))+E;
PICS.tag=W+R(14,50,292,90,' fill="#5f676f"')+
 P('marking','<text x="160" y="88" font-family="monospace" font-size="22" fill="#f4f4f4" text-anchor="middle">CSA G40.21 350W</text><text x="160" y="120" font-family="monospace" font-size="18" fill="#f4f4f4" text-anchor="middle">HEAT 4B2817</text>')+
 L(T(160,170,'Markings painted on the steel at the mill','middle',12))+E;
PICS.mtr=W+R(70,10,180,182,' fill="#fff" stroke="#9aa6b2"')+
 '<text x="160" y="32" font-size="12" fill="#1f2a36" text-anchor="middle">MILL TEST REPORT</text>'+
 [50,70,90,110,130,150,170].map(y=>LN(84,y,236,y).replace('#1f2a36','#d0d6dc')).join('')+
 '<g font-size="11" fill="#1f2a36"><text x="86" y="64">Grade: G40.21 350W</text>'+P('heat','<text x="86" y="84">Heat no.: 4B2817</text>')+'<text x="86" y="104">Carbon: 0.18 %</text>'+P('yield','<text x="86" y="124">Yield: 385 MPa</text>')+P('tensile','<text x="86" y="144">Tensile: 510 MPa</text>')+'<text x="86" y="164">Elongation: 24 %</text></g>'+E;
PICS.pulltest=W+LN(50,170,296,170)+LN(50,170,50,20)+T(292,188,'Stretch','end',12)+'<text transform="rotate(-90 36 96)" x="36" y="96" font-size="12" fill="#1f2a36" text-anchor="middle">Pulling force</text>'+
 '<path d="M50 170 L108 64 Q124 58 140 60 Q196 36 232 44 Q256 52 270 92" fill="none" stroke="#2f74c0" stroke-width="4"/>'+
 P('yield','<circle cx="108" cy="64" r="7" fill="#9aa6b2" stroke="#4b5561"/>')+
 P('tensile','<circle cx="214" cy="41" r="7" fill="#9aa6b2" stroke="#4b5561"/>')+
 P('break','<path d="M262 84l16 16M278 84l-16 16" stroke="#e0383e" stroke-width="4"/>')+
 L(T(124,112,'Yield: bends for good')+LN(112,70,130,100)+T(214,26,'Tensile: the most it holds','middle')+T(276,120,'Breaks','middle'))+E;
PICS.galvanic=W+P('alu',R(30,90,260,32,' fill="#ecebe6" stroke="#b8b6ad"'))+
 P('bolt',R(150,70,20,22,' fill="#dfe4e8" stroke="#4b5561"')+R(156,92,8,30,' fill="#c5cdd5" stroke="#4b5561"'))+
 P('corrosion','<circle cx="140" cy="94" r="5" fill="#fff" stroke="#999"/><circle cx="180" cy="96" r="6" fill="#fff" stroke="#999"/><circle cx="132" cy="102" r="4" fill="#fff" stroke="#999"/><circle cx="188" cy="104" r="4" fill="#fff" stroke="#999"/>')+
 '<path d="M90 50c5 8 8 13 8 17a8 8 0 0 1-16 0c0-4 3-9 8-17zM270 40c5 8 8 13 8 17a8 8 0 0 1-16 0c0-4 3-9 8-17z" fill="#4a90d9"/>'+
 L(T(60,146,'Aluminum')+T(176,62,'Stainless bolt')+T(206,146,'White corrosion','middle'))+E;
}
