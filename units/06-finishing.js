/* Unit: Finishing & coatings. Levels go from very basic to advanced. */
COURSE.push({id:'finishing',t:'Finishing & coatings',d:'Prep, paint, galvanizing and special finishes',c:'#d99a00',s:'#a87700',L:[
 {t:'1 · Why we coat steel',Q:[
  {k:'mc',q:'The main reason steel is painted or galvanized is to…',o:['Stop it from rusting','Make it lighter','Make it stronger','Make welding easier'],a:0,e:'Bare carbon steel rusts. Coatings keep water and oxygen away, or sacrifice themselves (zinc) instead.'},
  {k:'match',q:'Match the coating word to its meaning',p:[['Primer','First coat that bonds to steel'],['Topcoat','Final coat for colour and protection'],['Galvanizing','Zinc coating'],['Touch-up','Repair of damaged coating']]},
  {k:'tf',q:'Steel that stays indoors in a dry, heated building often needs only a shop primer or no coating at all.',a:0,e:'True. The spec decides. Exterior, wet or chemical environments need much more.'},
  {k:'mc',q:'Before painting, oil and grease must be removed because…',o:['Paint won’t stick to them','They change the colour','They are heavy','The code requires shiny steel'],a:0,e:'Contamination under paint is a top cause of peeling.'},
  {k:'tf',q:'Most paint failures come from poor surface preparation, not the paint itself.',a:0,e:'True. Prep is where coating quality is won or lost.'},
  {k:'bank',q:'Fill the blank',s:['Coating steel with zinc by dipping it in a molten bath is hot-dip','.'],w:['galvanizing','painting','anodizing','plating'],a:0,e:'Hot-dip galvanizing gives decades of protection outdoors.'}]},
 {t:'2 · Surface preparation',Q:[
  {k:'match',q:'Match the SSPC surface prep to what it is',p:[['SP1','Solvent cleaning'],['SP3','Power tool cleaning'],['SP6','Commercial blast'],['SP10','Near-white blast']]},
  {k:'mc',q:'Which SSPC standard is the cleanest blast?',o:['SP5 white metal blast','SP2 hand tool','SP6 commercial','SP1 solvent'],a:0,e:'SP5 removes everything; SP10 near-white allows light staining. Cleaner = more blasting time = more cost.'},
  {k:'mc',q:'The tiny peaks and valleys left by blasting are called the…',o:['Anchor profile','Mill scale','Kerf','Drop'],a:0,e:'The profile gives paint something to grip. Specs often state its depth.'},
  {k:'mc',q:'SP1 solvent cleaning is usually done…',o:['Before any other prep, to remove oil and grease','Only after painting','Never','Instead of blasting always'],a:0,e:'Blasting over oil just spreads it. Degrease first.'},
  {k:'tf',q:'A higher level of blast cleaning raises the cost of the coating job.',a:0,e:'True. Read the spec carefully: SP6 versus SP10 can change the price a lot.'},
  {k:'mc',q:'Grinding weld spatter and sharp edges before painting helps because…',o:['Paint pulls thin on sharp points and fails early','It looks shiny','It adds weight','It speeds galvanizing'],a:0,e:'Edges and spatter are where coatings fail first.'}]},
 {t:'3 · Paint systems',Q:[
  {k:'mc',q:'A shop primer is mainly meant to…',o:['Be the final colour','Protect steel during shipping and construction','Replace galvanizing','Make welding easier'],a:1,e:'Shop primer protects steel for a limited time until covered or top-coated.'},
  {k:'mc',q:'Paint thickness is measured in…',o:['Mils or microns of dry film','Litres per beam','Coats only','Kilograms'],a:0,e:'Dry film thickness (DFT) is checked with a gauge against the spec.'},
  {k:'mc',q:'1 mil equals about…',o:['25 microns','1 mm','100 microns','1 micron'],a:0,e:'1 mil = 1/1000 inch = 25.4 µm. A typical primer might be 2–3 mils dry.'},
  {k:'mc',q:'Why are areas near field welds often left unpainted in the shop?',o:['To save paint','Paint would contaminate the weld','For the logo','It is required by law'],a:1,e:'Paint burns and contaminates welds. Zones are masked and touched up after site welding.'},
  {k:'match',q:'Match the coating to a typical role',p:[['Zinc-rich primer','Corrosion-resistant first coat'],['Epoxy','Tough intermediate coat'],['Polyurethane','UV-resistant colour topcoat'],['Alkyd','Basic, economical primer']]},
  {k:'tf',q:'Wet film thickness is checked while painting so the dry film ends up right.',a:0,e:'True. Painters use a wet film comb; dry film is checked later with a gauge.'}]},
 {t:'4 · Galvanizing',Q:[
  {k:'mc',q:'Hot-dip galvanizing coats steel with…',o:['Paint','Zinc','Chrome','Epoxy'],a:1,e:'Parts are dipped in molten zinc (about 450 °C). Zinc corrodes before the steel does.'},
  {k:'tf',q:'Hollow sections need vent and drain holes before galvanizing.',a:0,e:'True. Trapped air or moisture can explode in the molten zinc, and zinc must flow in and out.'},
  {k:'mc',q:'The Canadian standard for hot-dip galvanizing of fabricated parts is…',o:['CSA G164','CSA W59','CSA S16','CSA G40.21'],a:0,e:'CSA G164 covers galvanizing of irregularly shaped articles. In the US it is ASTM A123.'},
  {k:'tf',q:'Galvanizing can warp thin or unevenly thick parts.',a:0,e:'True. Bath heat can distort them, so designers and fabricators plan for it.'},
  {k:'bank',q:'Fill the blank',s:['Galvanizers usually price their work by','.'],w:['weight','colour','hour','drawing'],a:0,e:'Galvanizing is priced per pound or kilogram, so it follows directly from the takeoff weight.'},
  {k:'mc',q:'Painting over galvanizing is called a…',o:['Duplex system','Double dip','Hybrid weld','Overcoat ban'],a:0,e:'Duplex combines zinc and paint for colour and extra life. The galvanized surface must be specially prepared first.'}]},
 {t:'5 · Special finishes',Q:[
  {k:'bank',q:'Fill the blank',s:['A brushed decorative finish on stainless is called a number','finish.'],w:['4','1','10','99'],a:0,e:'#4 is the classic brushed finish on stainless railings and trim. It takes shop hours, so estimators price it.'},
  {k:'mc',q:'Passivating stainless steel means…',o:['Chemically removing free iron so the protective chromium layer re-forms','Painting it black','Galvanizing it','Heating it red hot'],a:0,e:'Done with nitric or citric acid treatments after fabrication, especially for food, pharma or marine work.'},
  {k:'mc',q:'Powder coating is applied by…',o:['Spraying charged powder, then baking it in an oven','Dipping in zinc','Brushing on site','Welding'],a:0,e:'Powder gives a tough, even finish but part size is limited by the oven.'},
  {k:'mc',q:'Anodizing is a finish for…',o:['Aluminum','Carbon steel','Concrete','Wood'],a:0,e:'Anodizing thickens aluminum’s oxide layer for durability and colour.'},
  {k:'mc',q:'An intumescent coating…',o:['Swells in a fire to insulate the steel','Prevents rust only','Makes steel shiny','Is a primer for galvanizing'],a:0,e:'Used to give exposed steel a fire-resistance rating while keeping it visible.'},
  {k:'tf',q:'Special finishes are often subcontracted, so their lead time and transport must be in the schedule and price.',a:0,e:'True. A powder coater or galvanizer adds days or weeks and trucking both ways.'}]}
]});
