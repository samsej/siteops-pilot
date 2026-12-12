/* SiteOps pilot · Google Sheet as master for workers, sites, clients, suppliers, subcontractors. One-way: sheet → portal. © 2026 SamSej */
(()=>{const SO=window.SO,{esc,dNice,TODAY}=SO,$=SO.$,D=()=>SO.S;
const TABS={Workers:['Code','Name','Role','Home site code','Pay type','Rate (₹ per day or month)','Basic % for PF','PF','ESI','Gender','Mobile','Active'],Sites:['Site code','Site name','Client','Cost centre','Active'],
  Clients:['Client name','GSTIN','Contact person','Phone','Email','Address'],Suppliers:['Supplier name','GSTIN','Phone'],Subcontractors:['Name','PAN','Type','Mobile']};
const idOf=u=>{const m=String(u||'').match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]{20,})/)||String(u||'').match(/^([a-zA-Z0-9_-]{30,})$/);return m?m[1]:''};
function csv(t){const rows=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){r.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;r.push(f);rows.push(r);r=[];f=''}else f+=c}
  if(f!==''||r.length){r.push(f);rows.push(r)}return rows.filter(x=>x.some(v=>v.trim()!==''))}
async function tab(id,name){const res=await fetch(`https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(name)}`,{cache:'no-store'});const t=await res.text();
  if(!res.ok||/^\s*</.test(t))throw new Error('The sheet is not shared as “Anyone with the link: Viewer”, or the link is wrong.');const rows=csv(t);const h=(rows[0]||[]).map(x=>x.trim());
  const miss=TABS[name].filter(c=>!h.includes(c));if(miss.length)throw new Error(`Tab “${name}” is missing or its header row was changed (missing: ${miss.join(', ')}).`);
  return rows.slice(1).map(r=>Object.fromEntries(h.map((k,i)=>[k,(r[i]||'').trim()])))}
const num=v=>Number(String(v).replace(/[₹,\s]/g,''));const yn=v=>/^(y|yes|true|1)$/i.test(String(v).trim());
SO.sheetSync=async(quiet)=>{const S=D(),sy=S.sync||{};const id=idOf(sy.url);if(!id){if(!quiet)SO.toast('Add the Google Sheet link first');return}
  const rep={t:new Date().toISOString(),add:{},upd:{},off:[],err:[]};const bump=(o,k)=>o[k]=(o[k]||0)+1;
  try{const [W,Si,C,V,U]=await Promise.all(Object.keys(TABS).map(n=>tab(id,n)));
    /* sites + cost centres */
    Si.forEach((r,i)=>{const code=r['Site code'].toLowerCase(),name=r['Site name'];if(!/^[a-z0-9-]+$/.test(code)||!name){rep.err.push(`Sites row ${i+2}: needs a Site code and Site name`);return}
      let cc=S.cc.find(c=>c.name.toLowerCase()===r['Cost centre'].toLowerCase());if(!cc&&r['Cost centre']){cc={id:SO.uid('cc'),name:r['Cost centre']};S.cc.push(cc);bump(rep.add,'cost centres')}
      const o={name,client:r.Client||'—',cc:cc?cc.id:'cc1',active:r.Active===''?true:yn(r.Active)};const s=S.sites.find(x=>x.id===code);
      if(s){if(s.name!==o.name||s.client!==o.client||s.cc!==o.cc||(s.active!==false)!==o.active){Object.assign(s,o);bump(rep.upd,'sites')}}else{S.sites.push({id:code,...o});bump(rep.add,'sites')}});
    /* clients */
    S.clients=C.filter(r=>r['Client name']).map(r=>({name:r['Client name'],gstin:r.GSTIN,contact:r['Contact person'],phone:r.Phone,email:r.Email,addr:r.Address}));rep.upd.clients=S.clients.length;
    /* suppliers + subcontractors (never removed: older POs point at them) */
    S.suppliers=S.suppliers||[];V.forEach(r=>{const n=r['Supplier name'];if(!n)return;const v=S.suppliers.find(x=>x.name.toLowerCase()===n.toLowerCase());if(v){if(v.gst!==r.GSTIN||v.phone!==r.Phone){v.gst=r.GSTIN;v.phone=r.Phone;bump(rep.upd,'suppliers')}}else{S.suppliers.push({id:SO.uid('v'),name:n,gst:r.GSTIN,phone:r.Phone});bump(rep.add,'suppliers')}});
    S.subs=S.subs||[];U.forEach((r,i)=>{const n=r.Name;if(!n)return;const kind=/^ind/i.test(r.Type)?'individual':'company';const o={pan:r.PAN.toUpperCase(),kind,phone:r.Mobile};if(o.pan&&!/^[A-Z]{5}\d{4}[A-Z]$/.test(o.pan))rep.err.push(`Subcontractors row ${i+2}: PAN “${r.PAN}” looks wrong (kept)`);
      const s=S.subs.find(x=>x.name.toLowerCase()===n.toLowerCase());if(s){if(s.pan!==o.pan||s.kind!==kind||s.phone!==o.phone){Object.assign(s,o);bump(rep.upd,'subcontractors')}}else{S.subs.push({id:SO.uid('u'),name:n,...o});bump(rep.add,'subcontractors')}});
    /* workers */
    const seen=new Set();W.forEach((r,i)=>{const code=r.Code.toUpperCase(),row=`Workers row ${i+2}`;if(!code&&!r.Name)return;
      const site=r['Home site code'].toLowerCase(),type=r['Pay type'].toLowerCase(),rate=num(r['Rate (₹ per day or month)']),bp=num(r['Basic % for PF']||100);
      if(!code||!r.Name)return rep.err.push(`${row}: needs a Code and Name`);if(seen.has(code))return rep.err.push(`${row}: Code ${code} appears twice`);if(!S.sites.some(s=>s.id===site))return rep.err.push(`${row} (${r.Name}): unknown Home site code “${r['Home site code']}”`);
      if(!['daily','monthly'].includes(type))return rep.err.push(`${row} (${r.Name}): Pay type must be daily or monthly`);if(!(rate>0))return rep.err.push(`${row} (${r.Name}): Rate must be a number above zero`);
      const ph=String(r.Mobile).replace(/\D/g,'').slice(-10);seen.add(code);
      const o={code,name:r.Name,role:r.Role||'Worker',site,type,rate:Math.round(rate),basicPct:bp>0&&bp<=100?bp:100,pf:yn(r.PF),esi:yn(r.ESI),gender:/^f/i.test(r.Gender)?'F':'M',phone:ph,active:r.Active===''?true:yn(r.Active)};
      const w=S.workers.find(x=>x.code.toUpperCase()===code);if(w){const ch=Object.keys(o).filter(k=>w[k]!==o[k]);if(ch.length){Object.assign(w,o);bump(rep.upd,'workers')}}else{S.workers.push({id:SO.uid('w'),...o});bump(rep.add,'workers')}});
    S.workers.filter(w=>w.active&&!seen.has(w.code.toUpperCase())).forEach(w=>{if(W.some(r=>r.Code.toUpperCase()===w.code.toUpperCase()))return;w.active=false;rep.off.push(w.name)});
    sy.last=rep.t;sy.rep=rep;sy.ok=true;S.sync=sy;SO.save();const a=Object.values(rep.add).reduce((x,y)=>x+y,0),u=Object.entries(rep.upd).filter(([k])=>k!=='clients').reduce((x,[,y])=>x+y,0);
    SO.log(`Synced from Google Sheet: ${a} added, ${u} updated, ${rep.off.length} made inactive, ${rep.err.length} rows skipped`);if(!quiet||a||u||rep.off.length||rep.err.length)SO.toast(`Sheet synced: ${a} added, ${u} updated${rep.err.length?`, ${rep.err.length} need fixing`:''}`);SO.route()}
  catch(e){sy.ok=false;sy.errMsg=e.message||'Could not reach Google Sheets';sy.errT=new Date().toISOString();S.sync=sy;SO.save();if(!quiet)SO.toast('Sync failed: see Rates & data');if(location.hash==='#setup')SO.route()}};
const when=t=>{if(!t)return 'never';const d=new Date(t);return `${dNice(SO.ymd(d))} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`};
const card=()=>{const S=D(),sy=S.sync||{},r=sy.rep,own=SO.role==='owner';const list=o=>Object.entries(o||{}).filter(([k])=>k!=='clients').map(([k,v])=>`${v} ${k}`).join(', ')||'none';
  return `<div class="card" id="syncCard"><h2>Google Sheet sync</h2><p style="margin-top:0">Workers, sites, clients, suppliers and subcontractors can be bulk-edited in a Google Sheet. The portal reads it each time it opens, or when you press <b>Sync now</b>. Bank, IFSC, UAN and ESIC numbers stay in the portal.</p>
   <div class="row"><label style="flex:1;min-width:260px">Sheet link<input id="sUrl" value="${esc(sy.url||'')}" placeholder="https://docs.google.com/spreadsheets/d/…" ${own?'':'readonly'}></label>${own?'<button id="sSave">Save link</button>':''}<button class="pri" id="sNow" ${idOf(sy.url)?'':'disabled'}>Sync now</button>${idOf(sy.url)?`<a href="https://docs.google.com/spreadsheets/d/${idOf(sy.url)}/edit" target="_blank" rel="noopener" style="align-self:center">Open sheet ↗</a>`:''}</div>
   <p class="note">Last synced: <b>${when(sy.last)}</b>${sy.ok===false?` · <span style="color:var(--bad)">Last try failed ${when(sy.errT)}: ${esc(sy.errMsg)}</span>`:''}</p>
   ${r?`<p class="note" style="color:var(--ink)">Last sync: added ${list(r.add)} · updated ${list(r.upd)} · ${r.off.length?`made inactive: ${r.off.map(esc).join(', ')}`:'none made inactive'}</p>${r.err.length?`<div class="card" style="background:var(--accbg);border-color:var(--acc);margin:8px 0 0"><b>${r.err.length} row${r.err.length>1?'s':''} skipped. Fix in the sheet, then sync again:</b><ul style="margin:6px 0 0">${r.err.map(e=>`<li>${esc(e)}</li>`).join('')}</ul></div>`:''}`:''}
   <p class="note">Setup: open the sheet → Share → General access → <b>Anyone with the link · Viewer</b>. Only people you add as Editors can change it. Sync works on the live portal (GitHub Pages), not inside the Claude preview.</p></div>`};
const wrap=(k,fn)=>{const o=SO.VIEWS[k];SO.VIEWS[k]=function(){o.apply(this,arguments);fn()}};
wrap('setup',()=>{const top=document.querySelector('#main .top');if(!top)return;top.insertAdjacentHTML('afterend',card());
  const sv=$('#sSave');sv&&(sv.onclick=()=>{const u=$('#sUrl').value.trim();if(u&&!idOf(u))return SO.toast('That does not look like a Google Sheet link');D().sync={...(D().sync||{}),url:u};SO.save();SO.log(u?'Saved Google Sheet link':'Removed Google Sheet link');SO.toast(u?'Link saved':'Link removed');SO.route()});
  const nw=$('#sNow');nw&&(nw.onclick=async()=>{nw.disabled=true;nw.textContent='Syncing…';await SO.sheetSync(false)})});
const banner=()=>{const sy=D().sync||{};if(!idOf(sy.url))return;const top=document.querySelector('#main .top');if(!top||document.querySelector('#sbn'))return;
  top.insertAdjacentHTML('afterend',`<div class="card" id="sbn" style="background:var(--bluebg);border-color:var(--blue)"><b>This list is managed in the Google Sheet.</b> Last synced ${when(sy.last)}. Bulk changes go in the <a href="https://docs.google.com/spreadsheets/d/${idOf(sy.url)}/edit" target="_blank" rel="noopener">sheet</a>; edits made here to names, sites, rates or status are replaced at the next sync. Bank, UAN and ESIC details are kept. <button class="sm" id="sbs">Sync now</button></div>`);
  $('#sbs').onclick=()=>SO.sheetSync(false)};
wrap('workers',banner);wrap('sites',banner);
/* auto-sync once per visit for owner / office */
let done=false;SO.HOOKS.push(()=>{if(done||!['owner','office'].includes(SO.role))return;const sy=D().sync||{};if(!idOf(sy.url))return;done=true;setTimeout(()=>SO.sheetSync(true),300)});
SO.route();
})();
