/**
 * ============================================================================
 *  ESCUELA DE INGENIERÍA ENTALPIA · Cohortes semanales automáticas
 *  Programa: Ingeniería en Vaporización de GLP ENTALPIA (Nivel Ingeniería)
 * ----------------------------------------------------------------------------
 *  ARCHIVO GENERADO por build.py a partir de plan_estudios.json.
 *
 *  REGLA
 *   - Cada estudiante que entra al aula queda en la cohorte que arranca el
 *     LUNES siguiente (si se inscribe un lunes, entra a la cohorte de ese día).
 *   - Las fechas de entrega se calculan desde el lunes de inicio, con la ruta
 *     estándar del pensum. Cada entrega vence el DOMINGO a las 23:59 (hora de
 *     Colombia) de su semana. Sin días de gracia.
 *   - Las tareas en BORRADOR del aula (creadas por prepararAulaVaporizadores) son las
 *     PLANTILLAS: no las publiques. Este script las copia para cada cohorte,
 *     asignadas solo a sus integrantes y con sus fechas.
 *
 *  INSTALACIÓN (una vez)
 *   1. Pega este archivo en el MISMO proyecto de Apps Script donde ejecutaste
 *      prepararAulaVaporizadores() (Classroom solo deja modificar tareas creadas por
 *      el mismo proyecto).
 *   2. Ejecuta instalarCohortes() y autoriza. Queda un activador que revisa
 *      el aula cada hora. Los estudiantes que ya estén inscritos entran a la
 *      primera cohorte.
 *   3. Para ver el estado: ejecuta verCohortes() y mira el registro.
 *      verPlantillas() muestra las tareas plantilla y sus fechas (solo lectura).
 * ============================================================================
 */

var PLAN_C = /*__PLAN__*/null;
var CURSO_ID = cursoCohortesVap_();

/** ID del aula: el del JSON, el que guardó prepararAulaVaporizadores() o se busca por el código de clase. */
function cursoCohortesVap_() {
  var props = PropertiesService.getScriptProperties();
  var id = PLAN_C.classroom.courseId || props.getProperty('VAP_CURSO_ID');
  if (id) return id;
  var tok, codigo = String(PLAN_C.classroom.codigoClase || '').trim();
  do {
    var r = Classroom.Courses.list({ teacherId: 'me', pageSize: 100, pageToken: tok });
    var hit = (r.courses || []).filter(function (x) { return x.enrollmentCode === codigo; })[0];
    if (hit) { props.setProperty('VAP_CURSO_ID', hit.id); return hit.id; }
    tok = r.nextPageToken;
  } while (tok);
  throw new Error('No encontré el aula con código ' + codigo + '. Ejecuta antes prepararAulaVaporizadores().');
}
var ZONA = 'America/Bogota';
var PAGINA_C = 'https://desarrollosdeia.org/CursosPlataforma/__PAGINA__';

function instalarCohortes() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'revisarCohortes') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('revisarCohortes').timeBased().everyHours(1).create();
  revisarCohortes();
  Logger.log('Cohortes semanales activas: revisión cada hora.');
  verPlantillas();
}

/** Se ejecuta cada hora: ubica a los estudiantes nuevos en su cohorte. */
function revisarCohortes() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    var props = PropertiesService.getScriptProperties();
    var nuevos = {};
    alumnos_().forEach(function (s) {
      if (props.getProperty('al_' + s.userId)) return;
      var k = lunesDeCohorte_(new Date());
      (nuevos[k] = nuevos[k] || []).push(s);
    });
    Object.keys(nuevos).forEach(function (k) {
      var ids = nuevos[k].map(function (s) { return s.userId; });
      var cw = props.getProperty('co_' + k);
      if (cw) agregarACohorte_(JSON.parse(cw), ids);
      else props.setProperty('co_' + k, JSON.stringify(crearCohorte_(k, ids)));
      ids.forEach(function (id) { props.setProperty('al_' + id, k); });
      bienvenida_(k, ids);
      Logger.log('Cohorte ' + k + ': +' + ids.length + ' estudiante(s)');
    });
  } finally { lock.releaseLock(); }
}

/* ---------- fechas ---------- */

function lunesDeCohorte_(d) {
  var p = Utilities.formatDate(d, ZONA, 'yyyy-MM-dd').split('-').map(Number);
  var dia = Number(Utilities.formatDate(d, ZONA, 'u')); // 1 = lunes … 7 = domingo
  var suma = dia === 1 ? 0 : 8 - dia;
  return Utilities.formatDate(new Date(Date.UTC(p[0], p[1] - 1, p[2] + suma, 12)), 'UTC', 'yyyy-MM-dd');
}

function sumarDias_(clave, n) {
  var p = clave.split('-').map(Number);
  return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n, 12));
}

/** Semana de inicio (0 = primera) de cada módulo según la ruta estándar. */
function semanasInicio_() {
  var s = {}, acc = 0;
  PLAN_C.modulos.forEach(function (m) { s[m.id] = acc; acc += m.semanas; });
  return s;
}

/**
 * Domingo 23:59 hora Colombia de la semana (1-based) del módulo.
 * En UTC equivale al lunes siguiente 04:59.
 */
function vencimiento_(clave, modulo, semana) {
  var ini = semanasInicio_()[modulo.id];
  var lunesSig = sumarDias_(clave, 7 * (ini + Math.min(semana, modulo.semanas)));
  return {
    dueDate: { year: lunesSig.getUTCFullYear(), month: lunesSig.getUTCMonth() + 1, day: lunesSig.getUTCDate() },
    dueTime: { hours: 4, minutes: 59 },
    orden: ini + Math.min(semana, modulo.semanas)
  };
}

function fechaLocal_(clave, modulo, semana) {
  var v = vencimiento_(clave, modulo, semana);
  var d = new Date(Date.UTC(v.dueDate.year, v.dueDate.month - 1, v.dueDate.day - 1, 12));
  return Utilities.formatDate(d, 'UTC', 'EEE d MMM yyyy');
}

/* ---------- plantillas → cohortes ---------- */

function plantillas_() {
  var temas = {}, tok;
  do {
    var r = Classroom.Courses.Topics.list(CURSO_ID, { pageToken: tok });
    (r.topic || []).forEach(function (t) { temas[t.topicId] = t.name.split(' · ')[0]; });
    tok = r.nextPageToken;
  } while (tok);

  var lista = [];
  tok = null;
  do {
    var w = Classroom.Courses.CourseWork.list(CURSO_ID, { courseWorkStates: ['DRAFT'], pageToken: tok, pageSize: 100 });
    (w.courseWork || []).forEach(function (c) {
      if (c.assigneeMode === 'INDIVIDUAL_STUDENTS' || / · Cohorte /.test(c.title)) return;
      var mod = PLAN_C.modulos.filter(function (m) { return m.id === temas[c.topicId]; })[0];
      if (!mod) return;
      var semana = mod.semanas; // autoevaluación, reto y proyecto: fin del módulo
      var cod = (c.title.match(/[A-Z]{2,4}-\d{3}/) || [])[0];
      if (cod && /Laboratorio/.test(c.title)) {
        mod.asignaturas.forEach(function (a, i) { if (a.codigo === cod) semana = i + 1; });
      }
      lista.push({ c: c, mod: mod, semana: semana });
    });
    tok = w.nextPageToken;
  } while (tok);
  return lista;
}

function materiales_(m) {
  return (m || []).map(function (x) {
    if (x.link) return { link: { url: x.link.url, title: x.link.title } };
    if (x.form) return { link: { url: x.form.formUrl, title: x.form.title } };
    if (x.driveFile) return { driveFile: { driveFile: { id: x.driveFile.driveFile.id }, shareMode: 'VIEW' } };
    if (x.youtubeVideo) return { youtubeVideo: { id: x.youtubeVideo.id } };
    return null;
  }).filter(function (x) { return x; });
}

function crearCohorte_(clave, ids) {
  var lista = plantillas_();
  if (!lista.length) throw new Error('No encontré tareas plantilla en borrador. ¿Ejecutaste prepararAulaVaporizadores() en este aula?');
  // Classroom muestra arriba lo más reciente: se crean de la última a la primera.
  lista.forEach(function (p) { p.v = vencimiento_(clave, p.mod, p.semana); });
  lista.sort(function (a, b) { return b.v.orden - a.v.orden; });
  var creadas = [];
  lista.forEach(function (p) {
    var obj = {
      title: p.c.title + ' · Cohorte ' + clave,
      description: (p.c.description || '') + '\n\n📅 Cohorte del lunes ' + clave + '. Vence el domingo a las 23:59 (hora de Colombia). Sin días de gracia.',
      workType: p.c.workType || 'ASSIGNMENT',
      maxPoints: p.c.maxPoints,
      topicId: p.c.topicId,
      materials: materiales_(p.c.materials),
      dueDate: p.v.dueDate,
      dueTime: p.v.dueTime,
      state: 'PUBLISHED',
      assigneeMode: 'INDIVIDUAL_STUDENTS',
      individualStudentsOptions: { studentIds: ids }
    };
    if (p.c.gradeCategory) obj.gradeCategory = { id: p.c.gradeCategory.id };
    var r;
    try { r = Classroom.Courses.CourseWork.create(obj, CURSO_ID); }
    catch (e) { delete obj.gradeCategory; r = Classroom.Courses.CourseWork.create(obj, CURSO_ID); }
    creadas.push(r.id);
  });
  return creadas;
}

function agregarACohorte_(cwIds, ids) {
  cwIds.forEach(function (id) {
    try {
      Classroom.Courses.CourseWork.modifyAssignees({
        assigneeMode: 'INDIVIDUAL_STUDENTS',
        modifyIndividualStudentsOptions: { addStudentIds: ids }
      }, CURSO_ID, id);
    } catch (e) { Logger.log('No se pudo asignar ' + id + ': ' + e.message); }
  });
}

function bienvenida_(clave, ids) {
  var txt = '🎓 ¡Bienvenido(a) al programa de Ingeniería en Vaporización de GLP · Escuela de Ingeniería ENTALPIA!\n\nQuedaste en la COHORTE del lunes ' + clave +
    '. Tus entregas vencen los domingos a las 23:59 (hora de Colombia), sin días de gracia:\n';
  PLAN_C.modulos.forEach(function (m) {
    txt += '\n• ' + m.id + ' · ' + m.nombre + ' → cierra el ' + fechaLocal_(clave, m, m.semanas);
  });
  txt += '\n\nTus tareas ya aparecen en Trabajo de clase con su fecha. Pensum y cronómetro de retos: ' + PAGINA_C;
  try {
    Classroom.Courses.Announcements.create({
      text: txt, state: 'PUBLISHED',
      assigneeMode: 'INDIVIDUAL_STUDENTS', individualStudentsOptions: { studentIds: ids }
    }, CURSO_ID);
  } catch (e) { Logger.log('Anuncio no enviado: ' + e.message); }
}

function alumnos_() {
  var out = [], tok;
  do {
    var r = Classroom.Courses.Students.list(CURSO_ID, { pageToken: tok, pageSize: 100 });
    out = out.concat(r.students || []);
    tok = r.nextPageToken;
  } while (tok);
  return out;
}

/** Muestra en el registro qué cohorte tiene cada estudiante. */
function verCohortes() {
  var p = PropertiesService.getScriptProperties().getProperties(), por = {};
  alumnos_().forEach(function (s) {
    var k = p['al_' + s.userId] || '(pendiente)';
    (por[k] = por[k] || []).push(s.profile && s.profile.name ? s.profile.name.fullName : s.userId);
  });
  Object.keys(por).sort().forEach(function (k) { Logger.log('Cohorte ' + k + ': ' + por[k].join(', ')); });
}

/** Diagnóstico (solo lectura): lista las tareas plantilla y la fecha que tendrían en la próxima cohorte. */
function verPlantillas() {
  var k = lunesDeCohorte_(new Date()), l = plantillas_();
  Logger.log('Próxima cohorte: ' + k + ' · plantillas encontradas: ' + l.length);
  l.forEach(function (p) { Logger.log(p.mod.id + ' · sem ' + p.semana + ' · vence ' + fechaLocal_(k, p.mod, p.semana) + ' · ' + p.c.title); });
}


/**
 * Corrige las fechas de las tareas ya asignadas a las cohortes (por ejemplo, tras
 * corregir la regla de semanas). Solo cambia fecha y hora de entrega.
 */
function corregirFechasCohortes() {
  var temas = {}, tok, n = 0;
  do { var r = Classroom.Courses.Topics.list(CURSO_ID, { pageToken: tok }); (r.topic || []).forEach(function (t) { temas[t.topicId] = t.name.split(' · ')[0]; }); tok = r.nextPageToken; } while (tok);
  tok = null;
  do {
    var w = Classroom.Courses.CourseWork.list(CURSO_ID, { courseWorkStates: ['PUBLISHED'], pageToken: tok, pageSize: 100 });
    (w.courseWork || []).forEach(function (c) {
      var k = (c.title.match(/ · Cohorte (\d{4}-\d{2}-\d{2})$/) || [])[1];
      var mod = PLAN_C.modulos.filter(function (m) { return m.id === temas[c.topicId]; })[0];
      if (!k || !mod) return;
      var semana = mod.semanas, cod = (c.title.match(/[A-Z]{2,4}-\d{3}/) || [])[0];
      if (cod && /Laboratorio/.test(c.title)) mod.asignaturas.forEach(function (a, i) { if (a.codigo === cod) semana = i + 1; });
      var v = vencimiento_(k, mod, semana), d = c.dueDate || {};
      if (d.year === v.dueDate.year && d.month === v.dueDate.month && d.day === v.dueDate.day) return;
      try { Classroom.Courses.CourseWork.patch({ dueDate: v.dueDate, dueTime: v.dueTime }, CURSO_ID, c.id, { updateMask: 'dueDate,dueTime' }); n++; Logger.log('Fecha corregida: ' + c.title + ' → ' + fechaLocal_(k, mod, semana)); }
      catch (e) { Logger.log('No corregí «' + c.title + '»: ' + e.message); }
    });
    tok = w.nextPageToken;
  } while (tok);
  Logger.log('Tareas con fecha corregida: ' + n);
}
