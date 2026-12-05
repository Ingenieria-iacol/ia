/**
 * ============================================================================
 *  Pioneer's Drive — Cuenta Pioneer's de Isoflux (Hub de Ingeniería Pioneer's)
 *  Industrias I.A. Col · ENTALPIA LABS · V1.0 (2026-12-05)
 * ============================================================================
 *
 *  QUÉ HACE
 *  - Isoflux guarda los planos, proyectos, cronogramas, librería de normas y precios
 *    en el Google Drive DE LA CUENTA QUE INICIA SESIÓN (cuenta Pioneer's del integrante),
 *    dentro de la carpeta «Pioneer's · SGC». Nada pasa por el servidor del portal.
 *  - Este proyecto se ejecuta COMO EL USUARIO QUE ACCEDE: cada integrante solo ve y
 *    escribe en su propio Drive. Isoflux se comunica con él a través de la página
 *    puente (Puente.html), en una ventana emergente o un marco oculto.
 *  - Las acciones tienen los mismos nombres y respuestas que las del portal
 *    (Isoflux_Planos.gs), por eso Isoflux funciona igual con uno u otro.
 *
 *  CÓMO SE PUBLICA (una sola vez)
 *  1) Implementar ▸ Nueva implementación ▸ Aplicación web.
 *     Ejecutar como: «Usuario que accede a la aplicación web».
 *     Quién tiene acceso: «Cualquier usuario con cuenta de Google»
 *     (cuando exista el dominio Workspace: «Cualquier usuario de <dominio>»).
 *  2) Copiar la URL /exec en Isoflux (constante PD_URL_DEF del módulo v166).
 *     Implementación de producción (5 dic 2026): …jsjE9HHJ4Hj — editarla siempre, nunca crear otra.
 *  3) Para cambios posteriores: Gestionar implementaciones ▸ ✏️ Editar ▸ Nueva versión.
 *
 *  PROPIEDADES DEL SCRIPT (opcionales)
 *  - DOMINIO            : p. ej. hubpioneers.co → solo cuentas de ese dominio (y todas ellas
 *                         quedan con licencia de Isoflux).
 *  - AUTORIZADOS        : correos separados por comas con licencia de Isoflux mientras no exista
 *                         el dominio Workspace (por defecto, solo la cuenta administradora).
 *  - ORIGENES           : lista separada por comas de sitios que pueden usar el puente.
 *  - ANTHROPIC_API_KEY  : activa la cotización Web de precios (Despiece ▸ 💲 Precios Web).
 *  - ANTHROPIC_MODEL    : modelo (por defecto claude-sonnet-5-5).
 *  - PRECIOS_MES        : consultas de precios por usuario y mes (por defecto 40).
 *  - PLANTILLAS_ID      : carpeta de Drive con las plantillas del SGC que cada cuenta
 *                         puede copiar a su carpeta (compartida «cualquiera con el enlace»).
 * ============================================================================
 */
const PD_VER = '1.0';
const PD = {
  RAIZ: "Pioneer's · SGC",
  LIBRO: 'Registro SGC · Isoflux',
  MAX_BYTES: 45 * 1024 * 1024,
  MINI_MAX: 48000,
  PLANTILLAS_ID: '1jqlo0TPKzeF5NsXIoCXMNzsmEcv9xYZW'
};
const PD_H = {
  Proyectos: ['id', 'titulo', 'cliente', 'ubicacion', 'tipo', 'descripcion', 'estado', 'avance', 'inicio', 'fin', 'carpeta', 'creado', 'actualizado', 'clave'],
  Planos: ['planoId', 'proyectoId', 'nombre', 'version', 'fileId', 'bytes', 'nodos', 'tuberias', 'fondos', 'sha256', 'autor', 'email', 'creado', 'actualizado', 'actualizadoPor',
    'estado', 'miniatura', 'nota', 'vigente', 'vigentePor', 'vigenteFecha', 'vigenteFijada', 'borradorId', 'borradorRev', 'borradorFecha', 'borradorPor'],
  PlanosVersiones: ['planoId', 'version', 'fileId', 'bytes', 'sha256', 'autor', 'email', 'fecha', 'nota'],
  PlanTrabajo: ['proyectoId', 'planoId', 'version', 'orden', 'id', 'fase', 'actividad', 'dias', 'predecesora', 'inicio', 'fin', 'responsable', 'avance', 'autor', 'fecha'],
  NormasLib: ['id', 'nombre', 'codigo', 'entidad', 'version', 'descripcion', 'n', 'criterios', 'autor', 'email', 'fecha', 'actualizado', 'eliminado', 'fluido', 'escenarios'],
  PreciosHist: ['id', 'clave', 'categoria', 'descripcion', 'especificacion', 'unidad', 'valor', 'fuente', 'fecha', 'proyectoId', 'planoId', 'proyecto', 'usuario'],
  Bitacora: ['fecha', 'email', 'accion', 'detalle']
};

// ============================================================================
//  PUENTE (página que Isoflux abre en ventana emergente o marco oculto)
// ============================================================================
function doGet(e) {
  const t = HtmlService.createTemplateFromFile('Puente');
  t.origenes = JSON.stringify(pdOrigenes_());
  t.modo = String((e && e.parameter && e.parameter.modo) || 'popup').replace(/[^a-z]/g, '');
  return t.evaluate()
    .setTitle("Cuenta Pioneer's · Isoflux")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function pdOrigenes_() {
  const p = PropertiesService.getScriptProperties().getProperty('ORIGENES');
  if (p) return p.split(',').map(s => s.trim()).filter(String);
  return ['https://desarrollosdeia.org', 'https://www.desarrollosdeia.org', 'https://ingenieria-iacol.github.io', 'http://localhost', 'http://127.0.0.1'];
}

/** Punto de entrada único (google.script.run.pdApi). Nunca lanza: devuelve {error}. */
function pdApi(b) {
  try { return pdRun_(b || {}); }
  catch (e) { return { error: String(e && e.message || e) }; }
}
/** Saludo del puente: quién es, su carpeta y su registro (crea todo la primera vez). */
function pdHola() {
  try {
    const u = pdU_(), r = pdRaiz_(), L = pdLibro_();
    u.licencia = pdLicencia_(u.email);
    return { ok: 1, version: PD_VER, usuario: u, carpeta: { id: r.getId(), url: r.getUrl(), nombre: r.getName() }, registro: { id: L.getId(), url: L.getUrl() } };
  } catch (e) { return { error: String(e && e.message || e) }; }
}

// ============================================================================
//  USUARIO, CARPETAS Y REGISTRO
// ============================================================================
function pdU_() {
  const email = String(Session.getActiveUser().getEmail() || Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (!email) throw new Error('Google no entregó el correo de la cuenta. Cierra la ventana e ingresa de nuevo.');
  const dom = String(PropertiesService.getScriptProperties().getProperty('DOMINIO') || '').trim().toLowerCase();
  if (dom && email.split('@')[1] !== dom) throw new Error("Esta cuenta (" + email + ") no es una cuenta Pioneer's del dominio " + dom + '.');
  const nombre = PropertiesService.getUserProperties().getProperty('PD_NOMBRE') || email.split('@')[0];
  return { email: email, nombre: nombre, rol: 'usuario' };
}
/** Licencia de Isoflux para la cuenta: dominio Workspace configurado o lista de correos autorizados. */
function pdLicencia_(email) {
  const P = PropertiesService.getScriptProperties(), e = String(email || '').toLowerCase();
  const dom = String(P.getProperty('DOMINIO') || '').trim().toLowerCase();
  if (dom && e.split('@')[1] === dom) return true;
  const lista = String(P.getProperty('AUTORIZADOS') || 'ingenieriaiacol@gmail.com').toLowerCase().split(/[,;\s]+/).filter(String);
  return lista.indexOf(e) >= 0;
}
const pdLimpio_ = s => String(s || '').replace(/[\\/:*?"<>|]/g, '_').trim();
function pdRaiz_() {
  if (pdRaiz_.c) return pdRaiz_.c;
  const UP = PropertiesService.getUserProperties();
  let f = null;
  const id = UP.getProperty('PD_RAIZ');
  if (id) { try { f = DriveApp.getFolderById(id); if (f.isTrashed()) f = null; } catch (e) { f = null; } }
  if (!f) {
    const it = DriveApp.getRootFolder().getFoldersByName(PD.RAIZ);
    f = it.hasNext() ? it.next() : DriveApp.getRootFolder().createFolder(PD.RAIZ);
    f.setDescription("Carpeta del Sistema de Gestión de Calidad de la cuenta Pioneer's · la administra Isoflux (ENTALPIA LABS).");
    UP.setProperty('PD_RAIZ', f.getId());
  }
  return (pdRaiz_.c = f);
}
function pdSub_(padre, nombre) {
  const it = padre.getFoldersByName(nombre);
  return it.hasNext() ? it.next() : padre.createFolder(nombre);
}
function pdLibro_() {
  if (pdLibro_.c) return pdLibro_.c;
  const UP = PropertiesService.getUserProperties();
  let ss = null;
  const id = UP.getProperty('PD_LIBRO');
  if (id) { try { const f = DriveApp.getFileById(id); if (!f.isTrashed()) ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; } }
  if (!ss) {
    const raiz = pdRaiz_(), it = raiz.getFilesByName(PD.LIBRO);
    if (it.hasNext()) ss = SpreadsheetApp.openById(it.next().getId());
    else {
      ss = SpreadsheetApp.create(PD.LIBRO);
      DriveApp.getFileById(ss.getId()).moveTo(raiz);
    }
    UP.setProperty('PD_LIBRO', ss.getId());
  }
  return (pdLibro_.c = ss);
}
const PD_SH = {}, PD_RD = {};
function pdHoja_(n) {
  if (PD_SH[n]) return PD_SH[n];
  const ss = pdLibro_(), H = PD_H[n];
  let sh = ss.getSheetByName(n);
  if (!sh) {
    sh = ss.insertSheet(n);
    sh.getRange(1, 1, 1, H.length).setValues([H]).setFontWeight('bold');
    sh.setFrozenRows(1);
    const h1 = ss.getSheetByName('Hoja 1') || ss.getSheetByName('Sheet1');
    if (h1 && ss.getSheets().length > 1 && h1.getLastRow() === 0) ss.deleteSheet(h1);
  } else {
    const cab = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0].map(String);
    H.forEach(h => { if (cab.indexOf(h) < 0) { const c = sh.getLastColumn() + 1; sh.getRange(1, c).setValue(h).setFontWeight('bold'); cab.push(h); } });
  }
  return (PD_SH[n] = sh);
}
function pdLeer_(n) {
  if (PD_RD[n]) return PD_RD[n];
  const sh = pdHoja_(n), v = sh.getDataRange().getValues(), cab = v[0].map(String), out = [];
  for (let i = 1; i < v.length; i++) { const o = { _fila: i + 1 }; cab.forEach((k, j) => o[k] = v[i][j]); out.push(o); }
  return (PD_RD[n] = out);
}
function pdAgregar_(n, o) {
  const sh = pdHoja_(n), cab = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
  sh.appendRow(cab.map(k => o[k] == null ? '' : o[k]));
  delete PD_RD[n];
}
function pdActualizar_(n, fila, cambios) {
  const sh = pdHoja_(n), cab = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
  Object.keys(cambios).forEach(k => { const j = cab.indexOf(k); if (j >= 0) sh.getRange(fila, j + 1).setValue(cambios[k] == null ? '' : cambios[k]); });
  delete PD_RD[n];
}
function pdBit_(u, accion, det) {
  try { pdAgregar_('Bitacora', { fecha: new Date(), email: u.email, accion: accion, detalle: JSON.stringify(det || {}).slice(0, 2000) }); } catch (e) {}
}
const pdF_ = f => f instanceof Date ? f.toISOString() : String(f || '');
const pdSha_ = bytes => Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bytes).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
const pdNom_ = s => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase();

// ============================================================================
//  ROUTER (mismos nombres de acción que el portal)
// ============================================================================
function pdRun_(b) {
  const u = pdU_();
  switch (b.a) {
    case 'pdHola':                return pdHola();
    case 'pdNombre':              { const n = String(b.nombre || '').trim().slice(0, 80); if (n) PropertiesService.getUserProperties().setProperty('PD_NOMBRE', n); return { ok: 1, usuario: pdU_() }; }
    case 'pdPlantillas':          return pdPlantillas_(u);
    case 'sgcPlanoServidor':      return { version: '22.1', drive: PD_VER, implementacion: ScriptApp.getService().getUrl() };
    case 'crear':                 return pdCrearProyecto_(u, b);
    case 'sgcPlanoProyectos':     return pdProyectos_(u);
    case 'sgcPlanosListar':       return pdListar_(u, b.proyectoId, b.archivados);
    case 'sgcPlanoLeer':          return pdLeerPlano_(u, b.planoId, b.version);
    case 'sgcPlanoGuardar':       return pdGuardar_(u, b);
    case 'sgcPlanoVersiones':     return pdVersiones_(u, b.planoId);
    case 'sgcPlanoRenombrar':     return pdRenombrar_(u, b.planoId, b.nombre);
    case 'sgcPlanoArchivar':      return pdArchivar_(u, b.planoId, b.archivar !== false);
    case 'sgcPlanoVigente':       return pdVigente_(u, b.planoId, b.version);
    case 'sgcPlanoMover':         return pdMover_(u, b.planoId, b.proyectoId);
    case 'sgcPlanoBorrador':      return pdBorrador_(u, b);
    case 'sgcPlanoBorradorLeer':  return pdBorradorLeer_(u, b.planoId);
    case 'sgcPlanoLive':          return pdLive_(u, b);
    case 'sgcPlanoCowork':        return { pres: null, chat: [], seq: 0, usuarios: [], ocupado: false };
    case 'sgcPlanoTrabajoGuardar':return pdPlanGuardar_(u, b);
    case 'sgcPlanoTrabajoLeer':   return pdPlanLeer_(u, b.proyectoId);
    case 'sgcPlanoNormasListar':  return pdNormasListar_(u);
    case 'sgcPlanoNormasLeer':    return pdNormasLeer_(u, b.id);
    case 'sgcPlanoNormasGuardar': return pdNormasGuardar_(u, b);
    case 'sgcPlanoNormasEliminar':return pdNormasEliminar_(u, b.id);
    case 'sgcPlanoPrecios':       return pdPrecios_(u, b);
    case 'sgcPlanoPreciosHist':   return pdPreciosHist_(u, b);
    case 'sgcPlanoPreciosBase':   return pdPreciosBase_(u, b);
    case 'sgcPlanoCampo':
    case 'sgcCampoEnlace':
      return { error: "El colector de campo con la cuenta Pioneer's llega en la siguiente fase. Por ahora créalo desde el portal del SGC." };
  }
  return { error: "Acción no disponible con la cuenta Pioneer's (" + String(b.a || '—') + ')' };
}

// ============================================================================
//  PROYECTOS (cada proyecto = una fila del registro + una carpeta en el Drive)
// ============================================================================
const pdMisId_ = email => 'MD-' + String(email || '').toLowerCase().replace(/[^a-z0-9]+/g, '_');
function pdCarpetaProy_(p) {
  if (p.personal) return pdSub_(pdSub_(pdRaiz_(), 'Mis dibujos'), 'Planos Isoflux');
  let f = null;
  if (p.carpeta) { try { f = DriveApp.getFolderById(p.carpeta); if (f.isTrashed()) f = null; } catch (e) { f = null; } }
  if (!f) {
    f = pdSub_(pdRaiz_(), 'Proyectos').createFolder(pdLimpio_(p.id + ' - ' + p.titulo).slice(0, 120));
    if (p._fila) pdActualizar_('Proyectos', p._fila, { carpeta: f.getId() });
  }
  return f;
}
function pdProy_(u, proyectoId) {
  const id = String(proyectoId || '');
  if (id === 'MIS' || id.indexOf('MD-') === 0) return { id: pdMisId_(u.email), titulo: 'Mis dibujos', cliente: '', ubicacion: '', personal: true };
  const p = pdLeer_('Proyectos').find(r => String(r.id) === id);
  if (!p) throw new Error('El proyecto no está en tu Drive.');
  return p;
}
function pdCrearProyecto_(u, b) {
  const titulo = String(b.titulo || '').trim().slice(0, 160);
  if (!titulo) throw new Error('Falta el nombre del proyecto.');
  const clave = String(b.k || '').slice(0, 60);
  if (clave) { const y = pdLeer_('Proyectos').find(r => String(r.clave) === clave); if (y) return { id: String(y.id), repetido: true }; }
  const lock = LockService.getUserLock(); lock.waitLock(20000);
  try {
    const id = 'PJ-' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyMMdd') + '-' + Utilities.getUuid().slice(0, 4).toUpperCase();
    const carp = pdSub_(pdRaiz_(), 'Proyectos').createFolder(pdLimpio_(id + ' - ' + titulo).slice(0, 120));
    ['Planos Isoflux', 'Documentos SGC', 'Registros'].forEach(n => carp.createFolder(n));
    carp.setDescription('Proyecto ' + id + ' · ' + titulo + (b.cliente ? ' · ' + b.cliente : '') + " · cuenta Pioneer's " + u.email);
    const ahora = new Date();
    pdAgregar_('Proyectos', { id: id, titulo: titulo, cliente: String(b.cliente || '').slice(0, 160), ubicacion: String(b.ubicacion || '').slice(0, 200), tipo: String(b.tipo || '').slice(0, 80),
      descripcion: String(b.descripcion || '').slice(0, 2000), estado: 'Nuevo', avance: 0, carpeta: carp.getId(), creado: ahora, actualizado: ahora, clave: clave });
    pdBit_(u, 'proyecto_creado', { id: id, titulo: titulo });
    return { id: id, carpeta: carp.getUrl() };
  } finally { lock.releaseLock(); }
}
function pdProyectos_(u) {
  const cnt = {};
  pdLeer_('Planos').forEach(x => { if (x.estado !== 'archivado') cnt[String(x.proyectoId)] = (cnt[String(x.proyectoId)] || 0) + 1; });
  const ps = pdLeer_('Proyectos').map(p => ({ id: String(p.id), titulo: p.titulo, cliente: p.cliente || '', tipo: p.tipo || '', estado: p.estado || '', ubicacion: p.ubicacion || '',
    owner: u.email, planos: cnt[String(p.id)] || 0, actualizado: pdF_(p.actualizado || p.creado), url: p.carpeta ? 'https://drive.google.com/drive/folders/' + p.carpeta : '' }));
  const mis = pdMisId_(u.email);
  return { proyectos: ps.reverse(), mis: { id: mis, titulo: 'Mis dibujos', planos: cnt[mis] || 0 }, usuario: u, drive: true, carpeta: pdRaiz_().getUrl() };
}

// ============================================================================
//  PLANOS Y VERSIONES
// ============================================================================
function pdPlano_(u, planoId) {
  const x = pdLeer_('Planos').find(r => r.planoId === planoId);
  if (!x) throw new Error('Plano no encontrado en tu Drive.');
  return { x: x, p: pdProy_(u, x.proyectoId) };
}
function pdMeta_(x) {
  return { planoId: x.planoId, proyectoId: String(x.proyectoId), nombre: x.nombre, version: +x.version || 0, bytes: +x.bytes || 0,
    nodos: +x.nodos || 0, tuberias: +x.tuberias || 0, fondos: +x.fondos || 0, sha256: x.sha256, autor: x.autor, email: x.email,
    creado: pdF_(x.creado), actualizado: pdF_(x.actualizado), actualizadoPor: x.actualizadoPor, estado: x.estado || 'vigente',
    miniatura: String(x.miniatura || ''), nota: x.nota || '', vigente: +x.vigente || +x.version || 0, vigentePor: x.vigentePor || '', vigenteFecha: pdF_(x.vigenteFecha), enLinea: 0 };
}
function pdListar_(u, proyectoId, archivados) {
  const p = pdProy_(u, proyectoId);
  const lista = pdLeer_('Planos').filter(x => String(x.proyectoId) === String(p.id) && (archivados || x.estado !== 'archivado'))
    .sort((a, b) => pdF_(b.actualizado).localeCompare(pdF_(a.actualizado)))
    .map(x => Object.assign(pdMeta_(x), { puedeArchivar: true, puedeVigencia: true }));
  return { proyecto: { id: String(p.id), titulo: p.titulo, cliente: p.cliente || '', ubicacion: p.ubicacion || '', personal: !!p.personal }, planos: lista };
}
function pdVersiones_(u, planoId) {
  const o = pdPlano_(u, planoId);
  const vs = pdLeer_('PlanosVersiones').filter(v => v.planoId === planoId).sort((a, b) => (+b.version) - (+a.version))
    .map(v => ({ version: +v.version, bytes: +v.bytes || 0, sha256: v.sha256, autor: v.autor, email: v.email, fecha: pdF_(v.fecha), nota: v.nota || '' }));
  return { plano: pdMeta_(o.x), versiones: vs, vigente: +o.x.vigente || +o.x.version, puedeVigencia: true };
}
function pdLeerPlano_(u, planoId, version) {
  const o = pdPlano_(u, planoId);
  let fid = o.x.fileId, ver = +o.x.version;
  if (version && +version !== ver) {
    const v = pdLeer_('PlanosVersiones').find(r => r.planoId === planoId && +r.version === +version);
    if (!v) throw new Error('Versión no encontrada.');
    fid = v.fileId; ver = +v.version;
  }
  const z = Utilities.gzip(DriveApp.getFileById(fid).getBlob());
  return { plano: pdMeta_(o.x), versionLeida: ver, z: 1, b64: Utilities.base64Encode(z.getBytes()) };
}
function pdBytes_(b) {
  if (b.z) return Utilities.ungzip(Utilities.newBlob(Utilities.base64Decode(String(b.b64 || '')), 'application/x-gzip')).getBytes();
  return Utilities.newBlob(String(b.json || '')).getBytes();
}
function pdGuardar_(u, b) {
  const p = pdProy_(u, b.proyectoId), bytes = pdBytes_(b);
  if (!bytes.length) throw new Error('No llegó el dibujo.');
  if (bytes.length > PD.MAX_BYTES) throw new Error('El dibujo supera 45 MB. Guárdalo sin fondos o con menos imágenes.');
  try { const d = JSON.parse(Utilities.newBlob(bytes).getDataAsString()); if (!d || !Array.isArray(d.nodes)) throw 0; }
  catch (e) { throw new Error('El contenido no es un dibujo de Isoflux válido.'); }
  const nombre = String(b.nombre || '').trim().slice(0, 120) || 'Plano sin nombre', nota = String(b.nota || '').trim().slice(0, 300), mini = String(b.miniatura || '');
  const sha = pdSha_(bytes), ahora = new Date(), autor = String(u.nombre || u.email).slice(0, 80);
  const lock = LockService.getUserLock(); lock.waitLock(25000);
  try {
    const x = b.planoId ? pdLeer_('Planos').find(r => r.planoId === b.planoId) : null;
    if (b.planoId && !x) throw new Error('Plano no encontrado en tu Drive.');
    if (x && String(x.proyectoId) !== String(p.id)) throw new Error('El plano pertenece a otro proyecto.');
    if (x && x.estado === 'archivado') throw new Error('El plano está archivado. Guárdalo como plano nuevo.');
    if (x && !b.forzar && +b.baseVersion !== +x.version) return { conflicto: true, version: +x.version, por: x.actualizadoPor, fecha: pdF_(x.actualizado) };
    if (x && x.sha256 === sha && x.nombre === nombre) return { plano: pdMeta_(x), sinCambios: true };
    const dup = pdLeer_('Planos').find(r => String(r.proyectoId) === String(p.id) && r.estado !== 'archivado' && pdNom_(r.nombre) === pdNom_(nombre) && (!x || r.planoId !== x.planoId));
    if (dup) throw new Error('Ya existe un plano llamado «' + dup.nombre + '» en este proyecto (v' + dup.version + '). Ábrelo y guarda una versión nueva, o usa otro nombre.');
    const planoId = x ? x.planoId : 'PL-' + Utilities.getUuid().slice(0, 8).toUpperCase(), version = x ? (+x.version + 1) : 1;
    const carp = p.personal ? pdCarpetaProy_(p) : pdSub_(pdCarpetaProy_(p), 'Planos Isoflux');
    const f = carp.createFile(Utilities.newBlob(bytes, 'application/json', pdLimpio_(planoId + '_v' + version + ' - ' + nombre).slice(0, 150) + '.json'));
    f.setDescription('Isoflux · ' + nombre + ' · v' + version + ' · ' + autor + ' · SHA-256 ' + sha);
    const fila = { planoId: planoId, proyectoId: String(p.id), nombre: nombre, version: version, fileId: f.getId(), bytes: bytes.length, nodos: +b.nodos || 0, tuberias: +b.tuberias || 0,
      fondos: +b.fondos || 0, sha256: sha, actualizado: ahora, actualizadoPor: autor, estado: x ? (x.estado || 'vigente') : 'vigente',
      miniatura: mini.length <= PD.MINI_MAX && /^data:image\//.test(mini) ? mini : (x ? x.miniatura : ''), nota: nota };
    const fija = x && String(x.vigenteFijada || '') === '1';
    if (!x || (b.vigente !== false && !fija)) Object.assign(fila, { vigente: version, vigentePor: autor, vigenteFecha: ahora, vigenteFijada: '' });
    if (x) pdActualizar_('Planos', x._fila, fila);
    else pdAgregar_('Planos', Object.assign(fila, { autor: autor, email: u.email, creado: ahora }));
    pdAgregar_('PlanosVersiones', { planoId: planoId, version: version, fileId: f.getId(), bytes: bytes.length, sha256: sha, autor: autor, email: u.email, fecha: ahora, nota: nota });
    if (!p.personal && p._fila) pdActualizar_('Proyectos', p._fila, { actualizado: ahora });
    pdBit_(u, x ? 'plano_version' : 'plano_creado', { proyecto: String(p.id), plano: planoId, nombre: nombre, version: version, sha256: sha });
    return { plano: pdMeta_(pdLeer_('Planos').find(r => r.planoId === planoId)) };
  } finally { lock.releaseLock(); }
}
function pdMover_(u, planoId, proyectoId) {
  const o = pdPlano_(u, planoId), dest = pdProy_(u, proyectoId);
  if (String(dest.id) === String(o.x.proyectoId)) return { plano: pdMeta_(o.x) };
  if (pdLeer_('Planos').some(r => String(r.proyectoId) === String(dest.id) && r.estado !== 'archivado' && pdNom_(r.nombre) === pdNom_(o.x.nombre)))
    throw new Error('El proyecto destino ya tiene un plano llamado «' + o.x.nombre + '». Renómbralo antes de moverlo.');
  const carp = dest.personal ? pdCarpetaProy_(dest) : pdSub_(pdCarpetaProy_(dest), 'Planos Isoflux');
  pdLeer_('PlanosVersiones').filter(v => v.planoId === planoId).forEach(v => { try { DriveApp.getFileById(v.fileId).moveTo(carp); } catch (e) {} });
  pdActualizar_('Planos', o.x._fila, { proyectoId: String(dest.id) });
  pdBit_(u, 'plano_movido', { plano: planoId, de: String(o.x.proyectoId), a: String(dest.id) });
  return { plano: pdMeta_(pdLeer_('Planos').find(r => r.planoId === planoId)), proyecto: { id: String(dest.id), titulo: dest.titulo } };
}
function pdRenombrar_(u, planoId, nombre) {
  const o = pdPlano_(u, planoId), n = String(nombre || '').trim().slice(0, 120);
  if (!n) throw new Error('Escribe un nombre.');
  if (pdLeer_('Planos').some(r => String(r.proyectoId) === String(o.p.id) && r.planoId !== planoId && r.estado !== 'archivado' && pdNom_(r.nombre) === pdNom_(n))) throw new Error('Ya existe otro plano con ese nombre en el proyecto.');
  pdActualizar_('Planos', o.x._fila, { nombre: n });
  return { ok: true };
}
function pdArchivar_(u, planoId, archivar) {
  const o = pdPlano_(u, planoId);
  pdActualizar_('Planos', o.x._fila, { estado: archivar ? 'archivado' : 'vigente' });
  pdBit_(u, archivar ? 'plano_archivado' : 'plano_restaurado', { plano: planoId });
  return { ok: true };
}
function pdVigente_(u, planoId, version) {
  const o = pdPlano_(u, planoId), v = +version;
  if (!pdLeer_('PlanosVersiones').some(r => r.planoId === planoId && +r.version === v)) throw new Error('Versión no encontrada.');
  pdActualizar_('Planos', o.x._fila, { vigente: v, vigentePor: String(u.nombre || u.email).slice(0, 80), vigenteFecha: new Date(), vigenteFijada: v === +o.x.version ? '' : '1' });
  return { ok: 1, vigente: v };
}
function pdBorrador_(u, b) {
  const o = pdPlano_(u, b.planoId), bytes = pdBytes_(b);
  if (!bytes.length || bytes.length > PD.MAX_BYTES) throw new Error('Borrador no válido.');
  const rev = +b.rev || 0;
  if (o.x.borradorId && +o.x.borradorRev > rev) return { ok: 1, omitido: true };
  let fid = o.x.borradorId;
  try { if (!fid) throw 0; DriveApp.getFileById(fid).setContent(Utilities.newBlob(bytes).getDataAsString()); }
  catch (e) {
    const carp = o.p.personal ? pdCarpetaProy_(o.p) : pdSub_(pdCarpetaProy_(o.p), 'Planos Isoflux');
    const f = carp.createFile(Utilities.newBlob(bytes, 'application/json', o.x.planoId + '_borrador.json'));
    f.setDescription('Isoflux · borrador automático · ' + o.x.nombre); fid = f.getId();
  }
  pdActualizar_('Planos', o.x._fila, { borradorId: fid, borradorRev: rev, borradorFecha: new Date(), borradorPor: String(u.nombre || u.email).slice(0, 80) });
  return { ok: 1 };
}
function pdBorradorLeer_(u, planoId) {
  const o = pdPlano_(u, planoId);
  if (!o.x.borradorId) return { vacio: true };
  const blob = DriveApp.getFileById(o.x.borradorId).getBlob();
  return { rev: +o.x.borradorRev || 0, fecha: pdF_(o.x.borradorFecha), por: o.x.borradorPor || '', z: 1, b64: Utilities.base64Encode(Utilities.gzip(blob).getBytes()) };
}
/** Edición en línea: con la cuenta Pioneer's cada Drive es personal, así que solo hay un editor.
 *  Se numeran los envíos para que Isoflux siga su ciclo normal sin errores. */
function pdLive_(u, b) {
  const o = pdPlano_(u, b.planoId), UP = PropertiesService.getUserProperties(), k = 'PD_LV_' + o.x.planoId;
  let rev = +(UP.getProperty(k) || 0), mine = 0;
  if (Array.isArray(b.ops) && b.ops.length) { rev++; mine = rev; UP.setProperty(k, String(rev)); }
  const bd = o.x.borradorId ? { rev: +o.x.borradorRev || 0, fecha: pdF_(o.x.borradorFecha), por: o.x.borradorPor || '' } : null;
  return { rev: rev, mine: mine, ops: [], resync: false, usuarios: [],
    plano: { version: +o.x.version, vigente: +o.x.vigente || +o.x.version, actualizado: pdF_(o.x.actualizado), actualizadoPor: o.x.actualizadoPor }, borrador: bd };
}

// ============================================================================
//  PLAN DE TRABAJO (Gantt)
// ============================================================================
function pdPlanGuardar_(u, b) {
  const p = pdProy_(u, b.proyectoId);
  const A = Array.isArray(b.actividades) ? b.actividades.slice(0, 300) : [];
  if (!A.length) throw new Error('El plan no tiene actividades.');
  const fd = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) ? String(s) : '';
  const lock = LockService.getUserLock(); lock.waitLock(25000);
  try {
    const sh = pdHoja_('PlanTrabajo'), H = PD_H.PlanTrabajo, ahora = new Date(), autor = String(u.nombre || u.email).slice(0, 80);
    const prev = pdLeer_('PlanTrabajo').filter(r => String(r.proyectoId) === String(p.id));
    const version = prev.reduce((m, r) => Math.max(m, +r.version || 0), 0) + 1;
    prev.map(r => r._fila).sort((a, c) => c - a).forEach(f => sh.deleteRow(f));
    delete PD_RD.PlanTrabajo;
    const filas = A.map((a, i) => H.map(k => ({ proyectoId: String(p.id), planoId: String(b.planoId || ''), version: version, orden: +a.orden || i + 1, id: String(a.id || i + 1).slice(0, 20),
      fase: String(a.fase || '').slice(0, 40), actividad: String(a.actividad || '').slice(0, 200), dias: +a.dias || 1, predecesora: String(a.predecesora || '').slice(0, 20),
      inicio: fd(a.inicio), fin: fd(a.fin), responsable: String(a.responsable || '').slice(0, 80), avance: Math.max(0, Math.min(100, +a.avance || 0)), autor: autor, fecha: ahora })[k]));
    sh.getRange(sh.getLastRow() + 1, 1, filas.length, H.length).setValues(filas);
    delete PD_RD.PlanTrabajo;
    const ini = filas.map(r => r[H.indexOf('inicio')]).filter(String).sort()[0] || '', fin = filas.map(r => r[H.indexOf('fin')]).filter(String).sort().pop() || '';
    const cambios = {};
    if (b.actualizarProyecto !== false && !p.personal && p._fila) {
      if (ini) cambios.inicio = ini; if (fin) cambios.fin = fin;
      if (b.avance != null && isFinite(+b.avance)) cambios.avance = Math.round(Math.max(0, Math.min(100, +b.avance)));
      if (Object.keys(cambios).length) pdActualizar_('Proyectos', p._fila, Object.assign({ actualizado: ahora }, cambios));
    }
    pdBit_(u, 'plan_trabajo_publicado', { proyecto: String(p.id), version: version, actividades: filas.length });
    return { ok: 1, version: version, actividades: filas.length, inicio: ini, fin: fin, proyecto: cambios };
  } finally { lock.releaseLock(); }
}
function pdPlanLeer_(u, proyectoId) {
  const p = pdProy_(u, proyectoId);
  const L = pdLeer_('PlanTrabajo').filter(r => String(r.proyectoId) === String(p.id)).sort((a, c) => (+a.orden) - (+c.orden))
    .map(r => ({ orden: +r.orden, id: r.id, fase: r.fase, actividad: r.actividad, dias: +r.dias, predecesora: r.predecesora,
      inicio: pdF_(r.inicio).slice(0, 10), fin: pdF_(r.fin).slice(0, 10), responsable: r.responsable, avance: +r.avance || 0, version: +r.version, autor: r.autor, fecha: pdF_(r.fecha) }));
  return { proyectoId: String(p.id), actividades: L };
}

// ============================================================================
//  LIBRERÍA DE NORMAS (de la cuenta)
// ============================================================================
function pdNormasMeta_(r) {
  return { id: String(r.id), nombre: r.nombre, codigo: r.codigo, entidad: r.entidad, version: r.version, descripcion: r.descripcion, fluido: r.fluido || 'General', escenarios: r.escenarios || '',
    n: +r.n || 0, autor: r.autor, email: r.email, fecha: pdF_(r.fecha), actualizado: pdF_(r.actualizado) };
}
function pdNormasListar_(u) { return { normas: pdLeer_('NormasLib').filter(r => r.id && !r.eliminado).map(pdNormasMeta_), puedeTodo: true }; }
function pdNormasLeer_(u, id) {
  const r = pdLeer_('NormasLib').find(x => String(x.id) === String(id) && !x.eliminado);
  if (!r) throw new Error('La plantilla no existe o fue eliminada.');
  let c = String(r.criterios || '[]');
  if (c.indexOf('drive:') === 0) c = DriveApp.getFileById(c.slice(6)).getBlob().getDataAsString();
  return Object.assign(pdNormasMeta_(r), { criterios: JSON.parse(c) });
}
function pdNormasGuardar_(u, b) {
  const m = b.meta || {}, C = Array.isArray(b.criterios) ? b.criterios.slice(0, 2000) : [];
  if (!String(m.nombre || '').trim()) throw new Error('La plantilla necesita un nombre.');
  if (!C.length) throw new Error('La plantilla no tiene requisitos.');
  const L = pdLeer_('NormasLib'), ahora = new Date();
  const dup = L.find(x => !x.eliminado && String(x.id) !== String(b.id || '') && pdNom_(x.nombre) === pdNom_(m.nombre) && String(x.version || '') === String(m.version || ''));
  if (dup) throw new Error('Ya existe una plantilla con ese nombre y versión.');
  let json = JSON.stringify(C);
  if (json.length > 45000) json = 'drive:' + pdSub_(pdRaiz_(), 'Librería de normas').createFile(Utilities.newBlob(json, 'application/json', pdLimpio_(m.nombre).slice(0, 80) + '.json')).getId();
  const fila = { nombre: String(m.nombre).slice(0, 160), codigo: String(m.codigo || '').slice(0, 60), entidad: String(m.entidad || '').slice(0, 120), version: String(m.version || '').slice(0, 30),
    descripcion: String(m.descripcion || '').slice(0, 1000), fluido: String(m.fluido || 'General').slice(0, 40), escenarios: String(m.escenarios || '').slice(0, 2000), n: C.length, criterios: json, actualizado: ahora };
  if (b.id) {
    const r = L.find(x => String(x.id) === String(b.id) && !x.eliminado);
    if (!r) throw new Error('La plantilla no existe.');
    pdActualizar_('NormasLib', r._fila, fila);
    return { ok: 1, id: String(b.id) };
  }
  const id = 'NL' + Date.now().toString(36);
  pdAgregar_('NormasLib', Object.assign(fila, { id: id, autor: String(u.nombre || u.email).slice(0, 80), email: u.email, fecha: ahora, eliminado: '' }));
  return { ok: 1, id: id };
}
function pdNormasEliminar_(u, id) {
  const r = pdLeer_('NormasLib').find(x => String(x.id) === String(id) && !x.eliminado);
  if (!r) throw new Error('La plantilla no existe.');
  pdActualizar_('NormasLib', r._fila, { eliminado: new Date() });
  return { ok: 1 };
}

// ============================================================================
//  PRECIOS (cotización Web con IA + base histórica de la cuenta)
// ============================================================================
function pdPrecios_(u, b) {
  const P = PropertiesService.getScriptProperties(), key = P.getProperty('ANTHROPIC_API_KEY');
  if (!key) return { error: "La cotización Web aún no está activada para las cuentas Pioneer's: el administrador debe registrar ANTHROPIC_API_KEY en las propiedades del proyecto Pioneer's Drive.", sinClave: true };
  const items = (b.items || []).slice(0, 12).map((x, i) => ({ i: +x.i || i, item: String(x.item || '').slice(0, 160), especificacion: String(x.especificacion || '').slice(0, 160), unidad: String(x.unidad || '').slice(0, 16) }));
  if (!items.length) return { ok: true, precios: [] };
  const C = CacheService.getUserCache(), n = +(C.get('px_h') || 0);
  if (n >= 30) return { error: 'Se alcanzó el límite de consultas de precios de esta hora. Intenta más tarde.' };
  const UP = PropertiesService.getUserProperties(), mes = Utilities.formatDate(new Date(), 'GMT', 'yyyy-MM'), km = 'PD_PX_' + mes, nm = +(UP.getProperty(km) || 0), tope = +(P.getProperty('PRECIOS_MES') || 40);
  if (nm >= tope) return { error: 'Llegaste al tope de ' + tope + ' cotizaciones Web de este mes para tu cuenta.' };
  C.put('px_h', String(n + 1), 3600);
  const model = P.getProperty('ANTHROPIC_MODEL') || 'claude-sonnet-5-5';
  const msgs = [{ role: 'user', content: 'Para cada ítem da el precio unitario comercial aproximado en pesos colombianos (COP), sin IVA, en el mercado colombiano actual (ferreterías, distribuidores de gas, listas de precios, APU publicados). Responde SOLO con un arreglo JSON: [{"i":<número>,"cop":<número>,"nota":"fuente o criterio breve"}]. Ítems: ' + JSON.stringify(items) }];
  const body = { model: model, max_tokens: 4000, tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 4 }],
    system: 'Eres un estimador de costos de obras de gas en Colombia. Usa la búsqueda web y responde SOLO con un arreglo JSON, sin texto ni markdown.', messages: msgs };
  let d = null;
  for (let k = 0; k < 3; k++) {
    const r = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' }, payload: JSON.stringify(body) });
    const code = r.getResponseCode(), tx = r.getContentText();
    if (code !== 200) { let m = tx; try { m = JSON.parse(tx).error.message; } catch (e) {} return { error: 'El servicio de precios respondió ' + code + ': ' + String(m).slice(0, 200), codigo: code }; }
    d = JSON.parse(tx);
    if (d.stop_reason !== 'pause_turn') break;
    msgs.push({ role: 'assistant', content: d.content });
  }
  const t = (d && d.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n'), m = t.match(/\[[\s\S]*\]/);
  let arr = []; try { arr = m ? JSON.parse(m[0]) : []; } catch (e) { arr = []; }
  arr = arr.filter(x => x && isFinite(+x.cop) && +x.cop > 0).map(x => ({ i: +x.i, cop: Math.round(+x.cop), nota: String(x.nota || '').slice(0, 200) }));
  if (arr.length) UP.setProperty(km, String(nm + 1));
  pdBit_(u, 'precios_web', { items: items.length, respuestas: arr.length, modelo: model });
  return { ok: true, precios: arr, modelo: model, fecha: new Date().toISOString(), cobrado: 0, saldo: null, restantesMes: Math.max(0, tope - nm - (arr.length ? 1 : 0)) };
}
function pdPreciosHist_(u, b) {
  const L = Array.isArray(b.items) ? b.items.slice(0, 500) : [], ahora = new Date();
  const filas = L.filter(x => x && x.clave && +x.valor > 0 && +x.valor < 1e12).map(x => {
    const f = x.fecha ? new Date(x.fecha) : ahora;
    return [Utilities.getUuid().slice(0, 8), String(x.clave).slice(0, 300), String(x.categoria || '').slice(0, 80), String(x.descripcion || '').slice(0, 200),
      String(x.especificacion || '').slice(0, 200), String(x.unidad || '').slice(0, 20), Math.round(+x.valor * 100) / 100, String(x.fuente || 'manual').slice(0, 40),
      isNaN(f) ? ahora : f, String(b.proyectoId || '').slice(0, 80), String(b.planoId || '').slice(0, 80), String(x.proyecto || '').slice(0, 120), u.email];
  });
  if (!filas.length) return { ok: true, n: 0 };
  const sh = pdHoja_('PreciosHist');
  sh.getRange(sh.getLastRow() + 1, 1, filas.length, PD_H.PreciosHist.length).setValues(filas);
  delete PD_RD.PreciosHist;
  return { ok: true, n: filas.length };
}
function pdPreciosBase_(u, b) {
  const lim = new Date(Date.now() - 1000 * 86400 * 760);
  const R = pdLeer_('PreciosHist').filter(r => r.clave && +r.valor > 0 && (!r.fecha || new Date(r.fecha) > lim));
  return { precios: R.slice(-25000).map(r => [String(r.clave), +r.valor, String(r.fuente || ''), pdF_(r.fecha), r.categoria, r.descripcion, r.especificacion, r.unidad]), total: R.length };
}

// ============================================================================
//  PLANTILLAS DEL SGC (se copian a la carpeta de la cuenta; nunca se sobrescriben)
// ============================================================================
function pdPlantillas_(u) {
  const id = PropertiesService.getScriptProperties().getProperty('PLANTILLAS_ID') || PD.PLANTILLAS_ID;
  let src;
  try { src = DriveApp.getFolderById(id); src.getName(); }
  catch (e) { throw new Error('No se pudo abrir la carpeta de plantillas del SGC: pide al administrador que la comparta con tu cuenta (o «cualquiera con el enlace»).'); }
  const dest = pdSub_(pdRaiz_(), 'Plantillas SGC');
  const t0 = Date.now();
  let copiados = 0, existentes = 0, pendientes = false;
  (function copiar(origen, destino) {
    const fs = origen.getFiles();
    while (fs.hasNext()) {
      if (Date.now() - t0 > 270000) { pendientes = true; return; }
      const f = fs.next();
      if (destino.getFilesByName(f.getName()).hasNext()) { existentes++; continue; }
      f.makeCopy(f.getName(), destino); copiados++;
    }
    const ds = origen.getFolders();
    while (ds.hasNext() && !pendientes) { const d = ds.next(); copiar(d, pdSub_(destino, d.getName())); }
  })(src, dest);
  pdBit_(u, 'plantillas_copiadas', { copiados: copiados, existentes: existentes });
  return { ok: 1, copiados: copiados, existentes: existentes, pendientes: pendientes, url: dest.getUrl() };
}

/** Prueba desde el editor: crea la carpeta y el registro en el Drive de quien ejecuta. */
function probarPioneersDrive() { Logger.log(JSON.stringify(pdHola())); }
