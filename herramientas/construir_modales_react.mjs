// Compila el JSX de los modales React a JS plano (sin Babel en el navegador).
// Uso:  node herramientas/construir_modales_react.mjs            (compila los modales)
//       node herramientas/construir_modales_react.mjs --vendor   (reconstruye vendor/react-vendor.js)
// Requiere esbuild y react/react-dom instalados (NODE_PATH=<carpeta node_modules>).
// Flujo: editar "Modales Plataforma/fuentes/<modal>.jsx" y volver a ejecutar este script;
// el resultado se inserta en el HTML entre <!-- JSX:INICIO --> y <!-- JSX:FIN -->.
import fs from 'fs'; import path from 'path'; import {createRequire} from 'module';
const require=createRequire(process.env.NODE_PATH?path.join(process.env.NODE_PATH,'x.js'):import.meta.url);
const esbuild=require('esbuild');
const D=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..','Modales Plataforma');
const MODALES=['interfazDeOpcionInicio','ModalDeCursosPerfilAcademico_V1','modal_extensiones_interfazdeopciondeiniciov1'];
if(process.argv.includes('--vendor')){
  esbuild.buildSync({stdin:{contents:"import * as React from 'react';import * as ReactDOM from 'react-dom/client';window.React=React;window.ReactDOM=ReactDOM;",resolveDir:process.env.NODE_PATH||process.cwd()},bundle:true,minify:true,format:'iife',define:{'process.env.NODE_ENV':'"production"'},outfile:path.join(D,'vendor','react-vendor.js'),legalComments:'none'});
  console.log('vendor/react-vendor.js listo');
}else for(const m of MODALES){
  const jsx=fs.readFileSync(path.join(D,'fuentes',m+'.jsx'),'utf8');
  const js=esbuild.transformSync(jsx,{loader:'jsx',target:'es2018'}).code;
  const f=path.join(D,m+'.html');let h=fs.readFileSync(f,'utf8');
  const re=/<!-- JSX:INICIO -->[\s\S]*?<!-- JSX:FIN -->/;
  if(!re.test(h))throw new Error('Faltan marcadores en '+m);
  h=h.replace(re,()=>'<!-- JSX:INICIO -->\n<script>\n'+js.replace(/<\/script/gi,'<\\/script')+'</script>\n<!-- JSX:FIN -->');
  fs.writeFileSync(f,h);console.log('compilado',m);
}
