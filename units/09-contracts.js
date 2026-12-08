/* Unit: Contracts & bidding. Levels go from very basic to advanced. */
COURSE.push({id:'contracts',t:'Contracts & bidding',d:'Who signs what, changes, payment and risk',c:'#f2661b',s:'#c24c0c',biz:1,L:[
 {t:'1 · Contract basics',Q:[
  {k:'match',q:'Match the party to its role',p:[['Owner','Pays for the building'],['General contractor','Runs the whole project'],['Subcontractor (fabricator)','Does one trade package'],['Consultant','Designs and reviews']]},
  {k:'mc',q:'A fabricator usually signs its contract with…',o:['The general contractor','The steel mill','The galvanizer','The bank'],a:0,e:'Most misc. metals and structural steel is a trade package for the GC, sometimes directly for an owner.'},
  {k:'mc',q:'"Scope of work" means…',o:['Exactly what you agreed to supply and install','The company’s profit','The shop’s size','A drawing scale'],a:0,e:'Anything outside the scope is extra work and should be paid as a change.'},
  {k:'tf',q:'A purchase order or subcontract from a GC is a legally binding contract.',a:0,e:'True. Read its terms; they often pass down the main contract’s obligations.'},
  {k:'mc',q:'The standard Canadian stipulated-price contract between owner and contractor is…',o:['CCDC 2','ISO 9001','CSA W59','NBC Part 9'],a:0,e:'CCDC 2 is the most-used standard construction contract in Canada; subcontracts often pass its terms down.'},
  {k:'bank',q:'Fill the blank',s:['The record of what jobs you bid, won and lost is your bid','.'],w:['log','bond','scale','slip'],a:0,e:'A bid log tracks hit rate by client and job type.'}]},
 {t:'2 · Bidding',Q:[
  {k:'match',q:'Match the term to its meaning',p:[['Lump sum','One fixed price for the scope'],['Unit price','Price per unit of quantity'],['Bid bond','Guarantee you will sign if you win'],['Performance bond','Guarantee you will finish the work']]},
  {k:'tf',q:'A price letter should state which addenda were included.',a:0,e:'True. Listing addenda shows exactly what was priced.'},
  {k:'mc',q:'How long is a bid price usually valid?',o:['For the period stated in the bid, e.g. 30 to 90 days','Forever','One hour','Until the steel is delivered'],a:0,e:'Steel prices move; a stated validity period protects you.'},
  {k:'mc',q:'"Bid shopping" is when…',o:['A GC uses your price to pressure other bidders lower after closing','You buy steel cheaply','You bid many jobs','The owner rejects all bids'],a:0,e:'Know your clients’ habits; some bid depositories and rules discourage it.'},
  {k:'mc',q:'A bond is issued by…',o:['A surety company','The GC','The city','The steel mill'],a:0,e:'Your bonding capacity depends on your financial strength and track record.'},
  {k:'tf',q:'Qualifying a bid with many conditions can get it rejected as non-compliant.',a:0,e:'True. Put clarifications where allowed and keep them reasonable.'}]},
 {t:'3 · Changes',Q:[
  {k:'mc',q:'Extra work outside the contract should be approved through a…',o:['Change order','Phone call only','Delivery slip','Mill cert'],a:0,e:'Get changes priced and approved in writing before doing them, or you may never be paid.'},
  {k:'match',q:'Match the document to its purpose',p:[['RFI','Ask a question'],['Change order','Approve extra work'],['Change directive','Order work now, price later'],['T&M ticket','Record time and material used']]},
  {k:'mc',q:'Time-and-material (T&M) tickets should be…',o:['Signed by the GC’s representative every day','Written at the end of the job','Kept secret','Sent only by email a month later'],a:0,e:'Daily signed tickets are hard to dispute.'},
  {k:'mc',q:'A "backcharge" is…',o:['A cost the GC charges back to you for a problem they say you caused','A bonus','Your monthly invoice','A tax refund'],a:0,e:'Answer backcharges quickly with documents and photos.'},
  {k:'tf',q:'Contracts often set a short notice period for claiming extra cost or time.',a:0,e:'True. Missing the notice deadline can lose a valid claim.'},
  {k:'mc',q:'Revised drawings arrive after award with extra railings. First step?',o:['Notify in writing and price the change before building it','Build it free','Ignore the revision','Stop all work forever'],a:0,e:'Track every revision against the bid set. Each difference is a potential change order.'}]},
 {t:'4 · Getting paid',Q:[
  {k:'bank',q:'Fill the blank',s:['Monthly invoices based on % complete are called','billing.'],w:['progress','final','cash','unit'],a:0,e:'Progress billing usually follows a schedule of values agreed at the start.'},
  {k:'tf',q:'Holdback means a portion (often 10%) of each payment is kept until the work is complete.',a:0,e:'True. It protects the owner and lien claimants but ties up a lot of the fabricator’s cash.'},
  {k:'mc',q:'A "schedule of values" is…',o:['The contract price broken into parts used for billing','A price list from the mill','The shop calendar','A wage table'],a:0,e:'Front-loading it a little (more value on early items) helps cash flow.'},
  {k:'mc',q:'Lien rights let an unpaid contractor…',o:['Register a claim against the property','Take the owner’s car','Stop paying taxes','Cancel the building permit'],a:0,e:'Lien deadlines are short and strict. Know your province’s rules.'},
  {k:'mc',q:'Prompt payment laws (like Ontario’s) mainly…',o:['Set deadlines for paying contractors and subcontractors','Ban holdback','Set steel prices','Require bonds on every job'],a:0,e:'Rules vary by province; check where each project is.'},
  {k:'mc',q:'Liquidated damages are…',o:['A preset daily charge for finishing late','Spilled paint','Scrap steel','Free materials'],a:0,e:'LDs can wipe out a job’s profit; read schedule clauses carefully.'}]},
 {t:'5 · Risk & fine print',Q:[
  {k:'mc',q:'A "pay-when-paid" clause means…',o:['You get paid only after the GC is paid by the owner','You are paid in advance','You pay the GC','No holdback applies'],a:0,e:'It shifts the owner’s payment risk onto you. Some provinces limit these clauses.'},
  {k:'mc',q:'An indemnity clause can make you responsible for…',o:['Losses or claims caused by your work, sometimes more','Nothing','Only paint','The GC’s profits'],a:0,e:'Broad indemnities can exceed your insurance. Have them reviewed.'},
  {k:'mc',q:'Commercial general liability (CGL) insurance covers…',o:['Damage or injury to third parties caused by your operations','Your own tools only','Steel price changes','Employee wages'],a:0,e:'Contracts set minimum coverage; certificates are required before starting.'},
  {k:'mc',q:'A typical construction warranty period is…',o:['About one year after substantial completion','Ten minutes','Forever','Until the steel rusts'],a:0,e:'Warranty callbacks cost money; good QA reduces them.'},
  {k:'tf',q:'You should read and understand a contract before signing, even when the job is urgent.',a:0,e:'True. Most painful disputes trace back to a clause nobody read.'},
  {k:'mc',q:'Disputes are often settled first by…',o:['Negotiation, then mediation or arbitration before court','Going straight to court','Stopping all work without notice','Ignoring them'],a:0,e:'Contracts usually set the steps. Good records win disputes.'}]}
]});
