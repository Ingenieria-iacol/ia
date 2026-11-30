/* v160 · Tarjeta al señalar (hover): imagen + datos + resultados del elemento bajo el cursor.
   Muestra, al pasar el puntero sobre una tubería o componente, una tarjeta flotante con:
   - su foto de terreno (si tiene) o su ícono,
   - etiqueta, tipo, diámetro y material,
   - y los resultados hidráulicos (presión, caudal, velocidad, caída) cuando hay cálculo.
   Funciona aunque las etiquetas estén desactivadas. No toca el cálculo ni el dibujo. */
(function(){
 'use strict';
 if(typeof window==='undefined'||typeof document==='undefined')return;
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const gid=id=>document.getElementById(id);

 /* preferencia (se puede desactivar); por defecto activa */
 let ON;try{ON=localStorage.getItem('isoflux_hcard')!=='0';}catch(e){ON=true;}

 const card=document.createElement('div');card.id='hcard160';document.body.appendChild(card);
 const css=document.createElement('style');css.textContent=`
 #hcard160{position:fixed;z-index:9000;pointer-events:none;max-width:280px;display:none;
  background:rgba(12,18,28,.97);border:1px solid #2a3b57;border-radius:12px;box-shadow:0 12px 34px rgba(0,0,0,.5);
  padding:9px 11px;color:#e6eefa;font-family:Inter,system-ui,Arial;font-size:12px;line-height:1.35}
 #hcard160 .hc-top{display:flex;gap:10px;align-items:center}
 #hcard160 .hc-im{flex:0 0 auto;width:62px;height:48px;border-radius:8px;overflow:hidden;border:1px solid #223;
  background:linear-gradient(160deg,#16202e,#0e1726);display:flex;align-items:center;justify-content:center}
 #hcard160 .hc-im img{width:100%;height:100%;object-fit:cover;display:block}
 #hcard160 .hc-im svg{width:46px;height:46px;display:block}
 #hcard160 .hc-ti b{display:block;font-size:13px;color:#eef5ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px}
 #hcard160 .hc-ti span{display:block;font-size:11px;opacity:.72;margin-top:1px}
 #hcard160 .hc-hyd{margin-top:7px;padding-top:6px;border-top:1px solid #223;font-size:11.5px;color:#bfe0ff}
 #hcard160 .hc-st{margin-top:4px;font-size:11px;font-weight:700}`;
 document.head.appendChild(css);

 function datos(h){
  const k=h.k,id=h.id;const o=k=='n'?N(id):(typeof Pi=='function'?Pi(id):null);if(!o)return null;
  /* imagen: foto de terreno o ícono */
  const FT=window.FOTOS||{},fl=((o.fotos)||[]).filter(x=>FT[x]);
  let im='';
  if(o.img&&/^(https?:\/\/|data:image\/)/i.test(o.img))im=`<img src="${esc(o.img)}" referrerpolicy="no-referrer" alt="">`;
  else if(fl.length)im=`<img src="${esc(FT[fl[0]].d)}" alt="">`;
  else{try{if(window.ELEMICO&&ELEMICO.svgFor)im=ELEMICO.svgFor(o,k);}catch(e){}}
  /* título */
  let nm;try{nm=k=='p'?(window.ELEMICO&&ELEMICO.nombre?ELEMICO.nombre(o,'p'):'Tubería'):((window.TY&&TY[o.type])||o.type);}catch(e){nm=k=='p'?'Tubería':o.type;}
  const tag=o.tag||o.id,spec=`Ø ${o.dia}"`+(o.mat?' · '+esc(o.mat):'');
  /* hidráulica */
  const U=window.UF,R=(typeof calcR!=='undefined')?calcR:null;let hyd='',st='',stc='';
  try{
   if(R&&!R.err){
    if(k=='p'){const r=R.byP&&R.byP[id];if(r&&r.st!='nf'){hyd=`Q ${U?U.Q(r.Q):fx(r.Q,2)+' m³/h'} · v ${U?U.V(r.v):fx(r.v,2)+' m/s'} · ΔP ${fx(r.dp,2)} mbar`;
     st=r.est||'';stc=r.st=='ok'?'#39d07f':r.st=='nf'?'#8a97a8':'#ffcf4a';}}
    else{const q=R.pn&&R.pn[id];if(q){let vi=0;(typeof ADJ=='function'?ADJ(id):[]).forEach(p=>{const r=R.byP&&R.byP[p.id];if(r&&r.v>vi)vi=r.v;});
     hyd=`P ${U?U.P(q.P):fx(q.P,1)+' mbar'}`+(q.Q>0?` · Q ${U?U.Q(q.Q):fx(q.Q,2)+' m³/h'}`:'')+(vi?` · v ${fx(vi,2)} m/s`:'');}}
   }
  }catch(e){}
  return `<div class="hc-top"><div class="hc-im">${im}</div><div class="hc-ti"><b>${esc(tag)}</b><span>${esc(nm)} · ${spec}</span></div></div>`
   +(hyd?`<div class="hc-hyd">${esc(hyd)}</div>`:'')
   +(st?`<div class="hc-st" style="color:${stc}">${esc(st)}</div>`:'');
 }

 function hide(){card.style.display='none';}
 function show(h,x,y){
  const html=datos(h);if(!html){hide();return;}
  card.innerHTML=html;card.style.display='block';
  const w=card.offsetWidth,hh=card.offsetHeight,pad=14;
  let L=x+16,T=y+18;
  if(L+w+pad>innerWidth)L=x-w-16;if(L<pad)L=pad;
  if(T+hh+pad>innerHeight)T=y-hh-18;if(T<pad)T=pad;
  card.style.left=L+'px';card.style.top=T+'px';
 }

 const cv=gid('cv');if(!cv)return;
 cv.addEventListener('pointermove',e=>{
  try{
   if(!ON){hide();return;}
   if((typeof rot!=='undefined'&&rot)||(typeof pan!=='undefined'&&pan)||(typeof tourOn!=='undefined'&&tourOn)){hide();return;}
   const h=(typeof hov!=='undefined')?hov:null;   /* hov lo actualiza hv() del núcleo, que corre antes */
   if(h&&h.k&&h.id!=null)show(h,e.clientX,e.clientY);else hide();
  }catch(err){hide();}
 });
 cv.addEventListener('pointerleave',hide);
 cv.addEventListener('pointerdown',hide);

 /* interruptor en Vista ▾, junto a «Foco» */
 function injToggle(){
  if(gid('hcard160chk'))return true;
  const foc=gid('foc');if(!foc)return false;
  const host=(foc.closest&&foc.closest('span'))||foc.parentElement;if(!host||!host.parentNode)return false;
  const sp=document.createElement('span');sp.style.cssText='display:flex;align-items:center;width:100%;margin-top:4px';
  sp.innerHTML=`<label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:12px" title="Muestra una tarjeta con la imagen y los datos del elemento al pasar el cursor"><input type="checkbox" id="hcard160chk"> Tarjeta al señalar</label>`;
  host.after(sp);
  const c=gid('hcard160chk');c.checked=ON;c.onchange=()=>{ON=c.checked;try{localStorage.setItem('isoflux_hcard',ON?'1':'0');}catch(e){}if(!ON)hide();};
  return true;
 }
 let tn=0;const tiv=setInterval(()=>{tn++;try{if(injToggle()||tn>60)clearInterval(tiv);}catch(e){if(tn>60)clearInterval(tiv);}},200);

 window.HCARD160={set:v=>{ON=!!v;try{localStorage.setItem('isoflux_hcard',ON?'1':'0');}catch(e){}const c=gid('hcard160chk');if(c)c.checked=ON;if(!ON)hide();},on:()=>ON};
})();
