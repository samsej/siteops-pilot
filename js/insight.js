/* SiteOps pilot · job P&L per sq ft / per tonne and quote estimator. © 2026 SamSej */
(()=>{const SO=window.SO,{esc,inr,TODAY,addM,monName}=SO,$=SO.$,D=()=>SO.S;
const num=n=>Number(n||0).toLocaleString('en-IN',{maximumFractionDigits:2});
const months=()=>{const out=[],cur=TODAY.slice(0,7);for(let m=addM(cur,-2);m<=cur;m=addM(m,1))out.push(m);return out};
const SKIP=['Labour','Recovered in sub bill','Cash returned'];
function main(sid){const it=D().boq.filter(b=>b.site===sid);return it.length?it.reduce((a,b)=>a.qty*a.rate>=b.qty*b.rate?a:b):null}
function raw(sid,ym){const S=D();const dp=S.dpr.filter(d=>d.site===sid&&d.status==='approved'&&d.date.startsWith(ym));
  const rev=dp.reduce((t,d)=>t+d.lines.reduce((a,l)=>{const b=S.boq.find(x=>x.id===l.boq);return a+(b?l.qty*b.rate:0)},0),0);
  const m=main(sid);const qty=m?dp.reduce((t,d)=>t+d.lines.filter(l=>l.boq===m.id).reduce((a,l)=>a+l.qty,0),0):0;
  const lab=SO.linesFor(ym).reduce((t,l)=>t+(l.alloc[sid]||0),0);const sub=SO.subCost?SO.subCost(sid,ym):0;const mat=SO.matCost?SO.matCost(sid,ym):0;
  const exp=S.adv.filter(a=>a.site===sid).reduce((t,a)=>t+a.exp.filter(e=>e.date.startsWith(ym)&&!SKIP.includes(e.cat)).reduce((x,e)=>x+e.amt,0),0);
  return{sid,ym,rev,qty,unit:m?m.unit:'',lab,sub,mat,exp}}
function pnl(ym){const S=D();const proj=S.sites.filter(s=>s.cc!=='cc3'),ho=S.sites.filter(s=>s.cc==='cc3');
  const R=proj.map(s=>raw(s.id,ym));const H=ho.map(s=>raw(s.id,ym)).reduce((t,r)=>t+r.lab+r.sub+r.mat+r.exp,0);const tr=R.reduce((t,r)=>t+r.rev,0);
  R.forEach(r=>{r.oh=tr?Math.round(H*r.rev/tr):0;r.cost=r.lab+r.sub+r.mat+r.exp+r.oh;r.net=r.rev-r.cost});return{R,H}}
function sum(list){const o={rev:0,qty:0,lab:0,sub:0,mat:0,exp:0,oh:0,cost:0,net:0};list.forEach(r=>{for(const k in o)o[k]+=r[k]||0});return o}
SO.costBench=unit=>{const S=D();const by={};months().forEach(ym=>pnl(ym).R.forEach(r=>{if(r.unit!==unit)return;const b=by[r.sid]||(by[r.sid]={cost:0,qty:0,rev:0});b.cost+=r.cost;b.qty+=r.qty;b.rev+=r.rev}));
  return Object.entries(by).filter(([,b])=>b.qty>0).map(([sid,b])=>({sid,name:SO.site(sid).name,cpu:b.cost/b.qty,rpu:b.rev/b.qty,qty:b.qty}))};
const at=SO.PAGES.findIndex(p=>p[0]==='workers');SO.PAGES.splice(at,0,['pnl','Profit & loss',['owner','office']],['estimate','Quote estimator',['owner','office']]);

SO.VIEWS.pnl=()=>{const S=D(),sel=SO.VIEWS.pnl.m||'todate';const ms=months();
  const rows=S.sites.filter(s=>s.cc!=='cc3').map(s=>{const per=ms.filter(m=>sel==='todate'||m===sel).map(m=>pnl(m).R.find(r=>r.sid===s.id));const o=sum(per);o.sid=s.id;o.unit=(main(s.id)||{}).unit||'';o.mi=(main(s.id)||{}).item||'';return o});
  const T=sum(rows);const pc=(n,d)=>d?Math.round(n/d*100)+'%':'—';
  $('#main').innerHTML=`<div class="top"><div><button class="menu-btn ghost sm noprint" id="menu">☰ Menu</button><h1>Profit & loss by job</h1><p>Work done (approved daily reports × BOQ rate) less labour, subcontract, paint, site expenses and a share of head-office cost.</p></div><span class="demo">Pilot · demo data</span></div>
  <div class="card noprint"><label>Period<select id="pp"><option value="todate">All months to date</option>${ms.slice().reverse().map(m=>`<option value="${m}" ${m===sel?'selected':''}>${monName(m)}${m===TODAY.slice(0,7)?' (so far)':''}</option>`).join('')}</select></label></div>
  <div class="grid"><div class="kpi"><span>Work done</span><b>${inr(T.rev)}</b></div><div class="kpi"><span>Total cost</span><b>${inr(T.cost)}</b></div><div class="kpi ${T.net<0?'warn':''}"><span>Net ${T.net<0?'loss':'profit'}</span><b>${inr(T.net)}</b><small>margin ${pc(T.net,T.rev)}</small></div></div>
  <div class="card"><h2>By site</h2><div class="scroll"><table class="stack"><thead><tr><th>Site</th><th class="n">Work done</th><th class="n">Labour</th><th class="n">Subcontract</th><th class="n">Paint & material</th><th class="n">Site expenses</th><th class="n">Head office share</th><th class="n">Net</th><th class="n">Margin</th><th class="n">Per unit</th></tr></thead><tbody>
  ${rows.map(r=>`<tr><td><b>${esc(SO.site(r.sid).name)}</b><br><span class="muted">${esc(SO.ccName(SO.site(r.sid).cc))}</span></td><td class="n">${inr(r.rev)}</td><td class="n">${inr(r.lab)}</td><td class="n">${inr(r.sub)}</td><td class="n">${inr(r.mat)}</td><td class="n">${inr(r.exp)}</td><td class="n">${inr(r.oh)}</td><td class="n" style="font-weight:700;color:${r.net<0?'var(--bad)':'var(--good)'}">${inr(r.net)}${r.net<0?' loss':''}</td><td class="n">${pc(r.net,r.rev)}</td>
   <td class="n">${r.qty?`${inr(r.net/r.qty)} net per ${esc(r.unit)}<br><span class="muted">cost ${inr(r.cost/r.qty)} · rate ${inr(r.rev/r.qty)}</span>`:'<span class="muted">no work yet</span>'}</td></tr>`).join('')}
  <tr class="tot"><td>Total</td><td class="n">${inr(T.rev)}</td><td class="n">${inr(T.lab)}</td><td class="n">${inr(T.sub)}</td><td class="n">${inr(T.mat)}</td><td class="n">${inr(T.exp)}</td><td class="n">${inr(T.oh)}</td><td class="n">${inr(T.net)}</td><td class="n">${pc(T.net,T.rev)}</td><td></td></tr></tbody></table></div>
  <p class="note">Per-unit figures use each site’s main BOQ item (largest value): ${rows.filter(r=>r.mi).map(r=>`${esc(SO.site(r.sid).name)}: ${esc(r.mi)}`).join('; ')}. Labour is employer cost from payroll split by attendance days; the current month uses draft payroll. Work done counts approved reports only.</p></div>`;
  $('#pp').onchange=e=>{SO.VIEWS.pnl.m=e.target.value;SO.route()}};

SO.VIEWS.estimate=()=>{const v=SO.VIEWS.estimate.v||{unit:'sq ft',qty:10000,margin:15,rate:''};
  $('#main').innerHTML=`<div class="top"><div><button class="menu-btn ghost sm noprint" id="menu">☰ Menu</button><h1>Quote estimator</h1><p>Prices a new job from what similar work actually cost, so a quote never goes out below cost.</p></div><span class="demo">Pilot · demo data</span></div>
  <div class="card"><form id="ef" class="row"><label>Measured in<select name="unit"><option ${v.unit==='sq ft'?'selected':''}>sq ft</option><option ${v.unit==='tonne'?'selected':''}>tonne</option></select></label><label>Quantity<input name="qty" type="number" min="1" step="any" value="${v.qty}"></label><label>Target margin %<input name="margin" type="number" min="0" max="60" value="${v.margin}"></label><label>Your proposed rate (₹ per unit)<input name="rate" type="number" min="0" step="any" value="${v.rate}" placeholder="optional"></label></form></div>
  <div class="card" id="eo"></div>`;
  const draw=()=>{const f=$('#ef');const o={unit:f.unit.value,qty:Number(f.qty.value)||0,margin:Number(f.margin.value)||0,rate:f.rate.value};SO.VIEWS.estimate.v=o;const B=SO.costBench(o.unit);
    if(!B.length){$('#eo').innerHTML=`<p class="muted">No completed ${esc(o.unit)} work with approved reports yet, so there is nothing to price from.</p>`;return}
    const tq=B.reduce((t,b)=>t+b.qty,0),cpu=B.reduce((t,b)=>t+b.cpu*b.qty,0)/tq,hi=Math.max(...B.map(b=>b.cpu)),sug=cpu/(1-Math.min(o.margin,90)/100);const pr=Number(o.rate);
    $('#eo').innerHTML=`<h2>Suggested rate: ${inr(sug)} per ${esc(o.unit)}</h2><p style="margin:4px 0 12px">Quote value for ${num(o.qty)} ${esc(o.unit)}: <b>${inr(sug*o.qty)}</b>, expected profit ${inr((sug-cpu)*o.qty)} at ${o.margin}% margin.</p>
    ${pr>0?`<p class="pill ${pr<cpu?'p-bad':pr<sug?'p-warn':'p-good'}" style="font-size:15px;padding:8px 14px;white-space:normal">${pr<cpu?`Below past cost: at ${inr(pr)} you would lose about ${inr((cpu-pr)*o.qty)} on this job.`:pr<sug?`Above cost but under your ${o.margin}% target: profit about ${inr((pr-cpu)*o.qty)} (${Math.round((pr-cpu)/pr*100)}% margin).`:`Meets target: profit about ${inr((pr-cpu)*o.qty)} (${Math.round((pr-cpu)/pr*100)}% margin).`}</p>`:''}
    <div class="scroll" style="margin-top:12px"><table><thead><tr><th>Based on</th><th class="n">Done</th><th class="n">Actual cost per ${esc(o.unit)}</th><th class="n">Rate earned</th></tr></thead><tbody>${B.map(b=>`<tr><td>${esc(b.name)}</td><td class="n">${num(b.qty)}</td><td class="n">${inr(b.cpu)}</td><td class="n">${inr(b.rpu)}</td></tr>`).join('')}<tr class="tot"><td>Weighted average</td><td class="n">${num(tq)}</td><td class="n">${inr(cpu)}</td><td></td></tr></tbody></table></div>
    <p class="note">Costs include labour, subcontract, paint, site expenses and head-office share, measured on each site’s main BOQ item. Highest site cost: ${inr(hi)} per ${esc(o.unit)}. Accuracy improves as more jobs close.</p>`};
  $('#ef').oninput=draw;draw()};
SO.route();
})();
/* menu groups, in the order people use them; dashboard alerts from the new modules */
(()=>{const SO=window.SO,{esc,inr,TODAY}=SO,D=()=>SO.S;
const G=[['Daily work',['dashboard','requests','attendance','dpr','snags','assets']],['People & pay',['register','payroll','advances','workers']],['Jobs & money',['bills','pos','subcon','purchase']],['Insight',['pnl','estimate']],['Setup',['projects','sites','setup']],['Client',['client']]];
const order=G.flatMap(([g,ids])=>ids.map(id=>[id,g]));const P=SO.PAGES;P.forEach(p=>{const o=order.find(x=>x[0]===p[0]);p[3]=o?o[1]:'More'});
P.sort((a,b)=>{const i=k=>{const j=order.findIndex(x=>x[0]===k);return j<0?99:j};return i(a[0])-i(b[0])});
SO.alerts=SO.alerts||[];SO.alerts.push(()=>{const S=D(),out=[];if(!S.dpr)return out;
  const w=S.dpr.filter(d=>d.status==='submitted').length;if(w)out.push(`${w} daily progress report${w>1?'s':''} waiting for approval. <a href="#dpr">Review</a>`);
  const od=S.snags.filter(n=>n.status==='open'&&n.due<TODAY).length;if(od)out.push(`${od} snag${od>1?'s':''} past the fix-by date. <a href="#snags">Open snags</a>`);
  (S.rfqs||[]).forEach(r=>{if(!r.bill||!r.chosen)return;const rq=r.lines.map((_,i)=>r.grn.reduce((t,g)=>t+(g.qtys[i]||0),0));const v=r.lines.reduce((t,l,i)=>t+rq[i]*r.quotes[r.chosen][i],0);const d=r.bill.amt-v;if(d>=1)out.push(`Supplier bill on ${esc(r.po.no)} is ${inr(d)} more than goods received. <a href="#purchase">Check before paying</a>`)});
  const sb=(S.subBills||[]).filter(b=>b.status==='draft').length;if(sb)out.push(`${sb} subcontractor bill${sb>1?'s':''} waiting for approval. <a href="#subcon">Review</a>`);
  const lost=(S.assets||[]).filter(a=>a.status==='lost').length;if(lost)out.push(`${lost} asset${lost>1?'s':''} reported lost. <a href="#assets">See assets</a>`);
  return out});
SO.route()})();
