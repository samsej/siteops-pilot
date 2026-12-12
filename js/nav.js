/* SiteOps pilot · menu: grouped by what people are trying to do; related screens merged into one item with tabs. © 2026 SamSej */
(()=>{const SO=window.SO,P=SO.PAGES,$=SO.$;
const role=id=>(P.find(p=>p[0]===id)||[,,['owner','office']])[2];
SO.VIEWS.cpo=()=>{SO.VIEWS.pos.t='in';SO.VIEWS.pos()};SO.VIEWS.spo=()=>{SO.VIEWS.pos.t='out';SO.VIEWS.pos()};
const NAV=[['Home',[['dashboard','Dashboard'],['requests','Worker requests'],['client','Client approvals']]],
 ['Workers & pay',[['attendance','Attendance'],['payroll','Payroll'],['advances','Advances & expenses'],['workers','Workers']]],
 ['Sites & projects',[['projects','Projects & BOQ'],['dpr','Daily progress'],['snags','Snags (site issues)'],['assets','Assets & tools']]],
 ['Money',[['bills','Client bills & POs'],['purchase','Buying & POs'],['subcon','Subcontractors']]],
 ['Reports',[['pnl','Profit & loss'],['estimate','Quote estimator']]],
 ['Settings',[['setup','Settings & data']]]];
const TABS={attendance:[['attendance','Mark daily'],['register','Monthly register']],bills:[['bills','Bills & retention'],['cpo','Client POs received']],purchase:[['purchase','Quotes & comparison'],['spo','POs issued']],setup:[['setup','Rates & data'],['sites','Sites & cost centres']]};
const HIDDEN={register:'attendance',cpo:'bills',spo:'purchase',pos:'bills',sites:'setup'};
const roles={};P.forEach(p=>roles[p[0]]=p[2]);roles.cpo=roles.spo=roles.pos;
const out=[];NAV.forEach(([g,items])=>items.forEach(([id,l])=>roles[id]&&out.push([id,l,roles[id],g])));Object.keys(HIDDEN).forEach(id=>roles[id]&&out.push([id,id,roles[id],'',HIDDEN[id]]));
P.splice(0,P.length,...out);
const parentOf=h=>HIDDEN[h]||h;
function decorate(){const h=(location.hash||'#dashboard').slice(1);if(h==='pos'){location.replace('#'+((SO.VIEWS.pos.t||'in')==='out'?'spo':'cpo'));return}
  const T={attendance:'Attendance',cpo:'Client POs received',spo:'Purchase orders issued',purchase:'Buying: compare quotes',setup:'Settings & data',bills:'Client bills & retention',snags:'Snags (site issues)'};const h1=document.querySelector('#main .top h1');if(h1&&T[h]&&h1.textContent!==T[h])h1.textContent=T[h];
  const par=parentOf(h);const nav=document.querySelector('#nav');if(nav&&par!==h){const a=nav.querySelector(`a[href="#${par}"]`);if(a&&!a.classList.contains('on')){nav.querySelectorAll('a.on').forEach(x=>x.classList.remove('on'));a.classList.add('on')}}
  const tabs=(TABS[par]||[]).filter(([id])=>(roles[id]||[]).includes(SO.role));const top=document.querySelector('#main .top');
  if(top&&tabs.length>1&&!document.querySelector('#tabbar')){top.insertAdjacentHTML('afterend',`<nav class="tabbar noprint" id="tabbar" aria-label="Sections">${tabs.map(([id,l])=>`<a href="#${id}" class="${id===h?'on':''}">${l}</a>`).join('')}</nav>`)}
  if(h==='cpo'||h==='spo'){const b=document.querySelector('#main [data-tab]');if(b){const card=b.closest('.card');if(card)card.remove()}const sub=document.querySelector('#main .top p');const ST={cpo:'Orders Coat-Tech receives from clients. Link each client bill to its PO to see what is billed, received and still to bill.',spo:'Orders Coat-Tech issues to suppliers and subcontractors: generate a printable PO, then track delivery, the supplier bill and payment.'};if(sub&&sub.textContent!==ST[h])sub.textContent=ST[h]}}
new MutationObserver(decorate).observe(document.body,{childList:true,subtree:true});
SO.route();
})();
