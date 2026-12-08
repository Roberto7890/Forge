/* Unit: Shapes & weights. Levels go from very basic to advanced. */
COURSE.push({id:'shapes',t:'Shapes & weights',d:'Plate, beams, tubes and how much they weigh',c:'#7a5bd0',s:'#5a3fae',L:[
 {t:'1 · Shape basics',Q:[
  {k:'match',q:'Match the product to its description',p:[['Plate','Flat steel, thick'],['Sheet','Flat steel, thin'],['Flat bar','Narrow strip with square edges'],['Round bar','Solid round rod']]},
  {k:'mc',q:'What is the difference between a pipe and a round bar?',o:['A pipe is hollow; a round bar is solid','There is none','A pipe is always square','A round bar is always aluminum'],a:0,e:'Pipe and round HSS are hollow. Round bar is solid and much heavier for the same outside size.'},
  {k:'match',q:'Match the shape letter to its name',p:[['W','Wide-flange beam'],['HSS','Hollow structural section (tube)'],['L','Angle'],['C','Channel']]},
  {k:'mc',q:'In a W beam, the horizontal top and bottom parts are the…',o:['Flanges','Webs','Legs','Walls'],a:0,e:'A W shape has two flanges joined by a vertical web. Flanges carry most of the bending.'},
  {k:'tf',q:'An angle (L) has two legs at 90 degrees.',a:0,e:'True. Legs can be equal (L76×76) or unequal (L102×76).'},
  {k:'bank',q:'Fill the blank',s:['Steel sold in a pattern of raised diamonds for floors is called checker or','plate.'],w:['floor','mill','base','gusset'],a:0,e:'Checker (floor) plate gives grip on platforms and stair landings.'}]},
 {t:'2 · Reading sizes',Q:[
  {k:'mc',q:'In "W310×39", what does 39 mean?',o:['Depth in mm','Mass in kg per metre','Flange width in mm','Web thickness'],a:1,e:'W310×39 is a wide-flange about 310 mm deep weighing 39 kg/m. Weight drives cost, so estimators live by it.'},
  {k:'mc',q:'The imperial equivalent of W310×39 is…',o:['W12×26','W10×39','W8×31','W14×22'],a:0,e:'About 12 inches deep and 26 lb/ft. Canadian drawings may use either system, so you need both.'},
  {k:'mc',q:'"HSS 102×102×6.4" describes…',o:['A square tube 102 mm wide with a 6.4 mm wall','A plate 102 by 6.4 mm','A round bar','An angle 102 mm long'],a:0,e:'HSS sizes are outside dimensions × wall thickness.'},
  {k:'tf',q:'In "L76×76×6.4", the two 76 values are the leg lengths.',a:0,e:'True. An angle is described by its two legs and its thickness.'},
  {k:'mc',q:'"C250×30" is…',o:['A channel about 250 mm deep weighing 30 kg/m','A 250 mm plate 30 mm thick','A 30 m beam','A 250 lb column'],a:0,e:'Channels follow the same pattern as W shapes: nominal depth × mass per metre.'},
  {k:'bank',q:'Fill the blank',s:['The Canadian reference book of steel shapes and design data is published by the','.'],w:['CISC','CWB','AISC','CSA'],a:0,e:'The Canadian Institute of Steel Construction publishes the Handbook of Steel Construction. AISC is the American counterpart.'}]},
 {t:'3 · Calculating weight',Q:[
  {k:'mc',q:'Steel weighs about how much per cubic metre?',o:['2,700 kg','7,850 kg','11,300 kg','1,000 kg'],a:1,e:'About 7,850 kg/m³ (490 lb/ft³). This number lets you weigh any plate.'},
  {k:'mc',q:'How much does 6 m of W310×39 weigh?',o:['39 kg','117 kg','234 kg','390 kg'],a:2,e:'6 m × 39 kg/m = 234 kg. Length × mass per metre is the core of every takeoff.'},
  {k:'tf',q:'A steel plate 1 m × 1 m × 10 mm thick weighs about 78.5 kg.',a:0,e:'True. 1 × 1 × 0.010 m³ × 7,850 kg/m³ = 78.5 kg.'},
  {k:'mc',q:'A 1-inch-thick steel plate weighs about how much per square foot?',o:['10.2 lb','20.4 lb','40.8 lb','81.6 lb'],a:2,e:'490 lb/ft³ ÷ 12 = 40.8 lb per square foot per inch of thickness. A half-inch plate is 20.4 lb/ft².'},
  {k:'mc',q:'1 kg is about how many pounds?',o:['2.2 lb','0.45 lb','10 lb','1 lb'],a:0,e:'1 kg = 2.2046 lb, and 1 lb = 0.4536 kg. You will convert constantly between metric drawings and imperial pricing.'},
  {k:'mc',q:'A 600 × 400 × 12 mm base plate weighs about…',o:['2.3 kg','22.6 kg','226 kg','12 kg'],a:1,e:'0.6 × 0.4 × 0.012 = 0.00288 m³ × 7,850 = 22.6 kg.'}]},
 {t:'4 · Pipe, tube & grating',Q:[
  {k:'mc',q:'A "2-inch" (NPS 2) pipe has an outside diameter of about…',o:['2.375 inches','2.000 inches','1.500 inches','3.000 inches'],a:0,e:'Pipe uses nominal sizes that don’t match the real outside diameter. Always check the table, not the name.'},
  {k:'mc',q:'For pipe, "Schedule 40" or "Schedule 80" describes…',o:['Wall thickness','Length','Steel grade','Price list'],a:0,e:'Higher schedule = thicker wall = heavier pipe for the same nominal size.'},
  {k:'tf',q:'HSS is generally designed as a structural member, while pipe is designed mainly to carry fluids.',a:0,e:'True. Both can look alike, but specs often call for HSS (CSA G40.21 or ASTM A500) on structural work.'},
  {k:'mc',q:'In a bar grating, the bars that carry the load are the…',o:['Bearing bars','Cross bars','Banding','Toe plates'],a:0,e:'Bearing bars run in the span direction. Cross bars hold them in place. Banding closes the cut edges.'},
  {k:'mc',q:'Standard stock lengths for many shapes are…',o:['20, 40 or 60 ft','1, 2 or 3 m','Any length you want','100 ft only'],a:0,e:'Mill and service centre lengths are standard. Your takeoff and nesting plan must fit them.'},
  {k:'bank',q:'Fill the blank',s:['Leftover pieces after cutting parts from stock lengths are called','.'],w:['drops','scale','slag','shims'],a:0,e:'Drops (offcuts) are waste unless reused. Estimates add a waste allowance for them.'}]},
 {t:'5 · Weights in real takeoffs',Q:[
  {k:'mc',q:'An L76×76×6.4 angle weighs 7.29 kg/m. What do 4 pieces at 2 m weigh?',o:['14.6 kg','29.2 kg','58.3 kg','116.6 kg'],a:2,e:'4 × 2 m = 8 m × 7.29 = 58.3 kg.'},
  {k:'mc',q:'Why does an estimator round lengths up to stock sizes in the material list?',o:['You pay for the full piece you buy','To look busy','The code requires it','To reduce weight'],a:0,e:'A 7 m beam may come out of a 40 ft (12.2 m) length. The leftover is only worth something if another part can use it.'},
  {k:'mc',q:'What is "kerf"?',o:['The width of material removed by a cut','A type of bolt','Paint thickness','A welding defect'],a:0,e:'Every saw or torch cut eats a few millimetres. Nesting must allow for it.'},
  {k:'mc',q:'Paint and galvanizing quantities often start from…',o:['Surface area (m² or ft²)','Number of drawings','Bolt count','Shop hours'],a:0,e:'Paint is priced by area; galvanizing by weight. Light, thin members have lots of area per tonne.'},
  {k:'tf',q:'Bolts, anchors and small hardware are usually listed separately from the steel weight.',a:0,e:'True. Hardware is priced per piece and bought from different suppliers.'},
  {k:'mc',q:'Two items both weigh 500 kg: a simple beam and a stair. Which usually takes more shop hours?',o:['The stair','The beam','Same hours','It depends only on weight'],a:0,e:'Weight alone doesn’t set labour. Many small parts, cuts and welds make stairs and railings far more labour per kg.'}]}
]});
