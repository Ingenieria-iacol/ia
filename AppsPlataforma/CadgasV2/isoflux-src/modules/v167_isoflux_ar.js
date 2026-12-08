/* v167 · Botón «Isoflux AR» (NUEVO) en la Paleta del diseñador
   Abre la app de levantamiento isométrico con la cámara del celular (Android · ARCore):
   AppsPlataforma/CadgasV2/Isoflux_AR_Levantamiento_V1.html (misma carpeta que este modelador).
   El botón va a la izquierda de la banda de la paleta, con una insignia «NUEVO» que destella
   hasta que el usuario lo usa por primera vez (luego la insignia queda fija, sin destello). */
(function(){
 'use strict';
 if(typeof window==='undefined'||typeof document==='undefined')return;
 if(typeof RO!=='undefined'&&RO)return;
 const URL_AR='Isoflux_AR_Levantamiento_V1.html';
 const K='isoflux_ar_visto';
 const css=document.createElement('style');
 css.textContent=`
#pal43 .band button.ar167{display:inline-flex;align-items:center;gap:5px;height:calc(100% - 2px);min-height:15px;padding:0 8px 0 6px;margin-left:-6px;border-radius:999px;
 background:linear-gradient(90deg,#0e7490,#22d3ee);color:#04121f;font-weight:700;font-size:10.5px;letter-spacing:.2px;text-transform:none;border:1px solid #67e8f9;box-shadow:0 0 0 0 #22d3ee88;white-space:nowrap}
#pal43 .band button.ar167:hover{filter:brightness(1.12)}
#pal43 .band button.ar167 .nv{background:#fbbf24;color:#1f1300;border-radius:999px;padding:0 5px;font-size:8.5px;font-weight:800;letter-spacing:.5px;line-height:12px}
#pal43 .band button.ar167.pulse{animation:ar167p 1.8s ease-out infinite}
#pal43 .band button.ar167.pulse .nv{animation:ar167n 1.8s ease-in-out infinite}
@keyframes ar167p{0%{box-shadow:0 0 0 0 #22d3eeaa}70%{box-shadow:0 0 0 7px #22d3ee00}100%{box-shadow:0 0 0 0 #22d3ee00}}
@keyframes ar167n{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
@media (max-width:640px){#pal43 .band button.ar167 .tx{display:none}}`;
 document.head.appendChild(css);
 function poner(){
  const P=document.getElementById('pal43');const band=P&&P.querySelector('.band');
  if(!band)return false;if(band.querySelector('.ar167'))return true;
  let visto=false;try{visto=localStorage.getItem(K)==='1';}catch(e){}
  const b=document.createElement('button');b.type='button';b.className='ar167'+(visto?'':' pulse');
  b.title='NUEVO · Isoflux AR: dibuja el isométrico caminando con la cámara del celular (Android). Entrega PDF y video del recorrido.';
  b.innerHTML='<span>📱</span><span class="tx">Isoflux AR</span><span class="nv">NUEVO</span>';
  const parar=e=>{e.stopPropagation();};
  b.addEventListener('pointerdown',parar);b.addEventListener('mouseenter',parar);
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();
   try{localStorage.setItem(K,'1');}catch(_){}b.classList.remove('pulse');
   const w=window.open(URL_AR,'_blank','noopener');if(!w)location.href=URL_AR;});
  band.insertBefore(b,band.firstChild);
  return true;
 }
 if(!poner()){let n=0;const t=setInterval(()=>{if(poner()||++n>80)clearInterval(t);},250);}
})();
