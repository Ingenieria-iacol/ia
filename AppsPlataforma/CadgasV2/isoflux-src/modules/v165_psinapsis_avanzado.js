/* v165 · Psinapsis · botón al asistente Claude avanzado (en línea)
   Añade un botón ✨ en la cabecera de Psinapsis que abre, en una pestaña nueva, el asistente
   Claude avanzado (en línea) para consultas que el motor local no alcanza a resolver.
   Psinapsis sigue funcionando 100% sin conexión; este botón es un complemento opcional que
   requiere internet e inicio de sesión en Claude. No toca el motor local ni el dibujo.
   Se inyecta en la cabecera ya existente (#ps79v) sin reescribirla. */
(function(){
 'use strict';
 if(typeof window==='undefined'||typeof document==='undefined')return;
 const URL_IA='https://claude.ai/share/8e57a523-236b-44b0-943d-5f6c9d8fe1f2';
 const gid=id=>document.getElementById(id);

 function abrir(){
  try{const w=window.open(URL_IA,'_blank','noopener');if(!w)location.href=URL_IA;}
  catch(e){try{location.href=URL_IA;}catch(_){ }}
 }

 function inject(){
  if(gid('ps79ia'))return true;
  const v=gid('ps79v');                          /* botón de voz: ancla de la cabecera de Psinapsis */
  if(!v||!v.parentNode)return false;
  const b=document.createElement('button');
  b.id='ps79ia';
  b.textContent='✨';
  b.title='Asistente avanzado en línea (Claude) · para consultas complejas · requiere conexión e inicio de sesión';
  b.style.cssText='padding:3px 8px;font-size:12px;background:#1b4a9a;border-color:#2f86e8';
  b.onclick=e=>{e.preventDefault();e.stopPropagation();abrir();};
  v.parentNode.insertBefore(b,v);                /* queda primero entre los botones de acción */
  return true;
 }

 let n=0;const iv=setInterval(()=>{n++;if(inject()||n>120)clearInterval(iv);},200);
 window.PS79IA={abrir,url:URL_IA};
})();
