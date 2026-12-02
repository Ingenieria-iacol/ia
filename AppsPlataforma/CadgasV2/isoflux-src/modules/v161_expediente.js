/* v161 · Expediente de la ficha de trabajo: seguimiento del hallazgo
   Amplía la «Ficha de trabajo» (#fch) para registrar el tratamiento del hallazgo y su seguimiento:
   - Observaciones de las actividades derivadas (texto).
   - Evidencias fotográficas: varias fotos (se comprimen y guardan en el plano).
   - Documentos de ejecución: orden de trabajo, acta de recibo en campo, formato de pruebas, permiso,
     certificado y cualquier otro; por enlace (URL) o subiendo el archivo. 1 o varios por ficha.
   Todo se guarda dentro de la ficha (o.fichas[i]) y persiste con el plano. No toca el cálculo. */
(function(){
 'use strict';
 if(typeof window==='undefined'||typeof document==='undefined')return;
 const gid=id=>document.getElementById(id);
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const TIPOS=['Orden de trabajo','Acta de recibo en campo','Formato de pruebas','Permiso de trabajo','Certificado / protocolo','Registro fotográfico','Plano / isométrico','Otro'];
 const SEG=['Abierta','Cerrada','Verificada'];                 /* estado de seguimiento del hallazgo */
 const SEGC={Abierta:'#e0a030',Cerrada:'#2e9e4f',Verificada:'#2f86e8'};
 /* plantilla editable de acciones (solo en fichas nuevas; el ingeniero la ajusta) */
 const PLANTILLA=[
  'Actividades ejecutadas:',
  '1. Aislamiento y purga del tramo; bloqueo y etiquetado; verificación de ausencia de presión.',
  '2. Identificación del hallazgo e inspección visual del componente afectado.',
  '3. Reparación / reemplazo del elemento (indicar repuesto, diámetro y material).',
  '4. Ajuste de uniones y aplicación de sellante apto para gas donde corresponde.',
  '',
  'Verificaciones y pruebas:',
  '- Prueba de hermeticidad a ___ psi durante ___ min: resultado ___.',
  '- Detección de fugas con solución jabonosa / detector: sin fugas.',
  '- Verificación de presión de operación y correcto funcionamiento del equipo.',
  '',
  'Resultado y recomendaciones:',
  '- Hallazgo tratado; red puesta nuevamente en servicio normal.',
  '- Observaciones adicionales / repuestos o pendientes: ___.'
 ].join('\n');
 const MAXDOC=6*1024*1024; /* 6 MB por archivo embebido */

 /* el plano guarda las fotos de los elementos; incluir también las de las fichas */
 try{const _fp=window.fotoPack;if(typeof _fp==='function'){window.fotoPack=function(){const out=_fp()||{};try{
   [...S.nodes,...S.pipes].forEach(o=>(o.fichas||[]).forEach(f=>{
    (f.fotos||[]).forEach(id=>{if(window.FOTOS&&window.FOTOS[id])out[id]=window.FOTOS[id];});
    (f.docs||[]).forEach(d=>{if(d&&d.fid&&window.FOTOS&&window.FOTOS[d.fid])out[d.fid]=window.FOTOS[d.fid];});
   }));}catch(e){}return out;};}}catch(e){}

 let CUR=null,DRAFT=null;
 const isRO=()=>(typeof RO!=='undefined'&&RO);

 function css(){if(gid('exp161css'))return;const s=document.createElement('style');s.id='exp161css';s.textContent=`
  #exp161{grid-column:1/3;border-top:1px solid var(--bd,#2a3648);margin-top:4px;padding-top:9px;display:flex;flex-direction:column;gap:11px}
  #exp161 .exp-h{font-weight:700;font-size:12.5px;color:#cfe0f5;margin-bottom:4px}
  #exp161 textarea{width:100%}
  #exp161 .exp-grid{display:flex;flex-wrap:wrap;gap:7px;margin:5px 0}
  #exp161 .exp-th{position:relative;width:74px;height:58px;border-radius:7px;border:1px solid #2a3648;background-size:cover;background-position:center;cursor:zoom-in}
  #exp161 .exp-th b{position:absolute;top:-6px;right:-6px;width:17px;height:17px;border-radius:50%;background:#e5484d;color:#fff;font-size:12px;line-height:17px;text-align:center;cursor:pointer}
  #exp161 .exp-drop{border:1px dashed #3a4b67;border-radius:8px;padding:8px;text-align:center;font-size:12px;color:#9fb3cc;cursor:pointer}
  #exp161 .exp-drop.ov{border-color:#2f86e8;background:#123a6633}
  #exp161 .exp-doc{display:flex;align-items:center;gap:8px;border:1px solid #243451;border-radius:8px;padding:5px 8px;margin:4px 0;font-size:12px}
  #exp161 .exp-doc .di{font-size:17px}
  #exp161 .exp-doc .dt{flex:1;min-width:0}
  #exp161 .exp-doc .dt b{display:block;color:#eef5ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #exp161 .exp-doc .dt span{font-size:10.5px;opacity:.65}
  #exp161 .exp-doc a,#exp161 .exp-doc button{background:transparent;border:1px solid #2a3648;color:#9fb3cc;border-radius:6px;padding:2px 7px;font-size:11px;cursor:pointer;text-decoration:none}
  #exp161 .exp-addrow{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
  #exp161 .exp-addrow input[type=text],#exp161 .exp-addrow input:not([type]){flex:1;min-width:130px}
  #exp161 .exp-pr{background:#1f5fb0;border:1px solid #2f86e8;color:#fff;border-radius:7px;padding:4px 10px;font-size:12px;cursor:pointer;white-space:nowrap}
  `;document.head.appendChild(s);}

 function build(){
  if(gid('exp161'))return true;
  const modal=gid('fch');if(!modal)return false;
  const okRow=(gid('fch_ok')||{}).closest?gid('fch_ok').closest('div'):null;
  const body=okRow?okRow.parentNode:(modal.querySelector('.pbx>div'));if(!body)return false;
  css();
  const el=document.createElement('div');el.id='exp161';
  el.innerHTML=`
   <div><div class="exp-h">Seguimiento del hallazgo</div>
     <select id="exp_seg" style="width:auto;min-width:160px">${SEG.map(s=>`<option>${s}</option>`).join('')}</select>
     <span style="font-size:11px;opacity:.6;margin-left:8px">Abierta: pendiente · Cerrada: tratada · Verificada: comprobada en campo</span></div>
   <div><div class="exp-h">Observaciones de las actividades derivadas</div>
     <textarea id="exp_obs" rows="3" placeholder="Acciones realizadas para tratar el hallazgo, verificaciones, resultados de pruebas…"></textarea></div>
   <div><div class="exp-h">📷 Evidencias fotográficas</div>
     <div class="exp-grid" id="exp_fotos"></div>
     <div class="exp-drop" id="exp_fdrop">Agregar fotos · toca o arrastra (varias)</div>
     <input type="file" id="exp_fin" accept="image/*" multiple hidden></div>
   <div><div class="exp-h">📎 Documentos de ejecución</div>
     <div id="exp_docs"></div>
     <div class="exp-addrow"><input type="text" id="exp_dnom" placeholder="Nombre del documento (p. ej. OT-1024, Acta 03)">
       <select id="exp_dtipo">${TIPOS.map(t=>`<option>${t}</option>`).join('')}</select></div>
     <div class="exp-addrow"><input type="text" id="exp_durl" placeholder="Pegar enlace (URL) del documento">
       <button class="exp-pr" id="exp_dadd">Agregar enlace</button>
       <button id="exp_dfile" style="background:#17324f;border:1px solid #2a3648;color:#cfe0f5;border-radius:7px;padding:4px 10px;cursor:pointer">Subir archivo</button>
       <input type="file" id="exp_dfin" hidden></div></div>`;
  if(okRow)body.insertBefore(el,okRow);else body.appendChild(el);
  wire();
  return true;
 }

 function target(){return CUR;}
 function renderFotos(){
  const box=gid('exp_fotos');if(!box)return;const o=target();const FT=window.FOTOS||{};
  const L=((o&&o.fotos)||[]).filter(id=>FT[id]);
  box.innerHTML=L.map((id,i)=>`<div class="exp-th" data-i="${i}" style="background-image:url('${esc(FT[id].d)}')" title="Clic para ampliar">${isRO()?'':`<b data-del="${i}" title="Quitar">×</b>`}</div>`).join('')||'<span style="font-size:11px;opacity:.55">Sin evidencias aún.</span>';
  box.querySelectorAll('.exp-th').forEach(t=>t.onclick=e=>{if(e.target.dataset.del!=null){const i=+e.target.dataset.del;o.fotos.splice(i,1);renderFotos();return;}const id=L[+t.dataset.i];const w=window.open('');if(w){w.document.body.style.cssText='margin:0;background:#111;display:flex;align-items:center;justify-content:center;min-height:100vh';const im=w.document.createElement('img');im.src=FT[id].d;im.style.maxWidth='100%';w.document.body.appendChild(im);}});
 }
 function iconDoc(t){return /orden/i.test(t)?'🧾':/acta/i.test(t)?'✍️':/prueba/i.test(t)?'🧪':/permiso/i.test(t)?'🛡️':/certif|protocolo/i.test(t)?'📜':/foto|registro/i.test(t)?'📷':/plano|isom/i.test(t)?'📐':'📄';}
 function renderDocs(){
  const box=gid('exp_docs');if(!box)return;const o=target();const L=(o&&o.docs)||[];const FT=window.FOTOS||{};
  box.innerHTML=L.length?L.map((d,i)=>{
   const src=d.url||(d.fid&&FT[d.fid]?FT[d.fid].d:d.d||'');
   const open=src?`<a href="${esc(src)}" target="_blank" rel="noopener">Abrir</a>`:'';
   return `<div class="exp-doc"><span class="di">${iconDoc(d.tipo)}</span><div class="dt"><b>${esc(d.nombre||'(documento)')}</b><span>${esc(d.tipo||'')}${d.url?' · enlace':d.fid?' · imagen':d.d?' · archivo':''}</span></div>${open}${isRO()?'':`<button data-del="${i}">Quitar</button>`}</div>`;
  }).join(''):'<span style="font-size:11px;opacity:.55">Sin documentos aún.</span>';
  box.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{o.docs.splice(+b.dataset.del,1);renderDocs();});
 }

 /* compresión propia (no dependemos de funciones internas de otros módulos) */
 function compImg(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{let w=im.naturalWidth||800,h=im.naturalHeight||600;const M=1600;if(Math.max(w,h)>M){const s=M/Math.max(w,h);w=Math.round(w*s);h=Math.round(h*s);}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);try{res({d:c.toDataURL('image/jpeg',0.82),w,h});}catch(e){rej(e);}};im.onerror=rej;im.src=r.result;};r.onerror=rej;r.readAsDataURL(file);});}
 async function addFotos(files){const o=target();if(!o||!files.length)return;
  for(const f of files){if(!/^image\//i.test(f.type))continue;try{const c=await compImg(f);const id='EF'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
   window.FOTOS=window.FOTOS||{};window.FOTOS[id]={d:c.d,w:c.w,h:c.h,n:f.name,fecha:new Date(f.lastModified||Date.now()).toISOString().slice(0,16).replace('T',' '),cap:''};
   o.fotos=o.fotos||[];o.fotos.push(id);}catch(e){}}
  try{if(typeof hs==='function')hs();}catch(e){}renderFotos();}
 function addDocURL(){const o=target();if(!o)return;const url=(gid('exp_durl').value||'').trim();if(!url){return;}
  if(!/^https?:\/\//i.test(url)){alert('Pega un enlace que empiece por http:// o https://');return;}
  o.docs=o.docs||[];o.docs.push({nombre:(gid('exp_dnom').value||'').trim()||url.split('/').pop()||'Documento',tipo:gid('exp_dtipo').value,url});
  gid('exp_dnom').value='';gid('exp_durl').value='';renderDocs();}
 function addDocFile(file){const o=target();if(!o||!file)return;o.docs=o.docs||[];
  const nom=(gid('exp_dnom').value||'').trim()||file.name,tipo=gid('exp_dtipo').value;
  if(/^image\//i.test(file.type)){
   compImg(file).then(c=>{const id='D'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);window.FOTOS=window.FOTOS||{};window.FOTOS[id]={d:c.d,w:c.w,h:c.h,n:file.name,fecha:new Date().toISOString().slice(0,16).replace('T',' '),cap:nom};o.docs.push({nombre:nom,tipo,fid:id});try{if(typeof hs==='function')hs();}catch(e){}gid('exp_dnom').value='';renderDocs();}).catch(()=>alert('No se pudo procesar la imagen.'));
   return;}
  if(file.size>MAXDOC){alert('El archivo supera 6 MB. Súbelo a Drive y pega el enlace, o reduce su tamaño.');return;}
  const r=new FileReader();r.onload=()=>{o.docs.push({nombre:nom,tipo,mime:file.type||'',d:r.result});try{hs();}catch(e){}gid('exp_dnom').value='';renderDocs();};r.onerror=()=>alert('No se pudo leer el archivo.');r.readAsDataURL(file);}

 function wire(){
  const seg=gid('exp_seg');if(seg)seg.addEventListener('change',()=>{const o=target();if(o)o.seg=seg.value;});
  const obs=gid('exp_obs');obs.addEventListener('input',()=>{const o=target();if(o)o.obs=obs.value;});
  obs.addEventListener('keydown',e=>e.stopPropagation());
  const fin=gid('exp_fin'),fdrop=gid('exp_fdrop');
  fdrop.onclick=()=>{if(!isRO())fin.click();};
  fin.onchange=()=>{addFotos(fin.files);fin.value='';};
  ['dragenter','dragover'].forEach(ev=>fdrop.addEventListener(ev,e=>{e.preventDefault();fdrop.classList.add('ov');}));
  ['dragleave','drop'].forEach(ev=>fdrop.addEventListener(ev,e=>{e.preventDefault();fdrop.classList.remove('ov');}));
  fdrop.addEventListener('drop',e=>{const fs=[...(e.dataTransfer&&e.dataTransfer.files||[])].filter(f=>/^image\//.test(f.type));if(fs.length)addFotos(fs);});
  gid('exp_dadd').onclick=addDocURL;
  const dfin=gid('exp_dfin');gid('exp_dfile').onclick=()=>{if(!isRO())dfin.click();};
  dfin.onchange=()=>{if(dfin.files[0])addDocFile(dfin.files[0]);dfin.value='';};
  ['exp_dnom','exp_durl'].forEach(id=>gid(id).addEventListener('keydown',e=>e.stopPropagation()));
 }

 function populate(){
  if(!build())return;
  try{
   const o=FK.k=='n'?N(FK.id):Pi(FK.id);const f=FK.fid?(o.fichas||[]).find(x=>x.id==FK.fid):null;
   if(f){CUR=f;DRAFT=null;}else{CUR=DRAFT={obs:PLANTILLA,fotos:[],docs:[],seg:'Abierta'};}
   const seg=gid('exp_seg');if(seg)seg.value=CUR.seg||'Abierta';
   gid('exp_obs').value=CUR.obs||'';
   document.querySelectorAll('#exp161 input,#exp161 select,#exp161 textarea,#exp161 button').forEach(e=>{if(e.id!=='exp_fin'&&e.id!=='exp_dfin')e.disabled=isRO();});
   renderFotos();renderDocs();
  }catch(e){}
 }

 /* enganches: al abrir una ficha, poblar; al guardar una ficha nueva, fundir el borrador */
 let n=0;const iv=setInterval(()=>{
  n++;
  if(typeof fichaOpen==='function'&&!fichaOpen.__exp){
   const _fo=fichaOpen;window.fichaOpen=fichaOpen=function(k,id,fid){const r=_fo.apply(this,arguments);try{populate();}catch(e){}return r;};fichaOpen.__exp=1;
  }
  const ok=gid('fch_ok');
  if(ok&&!ok.__exp){const _ok=ok.onclick;ok.onclick=function(ev){
    let o=null,before=0,wasFid=null;try{o=FK.k=='n'?N(FK.id):Pi(FK.id);before=(o&&o.fichas||[]).length;wasFid=FK.fid;}catch(e){}
    if(_ok)_ok.call(this,ev);
    try{if(o&&CUR===DRAFT&&DRAFT){const f=wasFid?(o.fichas||[]).find(x=>x.id==wasFid):((o.fichas||[]).length>before?o.fichas[o.fichas.length-1]:null);
      if(f){if(DRAFT.obs)f.obs=DRAFT.obs;if(DRAFT.fotos&&DRAFT.fotos.length)f.fotos=DRAFT.fotos;if(DRAFT.docs&&DRAFT.docs.length)f.docs=DRAFT.docs;if(DRAFT.seg)f.seg=DRAFT.seg;}}}catch(e){}
   };ok.__exp=1;}
  if(fichaOpen.__exp&&ok&&ok.__exp||n>100)clearInterval(iv);
 },150);

 /* contadores (📷 fotos · 📎 documentos) y distintivo de seguimiento en cada ficha del historial */
 try{if(typeof fichasHTML==='function'&&!fichasHTML.__exp){
  const _fh=fichasHTML;
  window.fichasHTML=fichasHTML=function(k,o){
   let h=_fh(k,o);
   try{(o&&o.fichas||[]).forEach(f=>{
    const FT=window.FOTOS||{};
    const nf=(f.fotos||[]).filter(id=>FT[id]).length,nd=(f.docs||[]).length,seg=f.seg||'';
    if(!nf&&!nd&&!seg)return;
    const badge=seg?`<span style="display:inline-block;padding:0 7px;border-radius:9px;font-size:10px;font-weight:700;color:#fff;background:${SEGC[seg]||'#6c7a8c'}">${seg}</span>`:'';
    const cnt=(nf?`<span title="Evidencias fotográficas">📷 ${nf}</span>`:'')+(nd?`<span title="Documentos de ejecución" style="margin-left:7px">📎 ${nd}</span>`:'');
    const extra=`<div style="margin-top:4px;font-size:11px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">${badge}<span style="opacity:.8">${cnt}</span></div>`;
    const key=`fichaOpen('${k}','${o.id}','${f.id}')`,idx=h.indexOf(key);if(idx<0)return;
    const end=h.indexOf('</div>',idx);if(end<0)return;
    h=h.slice(0,end)+extra+h.slice(end);
   });}catch(e){}
   return h;
  };fichasHTML.__exp=1;
 }}catch(e){}

 window.EXP161={build,populate};
})();
