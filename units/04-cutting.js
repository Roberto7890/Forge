/* Unit: Cutting & forming. Levels go from very basic to advanced. */
COURSE.push({id:'cutting',t:'Cutting & forming',d:'Saws, torches, holes, bolts and bending',c:'#d0386c',s:'#a52650',L:[
 {t:'1 · Shop tools basics',Q:[
  {k:'match',q:'Match the tool to its job',p:[['Band saw','Cut beams and tubes to length'],['Shear','Straight cuts on plate and sheet'],['Drill press','Make holes'],['Angle grinder','Grind, clean and bevel edges']]},
  {k:'mc',q:'A sharp, rough edge left after cutting or drilling is a…',o:['Burr','Bevel','Weld','Kerf'],a:0,e:'Burrs are removed (deburred) so parts fit and nobody gets cut.'},
  {k:'mc',q:'A "bevel" is…',o:['An angled edge, often prepared for a groove weld','A type of bolt','A paint layer','A crane part'],a:0,e:'Bevels let the weld penetrate thick joints.'},
  {k:'tf',q:'Measure twice, cut once is a real money rule: a wrong cut usually means new material and lost hours.',a:0,e:'True. Most scrap comes from wrong measurements or wrong drawing revisions.'},
  {k:'mc',q:'What is the usual way to cut beams and tubes to length in a fab shop?',o:['Band saw','Hand file','Waterjet','Press brake'],a:0,e:'Band saws (often automated with a feed table) cut structural shapes to length and angle.'},
  {k:'bank',q:'Fill the blank',s:['The width of material removed by a saw blade or torch is the','.'],w:['kerf','burr','bevel','drop'],a:0,e:'Kerf matters when nesting many parts on one plate or bar.'}]},
 {t:'2 · Thermal cutting',Q:[
  {k:'match',q:'Match the cutting method to how it works',p:[['Oxy-fuel','Burns steel with oxygen'],['Plasma','Ionized gas arc'],['Laser','Focused light beam'],['Waterjet','High-pressure water and abrasive']]},
  {k:'tf',q:'Oxy-fuel torches can cut stainless steel and aluminum as easily as carbon steel.',a:1,e:'False. Oxy-fuel needs the metal to burn (oxidize) easily, which works for carbon steel. Stainless and aluminum are cut with plasma, laser or waterjet.'},
  {k:'mc',q:'Which method leaves no heat-affected zone?',o:['Plasma','Laser','Waterjet','Oxy-fuel'],a:2,e:'Waterjet is a cold cut, so the metal near the edge is not changed by heat.'},
  {k:'mc',q:'Which is usually best for very thick carbon steel plate (e.g., 100 mm)?',o:['Oxy-fuel','Laser','Shear','Hand saw'],a:0,e:'Oxy-fuel handles very thick carbon steel economically. Plasma and laser shine on thinner plate.'},
  {k:'mc',q:'Laser cutting is often chosen for…',o:['Precise, clean parts in thin to medium plate','Cutting concrete','Very thick beams','Bending'],a:0,e:'Laser gives tight tolerances and small holes with little cleanup.'},
  {k:'bank',q:'Fill the blank',s:['The metal near a thermal cut whose properties changed from heat is the heat-affected','.'],w:['zone','edge','line','bead'],a:0,e:'The HAZ can be harder; some specs limit thermal cutting on certain edges or holes.'}]},
 {t:'3 · Holes & bolts',Q:[
  {k:'mc',q:'In imperial work, a standard bolt hole is how much bigger than the bolt?',o:['Same size','1/16 inch','1/2 inch','1 inch'],a:1,e:'Standard holes are 1/16 in larger (about 2 mm in metric) so bolts fit with normal tolerances.'},
  {k:'mc',q:'Why use slotted holes?',o:['To allow adjustment on site','To save paint','To make welding easier','They are stronger'],a:0,e:'Slots absorb tolerances between steel and concrete or other trades.'},
  {k:'mc',q:'A common high-strength structural bolt grade is…',o:['A307','A325 (F3125)','Grade 2','Drywall screw'],a:1,e:'A325 bolts (now under ASTM F3125) are standard for structural connections. A490 is stronger still.'},
  {k:'mc',q:'A "snug-tight" bolt is…',o:['Tightened by a worker with a normal wrench until the parts are in firm contact','Fully pretensioned','Loose','Welded'],a:0,e:'Many bearing connections only need snug-tight. Slip-critical joints need pretensioned bolts.'},
  {k:'match',q:'Match the pretensioning method to its idea',p:[['Turn-of-nut','Turn a set amount past snug'],['DTI washer','Bumps flatten at the right tension'],['Tension-control bolt','Spline snaps off at the right tension'],['Calibrated wrench','Torque checked on a test device']]},
  {k:'tf',q:'Punching holes is generally limited to plate no thicker than about the hole diameter.',a:0,e:'True. Thicker material is drilled. Some specs ban punching on certain structural members.'}]},
 {t:'4 · Bending & rolling',Q:[
  {k:'mc',q:'Which machine bends plate and sheet into angles and channels?',o:['Press brake','Band saw','Drill press','Shear'],a:0,e:'A press brake forces the metal into a die. Its tonnage limits how thick and long a bend can be.'},
  {k:'tf',q:'Bending steel too tightly (too small an inside radius) can crack it.',a:0,e:'True. Minimum bend radius depends on thickness and grade.'},
  {k:'mc',q:'After bending, steel tends to open up slightly. This is called…',o:['Springback','Kerf','Camber','Creep'],a:0,e:'Operators overbend a little to land on the target angle.'},
  {k:'mc',q:'Which machine makes curved plate or a round tank shell?',o:['Plate roll','Shear','Band saw','Drill'],a:0,e:'Plate rolls curve plate between three or four rolls. Section (angle) rolls curve bars, pipes and angles for curved railings.'},
  {k:'mc',q:'Bending across the steel’s rolling direction ("against the grain") is…',o:['Less likely to crack than bending along it','Always forbidden','The same either way','Only for aluminum'],a:0,e:'Bending perpendicular to the rolling direction is safer for tight bends.'},
  {k:'bank',q:'Fill the blank',s:['A slight upward curve built into a beam so it ends up flat under load is called','.'],w:['camber','sweep','kerf','cope'],a:0,e:'Camber is specified by the engineer and done by the mill or a cambering shop.'}]},
 {t:'5 · CNC & production',Q:[
  {k:'mc',q:'What does CNC stand for?',o:['Computer numerical control','Cut and clean','Certified national code','Central nesting cutter'],a:0,e:'CNC machines follow programmed paths, giving repeatable cuts and holes straight from the detailing files.'},
  {k:'bank',q:'Fill the blank',s:['Arranging parts on a plate to use as much of it as possible is called','.'],w:['nesting','tacking','fitting','shimming'],a:0,e:'Good nesting cuts plate waste — a direct saving on every job.'},
  {k:'mc',q:'A "beam line" in a fab shop typically…',o:['Saws and drills beams automatically from the model','Paints beams','Ships beams','Measures paint thickness'],a:0,e:'Beam lines take data from detailing software (like Tekla) and cut, drill and mark parts with little handling.'},
  {k:'mc',q:'"Coping" a beam means…',o:['Cutting away part of the flange so it fits against another member','Painting it','Bending it','Galvanizing it'],a:0,e:'Copes let a beam frame into a girder or column without clashing.'},
  {k:'mc',q:'Which file type is commonly sent from detailing to a plasma or laser table?',o:['DXF/NC files','JPEG photos','Word documents','MP3'],a:0,e:'Detailing software exports part outlines (DXF) or NC files the machines read directly.'},
  {k:'tf',q:'Automation pays best on repeated, high-volume parts; one-off misc. metals often stay manual.',a:0,e:'True. A president weighs machine cost against hours saved on the kind of work the shop actually wins.'}]}
]});
