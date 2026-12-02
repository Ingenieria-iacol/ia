/* v162 · Expediente del hallazgo en el PDF de mantenimiento
   Amplía el informe de mantenimiento (mantSections) con una sección final "Expediente de
   hallazgos": por cada ficha con tratamiento documentado incluye su estado de seguimiento,
   nombre del área, observaciones (o descripción), la tabla de documentos de ejecución
   (orden de trabajo, acta de recibo en campo, formato de pruebas, etc.) y las evidencias
   fotográficas incrustadas como miniaturas. Las imágenes provienen de: las fotos cargadas
   en la ficha, los documentos que son imagen, y —como respaldo— la foto de terreno o la
   imagen del elemento cuando está embebida (data:image). Los enlaces (URL http) no se
   incrustan porque un PDF no puede descargarlos sin conexión; para que una imagen aparezca
   en el PDF debe estar embebida (cargada), no solo enlazada.
   No toca el cálculo ni el informe existentes: envuelve mantSections y añade al final. */
(function(){
 'use strict';
 if(typeof window==='undefined')return;
 if(typeof mantSections!=='function')return;

 const trim=s=>String(s==null?'':s).trim();
 const esData=u=>typeof u==='string'&&/^data:image\//i.test(u);
 /* imagen del elemento lista para incrustar: data:image directo o enlace ya precargado (v164) */
 const imgEl=o=>{
  if(!o)return null;
  if(esData(o.img))return{d:o.img};
  const C=window.IMGCACHE;
  if(typeof o.img==='string'&&C&&C[o.img]&&C[o.img].d)return{d:C[o.img].d,w:C[o.img].w,h:C[o.img].h};
  return null;
 };

 /* miniaturas en rejilla, con salto de página controlado. imgs=[{d,w,h,cap}] */
 function drawImgs(H,imgs){
  const doc=H.doc,list=(imgs||[]).filter(im=>im&&im.d).slice(0,24);   /* tope defensivo por ficha */
  if(!list.length)return;
  const X0=36,MAXX=806,BW=150,GAP=12,BH=118,CAP=12;
  let x=X0,y=H.gy();
  if(y+BH+CAP>540){H.nw();y=H.gy();x=X0;}
  list.forEach(im=>{
   if(x+BW>MAXX){x=X0;y+=BH+CAP+GAP;if(y+BH+CAP>540){H.nw();y=H.gy();x=X0;}}
   let w=BW,h=(+im.w&&+im.h)?BW*((+im.h)/(+im.w)):BH*0.78;
   if(h>BH){h=BH;w=(+im.w&&+im.h)?BH*((+im.w)/(+im.h)):BW;}
   try{doc.addImage(im.d,'JPEG',x,y,w,h);}catch(e){try{doc.addImage(im.d,'PNG',x,y,w,h);}catch(e2){}}
   try{doc.setDrawColor(200,208,220);doc.setLineWidth(.4);doc.rect(x,y,w,h);}catch(e){}
   const cap=trim(im.cap);
   if(cap){try{doc.setFont('helvetica','normal');doc.setFontSize(6.5);doc.setTextColor(95);
    const t=doc.splitTextToSize(cap.replace(/[^\x20-\x7EÀ-ſ]/g,''),BW);
    doc.text(t.slice(0,2),x,y+h+7);}catch(e){}}
   x+=BW+GAP;
  });
  H.sy(y+BH+CAP+GAP);
 }

 /* imágenes de una ficha: evidencias propias + documentos-imagen + (una vez por elemento) foto del elemento */
 function fichaImgs(x,FT,elDone){
  const f=x.f,o=x.o,out=[];
  (f.fotos||[]).forEach(id=>{if(FT[id]&&FT[id].d)out.push({d:FT[id].d,w:FT[id].w,h:FT[id].h,cap:FT[id].cap||FT[id].n||''});});
  (f.docs||[]).forEach(d=>{if(d&&d.fid&&FT[d.fid]&&FT[d.fid].d)out.push({d:FT[d.fid].d,w:FT[d.fid].w,h:FT[d.fid].h,cap:d.nombre||''});});
  if(o&&!elDone.has(o.id)){
   let added=false;
   (o.fotos||[]).forEach(id=>{if(FT[id]&&FT[id].d){out.push({d:FT[id].d,w:FT[id].w,h:FT[id].h,cap:'Foto de terreno · '+(o.tag||o.id)});added=true;}});
   const ie=imgEl(o);
   if(ie){out.push({d:ie.d,w:ie.w,h:ie.h,cap:'Imagen del elemento · '+(o.tag||o.id)});added=true;}
   if(added)elDone.add(o.id);
  }
  return out;
 }

 function expediente(H){
  if(typeof allFichas!=='function')return;
  const FT=window.FOTOS||{};
  const elImg=o=>o&&((o.fotos||[]).some(id=>FT[id]&&FT[id].d)||!!imgEl(o));
  const tiene=x=>{const f=x.f;return trim(f.obs)||(f.fotos&&f.fotos.length)||(f.docs&&f.docs.length)||f.seg||elImg(x.o);};
  const ev=allFichas().filter(tiene);
  if(!ev.length)return;
  ev.sort((a,b)=>a.tag.localeCompare(b.tag)||b.f.fecha.localeCompare(a.f.fecha));

  H.sec('Expediente de hallazgos · evidencias y documentos');
  const nDoc=ev.reduce((s,x)=>s+((x.f.docs||[]).length),0);
  H.par(`Se documenta el tratamiento y seguimiento de ${ev.length} ficha(s) de trabajo: estado de seguimiento, área, observaciones, ${nDoc} documento(s) de ejecución (órdenes de trabajo, actas de recibo en campo, formatos de prueba y demás) y las evidencias fotográficas incrustadas (de la ficha o del elemento). Constituye el expediente del hallazgo para auditoría y entrega.`);

  const elDone=new Set();
  ev.forEach(x=>{
   const f=x.f;
   H.sub(`${x.tag} · ${f.fecha} · ${f.tipo}`+(f.seg?`  [Seguimiento: ${f.seg}]`:''));
   if(trim(f.area))H.par('Área: '+f.area);
   if(trim(f.titulo))H.par('Título: '+f.titulo);
   if(trim(f.resp))H.par('Responsable: '+f.resp);
   if(trim(f.obs))H.par('Observaciones: '+f.obs);
   else if(trim(f.desc))H.par('Descripción: '+f.desc);
   if(f.docs&&f.docs.length){
    H.tbl(['Documento','Tipo','Origen'],f.docs.map(d=>[d.nombre||'(documento)',d.tipo||'',
      d.url?('Enlace: '+d.url):(d.fid?'Imagen incrustada':(d.d?'Archivo incrustado':''))]),
      {styles:{fontSize:8,cellPadding:2.5},columnStyles:{0:{cellWidth:200},2:{cellWidth:360}}});
   }
   const imgs=fichaImgs(x,FT,elDone);
   if(imgs.length){H.par('Evidencias fotográficas:');drawImgs(H,imgs);}
  });
 }

 const _ms=mantSections;
 window.mantSections=mantSections=function(H){
  _ms(H);
  try{expediente(H);}catch(e){if(window.console)console.warn('v162 expediente',e);}
 };
 window.EXP162={expediente};
})();
