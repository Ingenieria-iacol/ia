/* v162 · Expediente del hallazgo en el PDF de mantenimiento
   Amplía el informe de mantenimiento (mantSections) con una sección final "Expediente de
   hallazgos": por cada ficha con tratamiento documentado incluye su estado de seguimiento,
   observaciones de las actividades derivadas, la lista de documentos de ejecución (orden de
   trabajo, acta de recibo en campo, formato de pruebas, etc.) y las evidencias fotográficas
   incrustadas como miniaturas. Así el PDF entrega el expediente completo, no solo la tabla.
   No toca el cálculo ni el informe existente: envuelve mantSections y añade al final. */
(function(){
 'use strict';
 if(typeof window==='undefined')return;
 if(typeof mantSections!=='function')return;

 const trim=s=>String(s==null?'':s).trim();

 /* miniaturas de fotos incrustadas en rejilla, con salto de página controlado */
 function drawImgs(H,ids){
  const doc=H.doc,FT=window.FOTOS||{};
  const list=(ids||[]).filter(id=>FT[id]&&FT[id].d).slice(0,24);   /* tope defensivo de tamaño */
  if(!list.length)return;
  const X0=36,MAXX=806,BW=150,GAP=12,BH=118,CAP=12;                 /* caja de miniatura + pie */
  let x=X0,y=H.gy();
  if(y+BH+CAP>540){H.nw();y=H.gy();x=X0;}
  list.forEach(id=>{
   if(x+BW>MAXX){x=X0;y+=BH+CAP+GAP;if(y+BH+CAP>540){H.nw();y=H.gy();x=X0;}}
   const im=FT[id];let w=BW,h=BW*((+im.h||3)/(+im.w||4));
   if(h>BH){h=BH;w=BH*((+im.w||4)/(+im.h||3));}
   try{doc.addImage(im.d,'JPEG',x,y,w,h);}catch(e){}
   try{doc.setDrawColor(200,208,220);doc.setLineWidth(.4);doc.rect(x,y,w,h);}catch(e){}
   const cap=trim(im.cap||im.n);
   if(cap){try{doc.setFont('helvetica','normal');doc.setFontSize(6.5);doc.setTextColor(95);
    const t=doc.splitTextToSize(cap.replace(/[^\x20-\x7EÀ-ſ]/g,''),BW);
    doc.text(t.slice(0,2),x,y+h+7);}catch(e){}}
   x+=BW+GAP;
  });
  H.sy(y+BH+CAP+GAP);
 }

 function expediente(H){
  if(typeof allFichas!=='function')return;
  const all=allFichas();                                            /* {k,id,tag,o,f} */
  const ev=all.filter(x=>{const f=x.f;return trim(f.obs)||(f.fotos&&f.fotos.length)||(f.docs&&f.docs.length)||f.seg;});
  if(!ev.length)return;
  ev.sort((a,b)=>a.tag.localeCompare(b.tag)||b.f.fecha.localeCompare(a.f.fecha));

  H.sec('Expediente de hallazgos · evidencias y documentos');
  const nFoto=ev.reduce((s,x)=>s+((x.f.fotos||[]).length),0),nDoc=ev.reduce((s,x)=>s+((x.f.docs||[]).length),0);
  H.par(`Se documenta el tratamiento y seguimiento de ${ev.length} ficha(s) de trabajo: estado de seguimiento, observaciones de las actividades derivadas, ${nDoc} documento(s) de ejecución (órdenes de trabajo, actas de recibo en campo, formatos de prueba y demás) y ${nFoto} evidencia(s) fotográfica(s) incrustada(s). Constituye el expediente completo de cada hallazgo para auditoría y entrega.`);

  const FT=window.FOTOS||{};
  ev.forEach(x=>{
   const f=x.f;
   H.sub(`${x.tag} · ${f.fecha} · ${f.tipo}`+(f.seg?`  [Seguimiento: ${f.seg}]`:''));
   if(trim(f.titulo))H.par('Título: '+f.titulo);
   if(trim(f.resp))H.par('Responsable: '+f.resp);
   if(trim(f.obs))H.par('Observaciones: '+f.obs);
   if(f.docs&&f.docs.length){
    H.tbl(['Documento','Tipo','Origen'],f.docs.map(d=>[d.nombre||'(documento)',d.tipo||'',
      d.url?('Enlace: '+d.url):(d.fid?'Imagen incrustada':(d.d?'Archivo incrustado':''))]),
      {styles:{fontSize:8,cellPadding:2.5},columnStyles:{0:{cellWidth:200},2:{cellWidth:360}}});
   }
   /* evidencias: fotos de la ficha + documentos que son imagen (d.fid) */
   const ids=((f.fotos||[]).slice()).concat((f.docs||[]).filter(d=>d&&d.fid).map(d=>d.fid)).filter(id=>FT[id]);
   if(ids.length){H.par('Evidencias fotográficas:');drawImgs(H,ids);}
  });
 }

 const _ms=mantSections;
 window.mantSections=mantSections=function(H){
  _ms(H);
  try{expediente(H);}catch(e){if(window.console)console.warn('v162 expediente',e);}
 };
 window.EXP162={expediente};
})();
