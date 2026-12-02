/* v164 · Precarga de imágenes por enlace (URL) para el PDF
   Un PDF no puede descargar imágenes remotas mientras se construye. Este módulo, antes de
   generar cualquier informe, precarga a data:URL las imágenes de los elementos que están
   puestas como enlace (o.img http/https), para que el expediente las pueda incrustar.
   Se guardan en window.IMGCACHE[url] = {d,w,h} (o null si el host no lo permite por CORS).
   Envuelve buildInforme volviéndola asíncrona (espera la precarga y luego construye el PDF
   igual que antes). No toca el cálculo. Si una imagen no se puede incrustar (CORS), se omite. */
(function(){
 'use strict';
 if(typeof window==='undefined')return;
 if(typeof buildInforme!=='function')return;
 window.IMGCACHE=window.IMGCACHE||{};

 function urlsNeeded(){
  const set=new Set();
  try{[...S.nodes,...S.pipes].forEach(o=>{
   if(o&&typeof o.img==='string'&&/^https?:\/\//i.test(o.img))set.add(o.img);
  });}catch(e){}
  return [...set];
 }

 function load(url){
  return new Promise(res=>{
   if(window.IMGCACHE[url]!==undefined)return res();
   const im=new Image();let done=false;
   const fin=v=>{if(done)return;done=true;window.IMGCACHE[url]=v;res();};
   try{im.crossOrigin='anonymous';}catch(e){}
   im.onload=()=>{try{
     let w=im.naturalWidth||800,h=im.naturalHeight||600;const M=1400;
     if(Math.max(w,h)>M){const s=M/Math.max(w,h);w=Math.round(w*s);h=Math.round(h*s);}
     const c=document.createElement('canvas');c.width=w;c.height=h;
     c.getContext('2d').drawImage(im,0,0,w,h);
     fin({d:c.toDataURL('image/jpeg',0.82),w,h});       /* canvas "tainted" (CORS) -> lanza -> null */
    }catch(e){fin(null);}};
   im.onerror=()=>fin(null);
   im.src=url;
   setTimeout(()=>fin(null),9000);                       /* tope por imagen */
  });
 }

 async function preload(){
  const us=urlsNeeded();if(!us.length)return;
  try{if(typeof toast==='function'&&us.some(u=>window.IMGCACHE[u]===undefined))toast('Preparando imágenes para el informe…');}catch(e){}
  try{await Promise.all(us.map(load));}catch(e){}
 }

 const _bi=buildInforme;
 window.buildInforme=buildInforme=function(){
  const args=arguments,self=this;
  preload().then(()=>{try{_bi.apply(self,args);}catch(e){if(window.console)console.warn('buildInforme',e);}});
 };
 window.IMGPRELOAD={preload,urlsNeeded};
})();
