/**
 * ============================================================================
 *  ESCUELA DE INGENIERÍA ENTALPIA · Construcción del aula en Classroom
 *  Programa: Ingeniería en Vaporización de GLP ENTALPIA (Nivel Ingeniería)
 *  Hub de Ingeniería Pioneer's · un desarrollo de Industrias I.A. Col
 * ----------------------------------------------------------------------------
 *  ARCHIVO GENERADO por build.py a partir de plan_estudios.json. No lo edites
 *  a mano: cambia el JSON y vuelve a compilar.
 *
 *  ESTE PROGRAMA USA UN AULA QUE YA EXISTE (código de clase en
 *  plan_estudios.json → classroom.codigoClase). No crea un aula nueva: la
 *  busca entre las clases donde eres docente y la llena.
 *
 *  CÓMO USARLO (una sola vez, con la cuenta Pioneer's DUEÑA/DOCENTE del aula):
 *   1. https://script.google.com → Nuevo proyecto → pega este archivo.
 *   2. Servicios (+) → agrega "Google Classroom API" (identificador: Classroom).
 *   3. Ejecuta prepararAulaVaporizadores() y autoriza (Classroom y Forms).
 *   4. En "Registro de ejecución" quedan el ID, el enlace y el código del aula:
 *      copia el ID en plan_estudios.json → classroom.courseId y compila.
 *   Si lo ejecutas otra vez no duplica nada: avisa y se detiene. Para forzar
 *   una reconstrucción ejecuta olvidarConstruccion() (no borra lo creado).
 *
 *  Qué hace:
 *   - Renombra el aula y pone la descripción del programa.
 *   - Calificación ponderada por categorías (15/30/15/30/10).
 *   - Un tema por módulo (M0 … M6 y Proyecto de grado), en orden.
 *   - Por asignatura: un MATERIAL (guía + enlaces) y una TAREA de laboratorio.
 *   - Por módulo: CUESTIONARIO autocalificable en Google Forms, RETO DE
 *     FLUIDEZ y PROYECTO INTEGRADOR.
 *   Las tareas quedan en BORRADOR: son las plantillas de las cohortes.
 *   Lo que ya hubiera en el aula NO se borra; se lista en el registro.
 * ============================================================================
 */

var PLAN = /*__PLAN__*/null;
var BASE = 'https://desarrollosdeia.org/CursosPlataforma/';
var PAGINA = BASE + '__PAGINA__';
var ESTADO_TAREAS = 'DRAFT';   // las tareas en borrador son las plantillas de las cohortes

/** Busca el aula existente por su código de clase (o por su ID si ya se conoce). */
function buscarAulaVap_() {
  var C = PLAN.classroom, props = PropertiesService.getScriptProperties();
  var id = C.courseId || props.getProperty('VAP_CURSO_ID');
  if (id) { try { return Classroom.Courses.get(id); } catch (e) { Logger.log('ID guardado no válido, se busca por código: ' + e.message); } }
  var tok, codigo = String(C.codigoClase || '').trim();
  if (!codigo) throw new Error('Falta classroom.codigoClase en plan_estudios.json');
  do {
    var r = Classroom.Courses.list({ teacherId: 'me', pageSize: 100, pageToken: tok });
    var hit = (r.courses || []).filter(function (c) { return c.enrollmentCode === codigo; })[0];
    if (hit) { props.setProperty('VAP_CURSO_ID', hit.id); return hit; }
    tok = r.nextPageToken;
  } while (tok);
  throw new Error('No encontré un aula con el código ' + codigo + ' donde seas docente. Ejecuta el script con la cuenta dueña del aula.');
}

function prepararAulaVaporizadores() {
  var C = PLAN.classroom, P = PLAN.programa, props = PropertiesService.getScriptProperties();
  var curso = buscarAulaVap_(), id = curso.id;
  Logger.log('Aula encontrada: ' + curso.name + ' · ID ' + id + ' · código ' + curso.enrollmentCode);
  if (props.getProperty('VAP_CONSTRUIDA_' + id)) {
    Logger.log('Esta aula ya se construyó el ' + props.getProperty('VAP_CONSTRUIDA_' + id) + '. No se duplica nada. Usa olvidarConstruccion() si de verdad quieres repetir.');
    return { id: id, url: curso.alternateLink, codigo: curso.enrollmentCode };
  }
  var previos = Classroom.Courses.Topics.list(id).topic || [];
  var nombresProg = PLAN.modulos.map(function (m) { return m.id + ' · ' + m.nombre + ' (' + m.codigo + ')'; });
  previos.filter(function (t) { return nombresProg.indexOf(t.name) >= 0; }).forEach(function (t) { limpiarTema_(id, t.topicId, t.name); });
  previos = previos.filter(function (t) { return nombresProg.indexOf(t.name) < 0; });
  if (previos.length) Logger.log('El aula ya tenía ' + previos.length + ' tema(s); se conservan: ' + previos.map(function (t) { return t.name; }).join(' | '));

  try {
    Classroom.Courses.patch({
      name: C.nombreAula, section: C.seccion, room: C.sala,
      descriptionHeading: P.nombre + ' · ' + P.escuela,
      description: P.lema + '\n\nModalidad: ' + P.modalidad + '\nIntensidad: ' + P.horasTotales +
        ' h · ' + P.creditos + '\nEscala: ' + P.escala + '\n\nPensum completo: ' + PAGINA +
        '\n\n' + P.notaInstitucional
    }, id, { updateMask: 'name,section,room,descriptionHeading,description' });
  } catch (e) { Logger.log('No se pudo actualizar nombre/descripción (hazlo a mano): ' + e.message); }
  if (curso.courseState === 'PROVISIONED') {
    try { Classroom.Courses.patch({ courseState: 'ACTIVE' }, id, { updateMask: 'courseState' }); }
    catch (e) { Logger.log('Activa el aula manualmente desde Classroom: ' + e.message); }
  }

  var cat = configurarCalificaciones_(id);

  // Classroom muestra arriba lo más reciente: se crea en orden inverso.
  var mods = PLAN.modulos.slice().reverse();
  mods.forEach(function (m) { crearModulo_(id, m, cat); });

  Classroom.Courses.CourseWorkMaterials.create({
    title: '📘 Pensum, reglamento y evaluación del programa',
    description: 'Consulta aquí el plan de estudios interactivo: módulos, temas, retos de fluidez, rúbricas y prueba diagnóstica.',
    materials: [{ link: { url: PAGINA } }],
    state: 'PUBLISHED'
  }, id);

  Classroom.Courses.Announcements.create({
    text: '¡Bienvenidos a la ' + P.escuela + '! 🎓\n\n1) Presenta la prueba diagnóstica en ' + PAGINA +
      '#diagnostico\n2) Empieza por el tema M0 · Inducción.\n3) Ten a mano VaporGLP, el módulo GLP líquido e Isoflux: cada clase termina dentro del software.\n4) Lleva tu bitácora técnica desde el primer día.',
    state: 'PUBLISHED'
  }, id);

  if (PLAN.materialesPrevios) {
    Logger.log('MATERIALES PREVIOS DEL AULA · ' + PLAN.materialesPrevios.nota);
    PLAN.materialesPrevios.items.forEach(function (x) {
      Logger.log(' • «' + x.titulo + '» (tema ' + x.temaViejo + ') → muévelo al tema ' + x.destino + '. ' + x.nota);
    });
  }
  props.setProperty('VAP_CONSTRUIDA_' + id, new Date().toISOString());
  props.setProperty('VAP_CURSO_ID', id);
  var c = Classroom.Courses.get(id);
  Logger.log('ID DEL AULA (copiar en classroom.courseId): ' + id);
  Logger.log('ENLACE DEL AULA: ' + c.alternateLink);
  Logger.log('CÓDIGO DE CLASE: ' + c.enrollmentCode);
  return { id: id, url: c.alternateLink, codigo: c.enrollmentCode };
}

function configurarCalificaciones_(id) {
  var cat = {};
  try {
    var cats = PLAN.evaluacion.map(function (e) {
      return { name: e.componente, weight: e.peso * 10000 };
    });
    var r = Classroom.Courses.patch({
      gradebookSettings: { calculationType: 'WEIGHTED_CATEGORIES', gradeCategories: cats }
    }, id, { updateMask: 'gradebookSettings' });
    (r.gradebookSettings.gradeCategories || []).forEach(function (g) { cat[g.name] = g; });
  } catch (e) {
    Logger.log('Configura las categorías ponderadas a mano en Configuración ▸ Calificaciones: ' + e.message);
  }
  return cat;
}

function catDe_(cat, n) {
  var nombre = PLAN.evaluacion[n].componente;
  return cat[nombre] ? { id: cat[nombre].id } : undefined;
}

/** Quita la marca de construcción para poder repetir prepararAulaVaporizadores(). No borra nada del aula. */
function olvidarConstruccion() {
  var props = PropertiesService.getScriptProperties();
  Object.keys(props.getProperties()).forEach(function (k) { if (k.indexOf('VAP_CONSTRUIDA_') === 0) props.deleteProperty(k); });
  Logger.log('Listo: la próxima ejecución volverá a crear temas y tareas (revisa duplicados).');
}

function abs_(u) { if (/^https?:/i.test(u)) return u; return encodeURI('https://desarrollosdeia.org/' + u.replace(/^\.\.\//, '')).replace(/'/g, '%27'); }

/** Classroom no acepta enlaces de Drive como adjunto sin permiso de Drive: van en el texto. */
function esDrive_(u) { return /drive\.google\.com|docs\.google\.com/i.test(u); }
function enlacesDe_(a) {
  return a.herramientas.filter(function (h) { return !esDrive_(h.url); })
    .map(function (h) { return { link: { url: abs_(h.url), title: h.nombre } }; }).slice(0, 19);
}
function textoDrive_(a) {
  var d = a.herramientas.filter(function (h) { return esDrive_(h.url); });
  return d.length ? '\n\nLecturas del Hub (Drive):\n' + d.map(function (h) { return '• ' + h.nombre + ': ' + h.url; }).join('\n') : '';
}

/** Borra un tema del programa que quedó a medias (solo lo que creó este proyecto) para rehacerlo limpio. */
function limpiarTema_(id, topicId, nombre) {
  var borrados = 0;
  [Classroom.Courses.CourseWork, Classroom.Courses.CourseWorkMaterials].forEach(function (svc, k) {
    var tok;
    do {
      var r = k === 0 ? svc.list(id, { courseWorkStates: ['DRAFT', 'PUBLISHED'], pageSize: 100, pageToken: tok })
                      : svc.list(id, { courseWorkMaterialStates: ['DRAFT', 'PUBLISHED'], pageSize: 100, pageToken: tok });
      ((k === 0 ? r.courseWork : r.courseWorkMaterial) || []).forEach(function (x) {
        if (x.topicId !== topicId) return;
        try { svc.remove(id, x.id); borrados++; } catch (e) { Logger.log('No pude borrar «' + x.title + '»: ' + e.message); }
      });
      tok = r.nextPageToken;
    } while (tok);
  });
  try { Classroom.Courses.Topics.remove(id, topicId); } catch (e) { Logger.log('No pude borrar el tema ' + nombre + ': ' + e.message); }
  Logger.log('Tema a medias limpiado: ' + nombre + ' (' + borrados + ' elementos)');
}

function crearTarea_(id, obj, categoria) {
  if (categoria) obj.gradeCategory = categoria;
  try { return Classroom.Courses.CourseWork.create(obj, id); }
  catch (e) {
    if (categoria) { delete obj.gradeCategory; return Classroom.Courses.CourseWork.create(obj, id); }
    throw e;
  }
}

function crearModulo_(id, m, cat) {
  var tema = Classroom.Courses.Topics.create({ name: m.id + ' · ' + m.nombre + ' (' + m.codigo + ')' }, id);
  var t = tema.topicId;

  // Orden inverso dentro del tema: proyecto, reto, cuestionario y luego asignaturas.
  crearTarea_(id, {
    title: '🏗️ Proyecto integrador ' + m.id,
    description: m.proyecto + '\n\nEntrega: enlace al proyecto en el SGC + memoria de cálculo (PDF) y archivos .json de VaporGLP / GLP líquido / Isoflux.\nSe califica con la rúbrica del programa (' + PAGINA + '#evaluacion).',
    workType: 'ASSIGNMENT', maxPoints: 50, topicId: t, state: ESTADO_TAREAS
  }, catDe_(cat, 3));

  crearTarea_(id, {
    title: '⏱️ Reto de fluidez ' + m.id,
    description: m.reto.tarea + '\n\nTiempos objetivo → Oro: ' + m.reto.oro + ' · Plata: ' + m.reto.plata + ' · Bronce: ' + m.reto.bronce +
      '\nUsa el cronómetro del módulo en ' + PAGINA + '#pensum y entrega una grabación de pantalla o captura del resultado con el tiempo.',
    workType: 'ASSIGNMENT', maxPoints: 50, topicId: t, state: ESTADO_TAREAS
  }, catDe_(cat, 2));

  if (m.quiz && m.quiz.length) {
    var form = crearCuestionario_(m);
    crearTarea_(id, {
      title: '📝 Autoevaluación ' + m.id + ' · ' + m.nombre,
      description: 'Cuestionario autocalificable con explicación de cada respuesta. Aprobado con 70 %.',
      workType: 'ASSIGNMENT', maxPoints: 50, topicId: t, state: ESTADO_TAREAS,
      materials: [{ link: { url: form.getPublishedUrl(), title: 'Cuestionario ' + m.id } }]
    }, catDe_(cat, 0));
  }

  m.asignaturas.slice().reverse().forEach(function (a) {
    var enlaces = enlacesDe_(a);
    crearTarea_(id, {
      title: '🧪 Laboratorio ' + a.codigo + ' · ' + a.nombre,
      description: a.practica + '\n\nEntrega: el .json del modelo (VaporGLP, GLP líquido o Isoflux) y las capturas o PDF solicitados. Registra tus decisiones en la bitácora.' + textoDrive_(a),
      workType: 'ASSIGNMENT', maxPoints: 50, topicId: t, state: ESTADO_TAREAS, materials: enlaces
    }, catDe_(cat, 1));

    Classroom.Courses.CourseWorkMaterials.create({
      title: '📘 ' + a.codigo + ' · ' + a.nombre + ' (' + a.horas + ' h)',
      description: 'Temas:\n• ' + a.temas.join('\n• ') + '\n\nHerramientas: abre los enlaces adjuntos. Ayuda integrada y memoria de cálculo de cada herramienta.' + textoDrive_(a),
      topicId: t, state: 'PUBLISHED', materials: enlaces
    }, id);
  });

  Classroom.Courses.CourseWorkMaterials.create({
    title: '🎯 ' + m.id + ' · Objetivo, insignia y plan del módulo',
    description: m.objetivo + '\n\nDuración: ' + m.semanas + ' semana(s) · ' + m.horas + ' h\nInsignia: ' + m.insignia +
      '\nProyecto integrador: ' + m.proyecto,
    topicId: t, state: 'PUBLISHED', materials: [{ link: { url: PAGINA + '#pensum' } }]
  }, id);
  Logger.log('Tema creado: ' + m.id);
}

function crearCuestionario_(m) {
  var f = FormApp.create('ENTALPIA Vaporización · Autoevaluación ' + m.id + ' · ' + m.nombre);
  f.setIsQuiz(true)
    .setDescription('Escuela de Ingeniería ENTALPIA · Vaporización de GLP · ' + m.codigo + '. Responde y revisa la explicación de cada pregunta.')
    .setCollectEmail(true)
    .setLimitOneResponsePerUser(false)
    .setShowLinkToRespondAgain(true);
  m.quiz.forEach(function (q) {
    var it = f.addMultipleChoiceItem();
    it.setTitle(q.p).setPoints(10).setRequired(true)
      .setChoices(q.o.map(function (o, k) { return it.createChoice(o, k === q.c); }));
    var fb = FormApp.createFeedback().setText(q.e).build();
    it.setFeedbackForCorrect(fb).setFeedbackForIncorrect(fb);
  });
  return f;
}

/**
 * Pone la categoría de calificación a las tareas plantilla (borrador) del programa.
 * Classroom no permite cambiar la categoría de una tarea ya creada, así que cada
 * plantilla se RECREA con su categoría (mismo tema, texto, enlaces y orden) y se
 * borra la original. Los materiales del tema se recrean también para conservar el orden.
 * Requisito: las categorías deben existir en Configuración ▸ Calificaciones con los
 * mismos nombres que la evaluación del programa.
 */
function arreglarCalificaciones() {
  var id = buscarAulaVap_().id;
  var cat = {};
  ((Classroom.Courses.get(id).gradebookSettings || {}).gradeCategories || []).forEach(function (g) { cat[g.name] = g.id; });
  var faltan = PLAN.evaluacion.filter(function (e) { return !cat[e.componente]; }).map(function (e) { return e.componente; });
  if (faltan.length) { Logger.log('Faltan categorías en el aula: ' + faltan.join(' | ') + '. Créalas y repite.'); return; }
  var mapa = [['📝', 0], ['🧪', 1], ['⏱️', 2], ['🏗️', 3]];
  var catDe = function (t) { var k = mapa.filter(function (x) { return t.indexOf(x[0]) === 0; })[0]; return k ? cat[PLAN.evaluacion[k[1]].componente] : null; };
  var nombresProg = PLAN.modulos.map(function (m) { return m.id + ' · ' + m.nombre + ' (' + m.codigo + ')'; });
  var temas = (Classroom.Courses.Topics.list(id).topic || []).filter(function (t) { return nombresProg.indexOf(t.name) >= 0; });
  var todos = [], tok;
  do { var w = Classroom.Courses.CourseWork.list(id, { courseWorkStates: ['DRAFT'], pageSize: 100, pageToken: tok }); todos = todos.concat((w.courseWork || []).map(function (x) { x._k = 'cw'; return x; })); tok = w.nextPageToken; } while (tok);
  do { var r = Classroom.Courses.CourseWorkMaterials.list(id, { courseWorkMaterialStates: ['PUBLISHED', 'DRAFT'], pageSize: 100, pageToken: tok }); todos = todos.concat((r.courseWorkMaterial || []).map(function (x) { x._k = 'mat'; return x; })); tok = r.nextPageToken; } while (tok);
  var n = 0, sinCambio = 0;
  temas.forEach(function (t) {
    var items = todos.filter(function (x) { return x.topicId === t.topicId; });
    var pendientes = items.filter(function (x) { return x._k === 'cw' && catDe(x.title) && !(x.gradeCategory && x.gradeCategory.id === catDe(x.title)); });
    if (!pendientes.length) { sinCambio++; return; }
    items.sort(function (a, b) { return a.creationTime < b.creationTime ? -1 : 1; });
    items.forEach(function (x) {
      var mats = (x.materials || []).filter(function (m) { return m.link || m.form; }).map(function (m) {
        return m.link ? { link: { url: m.link.url, title: m.link.title } } : { link: { url: m.form.formUrl, title: m.form.title } };
      });
      try {
        if (x._k === 'cw') {
          var o = { title: x.title, description: x.description, workType: x.workType, maxPoints: x.maxPoints, topicId: t.topicId, state: 'DRAFT', materials: mats };
          if (catDe(x.title)) o.gradeCategory = { id: catDe(x.title) };
          Classroom.Courses.CourseWork.create(o, id); Classroom.Courses.CourseWork.remove(id, x.id);
        } else {
          Classroom.Courses.CourseWorkMaterials.create({ title: x.title, description: x.description, topicId: t.topicId, state: x.state, materials: mats }, id);
          Classroom.Courses.CourseWorkMaterials.remove(id, x.id);
        }
        n++;
      } catch (e) { Logger.log('No recreé «' + x.title + '»: ' + e.message); }
    });
    Logger.log('Tema listo con categorías: ' + t.name);
  });
  Logger.log('Elementos recreados: ' + n + ' · temas que ya estaban bien: ' + sinCambio);
}
