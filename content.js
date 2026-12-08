/* Forge course content.
   Question types:
   mc    {k:'mc', q, o:[options], a:index of correct, e:explanation}
   tf    {k:'tf', q, a:0 for True / 1 for False, e}
   match {k:'match', q, p:[[left,right] x4]}
   bank  {k:'bank', s:[text before blank, text after blank], w:[word choices], a:index, e}
   To add or fix a question, edit it here. Keep each lesson at about 6 questions (3–5 minutes).
   Content has NOT yet been reviewed by a senior estimator / welding supervisor — use the in-app "Flag" button. */
const COURSE = [
/* ───────────── TECHNICAL (8 units) ───────────── */
{t:'Shop safety',d:'PPE, hot work, lockout, lifting',c:'#2f74c0',s:'#1f5590',L:[
 {t:'PPE basics',Q:[
  {k:'mc',q:'Which PPE protects your eyes from the UV and IR light of a welding arc?',o:['Welding helmet with the right shade lens','Clear safety glasses alone','A clear face shield','Earplugs'],a:0,e:'The arc gives off intense UV and IR. Only a filter lens of the right shade (often about 10–13 for stick and MIG) blocks it.'},
  {k:'tf',q:'Safety glasses should still be worn under a welding helmet.',a:0,e:'True. When the helmet is up to chip slag or grind, your glasses are the only eye protection.'},
  {k:'match',q:'Match each hazard to its main control',p:[['Grinding sparks','Face shield'],['Welding fumes','Fume extraction'],['Loud press brake','Hearing protection'],['Hot metal','Leather gloves']]},
  {k:'mc',q:'What does "SDS" stand for on a product container?',o:['Standard Design Spec','Safety Data Sheet','Shop Duty Schedule','Steel Delivery Slip'],a:1,e:'A Safety Data Sheet lists a product’s hazards, PPE and first aid. In Canada it is part of WHMIS.'},
  {k:'mc',q:'Before servicing a machine, its energy is isolated using…',o:['A warning cone','Lockout/tagout','The on/off switch','A supervisor’s verbal OK'],a:1,e:'Lockout/tagout isolates every energy source and locks it with your own lock, so nobody can restart it while you work.'},
  {k:'bank',q:'Fill the blank',s:['Hot work near combustibles needs a fire','that continues after the work stops.'],w:['watch','permit','alarm','break'],a:0,e:'A fire watch stays on after welding or cutting ends, because smouldering material can ignite later.'}]},
 {t:'Cranes, lifting & housekeeping',Q:[
  {k:'mc',q:'Before every lift with an overhead crane, the operator should…',o:['Inspect slings, hooks and the load path','Lift as fast as possible','Stand under the load to guide it','Skip checks if the load is light'],a:0,e:'A quick pre-lift check of rigging and a clear path prevents most crane incidents. Never stand under a suspended load.'},
  {k:'tf',q:'A sling’s rated capacity goes down as the angle between the sling legs gets wider.',a:0,e:'True. Wider leg angles increase the tension in each leg, so the sling can safely lift less.'},
  {k:'mc',q:'What is the main purpose of a tag line on a lifted load?',o:['To lift extra weight','To control swing from a safe distance','To mark the load’s weight','To ground the crane'],a:1,e:'A tag line lets a worker steady and rotate the load without putting hands or body near it.'},
  {k:'match',q:'Match the hazard to the typical injury',p:[['Sharp plate edges','Cuts'],['Grinding wheel','Eye injury'],['Heavy lifting by hand','Back strain'],['Cluttered floor','Slips and trips']]},
  {k:'tf',q:'A leading indicator of safety, like near-miss reports, helps prevent injuries before they happen.',a:0,e:'True. Near misses, inspections and training are leading indicators. Injury rates are lagging indicators — they measure harm after the fact.'},
  {k:'bank',q:'Fill the blank',s:['In Canada, the system for labelling hazardous products at work is called','.'],w:['WHMIS','OSHA','CSA','ISO'],a:0,e:'WHMIS — Workplace Hazardous Materials Information System — covers labels, Safety Data Sheets and worker training.'}]}]},

{t:'Metals & materials',d:'Steel, stainless, aluminum, grades',c:'#f2661b',s:'#c24c0c',L:[
 {t:'Steel basics',Q:[
  {k:'mc',q:'Steel is mainly made of…',o:['Iron and carbon','Aluminum and zinc','Iron and nickel only','Copper and tin'],a:0,e:'Steel is iron with a small amount of carbon (usually well under 2%). Other elements are added for strength or corrosion resistance.'},
  {k:'mc',q:'Which standard covers most structural steel bought in Canada?',o:['ISO 9001','CSA W59','CSA G40.21','ASTM B221'],a:2,e:'CSA G40.21 covers structural steel. 350W is a very common grade. CSA W59 is the welding code; ISO 9001 is quality management.'},
  {k:'mc',q:'In grade 350W, what does the "350" mean?',o:['Minimum yield strength of 350 MPa','Price per tonne','Melting point in °C','Maximum thickness in mm'],a:0,e:'350 MPa is the minimum yield strength — the stress at which the steel starts to bend permanently. The "W" means weldable.'},
  {k:'tf',q:'Higher carbon content makes steel harder but more difficult to weld.',a:0,e:'True. More carbon raises hardness and the risk of cracking, which is why weldable structural grades keep carbon low.'},
  {k:'mc',q:'The dark, flaky layer on hot-rolled steel is called…',o:['Rust','Mill scale','Primer','Slag'],a:1,e:'Mill scale is iron oxide formed during hot rolling. It must be removed (often by blasting) before many paint systems.'},
  {k:'bank',q:'Fill the blank',s:['A mill test report traces steel back to its','number from the mill.'],w:['heat','part','PO','job'],a:0,e:'Each batch melted at the mill has a heat number. The mill test report (MTR) gives its chemistry and strength, which is how you prove the steel meets the spec.'}]},
 {t:'Stainless & aluminum',Q:[
  {k:'tf',q:'Stainless steel resists rust because it contains at least about 10.5% chromium.',a:0,e:'True. Chromium forms a thin, self-healing oxide layer on the surface.'},
  {k:'mc',q:'Why is type 316 stainless often chosen over 304 near the sea or de-icing salt?',o:['It is cheaper','It contains molybdenum, which resists chlorides','It is magnetic','It is easier to cut'],a:1,e:'The molybdenum in 316 improves resistance to pitting from chlorides (salt). 304 is the common general-purpose grade.'},
  {k:'mc',q:'Why should grinding discs and brushes used on carbon steel not be used on stainless?',o:['They wear out faster','Iron particles get embedded and cause rust spots','It voids the warranty','They are too small'],a:1,e:'Iron contamination ruins stainless’s corrosion resistance. Shops keep dedicated stainless tools and separate work areas.'},
  {k:'mc',q:'Which aluminum alloy is a common choice for structural parts?',o:['1100-O','6061-T6','3003-H14','5052-O'],a:1,e:'6061-T6 is strong and weldable, used for structural shapes and plate. 6063 is common for architectural extrusions.'},
  {k:'match',q:'Match the material to a typical use',p:[['Carbon steel 350W','Beams and columns'],['Stainless 316','Marine railings'],['Aluminum 6063','Window and trim extrusions'],['Galvanized steel','Outdoor stairs and grating']]},
  {k:'tf',q:'Aluminum is about one third the weight of steel for the same volume.',a:0,e:'True. Aluminum is about 2,700 kg/m³ versus about 7,850 kg/m³ for steel.'}]}]},

{t:'Shapes & weights',d:'W, HSS, angles, plate, weight',c:'#7a5bd0',s:'#5a3fae',L:[
 {t:'Steel shapes',Q:[
  {k:'mc',q:'In "W310×39", what does 39 mean?',o:['Depth in mm','Mass in kg per metre','Flange width in mm','Web thickness'],a:1,e:'W310×39 is a wide-flange about 310 mm deep weighing 39 kg/m. Weight drives material cost, so estimators live by it.'},
  {k:'match',q:'Match the shape to its name',p:[['W','Wide-flange beam'],['HSS','Hollow tube section'],['L','Angle'],['C','Channel']]},
  {k:'mc',q:'The imperial equivalent of W310×39 is…',o:['W12×26','W10×39','W8×31','W14×22'],a:0,e:'About 12 inches deep and 26 lb/ft. Canadian drawings may use either system, so you need both.'},
  {k:'mc',q:'"HSS 102×102×6.4" describes…',o:['A square tube 102 mm wide with a 6.4 mm wall','A plate 102 mm by 6.4 mm','A round bar','An angle 102 mm long'],a:0,e:'HSS sizes are outside dimensions × wall thickness.'},
  {k:'tf',q:'In "L76×76×6.4", the two 76 values are the leg lengths.',a:0,e:'True. An angle is described by its two legs and its thickness.'},
  {k:'bank',q:'Fill the blank',s:['The Canadian reference book of steel shapes and design data is published by the','.'],w:['CISC','CWB','AISC','CSA'],a:0,e:'The Canadian Institute of Steel Construction publishes the Handbook of Steel Construction. AISC is its American counterpart.'}]},
 {t:'Calculating weight',Q:[
  {k:'mc',q:'Steel weighs about how much per cubic metre?',o:['2,700 kg','7,850 kg','11,300 kg','1,000 kg'],a:1,e:'About 7,850 kg/m³ (490 lb/ft³). This number lets you weigh any plate.'},
  {k:'mc',q:'A 1-inch-thick steel plate weighs about how much per square foot?',o:['10.2 lb','20.4 lb','40.8 lb','81.6 lb'],a:2,e:'490 lb/ft³ ÷ 12 = 40.8 lb per square foot per inch of thickness. A ½" plate is 20.4 lb/ft².'},
  {k:'mc',q:'How much does 6 m of W310×39 weigh?',o:['39 kg','117 kg','234 kg','390 kg'],a:2,e:'6 m × 39 kg/m = 234 kg. Length × mass per metre is the core of every takeoff.'},
  {k:'tf',q:'A steel plate 1 m × 1 m × 10 mm thick weighs about 78.5 kg.',a:0,e:'True. 1 × 1 × 0.010 m³ × 7,850 kg/m³ = 78.5 kg.'},
  {k:'mc',q:'Steel is usually bought in what stock lengths?',o:['Any length, cut to order','Standard lengths such as 20, 40 or 60 ft','Only 1 m pieces','By weight only, no length'],a:1,e:'Mill and warehouse stock comes in standard lengths. Planning cuts from those lengths (nesting) controls waste.'},
  {k:'bank',q:'Fill the blank',s:['Leftover pieces after cutting parts from stock lengths are called','.'],w:['drops','scale','slag','shims'],a:0,e:'Drops (offcuts) are waste unless reused. Estimates add a waste allowance for them.'}]}]},

{t:'Reading drawings',d:'Drawing types, views, symbols',c:'#3aa53a',s:'#2a7d2a',L:[
 {t:'Drawing basics',Q:[
  {k:'mc',q:'Who usually produces shop drawings?',o:['The architect','The fabricator’s detailer','The general contractor','The city inspector'],a:1,e:'Architects and engineers make the design drawings. The fabricator details how each piece is made and submits shop drawings for approval.'},
  {k:'mc',q:'A scale of 1:50 means…',o:['1 unit on paper = 50 real units','50 units on paper = 1 real unit','The drawing is at 50%','Dimensions are in 50 mm steps'],a:0,e:'At 1:50, 1 mm on the drawing is 50 mm in real life.'},
  {k:'tf',q:'Fabrication normally starts before shop drawings are approved.',a:1,e:'False. Building before approval risks scrapping parts if the engineer or architect asks for changes.'},
  {k:'match',q:'Match the view to what it shows',p:[['Plan','From above'],['Elevation','From the side'],['Section','Cut through'],['Detail','Enlarged close-up']]},
  {k:'mc',q:'On a welding symbol, a small triangle means…',o:['Groove weld','Spot weld','Fillet weld','Weld all around'],a:2,e:'The triangle is a fillet weld, the most common weld in fabrication. A circle at the arrow’s bend means weld all around.'},
  {k:'bank',q:'Fill the blank',s:['A change to the bid documents issued before bids close is an','.'],w:['addendum','invoice','RFI','submittal'],a:0,e:'Addenda change the tender documents before bids close. Every price must account for all of them.'}]},
 {t:'Shop & erection drawings',Q:[
  {k:'mc',q:'What does an erection drawing show?',o:['How to cut each part','Where each piece goes on site','The price of each item','Paint colours only'],a:1,e:'Erection drawings show piece marks in their final location so the crew knows what goes where. Shop (piece) drawings show how each piece is made.'},
  {k:'mc',q:'A "piece mark" is…',o:['A scratch on the steel','A unique ID that links a part to its drawing','The welder’s signature','A paint defect'],a:1,e:'Piece marks are painted or stamped on each part and match the shop and erection drawings.'},
  {k:'tf',q:'In the MasterFormat system, Division 05 covers metals.',a:0,e:'True. 05 12 00 is structural steel framing; 05 50 00 is metal fabrications (stairs, railings, ladders, misc. metals).'},
  {k:'mc',q:'When a drawing is unclear or conflicts with the specification, the fabricator sends…',o:['An invoice','An RFI (request for information)','A delivery slip','Nothing — guess'],a:1,e:'An RFI gets a written answer from the designer. Guessing creates rework and disputes.'},
  {k:'match',q:'Match the drawing letter to the discipline',p:[['A','Architectural'],['S','Structural'],['M','Mechanical'],['E','Electrical']]},
  {k:'bank',q:'Fill the blank',s:['Each time a drawing changes, its','number goes up.'],w:['revision','scale','sheet','grid'],a:0,e:'Always build from the latest revision. Working from an old revision is a classic, expensive mistake.'}]}]},

{t:'Cutting & forming',d:'Saws, thermal cutting, holes, bending',c:'#d0386c',s:'#a52650',L:[
 {t:'Cutting methods',Q:[
  {k:'match',q:'Match the cutting method to how it works',p:[['Oxy-fuel','Burns steel with oxygen'],['Plasma','Ionized gas arc'],['Laser','Focused light beam'],['Waterjet','High-pressure water and abrasive']]},
  {k:'tf',q:'Oxy-fuel torches can cut stainless steel and aluminum as easily as carbon steel.',a:1,e:'False. Oxy-fuel needs the metal to burn (oxidize) easily, which works for carbon steel. Stainless and aluminum are cut with plasma, laser or waterjet.'},
  {k:'mc',q:'Which method leaves no heat-affected zone?',o:['Plasma','Laser','Waterjet','Oxy-fuel'],a:2,e:'Waterjet is a cold cut, so the metal near the edge is not changed by heat.'},
  {k:'mc',q:'What is the usual way to cut beams and tubes to length in a fab shop?',o:['Band saw','Hand file','Waterjet','Press brake'],a:0,e:'Band saws (often automated with a feed table) cut structural shapes to length and angle.'},
  {k:'mc',q:'What does CNC stand for?',o:['Computer numerical control','Cut and clean','Certified national code','Central nesting cutter'],a:0,e:'CNC machines follow programmed paths, giving repeatable cuts and holes straight from the detailing files.'},
  {k:'bank',q:'Fill the blank',s:['Arranging parts on a plate to use as much of it as possible is called','.'],w:['nesting','tacking','fitting','shimming'],a:0,e:'Good nesting cuts plate waste — a direct saving on every job.'}]},
 {t:'Holes, bolts & bending',Q:[
  {k:'mc',q:'In imperial work, a standard bolt hole is how much bigger than the bolt?',o:['Same size','1/16 inch','1/2 inch','1 inch'],a:1,e:'Standard holes are 1/16" larger (about 2 mm in metric) so bolts fit with normal tolerances.'},
  {k:'mc',q:'Which machine bends plate and sheet into angles and channels?',o:['Press brake','Band saw','Drill press','Shear'],a:0,e:'A press brake forces the metal into a die. Its tonnage limits how thick and long a bend can be.'},
  {k:'tf',q:'Bending steel too tightly (too small an inside radius) can crack it.',a:0,e:'True. Minimum bend radius depends on thickness and grade.'},
  {k:'mc',q:'A common high-strength structural bolt grade is…',o:['A307','A325 (F3125)','Grade 2','Drywall screw'],a:1,e:'A325 bolts (now under ASTM F3125) are standard for structural connections. A490 is stronger still.'},
  {k:'match',q:'Match the operation to its machine',p:[['Straight cut on plate','Shear'],['Roll a curved plate','Plate roll'],['Many holes in a beam','CNC beam drill'],['Bend a flange','Press brake']]},
  {k:'bank',q:'Fill the blank',s:['A bolt tightened to full tension for slip-critical joints is called','.'],w:['pretensioned','snug','loose','tacked'],a:0,e:'Snug-tight is enough for many joints; pretensioned bolts are required where the design calls for them (e.g., by turn-of-nut).'}]}]},

{t:'Welding',d:'Processes, symbols, positions, defects',c:'#e0383e',s:'#a5262b',L:[
 {t:'Welding processes',Q:[
  {k:'match',q:'Match the process to its shop name',p:[['SMAW','Stick'],['GMAW','MIG'],['GTAW','TIG'],['FCAW','Flux-core']]},
  {k:'mc',q:'Which process is most common for production welding in a structural shop?',o:['TIG','Flux-core / MIG','Oxy-acetylene','Brazing'],a:1,e:'Wire-fed processes (FCAW and GMAW) are fast and productive. Stick is common on site; TIG is for precise or stainless work.'},
  {k:'mc',q:'In an E7018 electrode, what does "70" mean?',o:['70 ksi minimum tensile strength','70 amps','70 cm long','70% iron'],a:0,e:'70,000 psi (about 480 MPa) minimum tensile strength. The "1" means all positions and "8" means low-hydrogen, iron powder.'},
  {k:'tf',q:'Low-hydrogen electrodes are kept in a rod oven to keep them dry.',a:0,e:'True. Moisture brings hydrogen into the weld, which can cause cracking.'},
  {k:'mc',q:'Why is thick steel sometimes preheated before welding?',o:['To make it look better','To slow cooling and reduce cracking','To remove paint','To save wire'],a:1,e:'Preheat slows the cooling rate, reducing hardness and hydrogen cracking in thick or higher-carbon steel.'},
  {k:'bank',q:'Fill the blank',s:['Heat from welding makes parts move out of shape. This is called','.'],w:['distortion','porosity','undercut','spatter'],a:0,e:'Weld sequence, clamping and pre-setting parts are used to control distortion.'}]},
 {t:'Positions, defects & codes',Q:[
  {k:'match',q:'Match the fillet weld position to its code',p:[['Flat','1F'],['Horizontal','2F'],['Vertical','3F'],['Overhead','4F']]},
  {k:'match',q:'Match the defect to its description',p:[['Porosity','Gas holes in the weld'],['Undercut','Groove melted into base metal'],['Lack of fusion','Weld not bonded to metal'],['Crack','Fracture in weld or base metal']]},
  {k:'mc',q:'What is a CJP weld?',o:['Complete joint penetration — the weld goes through the full joint','A cheap joint process','A cold joined part','A clip joint plate'],a:0,e:'CJP welds develop the full strength of the joined part. PJP (partial joint penetration) welds go only partway.'},
  {k:'mc',q:'In Canada, welders’ qualifications ("tickets") for structural work are tested through the…',o:['CWB','CISC','WSIB','ISO'],a:0,e:'The Canadian Welding Bureau tests welders by process and position and certifies companies under CSA W47.1.'},
  {k:'tf',q:'CSA W59 is the Canadian code for welded steel construction.',a:0,e:'True. W59 sets the design and workmanship rules for welds; W47.1 certifies the companies that do the welding.'},
  {k:'bank',q:'Fill the blank',s:['The document listing the exact settings and steps for a weld is the welding procedure','sheet (WPDS).'],w:['data','price','safety','delivery'],a:0,e:'WPDSs are approved under the company’s W47.1 certification and tell the welder how to make each weld.'}]}]},

{t:'Finishing & coatings',d:'Surface prep, paint, galvanizing',c:'#d99a00',s:'#a87700',L:[
 {t:'Surface prep & paint',Q:[
  {k:'match',q:'Match the SSPC surface prep to what it is',p:[['SP1','Solvent cleaning'],['SP3','Power tool cleaning'],['SP6','Commercial blast'],['SP10','Near-white blast']]},
  {k:'tf',q:'Most paint failures come from poor surface preparation, not the paint itself.',a:0,e:'True. Oil, mill scale and rust left under paint make it peel. Prep is where coating quality is won or lost.'},
  {k:'mc',q:'A shop primer is mainly meant to…',o:['Be the final colour','Protect steel during shipping and construction','Replace galvanizing','Make welding easier'],a:1,e:'Shop primer protects steel for a limited time until it is covered or top-coated.'},
  {k:'mc',q:'Paint thickness is measured in…',o:['Mils or microns of dry film','Litres per beam','Coats only','Kilograms'],a:0,e:'Dry film thickness (DFT) is checked with a gauge against the spec. Too thin fails early; too thick can crack.'},
  {k:'mc',q:'Why are areas near field welds often left unpainted in the shop?',o:['To save paint','Paint would contaminate the weld','For the logo','It is required by law'],a:1,e:'Paint burns and contaminates welds. The zones are masked and touched up after welding on site.'},
  {k:'bank',q:'Fill the blank',s:['A brushed decorative finish on stainless is called a number','finish.'],w:['4','1','10','99'],a:0,e:'#4 is the classic brushed finish on stainless railings and trim. It takes shop hours, so estimators price it.'}]},
 {t:'Galvanizing',Q:[
  {k:'mc',q:'Hot-dip galvanizing coats steel with…',o:['Paint','Zinc','Chrome','Epoxy'],a:1,e:'Parts are dipped in molten zinc (about 450 °C). The zinc corrodes before the steel does, protecting it for decades outdoors.'},
  {k:'tf',q:'Hollow sections need vent and drain holes before galvanizing.',a:0,e:'True. Trapped air or moisture can explode in the molten zinc, and zinc must flow in and out.'},
  {k:'mc',q:'The Canadian standard for hot-dip galvanizing of fabricated parts is…',o:['CSA G164','CSA W59','CSA S16','CSA G40.21'],a:0,e:'CSA G164 covers galvanizing of irregularly shaped articles. In the US it is ASTM A123.'},
  {k:'mc',q:'Painting over galvanizing is called a…',o:['Duplex system','Double dip','Hybrid weld','Overcoat ban'],a:0,e:'A duplex system combines zinc and paint for colour and extra life. The galvanized surface must be specially prepared first.'},
  {k:'tf',q:'Galvanizing can warp thin or unevenly thick parts.',a:0,e:'True. The heat of the bath can distort them, so designers and fabricators plan for it.'},
  {k:'bank',q:'Fill the blank',s:['Galvanizers usually price their work by','.'],w:['weight','colour','hour','drawing'],a:0,e:'Galvanizing is priced per pound or kilogram, so it follows directly from the takeoff weight.'}]}]},

{t:'Quality & certification',d:'Codes, inspection, QA',c:'#1d9a8e',s:'#137469',L:[
 {t:'Codes & standards',Q:[
  {k:'match',q:'Match the CSA standard to its subject',p:[['W47.1','Company welding certification'],['W59','Welded steel construction'],['S16','Design of steel structures'],['G40.21','Structural steel grades']]},
  {k:'mc',q:'Who administers CSA W47.1 certification?',o:['The CWB','The general contractor','The city','The steel mill'],a:0,e:'The Canadian Welding Bureau audits certified companies and their welders, supervisors and procedures.'},
  {k:'tf',q:'Many structural jobs in Canada require the fabricator to be certified to CSA W47.1.',a:0,e:'True. Without it, a fabricator cannot bid most structural steel and many misc. metals jobs.'},
  {k:'mc',q:'ISO 9001 is a standard for…',o:['Steel chemistry','Quality management systems','Crane safety','Bolt strength'],a:1,e:'ISO 9001 certifies that a company runs a documented, audited quality system.'},
  {k:'mc',q:'In the National Building Code of Canada, guards in most public buildings must be at least…',o:['900 mm high','1070 mm high','600 mm high','1500 mm high'],a:1,e:'1070 mm (42") for most guards; 900 mm is allowed in some places such as inside dwellings. Always check the specific code edition and project.'},
  {k:'bank',q:'Fill the blank',s:['The trade standard recognised across Canadian provinces is the Red','.'],w:['Seal','Book','Tag','Line'],a:0,e:'Welder and Metal Fabricator (Fitter) are both Red Seal trades.'}]},
 {t:'Inspection & QA',Q:[
  {k:'match',q:'Match the test to what it finds',p:[['VT','Visual surface defects'],['MT','Surface cracks in magnetic steel'],['UT','Internal flaws by sound'],['RT','Internal flaws by X-ray']]},
  {k:'tf',q:'Magnetic particle testing works on aluminum and stainless 304.',a:1,e:'False. MT needs a ferromagnetic metal like carbon steel. Dye penetrant (PT) is used on non-magnetic metals.'},
  {k:'mc',q:'A record of a part that doesn’t meet the requirements is a…',o:['Change order','Non-conformance report (NCR)','Bill of lading','Mill cert'],a:1,e:'An NCR documents the problem, its cause and the fix (repair, use-as-is with approval, or scrap).'},
  {k:'mc',q:'The cheapest time to catch a fabrication mistake is…',o:['On site after erection','At the drawing and fit-up stage','After painting','During the warranty period'],a:1,e:'Each later stage multiplies the cost. Checking drawings and fit-ups before welding is the best QA investment.'},
  {k:'mc',q:'What is "fit-up"?',o:['Assembling and tacking parts before final welding','Final painting','Loading a truck','A safety check'],a:0,e:'Fitters assemble parts to dimensions and tack them. Good fit-up makes welding faster and better.'},
  {k:'bank',q:'Fill the blank',s:['Work done again because it was wrong the first time is called','.'],w:['rework','overtime','backlog','markup'],a:0,e:'Rework hours are a key quality metric. A president watches them closely because they come straight out of profit.'}]}]},

/* ───────────── BUSINESS (5 units) ───────────── */
{t:'Estimating',d:'Takeoffs, hours, pricing',c:'#2f74c0',s:'#1f5590',biz:1,L:[
 {t:'Takeoffs',Q:[
  {k:'mc',q:'A "takeoff" is…',o:['Removing old steel','A list of quantities measured from the drawings','The truck leaving the shop','A discount'],a:1,e:'The takeoff lists every member, plate and hardware item with sizes and quantities — the base of the estimate.'},
  {k:'mc',q:'Why add a waste allowance to the material takeoff?',o:['To cover drops, kerf and stock lengths','To pad profit','Because the mill requires it','To pay for paint'],a:0,e:'You buy stock lengths and plates, not exact parts. A few percent of waste is normal; the right figure depends on the job.'},
  {k:'match',q:'Match the cost to its type',p:[['Steel and bolts','Material'],['Welders’ hours','Shop labour'],['Crane on site','Equipment'],['Galvanizer','Subcontract']]},
  {k:'tf',q:'Every addendum must be checked to see if it changes the estimate.',a:0,e:'True. Missing an addendum is one of the costliest bidding mistakes.'},
  {k:'mc',q:'Structural steel is often compared by…',o:['$ per pound or kilogram','$ per drawing','$ per bolt','$ per day'],a:0,e:'Price per weight is a fast check against past jobs, though stairs and railings are often priced per item or per length.'},
  {k:'bank',q:'Fill the blank',s:['Items the price does NOT cover are listed as','in the price letter.'],w:['exclusions','addenda','RFIs','extras'],a:0,e:'Clear exclusions (e.g., engineering, permits, touch-up by others) prevent disputes later.'}]},
 {t:'Hours & selling price',Q:[
  {k:'mc',q:'Shop labour cost is usually estimated as…',o:['Hours × labour rate','Weight × zinc price','Drawings × scale','Bolts × 2'],a:0,e:'Estimators set fabrication and installation hours per item, then multiply by a rate that includes wages and burden.'},
  {k:'tf',q:'Installation hours depend on site access, height and crane availability, not only the item.',a:0,e:'True. The same railing takes much longer in a tight stairwell than on an open floor.'},
  {k:'mc',q:'Cost is $100,000. You sell at $125,000. What is the markup?',o:['20%','25%','125%','80%'],a:1,e:'Markup = profit ÷ cost = 25,000 ÷ 100,000 = 25%.'},
  {k:'mc',q:'Same job: cost $100,000, selling $125,000. What is the margin?',o:['20%','25%','12.5%','80%'],a:0,e:'Margin = profit ÷ selling price = 25,000 ÷ 125,000 = 20%. Mixing up markup and margin is a classic, costly error.'},
  {k:'mc',q:'Comparing a new estimate with similar past jobs helps to…',o:['Catch missing items and unrealistic hours','Avoid reading drawings','Skip addenda','Raise prices automatically'],a:0,e:'Past jobs give real $/lb and hours. Big differences point to errors or real scope differences.'},
  {k:'bank',q:'Fill the blank',s:['Money set aside in an estimate for unknown risks is a','.'],w:['contingency','holdback','retainer','deposit'],a:0,e:'Contingency covers real unknowns. Too much loses the bid; too little loses money.'}]}]},

{t:'Contracts & bidding',d:'Tenders, changes, holdback',c:'#f2661b',s:'#c24c0c',biz:1,L:[
 {t:'Bidding',Q:[
  {k:'match',q:'Match the term to its meaning',p:[['Lump sum','One fixed price for the scope'],['Unit price','Price per unit of quantity'],['Bid bond','Guarantee you will sign if you win'],['Performance bond','Guarantee you will finish the work']]},
  {k:'mc',q:'A fabricator usually bids to…',o:['The general contractor','The steel mill','The galvanizer','The bank'],a:0,e:'Most misc. metals and structural steel is a trade package bid to general contractors, sometimes directly to owners.'},
  {k:'tf',q:'A price letter should state which addenda were included.',a:0,e:'True. Listing addenda shows exactly what was priced if the scope is questioned later.'},
  {k:'mc',q:'The standard Canadian stipulated-price contract between owner and contractor is…',o:['CCDC 2','ISO 9001','CSA W59','NBC Part 9'],a:0,e:'CCDC 2 is the most-used standard construction contract in Canada; subcontracts often pass its terms down.'},
  {k:'mc',q:'Winning every bid usually means…',o:['You are an excellent estimator','Your prices may be too low','The market is closed','Nothing'],a:1,e:'A very high hit rate often means money is being left on the table. Track your hit rate and how far you are from the next bidder.'},
  {k:'bank',q:'Fill the blank',s:['The record of what jobs you bid, won and lost is your bid','.'],w:['log','bond','scale','slip'],a:0,e:'A bid log tracks hit rate by client and job type — key data for deciding where to compete.'}]},
 {t:'Changes & payments',Q:[
  {k:'mc',q:'Extra work outside the contract should be approved through a…',o:['Change order','Phone call only','Delivery slip','Mill cert'],a:0,e:'Get changes priced and approved in writing before doing them, or you may never be paid.'},
  {k:'mc',q:'A "backcharge" is…',o:['A cost the GC charges back to you for a problem they say you caused','A bonus','Your monthly invoice','A tax refund'],a:0,e:'Backcharges must be disputed quickly with documentation, such as photos and reports.'},
  {k:'tf',q:'Holdback means a portion (often 10%) of each payment is kept until the work is complete.',a:0,e:'True. It protects the owner and lien claimants but ties up a lot of the fabricator’s cash.'},
  {k:'mc',q:'Liquidated damages are…',o:['A preset daily charge for finishing late','Spilled paint','Scrap steel','Free materials'],a:0,e:'LDs can wipe out a job’s profit, so read schedule clauses carefully before signing.'},
  {k:'match',q:'Match the document to its purpose',p:[['RFI','Ask a question'],['Change order','Approve extra work'],['Progress billing','Get paid as work advances'],['Delivery slip','Record what was shipped']]},
  {k:'bank',q:'Fill the blank',s:['Monthly invoices based on % complete are called','billing.'],w:['progress','final','cash','unit'],a:0,e:'Progress billing usually follows a schedule of values agreed at the start of the job.'}]}]},

{t:'Project management',d:'Scheduling, shop flow, delivery',c:'#7a5bd0',s:'#5a3fae',biz:1,L:[
 {t:'Scheduling',Q:[
  {k:'mc',q:'The "critical path" is…',o:['The safest walkway','The chain of tasks that sets the finish date','The crane route','The paint booth'],a:1,e:'Any delay on the critical path delays the whole job.'},
  {k:'mc',q:'Which usually comes first on a fabrication job?',o:['Erection','Shop drawings and approval','Galvanizing','Final invoice'],a:1,e:'A typical order: shop drawings → approval → material → fabrication → coating → delivery → installation.'},
  {k:'tf',q:'Material lead time can delay fabrication even if the shop is ready.',a:0,e:'True. Special sizes, stainless or mill orders can take weeks; order early once drawings are approved.'},
  {k:'mc',q:'Shop capacity is usually planned in…',o:['Labour hours per week','Drawings per day','Bolts per hour','Paint litres'],a:0,e:'Comparing booked hours to available hours shows when the shop is overloaded or will be idle.'},
  {k:'match',q:'Match the stage to its typical item status',p:[['Drawings sent','Awaiting approval'],['Approved','Ready to order'],['Material in','Ready to fabricate'],['Shipped','Ready to install']]},
  {k:'bank',q:'Fill the blank',s:['A bar chart showing tasks over time is a','chart.'],w:['Gantt','pie','flow','scatter'],a:0,e:'Gantt charts make schedules easy to read and update.'}]},
 {t:'Shop flow & site',Q:[
  {k:'mc',q:'Why fabricate in the order the site will erect?',o:['It looks tidy','So pieces arrive when the crew needs them','It is cheaper steel','The code requires it'],a:1,e:'Following the erection sequence avoids crews waiting for missing pieces and storage problems on site.'},
  {k:'tf',q:'Installation progress reports help justify progress billing.',a:0,e:'True. Photos and % installed per item support what you bill each month.'},
  {k:'mc',q:'Lean "5S" stands for…',o:['Sort, Set in order, Shine, Standardize, Sustain','Steel, Saw, Sand, Spray, Ship','Five safety signs','Five shifts'],a:0,e:'5S organises the shop so less time is lost looking for tools and material.'},
  {k:'mc',q:'A bottleneck is…',o:['The slowest step that limits total output','A bottle opener','A type of weld','A crane hook'],a:0,e:'Improving any step other than the bottleneck does not increase output.'},
  {k:'mc',q:'Why hold a weekly production meeting?',o:['To align estimating, drafting, shop and site on priorities','To read emails','It is required by CSA','To set wages'],a:0,e:'Short, regular meetings catch conflicts early — missing approvals, late material, overloaded weeks.'},
  {k:'bank',q:'Fill the blank',s:['A job’s planned hours versus actual hours shows its labour','.'],w:['variance','holdback','markup','grade'],a:0,e:'Tracking variance during the job lets you act before the money is gone.'}]}]},

{t:'Finance & margins',d:'Profit, cash flow, overhead',c:'#3aa53a',s:'#2a7d2a',biz:1,L:[
 {t:'Profit basics',Q:[
  {k:'match',q:'Match the term to its meaning',p:[['Revenue','Money billed for work'],['Direct cost','Material, labour, subs on jobs'],['Overhead','Office, rent, insurance'],['Net profit','What is left after all costs']]},
  {k:'mc',q:'Gross margin is…',o:['Revenue minus direct job costs','Revenue minus taxes','Total wages','Cash in the bank'],a:0,e:'Gross margin must cover overhead before there is any profit.'},
  {k:'mc',q:'"Labour burden" means…',o:['Heavy lifting','Costs on top of wages: benefits, payroll taxes, insurance','Overtime only','Training hours'],a:1,e:'Burden often adds a large percentage to base wages, so the labour rate in estimates must include it.'},
  {k:'tf',q:'A busy shop can still lose money.',a:0,e:'True. If jobs are underpriced or run over hours, more work means more loss.'},
  {k:'mc',q:'The break-even point is…',o:['Where revenue covers all costs, with zero profit','When the crane breaks','Year-end','The highest price you charge'],a:0,e:'Knowing it tells you the minimum work needed each month to cover overhead.'},
  {k:'bank',q:'Fill the blank',s:['Work you have won but not yet done is your','.'],w:['backlog','holdback','overhead','margin'],a:0,e:'Backlog shows how many months of work are secured — a key number for any president.'}]},
 {t:'Cash flow',Q:[
  {k:'tf',q:'A profitable company can run out of cash.',a:0,e:'True. Paying for steel and wages weeks before being paid — plus holdback — drains cash even on good jobs.'},
  {k:'mc',q:'Which helps cash flow most on a steel job?',o:['Billing on time and chasing collections','Buying all steel early for no reason','Extending terms to clients','Delaying invoices'],a:0,e:'Fast, accurate billing and collecting are the president’s best cash tools.'},
  {k:'mc',q:'"Over-billing" on a job means…',o:['Billing more than the work completed so far','Charging the wrong client','A typo','A discount'],a:0,e:'Over-billed amounts are effectively owed back in work; under-billing means you are financing the client.'},
  {k:'mc',q:'Working capital is…',o:['Current assets minus current liabilities','The shop floor area','Hours worked','Machines owned'],a:0,e:'It shows whether the company can pay its short-term bills. Banks and bonding companies watch it closely.'},
  {k:'match',q:'Match the report to what it shows',p:[['Income statement','Profit over a period'],['Balance sheet','What you own and owe'],['Cash flow statement','Cash in and out'],['WIP report','Status of jobs in progress']]},
  {k:'bank',q:'Fill the blank',s:['Your bonding capacity depends heavily on your company’s','strength.'],w:['financial','physical','legal','digital'],a:0,e:'Sureties look at equity, working capital and track record to set how big a job you can bond.'}]}]},

{t:'Leading the company',d:'People, safety culture, strategy',c:'#4a5562',s:'#323b45',biz:1,L:[
 {t:'People & culture',Q:[
  {k:'mc',q:'The strongest driver of shop safety is…',o:['Posters','Leaders who visibly put safety first every day','A thick manual','Fines'],a:1,e:'Workers follow what leaders do, not what they post. Walk the floor and stop unsafe work yourself.'},
  {k:'tf',q:'A president should know the shop well enough to ask good questions, even without being the best welder.',a:0,e:'True. Your job is to set direction, hire well and remove obstacles — with enough technical depth to judge the answers.'},
  {k:'mc',q:'Skilled trades are scarce. Which helps retain good welders and fitters?',o:['Fair pay, training paths and respect','Constant overtime','Ignoring feedback','Frequent layoffs'],a:0,e:'Apprenticeships, clear progression and a well-run shop keep people longer than pay alone.'},
  {k:'mc',q:'Delegating well means…',o:['Giving clear outcomes and authority, then following up','Doing it yourself','Giving tasks with no context','Never checking'],a:0,e:'A president multiplies through others; clear goals and check-ins keep it working.'},
  {k:'match',q:'Match the role to its main job',p:[['Estimator','Prices the work'],['Project manager','Delivers the job on time and budget'],['Shop foreman','Runs daily production'],['Detailer','Produces shop drawings']]},
  {k:'bank',q:'Fill the blank',s:['A short daily meeting on the shop floor about safety and priorities is a','talk.'],w:['toolbox','board','sales','exit'],a:0,e:'Toolbox talks keep safety and the day’s priorities fresh for everyone.'}]},
 {t:'Strategy',Q:[
  {k:'mc',q:'Relying on one or two general contractors for most of your work is a…',o:['Customer concentration risk','Great strategy always','Legal requirement','Quality system'],a:0,e:'If that client slows down or stops paying, the company is in trouble. Spread work across clients and sectors.'},
  {k:'mc',q:'Which KPI best shows how well the shop delivers?',o:['On-time delivery rate','Number of emails','Logo colour','Office size'],a:0,e:'Others to watch: rework hours, hours per ton or per item, gross margin by job type, backlog, safety incidents.'},
  {k:'tf',q:'Knowing which job types make the best margin should guide what you bid.',a:0,e:'True. Comparing margins by type (stairs, railings, structure…) shows where to focus.'},
  {k:'mc',q:'Before buying a new CNC machine, a president should check…',o:['Payback from saved hours versus its cost and financing','Only its colour','Whether a competitor has one','Nothing — machines always pay'],a:0,e:'Estimate the hours saved, the new capacity you can sell and the cost of financing.'},
  {k:'mc',q:'A succession plan means…',o:['Planning who takes over key roles','A weld sequence','A bid list','A crane plan'],a:0,e:'Key-person risk is real in small shops; plan successors for every critical role, including your own.'},
  {k:'bank',q:'Fill the blank',s:['Learning from finished jobs in a short review meeting is a post-job','.'],w:['review','invoice','permit','addendum'],a:0,e:'What went right, what went wrong, and what to change in the next estimate — the fastest way a company improves.'}]}]}
];
