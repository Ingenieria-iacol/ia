/* v163 · Filtro por rango de fechas en el cronograma de mantenimiento
   Agrega "Desde" / "Hasta" a la cabecera del cronograma y filtra las actividades por su
   fecha de inicio. Afecta la lista, la línea de tiempo y la exportación a Excel (todas usan
   crnRows). Se envuelve crnRows sin reescribirla; no toca el cálculo ni el informe. */
(function(){
 'use strict';
 if(typeof window==='undefined'||typeof document==='undefined')return;
 const gid=id=>document.getElementById(id);
 const val=id=>{const e=gid(id);return e&&e.value?e.value:'';};

 let n=0;const iv=setInterval(()=>{
  n++;
  /* filtro de fechas sobre crnRows (lista, Gantt y Excel) */
  if(typeof crnRows==='function'&&!crnRows.__fch){
   const _cr=crnRows;
   window.crnRows=crnRows=function(){
    const r=_cr.apply(this,arguments);const a=val('crn_d1'),b=val('crn_d2');
    if(!a&&!b)return r;
    return r.filter(x=>(!a||x.f.fecha>=a)&&(!b||x.f.fecha<=b));
   };crnRows.__fch=1;
  }
  if(inject()||n>80)clearInterval(iv);
 },150);

 function inject(){
  if(gid('crn_d1'))return true;
  const t=gid('crn_t');if(!t)return false;                 /* selector de tipos: insertamos a su derecha */
  const sp=document.createElement('span');
  sp.style.cssText='display:inline-flex;align-items:center;gap:4px;font-size:11px;color:#9fb3cc';
  sp.innerHTML=`<label style="opacity:.8">Desde</label><input type="date" id="crn_d1" style="width:140px" title="Mostrar actividades desde esta fecha">`
   +`<label style="opacity:.8">Hasta</label><input type="date" id="crn_d2" style="width:140px" title="Mostrar actividades hasta esta fecha">`
   +`<button id="crn_dx" title="Limpiar fechas" style="background:transparent;border:1px solid var(--bd,#2a3648);color:#9fb3cc;border-radius:6px;padding:2px 7px;cursor:pointer">✕</button>`;
  t.insertAdjacentElement('afterend',sp);
  const rc=()=>{try{if(typeof renderCrn==='function')renderCrn();}catch(e){}};
  gid('crn_d1').onchange=rc;gid('crn_d2').onchange=rc;
  gid('crn_dx').onclick=()=>{gid('crn_d1').value='';gid('crn_d2').value='';rc();};
  return true;
 }

 window.CRNFECHAS={desde:()=>val('crn_d1'),hasta:()=>val('crn_d2')};
})();
