/**
 * ============================================================================
 *  ESCUELA DE INGENIERÍA ENTALPIA · Creador automático del aula en Classroom
 *  Programa: Ingeniería en Software ENTALPIA (Nivel Ingeniería)
 *  Hub de Ingeniería Pioneer's · un desarrollo de Industrias I.A. Col
 * ----------------------------------------------------------------------------
 *  ARCHIVO GENERADO por build.py a partir de plan_estudios.json. No lo edites
 *  a mano: cambia el JSON y vuelve a compilar.
 *
 *  CÓMO USARLO (una sola vez, con la cuenta Pioneer's del docente):
 *   1. https://script.google.com → Nuevo proyecto → pega este archivo.
 *   2. Servicios (+) → agrega "Google Classroom API" (identificador: Classroom).
 *   3. Ejecuta crearAulaEntalpia() y autoriza los permisos.
 *   4. En "Registro de ejecución" quedan el enlace y el código de la clase:
 *      cópialos en plan_estudios.json → "classroom" y publica de nuevo la página.
 *
 *  Qué crea:
 *   - El aula, con calificación ponderada por categorías (15/30/15/30/10).
 *   - Un tema por módulo (M0 … M6 y Proyecto de grado), en orden.
 *   - Por asignatura: un MATERIAL (guía + enlaces a las herramientas) y una
 *     TAREA de laboratorio.
 *   - Por módulo: un CUESTIONARIO autocalificable en Google Forms, el RETO DE
 *     FLUIDEZ y el PROYECTO INTEGRADOR.
 *   Las tareas quedan en BORRADOR para que el docente fije fechas y publique.
 * ============================================================================
 */

var PLAN = /*__PLAN__*/null;
var BASE = 'https://desarrollosdeia.org/CursosPlataforma/';
var PAGINA = BASE + 'Programa_Ingenieria_Software_ENTALPIA.html';
var ESTADO_TAREAS = 'DRAFT';   // cambia a 'PUBLISHED' si quieres publicar de una vez

function crearAulaEntalpia() {
  var C = PLAN.classroom, P = PLAN.programa;
  var curso = Classroom.Courses.create({
    name: C.nombreAula,
    section: C.seccion,
    room: C.sala,
    descriptionHeading: P.nombre + ' · ' + P.escuela,
    description: P.lema + '\n\nModalidad: ' + P.modalidad + '\nIntensidad: ' + P.horasTotales +
      ' h · ' + P.creditos + '\nEscala: ' + P.escala + '\n\nPensum completo: ' + PAGINA +
      '\n\n' + P.notaInstitucional,
    ownerId: 'me',
    courseState: 'PROVISIONED'
  });
  var id = curso.id;
  Logger.log('Aula creada: ' + id);
  try { Classroom.Courses.patch({ courseState: 'ACTIVE' }, id, { updateMask: 'courseState' }); }
  catch (e) { Logger.log('Activa el aula manualmente desde Classroom: ' + e.message); }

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
      '#diagnostico\n2) Empieza por el tema M0 · Inducción.\n3) Lleva tu bitácora técnica desde el primer día.',
    state: 'PUBLISHED'
  }, id);

  var c = Classroom.Courses.get(id);
  Logger.log('ENLACE DEL AULA: ' + c.alternateLink);
  Logger.log('CÓDIGO DE CLASE: ' + c.enrollmentCode);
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

function abs_(u) { return encodeURI('https://desarrollosdeia.org/' + u.replace(/^\.\.\//, '')).replace(/'/g, '%27'); }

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
    description: m.proyecto + '\n\nEntrega: enlace al proyecto en el SGC + PDF/JSON del plano.\nSe califica con la rúbrica del programa (' + PAGINA + '#evaluacion).',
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
    var enlaces = a.herramientas.map(function (h) { return { link: { url: abs_(h.url), title: h.nombre } }; }).slice(0, 19);
    crearTarea_(id, {
      title: '🧪 Laboratorio ' + a.codigo + ' · ' + a.nombre,
      description: a.practica + '\n\nEntrega: archivo .json del plano y las capturas o PDF solicitados. Registra tus decisiones en la bitácora.',
      workType: 'ASSIGNMENT', maxPoints: 50, topicId: t, state: ESTADO_TAREAS, materials: enlaces
    }, catDe_(cat, 1));

    Classroom.Courses.CourseWorkMaterials.create({
      title: '📘 ' + a.codigo + ' · ' + a.nombre + ' (' + a.horas + ' h)',
      description: 'Temas:\n• ' + a.temas.join('\n• ') + '\n\nHerramientas: abre los enlaces adjuntos. Manual técnico de Isoflux en la plataforma.',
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
  var f = FormApp.create('ENTALPIA · Autoevaluación ' + m.id + ' · ' + m.nombre);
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
