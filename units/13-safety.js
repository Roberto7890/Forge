/* Unit: Shop safety (last unit). Levels go from very basic to advanced. */
COURSE.push({id:'safety',t:'Shop safety',d:'PPE, hot work, machines, lifting and safety programs',c:'#2f74c0',s:'#1f5590',sec:'Safety',L:[
 {t:'1 · PPE basics',Q:[
  {k:'mc',q:'Which PPE protects your eyes from the UV and IR light of a welding arc?',o:['Welding helmet with the right shade lens','Clear safety glasses alone','A clear face shield','Earplugs'],a:0,e:'Only a filter lens of the right shade (often about 10–13 for stick and MIG) blocks arc light.'},
  {k:'tf',q:'Safety glasses should still be worn under a welding helmet.',a:0,e:'True. When the helmet is up to chip slag or grind, your glasses are the only eye protection.'},
  {k:'match',q:'Match each hazard to its main control',p:[['Grinding sparks','Face shield'],['Welding fumes','Fume extraction'],['Loud press brake','Hearing protection'],['Hot metal','Leather gloves']]},
  {k:'mc',q:'Steel-toe safety boots mainly protect against…',o:['Falling and rolling objects','Arc light','Noise','Fumes'],a:0,e:'Dropped steel is one of the most common shop injuries.'},
  {k:'mc',q:'What does "SDS" stand for on a product container?',o:['Standard Design Spec','Safety Data Sheet','Shop Duty Schedule','Steel Delivery Slip'],a:1,e:'A Safety Data Sheet lists hazards, PPE and first aid. In Canada it is part of WHMIS.'},
  {k:'bank',q:'Fill the blank',s:['In Canada, the system for labelling hazardous products at work is called','.'],w:['WHMIS','OSHA','CSA','ISO'],a:0,e:'Workplace Hazardous Materials Information System: labels, Safety Data Sheets and training.'}]},
 {t:'2 · Hot work & fire',Q:[
  {k:'bank',q:'Fill the blank',s:['Hot work near combustibles needs a fire','that continues after the work stops.'],w:['watch','permit','alarm','break'],a:0,e:'Smouldering material can ignite long after welding or cutting ends.'},
  {k:'mc',q:'Gas cylinders in the shop must be…',o:['Secured upright with caps on when not in use','Laid on the floor','Stored next to the welding bench','Rolled to move them'],a:0,e:'A cylinder with a broken valve can become a rocket.'},
  {k:'tf',q:'Oxygen and fuel gas cylinders in storage should be separated (by distance or a fire wall).',a:0,e:'True. Mixing leaks of oxygen and fuel makes fires far worse.'},
  {k:'mc',q:'Acetylene should never be used above about…',o:['15 psi','150 psi','1,500 psi','5 psi'],a:0,e:'Above 15 psi acetylene can become unstable.'},
  {k:'mc',q:'Which fire extinguisher class covers ordinary combustibles, flammable liquids and electrical fires?',o:['ABC','D only','K only','Water only'],a:0,e:'ABC dry chemical is common in shops. Class D is for burning metals.'},
  {k:'mc',q:'Welding on galvanized steel without good ventilation can cause…',o:['Metal fume fever from zinc fumes','Better welds','Nothing','Sunburn only'],a:0,e:'Use extraction and remove zinc where possible before welding.'}]},
 {t:'3 · Machines & lockout',Q:[
  {k:'mc',q:'Before servicing a machine, its energy is isolated using…',o:['A warning cone','Lockout/tagout','The on/off switch','A supervisor’s verbal OK'],a:1,e:'Every energy source is isolated and locked with your own lock.'},
  {k:'tf',q:'Machine guards may be removed to work faster if you are careful.',a:1,e:'False. Guards stay on. Missing guards cause amputations.'},
  {k:'mc',q:'A "pinch point" is…',o:['A place where body parts can be caught between moving parts','A type of weld','A bolt hole','A paint defect'],a:0,e:'Press brakes, rolls and conveyors are full of pinch points.'},
  {k:'mc',q:'A light curtain on a press brake…',o:['Stops the machine if hands break the light beam','Lights the work area','Measures angles','Cuts plate'],a:0,e:'Safety devices must be tested and never bypassed.'},
  {k:'mc',q:'Grinding wheels must be…',o:['Rated for the grinder’s speed and used with the guard','Any size','Used without a guard','Stored wet'],a:0,e:'An over-speed wheel can shatter.'},
  {k:'bank',q:'Fill the blank',s:['Stored energy such as hydraulic pressure or springs must be released before work; this is called zero energy','.'],w:['state','price','weld','scale'],a:0,e:'Verify zero energy by trying to start the machine after lockout.'}]},
 {t:'4 · Cranes & lifting',Q:[
  {k:'mc',q:'Before every lift with an overhead crane, the operator should…',o:['Inspect slings, hooks and the load path','Lift as fast as possible','Stand under the load to guide it','Skip checks if the load is light'],a:0,e:'A quick pre-lift check prevents most crane incidents. Never stand under a suspended load.'},
  {k:'tf',q:'A sling’s rated capacity goes down as the angle between the sling legs gets wider.',a:0,e:'True. Wider leg angles increase the tension in each leg.'},
  {k:'mc',q:'What is the main purpose of a tag line on a lifted load?',o:['To lift extra weight','To control swing from a safe distance','To mark the load’s weight','To ground the crane'],a:1,e:'It lets a worker steady the load without hands near it.'},
  {k:'match',q:'Match the hazard to the typical injury',p:[['Sharp plate edges','Cuts'],['Grinding wheel','Eye injury'],['Heavy lifting by hand','Back strain'],['Cluttered floor','Slips and trips']]},
  {k:'mc',q:'A damaged sling (cut, kinked or crushed) should be…',o:['Removed from service right away','Used for light loads','Repaired with tape','Shortened'],a:0,e:'Tag it out and destroy it so nobody reuses it.'},
  {k:'tf',q:'Only trained, authorized people should operate cranes and rig loads.',a:0,e:'True. Training records are also checked by inspectors and clients.'}]},
 {t:'5 · Safety programs & law',Q:[
  {k:'tf',q:'A leading indicator of safety, like near-miss reports, helps prevent injuries before they happen.',a:0,e:'True. Near misses, inspections and training are leading indicators. Injury rates are lagging.'},
  {k:'mc',q:'In Canada, workers have the right to…',o:['Refuse unsafe work','Skip all training','Remove guards','Work without PPE'],a:0,e:'Along with the right to know hazards and to participate in safety.'},
  {k:'mc',q:'A joint health and safety committee includes…',o:['Worker and management representatives','Only managers','Only clients','Only the owner'],a:0,e:'Provinces require committees above a set number of workers.'},
  {k:'mc',q:'Under occupational health and safety law, a supervisor must…',o:['Know the hazards and make sure workers work safely','Only track hours','Only sign invoices','Nothing special'],a:0,e:'Supervisors and company officers can be personally liable.'},
  {k:'mc',q:'After an incident, an investigation should focus on…',o:['Root causes and fixes so it doesn’t happen again','Finding someone to blame','Hiding it','Only the paperwork'],a:0,e:'Blame hides problems; root causes fix them.'},
  {k:'tf',q:'Working at heights on site usually requires fall protection and training.',a:0,e:'True. Rules vary by province (for example, Ontario construction rules generally require it above 3 m).'}]}
]});
