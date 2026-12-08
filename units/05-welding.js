/* Unit: Welding. Levels go from very basic to advanced. */
COURSE.push({id:'welding',t:'Welding',d:'From what a weld is to codes and certification',c:'#e0383e',s:'#a5262b',L:[
 {t:'1 · Welding basics',Q:[
  {k:'mc',q:'Welding joins metal by…',o:['Melting the parts together, usually with added filler metal','Gluing','Bolting','Painting'],a:0,e:'Heat (usually an electric arc) melts the edges and filler metal; they fuse as they cool.'},
  {k:'match',q:'Match the joint type to its shape',p:[['Butt joint','Two parts edge to edge'],['Tee joint','One part square to another'],['Lap joint','Parts overlapping'],['Corner joint','Parts meeting at an outside corner']]},
  {k:'mc',q:'The metal added from a wire or rod during welding is the…',o:['Filler metal','Base metal','Slag','Flux'],a:0,e:'Base metal is the steel being joined; filler metal is added to build the weld.'},
  {k:'mc',q:'The crust that forms on top of stick and flux-core welds is…',o:['Slag','Scale','Primer','Spatter'],a:0,e:'Slag protects the weld while it cools and is chipped off afterwards.'},
  {k:'tf',q:'A welder’s "ticket" is their qualification for specific processes and positions.',a:0,e:'True. In Canada, the CWB tests and certifies welders.'},
  {k:'bank',q:'Fill the blank',s:['Small drops of metal thrown around the weld are called','.'],w:['spatter','slag','porosity','scale'],a:0,e:'Spatter needs grinding off before painting and wastes filler metal.'}]},
 {t:'2 · Processes',Q:[
  {k:'match',q:'Match the process to its shop name',p:[['SMAW','Stick'],['GMAW','MIG'],['GTAW','TIG'],['FCAW','Flux-core']]},
  {k:'mc',q:'Which process is most common for production welding in a structural shop?',o:['TIG','Flux-core / MIG','Oxy-acetylene','Brazing'],a:1,e:'Wire-fed processes are fast and productive. Stick is common on site; TIG is for precise or stainless work.'},
  {k:'mc',q:'In an E7018 electrode, what does "70" mean?',o:['70 ksi minimum tensile strength','70 amps','70 cm long','70% iron'],a:0,e:'70,000 psi (about 480 MPa). The "1" means all positions and "8" means low-hydrogen, iron powder.'},
  {k:'tf',q:'Low-hydrogen electrodes are kept in a rod oven to keep them dry.',a:0,e:'True. Moisture brings hydrogen into the weld, which can cause cracking.'},
  {k:'mc',q:'Why is stick welding still common on construction sites?',o:['It works well outdoors and in wind, with simple equipment','It is the fastest process','It needs no electricity','It makes no slag'],a:0,e:'Shielding gas from MIG blows away in wind; stick and self-shielded flux-core handle it better.'},
  {k:'mc',q:'Submerged arc welding (SAW) is best for…',o:['Long, straight, heavy welds like built-up girders','Thin sheet','Overhead welds on site','Aluminum trim'],a:0,e:'SAW is very productive but limited to flat or horizontal positions, usually automated.'}]},
 {t:'3 · Positions & weld sizes',Q:[
  {k:'match',q:'Match the fillet weld position to its code',p:[['Flat','1F'],['Horizontal','2F'],['Vertical','3F'],['Overhead','4F']]},
  {k:'tf',q:'Groove weld positions use G instead of F: 1G, 2G, 3G, 4G.',a:0,e:'True. A welder’s ticket lists which positions they are qualified for.'},
  {k:'mc',q:'Why do shops flip and position parts to weld flat when possible?',o:['Flat welding is faster and better quality','It looks nicer','The code forbids other positions','To save paint'],a:0,e:'Overhead and vertical welds are slower and harder. Good shop planning saves real hours.'},
  {k:'mc',q:'The size of a fillet weld is given by its…',o:['Leg length','Colour','Number of passes','Temperature'],a:0,e:'A 6 mm fillet has 6 mm legs. Its throat is about 0.7 × the leg.'},
  {k:'mc',q:'Doubling a fillet weld’s leg size roughly multiplies its weld metal by…',o:['4','2','1.5','8'],a:0,e:'Weld metal grows with the square of the size. Oversized welds waste time and wire and cause distortion.'},
  {k:'mc',q:'What is a CJP weld?',o:['Complete joint penetration — through the full joint','A cheap joint process','A cold joined part','A clip joint plate'],a:0,e:'CJP welds develop the full strength of the joined part. PJP (partial) welds go only partway.'}]},
 {t:'4 · Defects & control',Q:[
  {k:'match',q:'Match the defect to its description',p:[['Porosity','Gas holes in the weld'],['Undercut','Groove melted into base metal'],['Lack of fusion','Weld not bonded to metal'],['Crack','Fracture in weld or base metal']]},
  {k:'mc',q:'Why is thick steel sometimes preheated before welding?',o:['To make it look better','To slow cooling and reduce cracking','To remove paint','To save wire'],a:1,e:'Preheat slows cooling, reducing hardness and hydrogen cracking in thick or higher-carbon steel.'},
  {k:'bank',q:'Fill the blank',s:['Heat from welding makes parts move out of shape. This is called','.'],w:['distortion','porosity','undercut','spatter'],a:0,e:'Weld sequence, clamping and pre-setting parts control distortion.'},
  {k:'mc',q:'A common cause of porosity is…',o:['Lost shielding gas, wind, or dirty, wet or oily steel','Too much paint thickness','Wrong drawing scale','Long bolts'],a:0,e:'Clean steel and good gas coverage prevent most porosity.'},
  {k:'mc',q:'"Interpass temperature" limits…',o:['How hot or cold the joint can be between weld passes','Paint drying time','Shop heating costs','Crane speed'],a:0,e:'Procedures set minimum (preheat) and sometimes maximum interpass temperatures.'},
  {k:'tf',q:'Welding in a balanced sequence, from the centre out or alternating sides, reduces distortion.',a:0,e:'True. Balancing heat input keeps parts straighter and saves straightening hours.'}]},
 {t:'5 · Codes & certification',Q:[
  {k:'tf',q:'CSA W59 is the Canadian code for welded steel construction.',a:0,e:'True. W59 sets design and workmanship rules for welds; W47.1 certifies the companies that weld.'},
  {k:'mc',q:'In Canada, welders’ tickets for structural work are tested through the…',o:['CWB','CISC','WSIB','ISO'],a:0,e:'The Canadian Welding Bureau tests welders by process and position and certifies companies under CSA W47.1.'},
  {k:'bank',q:'Fill the blank',s:['The sheet listing the exact settings and steps for a weld is the welding procedure','sheet (WPDS).'],w:['data','price','safety','delivery'],a:0,e:'WPDSs are approved under the company’s W47.1 certification and tell the welder how to make each weld.'},
  {k:'mc',q:'Under CSA W47.1, a certified company must have…',o:['A qualified welding supervisor and access to a welding engineer','Only a sales manager','No written procedures','A crane'],a:0,e:'The certification division sets how the engineer is engaged, but supervision, procedures and qualified welders are always required.'},
  {k:'mc',q:'CSA W178.2 certifies…',o:['Welding inspectors','Steel mills','Paint suppliers','Bolts'],a:0,e:'Independent inspectors on many jobs hold W178.2 certification.'},
  {k:'tf',q:'Losing W47.1 certification would block a fabricator from most structural work in Canada.',a:0,e:'True. Keeping certification current — audits, tickets, procedures — is a president-level priority.'}]}
]});
