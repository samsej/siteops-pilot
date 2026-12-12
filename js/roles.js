/* SiteOps pilot · role permissions. Owner: everything. Office / accounts: prepares and records; the owner approves anything that commits money or changes rates. © 2026 SamSej */
(()=>{const SO=window.SO,{esc,inr,dNice,TODAY,addM,monName,pad}=SO,$=SO.$,D=()=>SO.S;
/* pages only owners see: profit, pricing, sites and cost centres */
SO.PAGES.forEach(p=>{if(['pnl','estimate','sites'].includes(p[0]))p[2]=['owner']});

/* controls an office user sees as "owner approves" instead of a button */
const OWNER_ONLY=[['#newA',null],['[data-av]','Owner approves'],['#nq',null],['[data-eq]',null],['[data-ap]','Owner approves'],['[data-rj]',null],['[data-ab]','Owner approves'],['[data-po]','Owner raises PO'],['#unlock',null]];
function enforce(){if(SO.role!=='office')return;
  OWNER_ONLY.forEach(([sel,txt])=>document.querySelectorAll('#main '+sel+':not([data-role-done])').forEach(el=>{el.dataset.roleDone=1;if(txt){const s=document.createElement('span');s.className='pill p-muted';s.title='Only an owner can do this';s.textContent=txt;el.replaceWith(s)}else el.remove()}));
  if(location.hash==='#spo'||(location.hash==='#pos'&&(SO.VIEWS.pos.t||'in')==='out')){const b=document.querySelector('#np:not([data-role-done])');if(b){b.dataset.roleDone=1;b.replaceWith(Object.assign(document.createElement('span'),{className:'pill p-muted',textContent:'Owner issues new POs'}))}}
  const dlg=document.querySelector('#dlg');const h=dlg&&dlg.querySelector('h2');if(h&&h.textContent==='Edit worker'&&!dlg.dataset.roleDone){dlg.dataset.roleDone=1;['rate','basicPct'].forEach(n=>{const i=dlg.querySelector(`[name=${n}]`);if(i){i.readOnly=true;i.style.opacity=.6}});
    const t=dlg.querySelector('[name=type]');if(t){t.style.pointerEvents='none';t.tabIndex=-1;t.style.opacity=.6;t.insertAdjacentHTML('afterend','<span class="note">Wage rate and pay type: owner only</span>')}}
  if(h&&h.textContent!=='Edit worker')delete dlg.dataset.roleDone}
new MutationObserver(enforce).observe(document.body,{childList:true,subtree:true});

/* office dashboard: the accounts desk */
const orig=SO.VIEWS.dashboard;
SO.VIEWS.dashboard=()=>SO.role==='office'?office():orig();
function office(){const S=D(),pm=addM(TODAY.slice(0,7),-1),run=S.runs[pm],due=TODAY.slice(0,7)+'-'+pad(S.settings.payDay),dl=SO.days(TODAY,due);
  const act=S.workers.filter(w=>w.active),miss=act.filter(w=>!w.bank||!w.ifsc||(w.pf&&!w.uan)||(w.esi&&!w.esicIp));
  const first=S.bills.filter(b=>b.verifiedOn&&!b.firstPaidOn),firstAmt=first.reduce((t,b)=>t+b.amount*b.rel/100,0);
  const retDue=S.bills.filter(b=>b.certOn&&!b.retPaidOn),retAmt=retDue.reduce((t,b)=>t+b.amount*(100-b.rel)/100,0);
  const mism=[];(S.rfqs||[]).forEach(r=>{if(r.bill&&r.chosen){const rv=r.lines.reduce((t,l,i)=>t+r.grn.reduce((a,g)=>a+(g.qtys[i]||0),0)*r.quotes[r.chosen][i],0);if(Math.abs(r.bill.amt-rv)>=1)mism.push(`${r.po.no}: bill ${inr(r.bill.amt)} vs received ${inr(rv)}`)}});
  (S.pos||[]).filter(p=>p.dir==='out'&&p.bill).forEach(p=>{const rv=p.lines.reduce((t,l,i)=>t+((p.rec||[])[i]||0)*l.rate,0);if(Math.abs(p.bill.amt-rv)>=1)mism.push(`${p.no}: bill ${inr(p.bill.amt)} vs received ${inr(rv)}`)});
  let inbox=[];try{inbox=JSON.parse(localStorage.getItem('siteops-inbox-v1')||'[]')}catch(e){}const newAtt=inbox.filter(i=>i.type==='att'&&i.status==='new').length;
  const subPay=(S.subBills||[]).filter(b=>b.status==='approved'),poPay=(S.pos||[]).filter(p=>p.dir==='out'&&p.bill&&!p.paid&&p.status==='open');
  const expiring=(S.pos||[]).filter(p=>p.dir==='in'&&p.status==='open'&&p.valid&&SO.days(TODAY,p.valid)<=30);
  const docs=S.bills.filter(b=>b.firstPaidOn&&!b.certOn&&b.docs.some(d=>!d.d));const draftSub=(S.wos||[]).filter(w=>!(S.subBills||[]).some(b=>b.wo===w.id&&b.ym===pm));
  const st=run&&run.status==='locked'?'Locked':run&&run.status==='review'?'With owner':'Draft';
  const T=[];
  if(st==='Draft')T.push(`<b>Send ${monName(pm)} payroll to the owner</b>: check the register, then send it for approval. Salary due ${dNice(due)}${dl<0?` (${-dl} days overdue)`:` (${dl} days left)`}. <a href="#payroll">Payroll</a>`);
  else if(st==='With owner')T.push(`${monName(pm)} payroll is with the owner for approval. Nothing to do until it is locked.`);
  else T.push(`${monName(pm)} payroll is locked: download the bank file, EPFO ECR and ESIC files. <a href="#payroll">Payroll files</a>`);
  if(newAtt)T.push(`${newAtt} attendance check-in${newAtt>1?'s':''} from the worker app to add. <a href="#requests">Worker requests</a>`);
  if(miss.length)T.push(`${miss.length} worker${miss.length>1?'s':''} missing bank, UAN or ESIC details: ${miss.slice(0,4).map(w=>esc(w.name)).join(', ')}${miss.length>4?'…':''}. <a href="#workers">Workers</a>`);
  first.forEach(b=>T.push(`Follow up payment of ${inr(b.amount*b.rel/100)} on bill ${esc(b.no)} (verified ${dNice(b.verifiedOn)}). <a href="#bills">Bills</a>`));
  docs.forEach(b=>T.push(`Upload ${b.docs.filter(d=>!d.d).length} compliance document${b.docs.filter(d=>!d.d).length>1?'s':''} for bill ${esc(b.no)} to release ${inr(b.amount*(100-b.rel)/100)}. <a href="#bills">Bills</a>`));
  retDue.forEach(b=>T.push(`Retention ${inr(b.amount*(100-b.rel)/100)} on bill ${esc(b.no)}: green certificate received ${dNice(b.certOn)}; follow up payment. <a href="#bills">Bills</a>`));
  mism.forEach(m=>T.push(`Supplier bill does not match delivery: ${esc(m)}. Pay only for what arrived. <a href="#spo">POs issued</a>`));
  if(subPay.length)T.push(`${subPay.length} approved subcontractor bill${subPay.length>1?'s':''} to pay (${inr(subPay.reduce((t,b)=>t+b.net,0))}). <a href="#subcon">Subcontractors</a>`);
  if(draftSub.length)T.push(`${draftSub.length} work order${draftSub.length>1?'s':''} without a ${monName(pm)} bill yet. <a href="#subcon">Prepare bills</a>`);
  if(poPay.length)T.push(`${poPay.length} supplier PO${poPay.length>1?'s':''} billed and waiting for payment. <a href="#spo">POs issued</a>`);
  expiring.forEach(p=>T.push(`Client PO ${esc(p.no)} expires ${dNice(p.valid)}; ask ${esc(p.party)} to extend if work continues. <a href="#cpo">Client POs</a>`));
  const g=S.tour.o||{},has=re=>S.log.some(x=>re.test(x.what));const G=[[has(/Updated worker/),'Complete a worker’s bank and UAN details','workers'],[has(/Attendance from app/),'Add worker-app check-ins to attendance','requests'],[st!=='Draft','Send last month’s payroll to the owner','payroll'],
    [has(/^Bill .+: /),'Record a step on a client bill (e.g. 70% received)','bills'],[has(/^Bill [^:]+ (entered )?on /),'Enter a supplier bill on a purchase order','spo'],[has(/^Sub bill/),'Prepare a subcontractor monthly bill','subcon']];const n=G.filter(x=>x[0]).length;
  $('#main').innerHTML=`<div class="top"><div><button class="menu-btn ghost sm noprint" id="menu">☰ Menu</button><h1>Accounts desk</h1><p>${dNice(TODAY)} · payroll, bills, payments and compliance</p></div><span class="demo">Pilot · demo data</span></div>
  ${S.guideHiddenO?'':`<div class="card guide"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Getting started for accounts (${n} of ${G.length} done)</h2><button class="sm ghost" id="hideO">Hide guide</button></div><p class="note" style="color:var(--ink)">You prepare and record; an owner approves payroll, advances, subcontractor bills and new POs. Demo data, saved only in this browser.</p><ol>${G.map((x,i)=>`<li class="${x[0]?'done':''}"><span class="tick">${x[0]?'✓':i+1}</span><span>${x[1]}</span>${x[0]?'':`<a href="#${x[2]}">Go →</a>`}</li>`).join('')}</ol></div>`}
  <div class="grid"><div class="kpi ${st==='Draft'?'warn':''}"><span>${monName(pm)} payroll</span><b>${st}</b><small>salary due ${dNice(due)}</small></div>
   <div class="kpi ${miss.length?'warn':''}"><span>Worker details missing</span><b>${miss.length}</b><small>bank, UAN or ESIC</small></div>
   <div class="kpi"><span>Client payments due</span><b>${inr(firstAmt+retAmt)}</b><small>${first.length} first tranche · ${retDue.length} retention</small></div>
   <div class="kpi ${mism.length?'warn':''}"><span>Supplier bills to check</span><b>${mism.length}</b><small>bill ≠ delivered</small></div>
   <div class="kpi"><span>To pay out</span><b>${inr(subPay.reduce((t,b)=>t+b.net,0))}</b><small>approved sub bills</small></div></div>
  <div class="card"><h2>Your tasks</h2>${T.length?`<ul class="alerts">${T.map(x=>`<li>${x}</li>`).join('')}</ul>`:'<p class="muted">All clear.</p>'}</div>
  <div class="card"><h2>What needs an owner</h2><p class="muted" style="margin:0">Approving and locking payroll · approving advances and worker advance requests · approving daily progress reports · approving subcontractor bills · raising POs to suppliers · changing wage rates and statutory rates · profit & loss, quote estimator, sites and cost centres.</p></div>`;
  const h=$('#hideO');h&&(h.onclick=()=>{S.guideHiddenO=true;SO.save();SO.route()})}
SO.route();
})();
