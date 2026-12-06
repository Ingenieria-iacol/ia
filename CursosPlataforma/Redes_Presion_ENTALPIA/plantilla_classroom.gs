/**
 * ============================================================================
 *  ESCUELA DE INGENIERÍA ENTALPIA · Montaje del programa en un aula EXISTENTE
 *  Programa: Diseño y Modelado de Redes a Presión (Nivel Ingeniería)
 *  Hub de Ingeniería Pioneer's · un desarrollo de Industrias I.A. Col
 * ----------------------------------------------------------------------------
 *  ARCHIVO GENERADO por build.py a partir de plan_estudios.json. No lo edites
 *  a mano: cambia el JSON y vuelve a compilar.
 *
 *  A diferencia del programa de Software, este script NO crea un aula nueva:
 *  usa la clase que ya existe con el código de plan_estudios.json →
 *  classroom.codigoClase (tzhs3pga) y la llena con el programa.
 *
 *  CÓMO USARLO (una sola vez, con la cuenta Pioneer's que es docente del aula):
 *   1. https://script.google.com → Nuevo proyecto → pega este archivo.
 *   2. Servicios (+) → agrega "Google Classroom API" (identificador: Classroom).
 *   3. Ejecuta poblarAulaRedes() y autoriza los permisos (Classroom y Forms).
 *   4. En "Registro de ejecución" quedan el enlace, el código y el ID del aula:
 *      cópialos en plan_estudios.json → "classroom" y publica de nuevo la página.
 *
 *  Qué hace en el aula:
 *   - Actualiza nombre, sección, sala y descripción con los datos del programa.
 *   - Calificación ponderada por categorías (15/30/15/30/10).
 *   - Un tema por módulo (M0 … M6 y Proyecto de grado), en orden.
 *   - Por asignatura: un MATERIAL (guía + enlaces) y una TAREA de laboratorio.
 *   - Por módulo: CUESTIONARIO autocalificable en Google Forms, RETO DE CÁLCULO
 *     y PROYECTO INTEGRADOR.
 *   - En M3: el ATLAS DE ECUACIONES DE FLUJO (diferencias, usos y aplicaciones).
 *   Las tareas quedan en BORRADOR: son las plantillas de las cohortes semanales.
 *   Si lo ejecutas dos veces no duplica nada (usa FORZAR = true para repetir).
 * ============================================================================
 */

var PLAN = /*__PLAN__*/null;
var BASE = 'https://desarrollosdeia.org/CursosPlataforma/';
var PAGINA = BASE + 'Programa_Redes_Presion_ENTALPIA.html';
var ESTADO_TAREAS = 'DRAFT';   // plantillas de cohorte: no las publiques
var FORZAR = false;            // true = volver a crear el contenido aunque ya exista

/** Busca el aula por su código de clase entre las clases donde eres docente. */
function buscarAula_(codigo) {
  var props = PropertiesService.getScriptProperties();
  var guardado = props.getProperty('CURSO_ID');
  if (guardado) return guardado;
  if (PLAN.classroom.courseId) return PLAN.classroom.courseId;
  var tok, cod = String(codigo).toLowerCase();
  do {
    var r = Classroom.Courses.list({ teacherId: 'me', pageSize: 100, pageToken: tok });
    var c = (r.courses || []).filter(function (x) { return String(x.enrollmentCode || '').toLowerCase() === cod; })[0];
    if (c) { props.setProperty('CURSO_ID', c.id); return c.id; }
    tok = r.nextPageToken;
  } while (tok);
  throw new Error('No encontré un aula con el código ' + codigo + ' donde seas docente. Ejecuta con la cuenta que administra esa clase.');
}

function poblarAulaRedes() {
  var C = PLAN.classroom, P = PLAN.programa;
  var id = buscarAula_(C.codigoClase);
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('poblado_' + id) && !FORZAR) {
    var c0 = Classroom.Courses.get(id);
    Logger.log('Este aula ya tiene el programa (se montó el ' + props.getProperty('poblado_' + id) + '). No se duplicó nada.');
    Logger.log('ENLACE DEL AULA: ' + c0.alternateLink + '\nCÓDIGO DE CLASE: ' + c0.enrollmentCode + '\nID DEL AULA: ' + id);
    return;
  }
  Logger.log('Aula encontrada: ' + id);

  try {
    Classroom.Courses.patch({
      name: C.nombreAula,
      section: C.seccion,
      room: C.sala,
      descriptionHeading: P.nombre + ' · ' + P.escuela,
      description: P.lema + '\n\nModalidad: ' + P.modalidad + '\nIntensidad: ' + P.horasTotales +
        ' h · ' + P.creditos + '\nEscala: ' + P.escala + '\n' + C.cohortes + '\n\nPensum completo: ' + PAGINA +
        '\n\n' + P.notaInstitucional
    }, id, { updateMask: 'name,section,room,descriptionHeading,description' });
  } catch (e) { Logger.log('No pude actualizar los datos del aula (hazlo a mano si quieres): ' + e.message); }
  try {
    if (Classroom.Courses.get(id).courseState === 'PROVISIONED')
      Classroom.Courses.patch({ courseState: 'ACTIVE' }, id, { updateMask: 'courseState' });
  } catch (e) { Logger.log('Activa el aula manualmente desde Classroom: ' + e.message); }

  var cat = configurarCalificaciones_(id);

  // Classroom muestra arriba lo más reciente: se crea en orden inverso.
  var mods = PLAN.modulos.slice().reverse();
  mods.forEach(function (m) { crearModulo_(id, m, cat); });

  Classroom.Courses.CourseWorkMaterials.create({
    title: '📘 Pensum, reglamento y evaluación del programa',
    description: 'Plan de estudios interactivo: módulos, temas, atlas de ecuaciones de flujo, retos de cálculo, rúbricas, calendario de tu cohorte y prueba diagnóstica.',
    materials: [{ link: { url: PAGINA } }],
    state: 'PUBLISHED'
  }, id);

  Classroom.Courses.Announcements.create({
    text: '¡Bienvenidos al programa ' + P.nombre + ' de la ' + P.escuela + '! 🎓\n\n1) Presenta la prueba diagnóstica en ' + PAGINA +
      '#diagnostico\n2) Empieza por el tema M0 · Inducción.\n3) Lleva tu bitácora técnica desde el primer día: hipótesis, ecuación elegida y por qué.\n\n' + C.cohortes,
    state: 'PUBLISHED'
  }, id);

  props.setProperty('poblado_' + id, new Date().toISOString());
  var c = Classroom.Courses.get(id);
  Logger.log('ENLACE DEL AULA: ' + c.alternateLink);
  Logger.log('CÓDIGO DE CLASE: ' + c.enrollmentCode);
  Logger.log('ID DEL AULA: ' + id);
  return { id: id, url: c.alternateLink, codigo: c.enrollmentCode };
}

function configurarCalificaciones_(id) {
  var cat = {};
  try {
    var cats = PLAN.evaluacion.map(function (e) {
      return { name: e.componente, weight: e.peso * 10000, defaultGradeDenominator: 50 };
    });
    var r = Classroom.Courses.patch({
      gradebookSettings: { calculationType: 'WEIGHTED_CATEGORIES', displaySetting: 'SHOW_OVERALL_GRADE', gradeCategories: cats }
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

function abs_(u) { return encodeURI('https://desarrollosdeia.org/' + u.replace(/^\.\.\//, '')).replace(/'/g, '%27').replace(/%23/g, '#'); }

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
    description: m.proyecto + '\n\nEntrega: memoria de cálculo (PDF) + enlace al proyecto en el SGC + .json del modelo.\nSe califica con la rúbrica del programa (' + PAGINA + '#evaluacion).',
    workType: 'ASSIGNMENT', maxPoints: 50, topicId: t, state: ESTADO_TAREAS
  }, catDe_(cat, 3));

  crearTarea_(id, {
    title: '⏱️ Reto de cálculo ' + m.id,
    description: m.reto.tarea + '\n\nTiempos objetivo → Oro: ' + m.reto.oro + ' · Plata: ' + m.reto.plata + ' · Bronce: ' + m.reto.bronce +
      '\nUsa el cronómetro del módulo en ' + PAGINA + '#pensum y entrega la hoja del cálculo y una captura con el tiempo.',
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
    var enlaces = a.herramientas.map(function (h) { return { link: { url: abs_(h.url), title: h.nombre } }; }).slice(0, 19);
    crearTarea_(id, {
      title: '🧪 Laboratorio ' + a.codigo + ' · ' + a.nombre,
      description: a.practica + '\n\nEntrega: hoja de cálculo con unidades, el .json del modelo y la memoria o capturas solicitadas. Registra en la bitácora la ecuación usada y por qué.',
      workType: 'ASSIGNMENT', maxPoints: 50, topicId: t, state: ESTADO_TAREAS, materials: enlaces
    }, catDe_(cat, 1));

    Classroom.Courses.CourseWorkMaterials.create({
      title: '📘 ' + a.codigo + ' · ' + a.nombre + ' (' + a.horas + ' h)',
      description: 'Temas:\n• ' + a.temas.join('\n• ') + '\n\nHerramientas: abre los enlaces adjuntos. Fundamento matemático en el manual técnico de Isoflux.',
      topicId: t, state: 'PUBLISHED', materials: enlaces
    }, id);
  });

  if (m.id === 'M3' && PLAN.ecuaciones && PLAN.ecuaciones.length) crearAtlas_(id, t);

  Classroom.Courses.CourseWorkMaterials.create({
    title: '🎯 ' + m.id + ' · Objetivo, insignia y plan del módulo',
    description: m.objetivo + '\n\nDuración: ' + m.semanas + ' semana(s) · ' + m.horas + ' h\nInsignia: ' + m.insignia +
      '\nProyecto integrador: ' + m.proyecto,
    topicId: t, state: 'PUBLISHED', materials: [{ link: { url: PAGINA + '#pensum' } }]
  }, id);
  Logger.log('Tema creado: ' + m.id);
}

/** Atlas de ecuaciones: un material por régimen, con diferencias, usos y aplicaciones. */
function crearAtlas_(id, t) {
  var grupos = [
    ['AP', '📐 Atlas III · Alta presión, ecuación general y líquidos'],
    ['MP', '📐 Atlas II · Media presión (forma cuadrática P₁² − P₂²)'],
    ['BP', '📐 Atlas I · Baja presión (forma lineal P₁ − P₂)']
  ];
  grupos.forEach(function (g) {
    // Cada ecuación va en su grupo principal; las generales (3+ regímenes) van al Atlas III.
    var lista = PLAN.ecuaciones.filter(function (e) {
      var primero = e.regimen.length >= 3 ? 'AP' : ['BP', 'MP', 'AP'].filter(function (r) { return e.regimen.indexOf(r) >= 0; })[0];
      return primero === g[0];
    });
    var txt = lista.map(function (e) {
      return '■ ' + e.nombre + ' — ' + e.autor + (e.anio !== '—' ? ' (' + e.anio + ')' : '') +
        '\nForma: ' + e.forma + ' · Familia: ' + e.familia + ' · ΔP ∝ Q^' + e.expQ + ' / D^' + e.expD +
        '\nFórmula: ' + e.formula + '\nUnidades: ' + e.unidades +
        '\nCuándo usarla: ' + e.aplica + '\nVentajas: ' + e.ventajas + '\nLímites: ' + e.limites;
    }).join('\n\n');
    var intro = g[0] === 'BP'
      ? 'En baja presión (≲ 50–100 mbar) la densidad casi no cambia: la caída se calcula como diferencia lineal P₁ − P₂.\n\n'
      : g[0] === 'MP'
        ? 'Por encima de ≈ 100 mbar la densidad cambia a lo largo del tramo: se usa P₁² − P₂² con presiones ABSOLUTAS.\n\n'
        : 'Ecuaciones de transporte de gran diámetro, la ecuación general con Colebrook-White (referencia de verificación) y Darcy-Weisbach para líquidos.\n\n';
    Classroom.Courses.CourseWorkMaterials.create({
      title: g[1],
      description: intro + txt + '\n\nRegla de oro: la ecuación se elige por su dominio de validez (fluido, presión, diámetro, régimen y norma), nunca por el resultado más favorable.',
      topicId: t, state: 'PUBLISHED', materials: [{ link: { url: PAGINA + '#ecuaciones', title: 'Atlas interactivo de ecuaciones' } }]
    }, id);
  });
}

function crearCuestionario_(m) {
  var f = FormApp.create('ENTALPIA · Redes a Presión · Autoevaluación ' + m.id + ' · ' + m.nombre);
  f.setIsQuiz(true)
    .setDescription('Escuela de Ingeniería ENTALPIA · ' + m.codigo + '. Responde y revisa la explicación de cada pregunta.')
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

/** Categorías ponderadas: si la API no deja crearlas (pasa en algunas cuentas), créalas a mano en
 *  Configuración ▸ Calificaciones con los mismos nombres y pesos y ejecuta esta función: asigna
 *  la categoría a cada tarea plantilla según su ícono (📝 🧪 ⏱️ 🏗️). */
function arreglarCalificaciones() {
  var id = buscarAula_(PLAN.classroom.codigoClase);
  var actual = Classroom.Courses.get(id).gradebookSettings;
  Logger.log('Configuración actual: ' + JSON.stringify(actual));
  var cats = PLAN.evaluacion.map(function (e) { return { name: e.componente, weight: e.peso * 10000 }; });
  var r = (actual && actual.gradeCategories && actual.gradeCategories.length) ? { gradebookSettings: actual } : null;
  try { if (!r) r = Classroom.Courses.patch({ gradebookSettings: { calculationType: 'WEIGHTED_CATEGORIES', gradeCategories: cats } }, id, { updateMask: 'gradebookSettings' }); }
  catch (e) { Logger.log('La API no permitió crear las categorías: ' + e.message); }
  if (!r) { Logger.log('Créalas a mano en Configuración ▸ Calificaciones (mismos nombres y pesos) y vuelve a ejecutar esta función.'); return; }
  var cat = {};
  (r.gradebookSettings.gradeCategories || []).forEach(function (g) { cat[g.name] = g.id; });
  var mapa = [['📝', 0], ['🧪', 1], ['⏱️', 2], ['🏗️', 3]];
  var tok, n = 0;
  do {
    var w = Classroom.Courses.CourseWork.list(id, { courseWorkStates: ['DRAFT', 'PUBLISHED'], pageSize: 100, pageToken: tok });
    (w.courseWork || []).forEach(function (c) {
      var k = mapa.filter(function (x) { return c.title.indexOf(x[0]) === 0; })[0];
      var cid = k && cat[PLAN.evaluacion[k[1]].componente];
      if (!cid) return;
      try { Classroom.Courses.CourseWork.patch({ gradeCategory: { id: cid } }, id, c.id, { updateMask: 'gradeCategory' }); n++; }
      catch (e) { Logger.log('No asigné ' + c.title + ': ' + e.message); }
    });
    tok = w.nextPageToken;
  } while (tok);
  Logger.log('Tareas con categoría: ' + n);
}
