/* Unit: Project management. Levels go from very basic to advanced. */
COURSE.push({id:'projects',t:'Project management',d:'From kickoff to closeout, on time and on budget',c:'#7a5bd0',s:'#5a3fae',biz:1,L:[
 {t:'1 · What a PM does',Q:[
  {k:'mc',q:'A project manager’s main job is to…',o:['Deliver the job on time, on budget and to spec','Weld the steel','Sell new jobs only','Do payroll'],a:0,e:'The PM connects client, drafting, purchasing, shop, site and billing.'},
  {k:'mc',q:'A kickoff meeting at the start of a job is used to…',o:['Review scope, schedule, risks and who does what','Celebrate only','Pick paint colours','Pay invoices'],a:0,e:'Hand the estimate’s assumptions to the team so nothing is lost after award.'},
  {k:'match',q:'Match the term to its meaning',p:[['Milestone','Key date or event'],['Schedule','Plan of tasks over time'],['Scope','What is included'],['Budget','Planned cost']]},
  {k:'tf',q:'The estimate becomes the project’s budget once the job is won.',a:0,e:'True. Tracking actual cost against it shows early if a job is in trouble.'},
  {k:'mc',q:'Which usually comes first on a fabrication job?',o:['Erection','Shop drawings and approval','Galvanizing','Final invoice'],a:1,e:'Typical order: shop drawings → approval → material → fabrication → coating → delivery → installation.'},
  {k:'bank',q:'Fill the blank',s:['A bar chart showing tasks over time is a','chart.'],w:['Gantt','pie','flow','scatter'],a:0,e:'Gantt charts make schedules easy to read and update.'}]},
 {t:'2 · Scheduling',Q:[
  {k:'mc',q:'The "critical path" is…',o:['The safest walkway','The chain of tasks that sets the finish date','The crane route','The paint booth'],a:1,e:'Any delay on the critical path delays the whole job.'},
  {k:'tf',q:'Material lead time can delay fabrication even if the shop is ready.',a:0,e:'True. Special sizes, stainless or mill orders can take weeks; order early once drawings are approved.'},
  {k:'mc',q:'Shop capacity is usually planned in…',o:['Labour hours per week','Drawings per day','Bolts per hour','Paint litres'],a:0,e:'Comparing booked hours to available hours shows when the shop is overloaded or idle.'},
  {k:'match',q:'Match the stage to its typical item status',p:[['Drawings sent','Awaiting approval'],['Approved','Ready to order'],['Material in','Ready to fabricate'],['Shipped','Ready to install']]},
  {k:'mc',q:'Drawing approvals come back late. What happens to the schedule?',o:['Everything after it moves unless you recover time elsewhere','Nothing','The job finishes earlier','The client pays double automatically'],a:0,e:'Track approval turnaround and notify the GC in writing when it delays you.'},
  {k:'mc',q:'"Float" in a schedule is…',o:['How long a task can slip without delaying the finish','Paint drying time','Extra steel','A crane type'],a:0,e:'Critical-path tasks have zero float.'}]},
 {t:'3 · Shop flow',Q:[
  {k:'mc',q:'Why fabricate in the order the site will erect?',o:['It looks tidy','So pieces arrive when the crew needs them','It is cheaper steel','The code requires it'],a:1,e:'Following the erection sequence avoids crews waiting and storage problems on site.'},
  {k:'mc',q:'Lean "5S" stands for…',o:['Sort, Set in order, Shine, Standardize, Sustain','Steel, Saw, Sand, Spray, Ship','Five safety signs','Five shifts'],a:0,e:'5S organises the shop so less time is lost looking for tools and material.'},
  {k:'mc',q:'A bottleneck is…',o:['The slowest step that limits total output','A bottle opener','A type of weld','A crane hook'],a:0,e:'Improving any step other than the bottleneck does not increase output.'},
  {k:'mc',q:'Why hold a weekly production meeting?',o:['To align estimating, drafting, shop and site on priorities','To read emails','It is required by CSA','To set wages'],a:0,e:'Short, regular meetings catch conflicts early.'},
  {k:'bank',q:'Fill the blank',s:['A job’s planned hours versus actual hours shows its labour','.'],w:['variance','holdback','markup','grade'],a:0,e:'Tracking variance during the job lets you act before the money is gone.'},
  {k:'tf',q:'Moving steel around the shop floor adds cost without adding value.',a:0,e:'True. Good layout and flow cut handling time.'}]},
 {t:'4 · Delivery & site',Q:[
  {k:'mc',q:'Before shipping, the PM should confirm…',o:['The site is ready and can receive and store the steel','Only the truck colour','Nothing','The bank balance'],a:0,e:'Shipping to a site that isn’t ready means double handling, damage or waiting.'},
  {k:'mc',q:'A delivery slip (bon de livraison) records…',o:['What was shipped and who received it','The weld procedure','The price','Paint colour'],a:0,e:'Signed slips settle disputes about missing pieces.'},
  {k:'tf',q:'Installation progress reports help justify progress billing.',a:0,e:'True. Photos and % installed per item support what you bill each month.'},
  {k:'mc',q:'A lift plan for a crane covers…',o:['Load weights, crane position, rigging and clearances','Only the date','Paint touch-up','Bolt prices'],a:0,e:'Heavy or critical lifts need a written plan, sometimes engineered.'},
  {k:'mc',q:'A "deficiency list" (punch list) near the end lists…',o:['Small items to fix before final acceptance','New jobs','Employees','Drawings to print'],a:0,e:'Close deficiencies fast; holdback release often waits on them.'},
  {k:'tf',q:'Site conditions that differ from drawings (wrong anchor locations, etc.) should be documented right away.',a:0,e:'True. Photos and written notice protect your right to be paid for fixes.'}]},
 {t:'5 · Control & closeout',Q:[
  {k:'mc',q:'"Cost at completion" forecasting means…',o:['Estimating what the job will finally cost based on progress so far','Adding up the original estimate only','Ignoring changes','Counting bolts'],a:0,e:'Updating the forecast monthly shows the real margin early.'},
  {k:'mc',q:'A job is 50% complete but 70% of the labour budget is spent. This means…',o:['It is likely to overrun on labour','It is ahead of budget','Nothing','It is finished'],a:0,e:'Compare % spent to % complete. Investigate and act early.'},
  {k:'match',q:'Match the closeout item to its purpose',p:[['As-built drawings','Show what was actually built'],['Warranty letter','Starts the warranty period'],['Final invoice','Bill the remaining value'],['Holdback release request','Recover retained money']]},
  {k:'mc',q:'Running many projects at once, a PM should prioritise by…',o:['Critical dates, client impact and cash','Whoever calls loudest','Alphabetical order','Smallest job first always'],a:0,e:'A shared priority list with the shop avoids constant switching.'},
  {k:'bank',q:'Fill the blank',s:['Learning from finished jobs in a short review meeting is a post-job','.'],w:['review','invoice','permit','addendum'],a:0,e:'What went right, what went wrong, and what to change next estimate.'},
  {k:'tf',q:'Final job costs should be fed back to estimating.',a:0,e:'True. That loop makes the next bids more accurate.'}]}
]});
