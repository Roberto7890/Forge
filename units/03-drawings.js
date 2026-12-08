/* Unit: Reading drawings. Levels go from very basic to advanced. */
COURSE.push({id:'drawings',t:'Reading drawings',d:'From views and scales to weld symbols and notes',c:'#3aa53a',s:'#2a7d2a',L:[
 {t:'1 · Drawing basics',Q:[
  {k:'match',q:'Match the view to what it shows',p:[['Plan','From above'],['Elevation','From the side'],['Section','Cut through'],['Detail','Enlarged close-up']]},
  {k:'mc',q:'A scale of 1:50 means…',o:['1 unit on paper = 50 real units','50 units on paper = 1 real unit','The drawing is at 50%','Dimensions are in 50 mm steps'],a:0,e:'At 1:50, 1 mm on the drawing is 50 mm in real life. Never measure a drawing with a ruler if a dimension is written.'},
  {k:'tf',q:'On Canadian metric drawings, dimensions without units are usually in millimetres.',a:0,e:'True. 3000 means 3 m. Imperial drawings use feet and inches, like 9′-10½″.'},
  {k:'match',q:'Match the line type to its meaning',p:[['Solid line','Visible edge'],['Dashed line','Hidden edge'],['Long-short dash','Centre line'],['Line with arrows and number','Dimension']]},
  {k:'mc',q:'The block in the corner of a drawing with project name, number, date and revision is the…',o:['Title block','Legend','Schedule','Key plan'],a:0,e:'Always check the title block first: which project, which sheet, which revision.'},
  {k:'bank',q:'Fill the blank',s:['Each time a drawing changes, its','number goes up.'],w:['revision','scale','sheet','grid'],a:0,e:'Always build from the latest revision. Working from an old revision is a classic, expensive mistake.'}]},
 {t:'2 · Drawing sets',Q:[
  {k:'match',q:'Match the sheet letter to the discipline',p:[['A','Architectural'],['S','Structural'],['M','Mechanical'],['E','Electrical']]},
  {k:'mc',q:'Column grid lines like A, B, C and 1, 2, 3 are used to…',o:['Locate things in the building','Show paint colours','Mark welds','Count bolts'],a:0,e:'"Column at C-4" pins a location exactly. Grids tie architectural, structural and shop drawings together.'},
  {k:'mc',q:'Where do you usually find misc. metals like railings, ladders and guards?',o:['Mostly on architectural drawings','Only on electrical drawings','Only in the soil report','On the title block'],a:0,e:'Structural steel lives on S sheets; stairs, railings and many misc. metals are often on A sheets and details.'},
  {k:'mc',q:'The written document that describes materials, quality and requirements is the…',o:['Specification (devis)','Elevation','Bill of lading','Invoice'],a:0,e:'Drawings show what and where; specifications say what quality, standards and finishes.'},
  {k:'tf',q:'Division 05 of MasterFormat covers metals.',a:0,e:'True. 05 12 00 is structural steel framing; 05 50 00 is metal fabrications (stairs, railings, ladders, misc. metals).'},
  {k:'mc',q:'A small drawing that shows which part of the building a sheet covers is a…',o:['Key plan','Title block','Weld map','Gantt chart'],a:0,e:'The key plan is often a tiny floor outline with the area shaded.'}]},
 {t:'3 · Shop & erection drawings',Q:[
  {k:'mc',q:'Who usually produces shop drawings?',o:['The architect','The fabricator’s detailer','The general contractor','The city inspector'],a:1,e:'The fabricator details how each piece is made and submits shop drawings for approval.'},
  {k:'tf',q:'Fabrication normally starts before shop drawings are approved.',a:1,e:'False. Building before approval risks scrapping parts if the engineer or architect asks for changes.'},
  {k:'mc',q:'What does an erection drawing show?',o:['How to cut each part','Where each piece goes on site','The price of each item','Paint colours only'],a:1,e:'Erection drawings show piece marks in their final location. Shop (piece) drawings show how each piece is made.'},
  {k:'mc',q:'A "piece mark" is…',o:['A scratch on the steel','A unique ID linking a part to its drawing','The welder’s signature','A paint defect'],a:1,e:'Piece marks are painted or stamped on each part and match the shop and erection drawings.'},
  {k:'match',q:'Match the review stamp to what you do next',p:[['Approved','Fabricate'],['Approved as noted','Fabricate with the corrections'],['Revise and resubmit','Fix and send again'],['Rejected','Do not fabricate']]},
  {k:'mc',q:'The list on a shop drawing of every part with size, length and quantity is the…',o:['Bill of materials','Title block','Specification','Key plan'],a:0,e:'The shop cuts from the bill of materials, and purchasing orders from it.'}]},
 {t:'4 · Welding symbols',Q:[
  {k:'mc',q:'On a welding symbol, a small triangle means…',o:['Groove weld','Spot weld','Fillet weld','Weld all around'],a:2,e:'The triangle is a fillet weld, the most common weld in fabrication.'},
  {k:'mc',q:'A weld symbol drawn below the reference line means the weld goes…',o:['On the arrow side','On the other side','On both sides','In the field only'],a:0,e:'Below the line = arrow side. Above = other side. Symbols on both sides = weld both sides.'},
  {k:'match',q:'Match the symbol to its meaning',p:[['Circle at the arrow bend','Weld all around'],['Flag at the arrow bend','Field weld (on site)'],['Number left of triangle','Weld size'],['Tail of the arrow','Notes or process']]},
  {k:'mc',q:'A "6" to the left of a fillet weld triangle means…',o:['A 6 mm fillet weld leg size','6 welds','6 inches long','Weld position 6'],a:0,e:'Size goes to the left of the symbol, length and pitch to the right.'},
  {k:'mc',q:'A V shape on the reference line means…',o:['A V-groove weld','A fillet weld','A plug weld','No weld'],a:0,e:'Groove symbols show how the edges are prepared (V, bevel, square, J, U).'},
  {k:'tf',q:'A field-weld flag tells the shop not to make that weld in the shop.',a:0,e:'True. Field welds are made on site, which changes both the shop drawing and installation hours.'}]},
 {t:'5 · Notes, RFIs & conflicts',Q:[
  {k:'match',q:'Match the abbreviation to its meaning',p:[['TYP.','Typical (same everywhere it applies)'],['U.N.O.','Unless noted otherwise'],['T/O STEEL','Top of steel elevation'],['EQ','Equal spacing']]},
  {k:'mc',q:'When a drawing is unclear or conflicts with the specification, the fabricator sends…',o:['An invoice','An RFI (request for information)','A delivery slip','Nothing — guess'],a:1,e:'An RFI gets a written answer from the designer. Guessing creates rework and disputes.'},
  {k:'bank',q:'Fill the blank',s:['A change to the bid documents issued before bids close is an','.'],w:['addendum','invoice','RFI','submittal'],a:0,e:'Addenda change the tender documents before bids close. Every price must account for all of them.'},
  {k:'mc',q:'Architectural and structural drawings show the same railing differently. Best first step?',o:['Raise an RFI and price per the contract’s order of precedence','Pick the cheaper one silently','Build both','Ignore it'],a:0,e:'Contracts usually say which document governs. Note the conflict in your bid or RFI it so it is settled in writing.'},
  {k:'mc',q:'An elevation tag reading "T/O STEEL 104.250" tells you…',o:['The top of the steel is at elevation 104.250 m','The beam is 104 mm deep','The price is 104 $','It weighs 104 kg'],a:0,e:'Elevations are heights from a project datum. They set where members sit and how long columns are.'},
  {k:'tf',q:'Tolerances define how far a real dimension may vary from the drawing and still be accepted.',a:0,e:'True. Codes (like CSA S16 for steel erection) and specs set tolerances. Tighter tolerances cost more hours.'}]}
]});
