/* Unit: Finance & margins. Levels go from very basic to advanced. */
COURSE.push({id:'finance',t:'Finance & margins',d:'Profit, cash, job costing and company numbers',c:'#3aa53a',s:'#2a7d2a',biz:1,L:[
 {t:'1 · Money basics',Q:[
  {k:'mc',q:'Profit is…',o:['Revenue minus all costs','All money received','Cash in the bank','The price of a job'],a:0,e:'Revenue is what you bill; profit is what is left after paying for everything.'},
  {k:'match',q:'Match the term to its meaning',p:[['Accounts receivable','Money clients owe you'],['Accounts payable','Money you owe suppliers'],['Invoice','Bill you send'],['Revenue','Total billed for work']]},
  {k:'tf',q:'Sending an invoice is not the same as getting paid.',a:0,e:'True. Collections take time and effort, especially with holdback.'},
  {k:'mc',q:'Which is a direct job cost?',o:['Steel bought for that job','Office rent','The receptionist’s salary','Company website'],a:0,e:'Direct costs belong to one job. Overhead is shared by all jobs.'},
  {k:'mc',q:'Overhead is…',o:['Costs of running the company not tied to one job','Steel for a job','Welding wire','A crane on site'],a:0,e:'Rent, insurance, office salaries and equipment are typical overhead.'},
  {k:'bank',q:'Fill the blank',s:['Work you have won but not yet done is your','.'],w:['backlog','holdback','overhead','margin'],a:0,e:'Backlog shows how many months of work are secured.'}]},
 {t:'2 · Profit & margin',Q:[
  {k:'match',q:'Match the term to its meaning',p:[['Revenue','Money billed for work'],['Direct cost','Material, labour, subs on jobs'],['Overhead','Office, rent, insurance'],['Net profit','What is left after all costs']]},
  {k:'mc',q:'Gross margin is…',o:['Revenue minus direct job costs','Revenue minus taxes','Total wages','Cash in the bank'],a:0,e:'Gross margin must cover overhead before there is any profit.'},
  {k:'mc',q:'"Labour burden" means…',o:['Heavy lifting','Costs on top of wages: benefits, payroll taxes, insurance','Overtime only','Training hours'],a:1,e:'Burden adds a large percentage to base wages; the estimating rate must include it.'},
  {k:'tf',q:'A busy shop can still lose money.',a:0,e:'True. If jobs are underpriced or run over hours, more work means more loss.'},
  {k:'mc',q:'The break-even point is…',o:['Where revenue covers all costs, with zero profit','When the crane breaks','Year-end','The highest price you charge'],a:0,e:'It tells you the minimum work needed each month to cover overhead.'},
  {k:'mc',q:'Revenue $5M, direct costs $4M, overhead $700k. Net profit before tax?',o:['$300,000','$1,000,000','$700,000','$4,300,000'],a:0,e:'5.0M − 4.0M = 1.0M gross margin; minus 0.7M overhead = 0.3M (6%).'}]},
 {t:'3 · Cash flow',Q:[
  {k:'tf',q:'A profitable company can run out of cash.',a:0,e:'True. Paying for steel and wages weeks before being paid, plus holdback, drains cash even on good jobs.'},
  {k:'mc',q:'Which helps cash flow most on a steel job?',o:['Billing on time and chasing collections','Buying all steel early for no reason','Extending terms to clients','Delaying invoices'],a:0,e:'Fast, accurate billing and collecting are the president’s best cash tools.'},
  {k:'mc',q:'"Over-billing" on a job means…',o:['Billing more than the work completed so far','Charging the wrong client','A typo','A discount'],a:0,e:'Over-billed amounts are owed back in work; under-billing means you are financing the client.'},
  {k:'mc',q:'Working capital is…',o:['Current assets minus current liabilities','The shop floor area','Hours worked','Machines owned'],a:0,e:'It shows whether the company can pay its short-term bills. Banks and sureties watch it closely.'},
  {k:'match',q:'Match the report to what it shows',p:[['Income statement','Profit over a period'],['Balance sheet','What you own and owe'],['Cash flow statement','Cash in and out'],['WIP report','Status of jobs in progress']]},
  {k:'bank',q:'Fill the blank',s:['Your bonding capacity depends heavily on your company’s','strength.'],w:['financial','physical','legal','digital'],a:0,e:'Sureties look at equity, working capital and track record.'}]},
 {t:'4 · Job costing',Q:[
  {k:'mc',q:'Job costing means…',o:['Recording actual costs against each job','Guessing costs','Only tracking payroll','Pricing bids'],a:0,e:'Without job costing you can’t tell which jobs make or lose money.'},
  {k:'mc',q:'Cost codes are used to…',o:['Sort costs by type (material, shop labour, install, subs) within a job','Lock the office','Name drawings','Pay taxes'],a:0,e:'Matching cost codes to the estimate makes comparisons easy.'},
  {k:'tf',q:'Workers recording hours against the right job and item is essential for job costing.',a:0,e:'True. Punch data is the raw material of every labour comparison.'},
  {k:'mc',q:'A job estimated at 400 shop hours used 520. The labour overrun is…',o:['30%','20%','120 hours = 12%','None'],a:0,e:'120 ÷ 400 = 30%. Find out why before the next similar bid.'},
  {k:'mc',q:'Percentage-of-completion accounting recognises revenue…',o:['As work progresses, based on cost or progress','Only when the job is fully paid','Only at year-end','Never'],a:0,e:'It reflects long jobs more fairly but depends on good cost forecasts.'},
  {k:'tf',q:'A monthly WIP review of every job is one of the most useful habits of a contractor’s management team.',a:0,e:'True. It shows margin fade, billing position and cash issues early.'}]},
 {t:'5 · Company numbers',Q:[
  {k:'mc',q:'EBITDA is…',o:['Earnings before interest, taxes, depreciation and amortization','Total revenue','Cash in the bank','A type of bond'],a:0,e:'A common measure of operating profit used by banks and buyers.'},
  {k:'mc',q:'A line of credit is mainly used to…',o:['Cover short-term cash gaps','Buy a building','Pay dividends','Replace insurance'],a:0,e:'It bridges the gap between paying suppliers and getting paid.'},
  {k:'mc',q:'A $300,000 machine saves $100,000 a year in labour. Simple payback?',o:['3 years','1 year','30 years','6 months'],a:0,e:'300,000 ÷ 100,000 = 3 years, before financing costs and extra capacity.'},
  {k:'mc',q:'DSO (days sales outstanding) measures…',o:['How long clients take on average to pay','Days worked','Days until bid closing','Shipping time'],a:0,e:'Lower DSO means cash comes in faster.'},
  {k:'mc',q:'Before buying a new CNC machine, a president should check…',o:['Payback from saved hours versus cost and financing','Only its colour','Whether a competitor has one','Nothing'],a:0,e:'Also ask if the shop will win enough of the work that machine does best.'},
  {k:'tf',q:'An annual budget with monthly targets for sales, margin and overhead helps steer the company.',a:0,e:'True. Comparing actuals to budget each month shows where to act.'}]}
]});
