/* v166 · Cuenta Pioneer's (Google Drive del integrante)
   El SGC se separa del modelador: con la cuenta Pioneer's (Google Workspace del Hub) Isoflux guarda
   proyectos, planos y versiones, cronograma, librería de normas y precios en el Drive DE ESA CUENTA,
   en la carpeta «Pioneer's · SGC». La conexión la hace el proyecto de Apps Script «Pioneer's Drive»,
   que se ejecuta con la cuenta de quien inicia sesión; Isoflux le habla a través de su página puente
   (marco oculto o ventana emergente) con postMessage. Sin la cuenta, todo sigue funcionando como antes
   (sin conexión o con el portal). Licencia, plan y billetera siguen validándose con el portal.
   Se entra desde: Psinapsis (👤), Archivo ▸ Proyecto del SGC, o al guardar/abrir planos del SGC. */
(function(){
 'use strict';
 if(typeof window==='undefined'||typeof document==='undefined')return;
 if(typeof RO!=='undefined'&&RO)return;
 /* URL /exec del proyecto «Pioneer's Drive» (Ejecutar como: usuario que accede). */
 const PD_URL_DEF='https://script.google.com/macros/s/AKfycbxqSSgbKcXGn46VwfjAH0I7gVlbM4zOnAxpwPruV3EtmQtlZjUZO77LXjsjE9HHJ4Hj/exec';
 const url=()=>{try{return localStorage.getItem('pd_url')||PD_URL_DEF;}catch(e){return PD_URL_DEF;}};
 const g=id=>document.getElementById(id),esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const toast=m=>{try{bgToast(m);}catch(e){}};
 const RK='pd_recordar',OK_ORIG=/^https:\/\/[a-z0-9-]+\.googleusercontent\.com$/;
 let U=null,CARP=null,REG=null,CH=null,VP=null,VI=null,seq=0,conectando=null;
 const PEND=new Map();
 const activo=()=>!!(U&&CH&&CH.win&&!(CH.tipo==='popup'&&VP&&VP.ref&&VP.ref.closed));
 const avisar=()=>{try{window.dispatchEvent(new CustomEvent('pd-cambio',{detail:{activo:activo(),usuario:U}}));}catch(e){}pintaPs();};
 /* ---------- ¿de qué ventana viene el mensaje? (solo de la ventana o el marco que abrió Isoflux) ---------- */
 function deQuien(src){
  try{if(VP&&VP.ref&&src&&src.top===VP.ref)return VP;}catch(e){}
  try{if(VI&&VI.ref&&VI.ref.contentWindow){let w=src;for(let i=0;i<8&&w;i++){if(w===VI.ref.contentWindow)return VI;if(w===w.parent)break;w=w.parent;}}}catch(e){}
  return null;}
 window.addEventListener('message',ev=>{
  const m=ev.data;if(!m||typeof m!=='object'||!/^pd-/.test(String(m.t||'')))return;
  if(!OK_ORIG.test(ev.origin))return;
  const via=deQuien(ev.source);if(!via)return;
  if(m.t==='pd-listo'){if(via.win)return;via.win=ev.source;via.origin=ev.origin;try{ev.source.postMessage({t:'pd-hola'},ev.origin);}catch(e){}return;}
  if(ev.source!==via.win)return;
  if(m.t==='pd-hola-r'){if(via.hola)via.hola(m.r||{error:'Respuesta vacía.'});return;}
  if(m.t==='pd-res'){const p=PEND.get(m.id);if(p){PEND.delete(m.id);clearTimeout(p.to);p.ok(m.r);}}
 });
 /* ---------- conexión ---------- */
 function fijar(via,r){U=r.usuario;CARP=r.carpeta||null;REG=r.registro||null;CH={tipo:via.tipo,win:via.win,origin:via.origin};try{localStorage.setItem(RK,'1');}catch(e){}avisar();}
 function marcoOculto(ms){
  return new Promise(res=>{
   if(!url())return res(null);
   try{if(VI&&VI.ref)VI.ref.remove();}catch(e){}
   const f=document.createElement('iframe');f.src=url()+'?modo=iframe';f.title="Cuenta Pioneer's";f.setAttribute('aria-hidden','true');
   f.style.cssText='position:fixed;width:1px;height:1px;left:-10px;top:-10px;border:0;opacity:0;pointer-events:none';
   const v={tipo:'iframe',ref:f,win:null,origin:null};VI=v;
   const to=setTimeout(()=>{v.hola=null;try{f.remove();}catch(e){}if(VI===v)VI=null;res(null);},ms||12000);
   v.hola=r=>{clearTimeout(to);v.hola=null;if(r&&!r.error)res({v,r});else{try{f.remove();}catch(e){}if(VI===v)VI=null;res(null);}};
   document.body.appendChild(f);});
 }
 async function silencioso(){
  let rec=false;try{rec=localStorage.getItem(RK)==='1';}catch(e){}
  if(!rec||!url()||activo())return activo();
  const x=await marcoOculto(25000);if(x){fijar(x.v,x.r);return true;}return false;
 }
 function conectar(){
  if(activo())return Promise.resolve(true);
  if(conectando)return conectando;
  if(!url()){alert("La conexión con las cuentas Pioneer's aún no está publicada en este Isoflux.");return Promise.resolve(false);}
  conectando=new Promise(res=>{
   const w=window.open(url()+'?modo=popup','pd_pioneers','width=520,height=660');
   if(!w){alert('El navegador bloqueó la ventana de inicio de sesión de Google. Permite las ventanas emergentes para este sitio y vuelve a intentarlo.');return res(false);}
   const v={tipo:'popup',ref:w,win:null,origin:null};VP=v;estado('Esperando el inicio de sesión de Google en la ventana emergente…');
   const vig=setInterval(()=>{if(w.closed&&!v.win){clearInterval(vig);clearTimeout(ayuda);estado('Se cerró la ventana sin iniciar sesión.');res(false);}},700);
   /* Limitación de Google: con varias cuentas de Google abiertas en el navegador, la aplicación de Apps Script
      (ejecutada como el usuario) responde «No se pudo abrir el archivo en este momento». */
   const ayuda=setTimeout(()=>{if(v.win)return;const e=g('pdst');if(e)e.innerHTML=`<b>¿La ventana dice «No se pudo abrir el archivo en este momento»?</b><br>Pasa cuando hay <b>varias cuentas de Google abiertas</b> en el navegador (limitación de Google). Soluciones:<br>• Abre Isoflux en una <b>ventana de incógnito</b> o en un <b>perfil de Chrome</b> que tenga solo tu cuenta Pioneer's, o<br>• Cierra sesión en las otras cuentas de Google y vuelve a pulsar «Ingresar con Google».`;},14000);
   v.hola=async r=>{clearInterval(vig);clearTimeout(ayuda);v.hola=null;
    if(!r||r.error){estado('⚠️ '+((r&&r.error)||'No se pudo conectar.'));return res(false);}
    fijar(v,r);estado('Conectado. Probando la conexión directa…');
    /* Si el navegador permite la conexión directa (marco oculto), la ventana emergente se cierra sola. */
    const x=await marcoOculto(20000);
    if(x){CH={tipo:'iframe',win:x.v.win,origin:x.v.origin};try{v.win.postMessage({t:'pd-cerrar'},v.origin);}catch(e){}try{w.close();}catch(e){}}
    avisar();res(true);};
  }).finally(()=>{conectando=null;});
  return conectando;
 }
 function salir(){U=null;CARP=null;REG=null;CH=null;
  try{if(VI&&VI.ref)VI.ref.remove();}catch(e){}VI=null;
  try{if(VP&&VP.win)VP.win.postMessage({t:'pd-cerrar'},VP.origin);}catch(e){}try{if(VP&&VP.ref)VP.ref.close();}catch(e){}VP=null;
  try{localStorage.removeItem(RK);}catch(e){}
  PEND.forEach(p=>{clearTimeout(p.to);p.ok({error:'Se cerró la sesión de la cuenta Pioneer\'s.',auth:1});});PEND.clear();avisar();}
 function llamar(o){
  if(!activo()){const e=new Error("Ingresa con tu cuenta Pioneer's (Google) para continuar.");e.auth=true;return Promise.reject(e);}
  const id=++seq;
  return new Promise(res=>{
   const to=setTimeout(()=>{PEND.delete(id);res({error:'El Drive no respondió a tiempo. Revisa tu conexión e intenta de nuevo.'});},6*60e3);
   PEND.set(id,{ok:res,to});
   try{CH.win.postMessage({t:'pd-req',id,o},CH.origin);}catch(e){PEND.delete(id);clearTimeout(to);res({error:'Se perdió la conexión con la cuenta Pioneer\'s.',auth:1});}});
 }
 async function api(o){
  const r=await llamar(o);
  if(r&&r.error){const e=new Error(r.error);if(r.auth)e.auth=true;if(r.auth){U=null;CH=null;avisar();}throw e;}
  return r;}
 /* Espera a que termine la reconexión silenciosa (al cargar la página). */
 let arranque=null;
 function esperar(ms){return Promise.race([arranque||Promise.resolve(activo()),new Promise(r=>setTimeout(()=>r(activo()),ms||27000))]);}

 /* ---------- ventana de la cuenta ---------- */
 const css=document.createElement('style');css.textContent=`
 #pdov{position:fixed;inset:0;z-index:100002;background:#000a;display:none;align-items:center;justify-content:center}
 #pdov.on{display:flex}
 #pdov .bx{width:min(470px,94vw);background:#0c121c;border:1px solid #2f6fcf;border-radius:16px;box-shadow:0 18px 60px #000c;color:#e6edf7;font-size:13.5px;overflow:hidden}
 #pdov header{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(135deg,#101a2b,#0b1220);border-bottom:1px solid #1d2a3d}
 #pdov header b{flex:1;font-size:15px}
 #pdov .cn{padding:14px 16px;line-height:1.55}
 #pdov p{margin:6px 0;color:#b9c6d8}
 #pdov .ac{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
 #pdov button{padding:8px 12px;border-radius:9px;border:1px solid #2f4f7f;background:#14243a;color:#e6edf7;cursor:pointer;font-size:13px}
 #pdov button.pr{background:#1d5fd8;border-color:#2f86e8;color:#fff;font-weight:600}
 #pdov .us{display:flex;gap:10px;align-items:center;background:#101a2b;border:1px solid #1d2a3d;border-radius:12px;padding:10px 12px;margin:4px 0 8px}
 #pdov .av{width:36px;height:36px;border-radius:50%;background:#1d5fd8;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px;flex:none}
 #pdov .st{font-size:12.5px;color:#9fc4e8;min-height:18px;margin-top:8px}
 #pdov .nt{font-size:12px;color:#8193ab}
 #ps79pd.on{background:#1f4c80;border-color:#2f86e8}
 /* con el candado de licencia activo, la ventana de ingreso del SGC debe quedar por encima de él */
 body.lic112 #sgcov{z-index:100001}`;
 document.head.appendChild(css);
 const ov=document.createElement('div');ov.id='pdov';
 ov.innerHTML=`<div class="bx" role="dialog" aria-label="Cuenta Pioneer's"><header><span style="font-size:20px">👤</span><b>Cuenta Pioneer's</b><button id="pdx" title="Cerrar">✕</button></header><div class="cn" id="pdc"></div></div>`;
 document.body.appendChild(ov);
 const cerrar=()=>ov.classList.remove('on');
 g('pdx').onclick=cerrar;ov.addEventListener('mousedown',e=>{if(e.target===ov)cerrar();});
 function estado(t){const e=g('pdst');if(e)e.textContent=t||'';}
 function pinta(){
  const c=g('pdc');if(!c)return;
  if(!url()){c.innerHTML=`<p>La conexión con las cuentas Pioneer's aún no está publicada en este Isoflux. Mientras tanto todo funciona como antes (sin conexión o con el portal).</p><div class="ac"><button id="pdok" class="pr">Entendido</button></div>`;g('pdok').onclick=cerrar;return;}
  if(!activo()){
   c.innerHTML=`<p>Ingresa con tu <b>cuenta Pioneer's</b> (la cuenta de Google del Hub de Ingeniería). Tus proyectos, planos, versiones y documentos del SGC se guardan en <b>tu propio Google Drive</b>, en la carpeta <b>«Pioneer's · SGC»</b>.</p>
    <p class="nt">La primera vez Google te pide elegir la cuenta y autorizar el acceso a tu Drive. Psinapsis y el dibujo funcionan igual sin cuenta.</p>
    <div class="ac"><button id="pdgo" class="pr">🔐 Ingresar con Google</button><button id="pdno">Continuar sin cuenta</button></div><div class="st" id="pdst"></div>`;
   g('pdgo').onclick=async()=>{const b=g('pdgo');b.disabled=true;const ok=await conectar();b.disabled=false;if(ok){pinta();toast("👤 Cuenta Pioneer's conectada: "+U.email);const f=cuandoEntre;cuandoEntre=null;if(f){cerrar();try{f();}catch(e){}}}};
   g('pdno').onclick=cerrar;return;}
  const ini=String(U.nombre||U.email||'?').trim().charAt(0).toUpperCase();
  c.innerHTML=`<div class="us"><div class="av">${esc(ini)}</div><div style="flex:1;min-width:0"><b>${esc(U.nombre||'')}</b><div class="nt" style="overflow:hidden;text-overflow:ellipsis">${esc(U.email)}</div></div><span class="nt">${CH.tipo==='iframe'?'🟢 conexión directa':'🟢 por ventana emergente'}</span></div>
   <p>Los proyectos y planos del SGC se guardan en tu Drive, en <b>${esc(CARP&&CARP.nombre||"Pioneer's · SGC")}</b>.</p>
   <div class="ac"><button id="pdpj" class="pr">☁️ Mis proyectos y planos</button><button id="pdcp">📂 Abrir mi carpeta</button><button id="pdrg">📊 Registro</button><button id="pdpl">📋 Copiar plantillas del SGC</button><button id="pdout">Cerrar sesión</button></div>
   <div class="st" id="pdst"></div>
   ${CH.tipo==='popup'?'<p class="nt">Este navegador no permite la conexión directa: mantén abierta (o minimizada) la ventana «Cuenta Pioneer\'s» mientras trabajas.</p>':''}`;
  g('pdpj').onclick=()=>{cerrar();try{V19sgc.vista('proyectos');}catch(e){}};
  g('pdcp').onclick=()=>{if(CARP&&CARP.url)window.open(CARP.url,'_blank','noopener');};
  g('pdrg').onclick=()=>{if(REG&&REG.url)window.open(REG.url,'_blank','noopener');};
  g('pdout').onclick=()=>{salir();pinta();toast("Sesión de la cuenta Pioneer's cerrada. El dibujo sigue en pantalla.");};
  g('pdpl').onclick=async()=>{const b=g('pdpl');b.disabled=true;estado('Copiando las plantillas del SGC a tu carpeta… (puede tardar unos minutos)');
   try{const r=await api({a:'pdPlantillas'});estado(`✔ ${r.copiados} plantilla(s) copiada(s)${r.existentes?` · ${r.existentes} ya estaban`:''}${r.pendientes?' · faltan algunas: vuelve a pulsar para continuar':''}.`);if(r.url)window.open(r.url,'_blank','noopener');}
   catch(e){estado('⚠️ '+e.message);}b.disabled=false;};
 }
 let cuandoEntre=null;
 function modal(f){cuandoEntre=typeof f==='function'?f:null;pinta();ov.classList.add('on');}

 /* ---------- Psinapsis: botón 👤 y, la primera vez de la sesión, invitación a ingresar ---------- */
 function pintaPs(){const b=g('ps79pd');if(!b)return;b.classList.toggle('on',activo());b.title=activo()?"Cuenta Pioneer's: "+U.email:"Cuenta Pioneer's · ingresar con Google";}
 function injectPs(){
  if(g('ps79pd'))return true;const v=g('ps79v');if(!v||!v.parentNode)return false;
  const b=document.createElement('button');b.id='ps79pd';b.textContent='👤';b.style.cssText='padding:3px 8px;font-size:12px';
  b.onclick=e=>{e.preventDefault();e.stopPropagation();modal();};
  v.parentNode.insertBefore(b,v);pintaPs();return true;}
 document.addEventListener('click',e=>{
  const t=e.target&&e.target.closest&&e.target.closest('#ps79 .brain,#bps79');if(!t)return;
  let ya=false;try{ya=sessionStorage.getItem('pd_invitado')==='1';}catch(x){}
  if(ya||activo()||!url())return;
  try{sessionStorage.setItem('pd_invitado','1');}catch(x){}
  setTimeout(()=>modal(),60);},true);
 /* ---------- Archivo ▸ Proyecto del SGC ---------- */
 function injectArchivo(){
  if(g('bsg_pd'))return true;const ref=g('bsg_vs');if(!ref||!ref.parentNode)return false;
  const b=document.createElement('button');b.id='bsg_pd';b.textContent="👤 Cuenta Pioneer's (Google Drive)";b.title="Ingresa con tu cuenta Pioneer's: los proyectos y planos se guardan en tu Google Drive";
  b.onclick=()=>{try{if(window.closeAc)closeAc();}catch(e){}modal();};
  ref.parentNode.appendChild(b);return true;}
 let n=0;const iv=setInterval(()=>{n++;const a=injectPs(),b=injectArchivo();if((a&&b)||n>150)clearInterval(iv);},200);

 window.PIOD={
  activo,api,conectar,salir,modal,esperar,configurado:()=>!!url(),
  ses:()=>activo()?{t:'drive',drive:true,email:U.email,nombre:U.nombre,rol:'usuario'}:null,
  usuario:()=>U,carpeta:()=>CARP,registro:()=>REG
 };
 arranque=silencioso().catch(()=>false).then(v=>{if(v)toast("👤 Cuenta Pioneer's conectada: "+U.email);return v;});
})();
