/* SiteOps pilot · photo storage in the browser (IndexedDB), shrunk to ~1280px JPEG. © 2026 SamSej */
(()=>{const SO=window.SO;let dbp;
const open=()=>dbp||(dbp=new Promise((res,rej)=>{try{const r=indexedDB.open('siteops-photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}}));
const tx=(mode,fn)=>open().then(db=>new Promise((res,rej)=>{const t=db.transaction('p',mode);const q=fn(t.objectStore('p'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}));
async function shrink(file){const url=URL.createObjectURL(file);try{const img=new Image();await new Promise((r,j)=>{img.onload=r;img.onerror=j;img.src=url});
  const k=Math.min(1,1280/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.72)}finally{URL.revokeObjectURL(url)}}
SO.photos={
  async add(files){const ids=[];try{for(const f of Array.from(files||[])){if(!f.type.startsWith('image/'))continue;const d=await shrink(f);const id=SO.uid('ph');await tx('readwrite',s=>s.put(d,id));ids.push(id)}}
    catch(e){SO.toast('Photos could not be saved in this browser')}if(ids.length)SO.toast(`${ids.length} photo${ids.length>1?'s':''} saved`);return ids},
  get:id=>tx('readonly',s=>s.get(id)),
  input:(name='photos')=>`<label class="full">Photos (optional)<input type="file" name="${name}" accept="image/*" multiple capture="environment"></label>`,
  thumbs:(ids,px=72)=>(ids||[]).map(id=>`<img data-ph="${SO.esc(id)}" alt="Photo" style="width:${px}px;height:${px}px;object-fit:cover;border-radius:8px;border:1px solid var(--line);background:var(--line);cursor:zoom-in;vertical-align:middle">`).join(''),
  async hydrate(){for(const im of document.querySelectorAll('img[data-ph]:not([src]):not([data-miss])')){im.dataset.miss='1';try{const d=await SO.photos.get(im.dataset.ph);if(d){im.src=d;delete im.dataset.miss}else im.alt='Photo saved on another device'}catch(e){}}}};
document.addEventListener('click',e=>{const im=e.target.closest('img[data-ph]');if(!im||!im.src)return;SO.modal(`<h2>Photo</h2><img src="${im.src}" alt="Photo" style="width:100%;border-radius:10px"><div class="row" style="justify-content:flex-end"><button data-x>Close</button></div>`)});
new MutationObserver(()=>SO.photos.hydrate()).observe(document.body,{childList:true,subtree:true});
})();
