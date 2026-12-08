/* Unit: Quality & certification. Levels go from very basic to advanced. */
COURSE.push({id:'quality',t:'Quality & certification',d:'Checking work, codes, inspection and QA systems',c:'#1d9a8e',s:'#137469',L:[
 {t:'1 · Quality basics',Q:[
  {k:'mc',q:'Quality control (QC) means…',o:['Checking that work meets the requirements','Selling more jobs','Paying invoices','Hiring welders'],a:0,e:'QC is inspection and testing. QA is the system that makes good results happen every time.'},
  {k:'mc',q:'A "tolerance" is…',o:['How much a dimension may vary and still be accepted','A type of steel','A safety rule','A paint colour'],a:0,e:'For example ±3 mm on a length. Tighter tolerances take more time.'},
  {k:'tf',q:'Checking a part against its drawing before it leaves the shop is cheaper than fixing it on site.',a:0,e:'True. Site fixes add travel, cranes, delays and backcharges.'},
  {k:'mc',q:'What is "fit-up"?',o:['Assembling and tacking parts before final welding','Final painting','Loading a truck','A safety check'],a:0,e:'Fitters assemble parts to dimensions and tack them. Checking fit-up before welding catches most errors.'},
  {k:'bank',q:'Fill the blank',s:['Work done again because it was wrong the first time is called','.'],w:['rework','overtime','backlog','markup'],a:0,e:'Rework hours come straight out of profit.'},
  {k:'mc',q:'The cheapest time to catch a fabrication mistake is…',o:['On site after erection','At the drawing and fit-up stage','After painting','During the warranty period'],a:1,e:'Each later stage multiplies the cost of a fix.'}]},
 {t:'2 · Codes & standards',Q:[
  {k:'match',q:'Match the CSA standard to its subject',p:[['W47.1','Company welding certification'],['W59','Welded steel construction'],['S16','Design of steel structures'],['G40.21','Structural steel grades']]},
  {k:'mc',q:'Who administers CSA W47.1 certification?',o:['The CWB','The general contractor','The city','The steel mill'],a:0,e:'The Canadian Welding Bureau audits certified companies and their welders, supervisors and procedures.'},
  {k:'tf',q:'Many structural jobs in Canada require the fabricator to be certified to CSA W47.1.',a:0,e:'True. Without it, a fabricator cannot bid most structural steel and many misc. metals jobs.'},
  {k:'mc',q:'ISO 9001 is a standard for…',o:['Steel chemistry','Quality management systems','Crane safety','Bolt strength'],a:1,e:'ISO 9001 certifies that a company runs a documented, audited quality system.'},
  {k:'bank',q:'Fill the blank',s:['The trade standard recognised across Canadian provinces is the Red','.'],w:['Seal','Book','Tag','Line'],a:0,e:'Welder and Metal Fabricator (Fitter) are both Red Seal trades.'},
  {k:'mc',q:'Specs often say "latest edition" of a standard. That means…',o:['The edition in force when the contract was made, unless stated otherwise','Any edition you like','The oldest edition','None applies'],a:0,e:'Check which edition the project references; requirements change between editions.'}]},
 {t:'3 · Inspection & testing',Q:[
  {k:'match',q:'Match the test to what it finds',p:[['VT','Visual surface defects'],['MT','Surface cracks in magnetic steel'],['UT','Internal flaws by sound'],['RT','Internal flaws by X-ray']]},
  {k:'tf',q:'Magnetic particle testing works on aluminum and stainless 304.',a:1,e:'False. MT needs a ferromagnetic metal like carbon steel. Dye penetrant (PT) is used on non-magnetic metals.'},
  {k:'mc',q:'Which test is most common for checking complete joint penetration welds inside?',o:['Ultrasonic testing (UT)','Visual only','Paint gauge','Tape measure'],a:0,e:'UT finds internal flaws in thick CJP welds without radiation hazards.'},
  {k:'mc',q:'Most welds on a typical job are checked by…',o:['Visual inspection','X-ray','Destructive testing','None at all'],a:0,e:'VT is required on all welds. NDT is done on a percentage or on critical welds, as the spec says.'},
  {k:'mc',q:'A "hold point" in a quality plan means…',o:['Work stops until an inspector checks and releases it','Lunch break','A crane rigging point','A paint colour'],a:0,e:'Example: no painting until welds are inspected. Hold points must be in the schedule.'},
  {k:'tf',q:'Who pays for testing is usually set in the contract; the owner often pays, but retesting failed work is on the fabricator.',a:0,e:'True. Repairs plus retests can get expensive, another reason to get it right first.'}]},
 {t:'4 · Records & traceability',Q:[
  {k:'mc',q:'A record of a part that doesn’t meet the requirements is a…',o:['Change order','Non-conformance report (NCR)','Bill of lading','Mill cert'],a:1,e:'An NCR documents the problem, its cause and the fix (repair, use-as-is with approval, or scrap).'},
  {k:'mc',q:'Traceability means you can…',o:['Link each part back to its material certificate and inspections','Trace drawings by hand','Track the truck on GPS','Find any employee'],a:0,e:'Heat numbers transferred to parts let you prove which mill steel went where.'},
  {k:'mc',q:'Why must tape measures and gauges be calibrated or checked?',o:['So inspections are trustworthy','To look professional','Because they rust','It is optional'],a:0,e:'A stretched tape ruins every part measured with it.'},
  {k:'match',q:'Match the document to its purpose',p:[['Mill test report','Proves material properties'],['Inspection report','Records what was checked'],['NCR','Records a problem and its fix'],['QC checklist','Guides consistent checks']]},
  {k:'tf',q:'Quality records are often needed at project closeout and during certification audits.',a:0,e:'True. Missing paperwork can hold up final payment or an audit.'},
  {k:'bank',q:'Fill the blank',s:['Finding the true cause of a problem, not just the symptom, is root cause','.'],w:['analysis','billing','welding','nesting'],a:0,e:'A simple method: ask "why?" five times.'}]},
 {t:'5 · Code requirements & QA systems',Q:[
  {k:'mc',q:'In the National Building Code of Canada, guards in most public buildings must be at least…',o:['900 mm high','1070 mm high','600 mm high','1500 mm high'],a:1,e:'1070 mm (42 in) for most guards; 900 mm is allowed in some places such as inside dwellings. Always check the edition and province.'},
  {k:'mc',q:'Under the NBC, handrails are typically between…',o:['865 and 965 mm high','500 and 600 mm','1200 and 1300 mm','Any height'],a:0,e:'Railing details must meet both the drawings and the building code.'},
  {k:'tf',q:'Provinces adopt their own building codes based on the national model code, so requirements can differ.',a:0,e:'True. Ontario and Quebec each have their own adopted code.'},
  {k:'mc',q:'"Cost of quality" includes…',o:['Rework, scrap, repairs, inspections and lost time','Only inspector salaries','Only paint','Nothing measurable'],a:0,e:'Measuring it shows where better QA pays off.'},
  {k:'mc',q:'A good QA system mostly aims to…',o:['Prevent errors with clear procedures, training and checks','Catch errors only at the end','Blame people','Reduce paperwork to zero'],a:0,e:'Prevention costs less than inspection and repair.'},
  {k:'tf',q:'Rework hours per job are a key quality metric for a president.',a:0,e:'True. Track them by job and cause to see what to fix.'}]}
]});
