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

var PLAN = {
 "programa": {
  "nombre": "Ingeniería en Vaporización de GLP ENTALPIA",
  "escuela": "Escuela de Ingeniería ENTALPIA",
  "nivel": "Nivel Ingeniería",
  "lema": "Del líquido saturado al gas a la presión justa: calcula, selecciona, instala y opera vaporizadores de GLP con criterio de alta ingeniería.",
  "institucion": "Hub de Ingeniería Pioneer's · un desarrollo de Industrias I.A. Col",
  "version": "Pensum 2026-1 · v1.0",
  "modalidad": "Virtual, práctica y autodirigida, con aula permanente en Google Classroom",
  "escala": "0,0 – 5,0 · nota mínima de aprobación 3,5",
  "horasTotales": 218,
  "creditos": "4,5 créditos equivalentes (1 crédito = 48 h de trabajo académico)",
  "titulo": "Certificado de Dominio Profesional · Ingeniero en Vaporización de GLP ENTALPIA",
  "notaInstitucional": "La Escuela de Ingeniería ENTALPIA es un programa de formación de producto del Hub de Ingeniería Pioneer's. No es una institución de educación superior ni otorga títulos profesionales; el documento final es un Certificado de Dominio Profesional en el diseño y la verificación de sistemas de vaporización de GLP con el software ENTALPIA, que no reemplaza la matrícula profesional (COPNIA u otra) exigida para firmar diseños ni la certificación de un organismo de inspección acreditado. Las normas citadas (NFPA 58, NTC 3853, NTC 3853-1, NTC 4282 y resoluciones del MME) se estudian como referencia técnica: verifica siempre la edición y la vigencia antes de construir u operar."
 },
 "classroom": {
  "url": "https://classroom.google.com/c/NzAwMzUxNjg0MDE3",
  "codigoClase": "o7tizlio",
  "courseId": "700351684017",
  "nombreAula": "Ingeniería en Vaporización de GLP ENTALPIA · Cohorte 2026-1",
  "seccion": "Nivel Ingeniería",
  "sala": "Hub de Ingeniería Pioneer's · Aula virtual",
  "cohortes": "Cohortes semanales: cada estudiante inicia el lunes siguiente a su inscripción; entregas los domingos 23:59 (hora de Colombia), sin días de gracia."
 },
 "materialesPrevios": {
  "nota": "Materiales publicados en el aula en jul-2025 e integrados al pensum. Muévelos al tema indicado (menú ⋮ ▸ Editar ▸ Tema) y borra los temas viejos cuando queden vacíos.",
  "items": [
   {
    "titulo": "Que es un vaporizador",
    "temaViejo": "Introduccion",
    "destino": "M0",
    "nota": "Se conserva; se fusiona en clase con «Cómo funciona» (contenido muy parecido)."
   },
   {
    "titulo": "Como funciona un vaporizador",
    "temaViejo": "Introduccion",
    "destino": "M0",
    "nota": "Se conserva."
   },
   {
    "titulo": "Importancia de la vaporización",
    "temaViejo": "Introduccion",
    "destino": "M0",
    "nota": "Se conserva."
   },
   {
    "titulo": "Tipos de vaporizadores de GLP",
    "temaViejo": "Introduccion",
    "destino": "M3",
    "nota": "Se conserva. Revisa que cada descripción muestre el nombre del tipo (Baño de agua, Eléctrico, Fuego directo): en la lectura del aula solo se ven las descripciones."
   },
   {
    "titulo": "Partes de un vaporizador",
    "temaViejo": "Modulo 1",
    "destino": "M3",
    "nota": "Se conserva. Revisa que se vean los subtítulos de cada parte (Intercambiador de calor, Sistema de calentamiento, Control de temperatura, Dispositivos de seguridad): en la lectura del aula los párrafos aparecen sin ellos."
   },
   {
    "titulo": "Como elegir un vaporizador",
    "temaViejo": "Modulo 1",
    "destino": "M3",
    "nota": "Se conserva con dos precisiones: la altitud no cambia la presión de vapor absoluta (cambia la lectura manométrica y la combustión) y el de combustión directa usa el propio GLP como combustible."
   }
  ]
 },
 "perfilEgreso": [
  {
   "icono": "🌡️",
   "titulo": "Domina la termodinámica del GLP",
   "texto": "Predice presión de vapor, calor latente, punto de rocío y recondensación de mezclas propano–butano con Antoine, Raoult y Watson, y entiende el «envejecimiento» del tanque."
  },
  {
   "icono": "🛢️",
   "titulo": "Sabe cuánto vaporiza un tanque",
   "texto": "Calcula la vaporización natural por área mojada, nivel y clima en VaporGLP; simula 24–72 h de operación y evalúa baterías de tanques en manifold."
  },
  {
   "icono": "🔥",
   "titulo": "Selecciona el vaporizador correcto",
   "texto": "Compara eléctrico seco, baño de agua, fuego directo e indirecto; dimensiona capacidad, potencia térmica, consumo propio y reserva N+1 con el catálogo del módulo GLP líquido."
  },
  {
   "icono": "🧩",
   "titulo": "Diseña el sistema completo",
   "texto": "Alimentación de líquido, bomba y NPSH, alivio hidrostático, protección contra arrastre de líquido, regulación aguas abajo y red de vapor modelada en Isoflux."
  },
  {
   "icono": "🛡️",
   "titulo": "Verifica seguridad y norma",
   "texto": "Ubicación y distancias, clasificación de áreas, controles de llama, Auditor y ruta de certificación según NFPA 58, NTC 3853 / 3853-1 / 4282 y el reglamento del MME vigente."
  },
  {
   "icono": "🔧",
   "titulo": "Opera, mantiene y diagnostica",
   "texto": "Puesta en marcha, purga de residuos pesados, mantenimiento del baño, diagnóstico de fallas con sondas Psinapsis y sistemas propano–aire (SNG) por índice de Wobbe."
  }
 ],
 "niveles": [
  {
   "nombre": "Operador",
   "estado": "Próximamente",
   "texto": "Operación segura de estaciones de GLP y lectura de instrumentos del vaporizador."
  },
  {
   "nombre": "Tecnólogo",
   "estado": "Próximamente",
   "texto": "Montaje, puesta en marcha y mantenimiento de vaporizadores comerciales."
  },
  {
   "nombre": "Ingeniería",
   "estado": "Disponible",
   "texto": "Cálculo, selección, diseño del sistema, verificación normativa y operación de vaporización natural y forzada."
  },
  {
   "nombre": "Especialización",
   "estado": "Próximamente",
   "texto": "Plantas propano–aire (SNG), peak shaving, terminales y estaciones de gran escala."
  }
 ],
 "rutas": [
  {
   "nombre": "Ruta estándar",
   "duracion": "21 semanas",
   "dedicacion": "≈10 h/semana",
   "texto": "Un módulo cada 3 semanas, con su reto de fluidez y su proyecto integrador sobre un caso real."
  },
  {
   "nombre": "Ruta intensiva",
   "duracion": "11 semanas",
   "dedicacion": "≈20 h/semana",
   "texto": "Dos asignaturas en paralelo; ideal para el equipo que tiene una estación de GLP en diseño o en obra."
  },
  {
   "nombre": "Ruta por validación",
   "duracion": "Variable",
   "dedicacion": "Según diagnóstico",
   "texto": "Si ya diseñas estaciones de GLP, presenta la prueba diagnóstica: los módulos que domines se homologan con su reto y su proyecto."
  }
 ],
 "evaluacion": [
  {
   "componente": "Autoevaluaciones (cuestionarios)",
   "peso": 15,
   "texto": "Un cuestionario al cierre de cada módulo, con la explicación técnica de cada respuesta."
  },
  {
   "componente": "Laboratorios en el software",
   "peso": 30,
   "texto": "Prácticas guiadas en VaporGLP, GLP líquido e Isoflux; se entrega el .json del modelo y la memoria o las capturas pedidas."
  },
  {
   "componente": "Reto de fluidez cronometrado",
   "peso": 15,
   "texto": "Parcial práctico por tiempo: mide la agilidad real para resolver un caso, no solo el conocimiento."
  },
  {
   "componente": "Proyecto integrador del módulo",
   "peso": 30,
   "texto": "Entregable profesional sobre un caso real o simulado, guardado en un proyecto del SGC."
  },
  {
   "componente": "Bitácora técnica",
   "peso": 10,
   "texto": "Registro de supuestos, datos de fabricante, decisiones, dudas resueltas y mejoras propuestas al software."
  }
 ],
 "rubrica": [
  {
   "criterio": "Dominio de la herramienta",
   "peso": 30,
   "niveles": [
    "Requiere guía paso a paso",
    "Usa la función con errores menores",
    "Usa la función correcta con soltura",
    "Combina VaporGLP, GLP líquido e Isoflux de forma óptima"
   ]
  },
  {
   "criterio": "Corrección técnica",
   "peso": 30,
   "niveles": [
    "Resultados incorrectos o sin verificar",
    "Correctos con observaciones",
    "Correctos y verificados a mano",
    "Correctos, verificados y justificados con norma y dato de fabricante"
   ]
  },
  {
   "criterio": "Agilidad (tiempo)",
   "peso": 20,
   "niveles": [
    "Fuera de tiempo",
    "Bronce",
    "Plata",
    "Oro"
   ]
  },
  {
   "criterio": "Calidad del entregable",
   "peso": 20,
   "niveles": [
    "Incompleto",
    "Completo sin presentación",
    "Completo y ordenado",
    "Listo para el cliente y el organismo de inspección"
   ]
  }
 ],
 "graduacion": [
  "Aprobar los 7 módulos (M0–M6) con nota ≥ 3,5 / 5,0.",
  "Lograr al menos nivel Plata en 4 de los 7 retos de fluidez.",
  "Tener los proyectos integradores guardados en proyectos del SGC.",
  "Aprobar y sustentar el Proyecto de Grado (VAP-190): estación de vaporización completa.",
  "Mantener la bitácora técnica completa en el aula."
 ],
 "atajos": [
  {
   "k": "T",
   "a": "GLP líquido: herramienta Tubería"
  },
  {
   "k": "Números + Enter",
   "a": "Longitud exacta del tramo que trazas"
  },
  {
   "k": "↑ / ↓ / ← →",
   "a": "Con Tubería: subir, bajar o seguir a nivel"
  },
  {
   "k": "Esc / clic derecho",
   "a": "Terminar el trazo"
  },
  {
   "k": "Supr",
   "a": "Eliminar la selección"
  },
  {
   "k": "Ctrl + Z / Ctrl + Y",
   "a": "Deshacer / rehacer (también correcciones automáticas)"
  },
  {
   "k": "P",
   "a": "Mostrar u ocultar el panel derecho"
  },
  {
   "k": "F",
   "a": "Ajustar el dibujo a la ventana"
  },
  {
   "k": "Aire quieto · Con viento",
   "a": "VaporGLP: U = 5 o 12 W/m²·K en un clic"
  }
 ],
 "modulos": [
  {
   "id": "M0",
   "codigo": "VAP-000",
   "nombre": "Inducción: el ecosistema de vaporización ENTALPIA",
   "semanas": 1,
   "horas": 8,
   "insignia": "Iniciado en Vaporización",
   "color": "#f5c542",
   "objetivo": "Conocer las tres herramientas que se usan en todo el programa (VaporGLP, el módulo GLP líquido e Isoflux), el aula y la forma de trabajar con proyectos del SGC.",
   "asignaturas": [
    {
     "codigo": "VAP-001",
     "nombre": "Por qué vaporizar: del tanque al quemador",
     "horas": 3,
     "temas": [
      "Lecturas base del aula (2025): «Qué es un vaporizador», «Cómo funciona un vaporizador» e «Importancia de la vaporización»",
      "Vaporización natural vs. vaporización forzada: cuándo el tanque deja de alcanzar",
      "Síntomas de un sistema sub-dimensionado: escarcha en el tanque, caída de presión en horas pico, llamas amarillas",
      "Relación líquido : vapor ≈ 1 : 270 y por qué el GLP se almacena líquido y se consume gas",
      "Mapa del programa y de la bitácora técnica"
     ],
     "practica": "Lee las tres lecturas base del aula. Luego abre VaporGLP con los valores por defecto, baja el nivel al 20 % y la temperatura a 5 °C, y describe en la bitácora qué pasa con el banner y por qué, usando lo que leíste.",
     "herramientas": [
      {
       "nombre": "Lecturas base en el aula",
       "url": "https://classroom.google.com/c/NzAwMzUxNjg0MDE3"
      },
      {
       "nombre": "VaporGLP (simulador de vaporización)",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      },
      {
       "nombre": "Seguridad en tanques de GLP (curso libre)",
       "url": "../CursosPlataforma/CursoCapacitacionSeguridadTanquesGLP_V_Libre.html"
      }
     ]
    },
    {
     "codigo": "VAP-002",
     "nombre": "Las tres herramientas y cómo se conectan",
     "horas": 3,
     "temas": [
      "VaporGLP: simulador, tanque 3D y componentes, normativa y cronograma, memoria, proyecto y simulador dinámico",
      "GLP líquido: redes en fase líquida, bombas, vaporizadores con catálogo y verificación, Tutor, Auditor y PDF consolidado",
      "Isoflux: red de vapor, «Estación GLP con vaporizador», tanques en manifold y el panel flotante de VaporGLP",
      "El relevo de datos: la demanda de la red viaja a VaporGLP y el tanque dimensionado vuelve a Isoflux"
     ],
     "practica": "En Isoflux inserta el sistema integrado «Estación GLP con vaporizador» y abre VaporGLP en el panel flotante. Captura ambos y anota qué dato pasa de uno a otro.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "GLP líquido",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      },
      {
       "nombre": "VaporGLP",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      }
     ]
    },
    {
     "codigo": "VAP-003",
     "nombre": "Proyectos, evidencias y trazabilidad",
     "horas": 2,
     "temas": [
      "El proyecto del SGC como expediente: modelos .json, memorias PDF y fotos de campo",
      "Exportar e importar proyectos en VaporGLP y en GLP líquido",
      "Datos de fabricante: qué se escribe en el catálogo y qué queda «por confirmar»",
      "Cómo usar esta aula, las cohortes semanales y los retos cronometrados"
     ],
     "practica": "Crea (o pide) tu proyecto de práctica en el Portal de Proyectos, guarda un proyecto de VaporGLP exportado en .json y registra el código en la bitácora.",
     "herramientas": [
      {
       "nombre": "Portal de Proyectos (SGC)",
       "url": "../Modales Plataforma/ModalPortalProyectosClaude.html"
      },
      {
       "nombre": "VaporGLP",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      }
     ]
    }
   ],
   "proyecto": "Ficha de ingreso: perfil, proyecto SGC asignado, captura de las tres herramientas abiertas y un caso real de tu entorno donde sospeches falta de vaporización.",
   "reto": {
    "tarea": "Abrir VaporGLP, cargar un tanque horizontal de 1,2 m × 4 m al 30 % y exportar el proyecto en .json",
    "oro": "3 min",
    "plata": "5 min",
    "bronce": "8 min"
   },
   "quiz": [
    {
     "p": "Un tanque de GLP abastece bien en la tarde pero falla a las 6 a. m. en invierno. ¿Cuál es la causa más probable?",
     "o": [
      "Falta de odorizante",
      "La vaporización natural cae con el frío y con la demanda pico",
      "El regulador de segunda etapa está sobredimensionado",
      "La tubería es de cobre"
     ],
     "c": 1,
     "e": "La vaporización natural depende del calor que entra por el área mojada: con aire frío y demanda alta, el líquido se enfría, baja su presión de vapor y el tanque no alcanza."
    },
    {
     "p": "¿Qué herramienta del ecosistema verifica la capacidad de un vaporizador forzado contra un catálogo de modelos?",
     "o": [
      "El convertidor de unidades",
      "El módulo GLP líquido (Herramientas ▸ Vaporizadores)",
      "El Portal de Proyectos",
      "El calibrador de combustión"
     ],
     "c": 1,
     "e": "El módulo GLP líquido trae un catálogo editable de vaporizadores y comprueba capacidad, presiones, potencia térmica y reserva N+1."
    },
    {
     "p": "En Isoflux, ¿cuándo deja de limitar la vaporización natural del tanque?",
     "o": [
      "Nunca",
      "Cuando el dibujo incluye un vaporizador forzado o una estación de GLP",
      "Cuando el tanque es vertical",
      "Cuando la tubería es de acero"
     ],
     "c": 1,
     "e": "Isoflux calcula la vaporización natural del tanque, pero si hay un vaporizador forzado o una estación de GLP en el dibujo, la vaporización no limita el suministro."
    },
    {
     "p": "¿Aproximadamente cuántos volúmenes de gas produce un volumen de propano líquido?",
     "o": [
      "≈ 27",
      "≈ 270",
      "≈ 2 700",
      "≈ 1"
     ],
     "c": 1,
     "e": "La relación líquido a vapor del propano es del orden de 1 : 270; por eso se almacena líquido."
    },
    {
     "p": "¿Qué hace el software con un dato de catálogo que está en blanco (por ejemplo, la potencia útil)?",
     "o": [
      "Lo inventa",
      "Usa un valor típico y lo aprueba",
      "No lo comprueba: queda pendiente de confirmar con el fabricante",
      "Bloquea el cálculo"
     ],
     "c": 2,
     "e": "El catálogo base deja en blanco lo que el fabricante debe confirmar, y lo que está en blanco no se comprueba. Por eso la bitácora registra cada dato de fabricante."
    }
   ]
  },
  {
   "id": "M1",
   "codigo": "VAP-110",
   "nombre": "Termodinámica aplicada del GLP",
   "semanas": 3,
   "horas": 30,
   "insignia": "Termodinámico del GLP",
   "color": "#ffb020",
   "objetivo": "Predecir el comportamiento de fase de mezclas propano–butano: presión de vapor, calor de vaporización, punto de rocío y recondensación, base de todo cálculo de vaporizadores.",
   "asignaturas": [
    {
     "codigo": "VAP-111",
     "nombre": "Propiedades del propano, el butano y sus mezclas",
     "horas": 10,
     "temas": [
      "Propano C₃H₈ (ebulle a ≈ −42 °C) y n-butano C₄H₁₀ (≈ −0,5 °C): por qué el butano no vaporiza con frío",
      "Composición en masa, en mol y en volumen de líquido: conversiones y su efecto en los resultados",
      "Densidad del líquido, densidad relativa del vapor (≈ 1,5 aire = 1), poder calorífico y la equivalencia kg/h ↔ gal/h ↔ kW ↔ m³/h",
      "Presión de vapor de una mezcla: Antoine para cada componente y Raoult para la mezcla",
      "Especificación comercial del GLP en Colombia y su impacto en la vaporización",
      "Poder calorífico: el butano tiene más energía por m³ de gas, pero ligeramente menos por kg que el propano"
     ],
     "practica": "En VaporGLP cambia el % de propano de 100 a 60 % con el mismo tanque y clima. Tabula capacidad, presión y temperatura mínima admisible; explica la diferencia con Raoult.",
     "herramientas": [
      {
       "nombre": "VaporGLP",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      },
      {
       "nombre": "Convertidor universal GLP",
       "url": "../AppsPlataforma/app_convertidor_universal_glp.html"
      },
      {
       "nombre": "Convertidor de unidades",
       "url": "../AppsPlataforma/Convertidor de unidades Todas las unidades.html"
      }
     ]
    },
    {
     "codigo": "VAP-112",
     "nombre": "Calor de vaporización y balance de energía",
     "horas": 10,
     "temas": [
      "Calor latente Lv y su variación con la temperatura (correlación de Watson)",
      "Potencia térmica de vaporización: Q = ṁ · Lv, más el sobrecalentamiento del vapor (cp · ΔT)",
      "Autorrefrigeración: por qué el líquido se enfría al vaporizar y aparece escarcha",
      "Calor disponible del ambiente: Q = U · A · (T_amb − T_líq) y el significado físico de U",
      "Tres resistencias en serie (aire exterior, pared de acero, líquido): la convección exterior es la que limita (Informe ENT-2026-GLP-01)",
      "Ojo con los datos: Lv del propano ≈ 426 kJ/kg es en su punto de ebullición (−42 °C); a 0–15 °C es del orden de 350–375 kJ/kg",
      "Memoria de cálculo de VaporGLP: auditar cada ecuación con tus números"
     ],
     "practica": "Calcula a mano la potencia necesaria para vaporizar 100 kg/h de propano a 0 °C y sobrecalentarlo a 40 °C. Compara con el «calor requerido» que informa GLP líquido para un vaporizador de 100 kg/h.",
     "herramientas": [
      {
       "nombre": "Informe ENT-2026-GLP-01 · Termodinámica y dinámica de vaporización (PDF)",
       "url": "https://drive.google.com/file/d/1KO6wwEsRs26fX2ODlQXkuVBxaEqWVH2l/view"
      },
      {
       "nombre": "VaporGLP · Memoria de cálculo",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      },
      {
       "nombre": "GLP líquido · Librería de ecuaciones",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      }
     ]
    },
    {
     "codigo": "VAP-113",
     "nombre": "Fraccionamiento, punto de rocío y recondensación",
     "horas": 10,
     "temas": [
      "Vaporización diferencial: el propano sale primero y el butano se queda (envejecimiento del tanque)",
      "Por qué los vaporizadores forzados entregan la composición del líquido y el tanque natural no",
      "Punto de rocío del vapor a la presión de la línea: dónde recondensa el GLP",
      "Regla de diseño: regulador de primera etapa inmediatamente aguas abajo del vaporizador",
      "Residuos pesados (aceites) y su acumulación en vaporizadores"
     ],
     "practica": "Con una mezcla 70/30 propano–butano, estima la temperatura a la que recondensa el vapor a 7 bar man. y a 1,5 bar man. Concluye dónde debe ir el regulador y documenta el criterio.",
     "herramientas": [
      {
       "nombre": "GLP líquido · Glosario y ecuaciones",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      },
      {
       "nombre": "Selector de reguladores",
       "url": "../AppsPlataforma/CadgasV2/Selector_de_Reguladores_GN_GLP_Pioneer's_V2.html"
      }
     ]
    }
   ],
   "proyecto": "Ficha termodinámica de la mezcla de tu distribuidor: curvas de presión de vapor (−10 a 40 °C), Lv, punto de rocío a tres presiones y recomendaciones de diseño, verificadas con VaporGLP.",
   "reto": {
    "tarea": "Dada una composición y una temperatura, obtener en VaporGLP la presión de vapor, la T mínima admisible para 0,7 bar man. y exportar la curva CSV",
    "oro": "4 min",
    "plata": "7 min",
    "bronce": "10 min"
   },
   "quiz": [
    {
     "p": "¿Por qué una mezcla con mucho butano entrega poca presión en clima frío?",
     "o": [
      "Porque el butano es más denso como gas",
      "Porque el butano ebulle cerca de 0 °C y su presión de vapor cae mucho con el frío",
      "Porque el butano no tiene poder calorífico",
      "Porque el butano corroe el tanque"
     ],
     "c": 1,
     "e": "El n-butano ebulle a ≈ −0,5 °C: a temperaturas cercanas o inferiores apenas tiene presión de vapor, y por Raoult arrastra hacia abajo la presión de la mezcla."
    },
    {
     "p": "La presión de vapor de una mezcla ideal se estima con…",
     "o": [
      "Darcy-Weisbach",
      "La ley de Raoult, sumando x_i · Psat_i(T)",
      "La ecuación de Mueller",
      "La regla de Hardy Cross"
     ],
     "c": 1,
     "e": "Raoult: la presión de burbuja de la mezcla es la suma de la fracción molar de cada componente por su presión de saturación (Antoine) a esa temperatura."
    },
    {
     "p": "Para vaporizar 100 kg/h de propano con Lv ≈ 370 kJ/kg se necesitan, solo para el cambio de fase, del orden de…",
     "o": [
      "1 kW",
      "10 kW",
      "100 kW",
      "1 000 kW"
     ],
     "c": 1,
     "e": "Q = ṁ · Lv = (100/3600 kg/s) × 370 kJ/kg ≈ 10,3 kW. El sobrecalentamiento del vapor suma un poco más."
    },
    {
     "p": "¿Qué es el «envejecimiento» de un tanque con vaporización natural?",
     "o": [
      "La corrosión de la lámina",
      "El enriquecimiento en butano del líquido porque el propano vaporiza primero",
      "La pérdida de odorizante",
      "El vencimiento de la prueba hidrostática"
     ],
     "c": 1,
     "e": "En vaporización diferencial el componente más volátil (propano) sale primero; el líquido remanente se enriquece en butano y su presión de vapor baja."
    },
    {
     "p": "¿Por qué se instala el regulador de primera etapa inmediatamente después del vaporizador?",
     "o": [
      "Por estética",
      "Para que el vapor quede a baja presión, lejos de su punto de rocío, y no recondense en la línea",
      "Para aumentar la presión",
      "Porque lo exige el medidor"
     ],
     "c": 1,
     "e": "A alta presión el vapor recondensa con poco enfriamiento; bajando la presión cerca del vaporizador, el punto de rocío cae y la línea transporta solo gas."
    }
   ]
  },
  {
   "id": "M2",
   "codigo": "VAP-120",
   "nombre": "Vaporización natural de tanques",
   "semanas": 3,
   "horas": 30,
   "insignia": "Maestro del Tanque",
   "color": "#ff8a1f",
   "objetivo": "Determinar con rigor cuánto gas puede entregar un tanque o una batería de tanques sin vaporizador, en régimen estacionario y a lo largo del día.",
   "asignaturas": [
    {
     "codigo": "VAP-121",
     "nombre": "Área mojada, nivel y clima",
     "horas": 10,
     "temas": [
      "Área mojada de tanques horizontales (θ = 2·arccos(1 − 2h/D)) y verticales",
      "Coeficiente global U: aire quieto (≈ 5 W/m²·K) y con viento (≈ 12 W/m²·K); por qué es empírico",
      "Presión mínima de entrega y temperatura mínima admisible del líquido",
      "Las tres gráficas de VaporGLP: si baja el nivel, si cambia el clima, si pides más gas",
      "Reglas de campo del fabricante: método D × L × K a 0 °F y factor por temperatura (RegO)",
      "Punto de diseño: el nivel mínimo antes del rellenado (≈ 15–20 %), nunca el tanque al 80 %",
      "En tanques horizontales la altura del líquido no es proporcional al % de volumen: VaporGLP convierte nivel → altura real",
      "Escarcha exterior: el hielo aísla, reduce U y acelera la autorrefrigeración"
     ],
     "practica": "Para un tanque de 24\" × 68\" (≈ 120 gal) al 30 %, aplica el método D × L × K y compáralo con VaporGLP a −18 °C. Explica la diferencia entre ambos métodos en la bitácora.",
     "herramientas": [
      {
       "nombre": "VaporGLP",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      },
      {
       "nombre": "Informe ENT-2026-GLP-01 (área húmeda y patologías térmicas)",
       "url": "https://drive.google.com/file/d/1KO6wwEsRs26fX2ODlQXkuVBxaEqWVH2l/view"
      },
      {
       "nombre": "RegO · Determining Propane Vapor Capacity (PDF)",
       "url": "https://www.regoproducts.com/content/dam/pes/field_topics/Field_Topic_2022-08_Determining_Propane_Vapor_Capacity.pdf"
      },
      {
       "nombre": "Análisis de vaporización natural (Univ. de Rijeka)",
       "url": "https://sciforum.net/paper/20994"
      }
     ]
    },
    {
     "codigo": "VAP-122",
     "nombre": "Simulación dinámica de 24 a 72 horas",
     "horas": 10,
     "temas": [
      "Perfiles de demanda: residencial, restaurante, industrial 1 turno y continuo",
      "Inercia térmica del líquido y del acero; hora más fría y oscilación diaria",
      "Lectura de eventos: presión de entrega bajo el mínimo, alerta de nivel",
      "Alternativas de tanque comparadas por margen de entrega (L = 3,5·D)",
      "Lista de consumos (kW, cantidad, simultaneidad) como demanda del proyecto"
     ],
     "practica": "Arma en VaporGLP el proyecto de un restaurante (lista de consumos real), simula 48 h con la hora más fría a las 5 a. m. e identifica la hora crítica y el margen. Prueba dos alternativas de tanque.",
     "herramientas": [
      {
       "nombre": "VaporGLP · Simulador dinámico y Proyecto",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      }
     ]
    },
    {
     "codigo": "VAP-123",
     "nombre": "Baterías de tanques y enlace con la red",
     "horas": 10,
     "temas": [
      "Tanques en manifold: la capacidad es la suma de la vaporización de cada tanque, con su nivel y temperatura",
      "Tanques enterrados o semienterrados: otra transferencia de calor, otro criterio",
      "Isoflux: capacidad sostenible del tanque (kg/h y m³/h) y aviso de déficit frente a la demanda",
      "Cuándo agregar tanques y cuándo instalar un vaporizador: criterio técnico y económico"
     ],
     "practica": "Dibuja en Isoflux una red con dos tanques en manifold, abre VaporGLP en el panel flotante, sincroniza cada tanque y verifica la capacidad combinada contra la demanda de la red.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "VaporGLP",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      }
     ]
    }
   ],
   "proyecto": "Informe de suficiencia de vaporización natural de una instalación real o simulada: demanda, tanque(s), simulación de 48 h, gráficas y conclusión «alcanza / justo / no alcanza» con la alternativa recomendada.",
   "reto": {
    "tarea": "Con una lista de 4 equipos, determinar en VaporGLP si un tanque dado alcanza a 5 °C y proponer la alternativa de tanque con margen ≥ 1,2",
    "oro": "6 min",
    "plata": "9 min",
    "bronce": "13 min"
   },
   "quiz": [
    {
     "p": "¿De qué depende principalmente la vaporización natural de un tanque?",
     "o": [
      "Del color de la etiqueta",
      "Del área mojada por el líquido, de U y de la diferencia de temperatura ambiente–líquido",
      "Solo del volumen del tanque",
      "De la longitud de la red"
     ],
     "c": 1,
     "e": "El calor entra por la superficie en contacto con el líquido (área mojada): Q = U·A·(T_amb − T_líq). Menos nivel o menos temperatura significa menos vaporización."
    },
    {
     "p": "Con el método D × L × K, un tanque de 24\" × 68\" que se rellena al 30 % (K = 70) entrega a 0 °F…",
     "o": [
      "≈ 11 400 BTU/h",
      "≈ 114 000 BTU/h",
      "≈ 1 140 000 BTU/h",
      "≈ 68 000 BTU/h"
     ],
     "c": 1,
     "e": "24 × 68 × 70 = 114 240 BTU/h a 0 °F. A otras temperaturas se multiplica por el factor de temperatura del fabricante."
    },
    {
     "p": "Si el nivel del tanque baja del 60 % al 20 %, la capacidad de vaporización natural…",
     "o": [
      "Sube",
      "No cambia",
      "Baja, porque se reduce el área mojada",
      "Se duplica"
     ],
     "c": 2,
     "e": "Menos líquido es menos área mojada: en el método D × L × K el factor K baja de 100 a 60."
    },
    {
     "p": "Dos tanques iguales en manifold con distinto nivel. ¿Cómo evalúa Isoflux el suministro?",
     "o": [
      "Solo cuenta el tanque más lleno",
      "Como la suma de la vaporización de cada tanque con su propio nivel y temperatura",
      "Divide la demanda en partes iguales sin calcular",
      "No permite manifold"
     ],
     "c": 1,
     "e": "Desde la v33.x Isoflux evalúa la capacidad combinada del manifold como la suma de la vaporización de cada tanque."
    },
    {
     "p": "¿Con qué nivel de llenado se debe verificar la vaporización natural de diseño?",
     "o": [
      "Con el tanque al 80 %",
      "Con el nivel mínimo operativo antes del rellenado (≈ 15–20 %)",
      "Con el tanque al 50 % siempre",
      "El nivel no influye"
     ],
     "c": 1,
     "e": "La capacidad cae con el área húmeda; el caso crítico es el nivel más bajo con el que el tanque debe seguir abasteciendo antes de que llegue el carrotanque."
    },
    {
     "p": "¿Por qué el coeficiente U del tanque se debe validar en campo?",
     "o": [
      "Porque es un dato del fabricante del tanque",
      "Porque es empírico: depende de viento, sol, pintura, lluvia y ubicación",
      "Porque lo fija la NTC 2505",
      "No hace falta validarlo"
     ],
     "c": 1,
     "e": "VaporGLP lo advierte en «Modelo y límites»: U es empírico (≈ 5 aire quieto, ≈ 12 con viento) y debe contrastarse con mediciones."
    }
   ]
  },
  {
   "id": "M3",
   "codigo": "VAP-130",
   "nombre": "Vaporizadores forzados: tecnología, selección y dimensionamiento",
   "semanas": 3,
   "horas": 30,
   "insignia": "Selector de Vaporizadores",
   "color": "#ff6a1f",
   "objetivo": "Seleccionar y dimensionar el vaporizador adecuado por tecnología, capacidad, energía disponible, mezcla y ubicación, y verificarlo dentro del diseño.",
   "asignaturas": [
    {
     "codigo": "VAP-131",
     "nombre": "Tecnologías de vaporización",
     "horas": 10,
     "temas": [
      "Lecturas base del aula: «Tipos de vaporizadores de GLP» y «Partes de un vaporizador» (intercambiador, sistema de calentamiento, control de temperatura y dispositivos de seguridad)",
      "Eléctrico seco: resistencias en bloque metálico; arranque rápido, poco mantenimiento, requiere potencia y área clasificada",
      "Baño de agua (o glicol) a gas o eléctrico: serpentín sumergido, inercia térmica, mantenimiento del baño",
      "Fuego directo: llama sobre el recipiente; sin electricidad, mayores distancias, poco tolerante a butano y residuos",
      "Indirecto con vapor o agua caliente de planta; vaporizadores ambientales (aire)",
      "Componentes internos: control de nivel de líquido, válvula de alivio, termostato y protección contra arrastre de líquido",
      "Caso de estudio del Hub: fuego directo (Serie DF) vs. eléctrico seco (Zimmer): autonomía, arranque, huella, dependencia eléctrica"
     ],
     "practica": "Lee las dos lecturas base y el caso DF vs. Zimmer. En GLP líquido abre Herramientas ▸ Vaporizadores ▸ «Tipos y selección» y construye una matriz de decisión con 6 criterios (energía, caudal, mezcla, ubicación, mantenimiento, costo) para tres casos de tu entorno. Contrasta cada dato del caso con la ficha del fabricante.",
     "herramientas": [
      {
       "nombre": "Lecturas base en el aula",
       "url": "https://classroom.google.com/c/NzAwMzUxNjg0MDE3"
      },
      {
       "nombre": "Caso: Serie DF vs. Zimmer (PDF)",
       "url": "https://drive.google.com/file/d/1cPsc2_OD3r6MGdvh9OpCL2LVgsJNBkmO/view"
      },
      {
       "nombre": "GLP líquido · Vaporizadores",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      }
     ]
    },
    {
     "codigo": "VAP-132",
     "nombre": "Dimensionamiento térmico y de capacidad",
     "horas": 10,
     "temas": [
      "Lectura base del aula: «Cómo elegir un vaporizador» (consumo horario, horas pico, composición, clima, altitud, energía y espacio)",
      "Demanda de diseño: carga simultánea máxima, factor de seguridad y crecimiento futuro",
      "Capacidad en kg/h y gal/h (1 gal de propano líquido ≈ 1,92 kg); capacidad de catálogo dada para propano",
      "Potencia térmica: calor requerido, vapor producido y consumo propio de gas del vaporizador a gas",
      "Eficiencia: eléctricos secos cerca del 98 % según fabricantes; baños de agua a gas con pérdidas por chimenea",
      "Aviso del software: con más de 30 % de butanos la capacidad de catálogo deja de ser válida",
      "Altitud: no cambia la presión de vapor absoluta del GLP; cambia la lectura manométrica y el aire disponible para la combustión de los equipos"
     ],
     "practica": "Para una demanda de 400 kg/h, calcula a mano el calor requerido y el consumo propio de un baño de agua a gas (η = 80 %). Verifícalo en GLP líquido asignando un modelo de catálogo al vaporizador.",
     "herramientas": [
      {
       "nombre": "GLP líquido",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      },
      {
       "nombre": "Convertidor universal GLP",
       "url": "../AppsPlataforma/app_convertidor_universal_glp.html"
      }
     ]
    },
    {
     "codigo": "VAP-133",
     "nombre": "Catálogo, redundancia y verificación en el diseño",
     "horas": 10,
     "temas": [
      "Catálogo editable: agregar, editar, duplicar, filtrar, exportar CSV y restaurar la base",
      "Botón «Sugerido»: el menor modelo que cubre la demanda con 10 % de holgura",
      "Unidades en paralelo y reserva N+1: capacidad con una unidad fuera de servicio",
      "Verificaciones: capacidad, presión mínima de entrada, presión máxima admisible, potencia térmica",
      "El vaporizador en Isoflux: tipo, capacidad (gal/h) y presión de salida en la ficha"
     ],
     "practica": "Carga en el catálogo los datos reales de un vaporizador comercial (hoja del fabricante), asígnalo a un diseño con 2 unidades y reserva N+1, y deja todas las verificaciones en verde o justificadas.",
     "herramientas": [
      {
       "nombre": "GLP líquido · Catálogo de vaporizadores",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      },
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    }
   ],
   "proyecto": "Memoria de selección de vaporizador para un cliente industrial: comparación de 3 tecnologías, dimensionamiento térmico, modelo elegido con N+1, consumo de energía anual y verificación del software.",
   "reto": {
    "tarea": "En GLP líquido, asignar a un vaporizador de 300 kg/h el modelo «Sugerido», configurar 2 unidades con reserva N+1 y dejar sin rojos el diagnóstico",
    "oro": "4 min",
    "plata": "7 min",
    "bronce": "10 min"
   },
   "quiz": [
    {
     "p": "Una planta sin acometida eléctrica trifásica necesita 500 kg/h. ¿Qué tecnología suele convenir?",
     "o": [
      "Eléctrico seco",
      "Baño de agua a gas o fuego directo",
      "Ninguna: no se puede",
      "Vaporizador ambiental de 5 kg/h"
     ],
     "c": 1,
     "e": "Los vaporizadores a gas (baño de agua con quemador o fuego directo) usan el propio GLP como fuente de energía; el eléctrico seco exige potencia eléctrica disponible."
    },
    {
     "p": "¿Qué hace el botón «Sugerido» del módulo GLP líquido?",
     "o": [
      "Elige el modelo más grande",
      "Propone el menor modelo del catálogo que cubre la demanda con 10 % de holgura",
      "Compra el equipo",
      "Cambia la mezcla a propano puro"
     ],
     "c": 1,
     "e": "«Sugerido» propone el menor modelo que cubre la demanda con 10 % de holgura; el ingeniero confirma con la hoja del fabricante."
    },
    {
     "p": "La reserva N+1 significa que…",
     "o": [
      "Se instala un tanque adicional",
      "Con una unidad fuera de servicio, las restantes siguen cubriendo la demanda",
      "La presión es una unidad mayor",
      "Se agrega un regulador"
     ],
     "c": 1,
     "e": "N+1: si sale de servicio una unidad, la capacidad de las demás (N) debe seguir cubriendo la demanda. El software la verifica cuando la exiges."
    },
    {
     "p": "¿Por qué el software avisa si la mezcla supera 30 % de butanos?",
     "o": [
      "Porque el butano es tóxico",
      "Porque las capacidades de catálogo están dadas para propano y la capacidad real cambia",
      "Porque el butano no se puede vaporizar",
      "Por un error de interfaz"
     ],
     "c": 1,
     "e": "Los catálogos de distribuidor dan la capacidad para propano; con mezclas ricas en butano cambian calor latente y presión, y la capacidad debe confirmarse con el fabricante."
    },
    {
     "p": "En una planta con cortes de energía frecuentes y demanda de 300 kg/h, ¿qué riesgo tiene elegir solo vaporizadores eléctricos?",
     "o": [
      "Ninguno",
      "Si se va la energía, la vaporización se detiene por completo",
      "Producen demasiado gas",
      "No se pueden poner en paralelo"
     ],
     "c": 1,
     "e": "Es la «dependencia crítica» del eléctrico seco que señala el caso DF vs. Zimmer: sin energía no hay vaporización. Se compensa con respaldo eléctrico, una unidad a gas o vaporización natural suficiente."
    },
    {
     "p": "¿Qué tecnología es la menos tolerante a mezclas con butano y a residuos pesados?",
     "o": [
      "Indirecto con vapor de planta",
      "Baño de agua",
      "Fuego directo",
      "Eléctrico seco"
     ],
     "c": 2,
     "e": "La guía «Tipos y selección» del software lo indica: fuego directo tiene mayores distancias de seguridad y es poco tolerante a butano y a residuos."
    }
   ]
  },
  {
   "id": "M4",
   "codigo": "VAP-140",
   "nombre": "Ingeniería del sistema: alimentación de líquido y red de vapor",
   "semanas": 3,
   "horas": 30,
   "insignia": "Diseñador de Estaciones",
   "color": "#e0457b",
   "objetivo": "Diseñar la estación completa: línea de líquido al vaporizador, bomba cuando hace falta, protecciones, regulación y la red de vapor hasta los equipos.",
   "asignaturas": [
    {
     "codigo": "VAP-141",
     "nombre": "Línea de líquido, presión de entrada y bomba",
     "horas": 10,
     "temas": [
      "El líquido sale saturado del tanque: cualquier pérdida de presión o subida genera flash",
      "Presión mínima de entrada del vaporizador y el día más frío: cuándo se necesita bomba",
      "NPSH disponible vs. requerido; margen sobre burbuja en la llegada al vaporizador",
      "By-pass diferencial, válvula de retención, exceso de flujo y alivio hidrostático en tramos que pueden quedar bloqueados",
      "Diseño mecánico: presión de diseño, cédula, golpe de ariete (Joukowsky) y líquido atrapado"
     ],
     "practica": "Carga en GLP líquido el «Ejemplo: red con vaporizador», reduce la temperatura del líquido a 0 °C y corrige con el Diagnóstico hasta eliminar el flash y cumplir NPSH. Documenta cada corrección.",
     "herramientas": [
      {
       "nombre": "GLP líquido · Ejemplo: red con vaporizador",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      }
     ]
    },
    {
     "codigo": "VAP-142",
     "nombre": "La estación de vaporización",
     "horas": 10,
     "temas": [
      "Arreglo típico: válvula del tanque, filtro, vaporizador, regulador de primera etapa, manómetro y válvula de salida",
      "Protección contra arrastre de líquido (flotador, termostato o válvula de entrada) y válvula de alivio propia",
      "Línea de by-pass de vapor del tanque y operación mixta natural + forzada",
      "Purga de residuos pesados, separador de aceite y acceso para mantenimiento",
      "Isoflux: sistema integrado «Estación GLP con vaporizador» y sus fichas"
     ],
     "practica": "Dibuja en Isoflux una estación de GLP con vaporizador, regulador de primera y segunda etapa y by-pass, con todas las fichas completas (tipo, capacidad, presión de salida, marca).",
     "herramientas": [
      {
       "nombre": "Isoflux · Estación GLP con vaporizador",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Selector de reguladores",
       "url": "../AppsPlataforma/CadgasV2/Selector_de_Reguladores_GN_GLP_Pioneer's_V2.html"
      }
     ]
    },
    {
     "codigo": "VAP-143",
     "nombre": "Red de vapor y regulación",
     "horas": 10,
     "temas": [
      "Presión de salida del vaporizador y cascada de regulación hasta los equipos",
      "Selección de reguladores para el caudal de diseño y presión de cierre (lock-up)",
      "Dimensionamiento de la red de vapor en Isoflux y caída de presión admisible",
      "Recondensación en tramos fríos o a la intemperie: aislamiento, trazado y ubicación de reguladores",
      "Simulación con Isoflux y el relevo con VaporGLP cuando la estación tiene operación natural parcial"
     ],
     "practica": "Completa en Isoflux la red de vapor desde la estación del laboratorio VAP-142 hasta 4 equipos; selecciona los reguladores con el Selector y verifica que todos los equipos reciben la presión mínima.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Selector de reguladores",
       "url": "../AppsPlataforma/CadgasV2/Selector_de_Reguladores_GN_GLP_Pioneer's_V2.html"
      }
     ]
    }
   ],
   "proyecto": "Ingeniería básica de una estación de vaporización: P&ID simplificado, modelo de la línea de líquido (GLP líquido), estación y red de vapor (Isoflux), lista de equipos y memoria consolidada en PDF.",
   "reto": {
    "tarea": "Partiendo de un modelo con flash en la llegada al vaporizador, dejarlo sin incumplimientos usando el Diagnóstico y «Aplicar correcciones»",
    "oro": "5 min",
    "plata": "8 min",
    "bronce": "12 min"
   },
   "quiz": [
    {
     "p": "¿Por qué en GLP líquido es tan fácil que aparezca flash en la línea al vaporizador?",
     "o": [
      "Porque el GLP es muy viscoso",
      "Porque el líquido sale del tanque saturado: cualquier caída de presión o subida lo hace hervir",
      "Porque las tuberías son de cobre",
      "Por el odorizante"
     ],
     "c": 1,
     "e": "El GLP en el tanque está en su punto de ebullición; pérdidas por fricción o tramos que suben reducen la presión por debajo de la de burbuja y se forma vapor."
    },
    {
     "p": "¿Cuándo se necesita una bomba para alimentar el vaporizador?",
     "o": [
      "Siempre",
      "Cuando la presión del tanque en el día más frío no alcanza la presión mínima de entrada del vaporizador más las pérdidas",
      "Nunca",
      "Solo con vaporizadores eléctricos"
     ],
     "c": 1,
     "e": "Si la presión de vapor del tanque cae (frío, butano) por debajo de lo que pide el vaporizador más las pérdidas, el líquido no llega con el caudal requerido: se presuriza con bomba."
    },
    {
     "p": "Un tramo de tubería de líquido entre dos válvulas que pueden cerrarse necesita…",
     "o": [
      "Un manómetro decorativo",
      "Una válvula de alivio hidrostático",
      "Un regulador de segunda etapa",
      "Nada"
     ],
     "c": 1,
     "e": "El líquido atrapado se calienta, se expande y puede romper la tubería; el alivio hidrostático limita esa presión."
    },
    {
     "p": "¿Qué impide que llegue GLP líquido a la red de vapor si el vaporizador se satura?",
     "o": [
      "El medidor",
      "La protección contra arrastre de líquido (flotador, termostato o válvula de entrada)",
      "El odorizante",
      "La pintura del tanque"
     ],
     "c": 1,
     "e": "Todo vaporizador debe tener un medio automático que impida el paso de líquido a la descarga de vapor."
    },
    {
     "p": "En el NPSH de una bomba de GLP, el NPSH disponible es esencialmente…",
     "o": [
      "La presión del tanque en psi",
      "La altura del líquido del tanque sobre la bomba menos las pérdidas de la succión",
      "El caudal de la bomba",
      "El diámetro de la descarga"
     ],
     "c": 1,
     "e": "Como el líquido está saturado, la presión del tanque no aporta margen; el NPSH disponible es prácticamente la columna de líquido sobre la bomba menos las pérdidas de succión."
    }
   ]
  },
  {
   "id": "M5",
   "codigo": "VAP-150",
   "nombre": "Seguridad, normativa y ubicación",
   "semanas": 3,
   "horas": 30,
   "insignia": "Guardián de la Norma",
   "color": "#b03ad0",
   "objetivo": "Ubicar, proteger y documentar un sistema de vaporización conforme a la normativa nacional e internacional, y prepararlo para inspección y certificación.",
   "asignaturas": [
    {
     "codigo": "VAP-151",
     "nombre": "Marco normativo",
     "horas": 10,
     "temas": [
      "NFPA 58: construcción de vaporizadores (código ASME de recipientes a presión), marcación e instalación de vaporizadores directos e indirectos",
      "NTC 3853 y NTC 3853-1 (equipos, accesorios e instalación de sistemas de GLP) y NTC 4282 (gas en edificaciones industriales)",
      "Resoluciones del MME: 40246/2016 (recibo, almacenamiento y distribución) y el estado de 40245/2016 → 40490/2022",
      "Cómo verificar vigencia: Gestor Normativo de la CREG, ICONTEC y organismos de inspección acreditados",
      "Ámbito: servicio público domiciliario vs. instalación industrial privada"
     ],
     "practica": "Construye en el Gestor Normativo una matriz de requisitos aplicables a una estación con vaporizador (norma, numeral, requisito, evidencia) y marca qué debes confirmar en la edición vigente.",
     "herramientas": [
      {
       "nombre": "Gestor normativo",
       "url": "../AppsPlataforma/app_gestor_normativo.html"
      },
      {
       "nombre": "VaporGLP · Normativa y cronograma",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      },
      {
       "nombre": "Res. MME 40246/2016 (Gestor CREG)",
       "url": "https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_minminas_40246_2016.htm"
      },
      {
       "nombre": "Res. MME 40490/2022 (Gestor CREG)",
       "url": "https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_minminas_40490_2022.htm"
      },
      {
       "nombre": "NFPA 58 (página oficial)",
       "url": "https://www.nfpa.org/codes-and-standards/nfpa-58-standard-development/58"
      }
     ]
    },
    {
     "codigo": "VAP-152",
     "nombre": "Ubicación, distancias y áreas clasificadas",
     "horas": 10,
     "temas": [
      "Distancias del vaporizador a tanques, válvulas de corte, punto de trasiego y edificaciones; más estrictas para fuego directo",
      "Separación de reguladores respecto de la llama abierta de un vaporizador de fuego directo",
      "Vaporizadores indirectos en recintos dedicados: ventilación, resistencia al fuego y detección de gas",
      "Clasificación de áreas para equipos eléctricos (NFPA 70 / RETIE) y vaporizadores a prueba de explosión",
      "Distancias mínimas de tanques (NTC 3853-1) en VaporGLP"
     ],
     "practica": "Sobre un plano de implantación (Isoflux o PDF de fondo), ubica tanque, vaporizador de fuego directo y reguladores; acota las distancias y contrástalas con la tabla de VaporGLP y con la norma que aplique.",
     "herramientas": [
      {
       "nombre": "VaporGLP · Tanque 3D y distancias",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      },
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    },
    {
     "codigo": "VAP-153",
     "nombre": "Dispositivos de seguridad, auditoría y certificación",
     "horas": 10,
     "temas": [
      "Cierre automático de gas al quemador si falla la llama piloto; corte manual de quemador y piloto",
      "Prohibición de tapones fusibles en vaporizadores; alivio dimensionado y descarga a sitio seguro",
      "Auditor del módulo GLP líquido (grupo H: vaporizadores): Cumple, No cumple, Verificar, No aplica",
      "Ruta de certificación y cronograma en VaporGLP; declaración de conformidad e inspección",
      "Análisis de riesgos (qué pasa si…) aplicado a la estación"
     ],
     "practica": "Ejecuta el Auditor de GLP líquido sobre tu estación del módulo M4, resuelve los «No cumple» y documenta las evidencias de los «Verificar». Genera la ruta de certificación con fechas en VaporGLP.",
     "herramientas": [
      {
       "nombre": "GLP líquido · Auditor",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      },
      {
       "nombre": "VaporGLP · Ruta de certificación",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      }
     ]
    }
   ],
   "proyecto": "Expediente de cumplimiento de la estación: matriz normativa, plano de implantación con distancias, listado de dispositivos de seguridad, resultado del Auditor y cronograma de certificación.",
   "reto": {
    "tarea": "Con el Auditor de GLP líquido, llevar un diseño dado a cero «No cumple» y exportar el PDF consolidado",
    "oro": "6 min",
    "plata": "9 min",
    "bronce": "13 min"
   },
   "quiz": [
    {
     "p": "Según los reglamentos derivados de NFPA 58, ¿qué dispositivo está prohibido en los vaporizadores?",
     "o": [
      "La válvula de alivio",
      "Los tapones fusibles",
      "El manómetro",
      "El termostato"
     ],
     "c": 1,
     "e": "Los tapones fusibles están prohibidos en vaporizadores; la protección por sobrepresión se hace con válvulas de alivio."
    },
    {
     "p": "Un vaporizador de fuego directo, comparado con uno indirecto, normalmente exige…",
     "o": [
      "Menores distancias",
      "Mayores distancias de seguridad a tanques, trasiego y edificaciones",
      "Las mismas distancias",
      "Ninguna distancia"
     ],
     "c": 1,
     "e": "Por tener llama abierta, el fuego directo exige mayores distancias; además, los reguladores cercanos deben quedar separados de la llama."
    },
    {
     "p": "Si falla la llama piloto de un vaporizador a gas, el sistema debe…",
     "o": [
      "Seguir con el quemador principal",
      "Cortar automáticamente el gas a los quemadores principales",
      "Aumentar la presión",
      "Encender una alarma solamente"
     ],
     "c": 1,
     "e": "Los sistemas de calentamiento a gas deben tener dispositivos automáticos que corten el gas a los quemadores principales si falla el piloto."
    },
    {
     "p": "¿Dónde se confirma la vigencia de una resolución del MME sobre GLP?",
     "o": [
      "En un foro",
      "En el Gestor Normativo de la CREG y con el organismo de inspección",
      "En el catálogo del fabricante",
      "No es necesario confirmarla"
     ],
     "c": 1,
     "e": "VaporGLP lo advierte: el estado de las resoluciones cambia (40245 → 40490 → reglamento nuevo). Se verifica en fuentes oficiales antes de contratar o construir."
    },
    {
     "p": "Un vaporizador eléctrico instalado junto a tanques de GLP debe…",
     "o": [
      "Ser de uso doméstico",
      "Ser apto para el área clasificada donde se instala (por ejemplo, a prueba de explosión)",
      "Ir sin puesta a tierra",
      "Estar dentro de la cocina"
     ],
     "c": 1,
     "e": "Los equipos eléctricos en zonas con posible atmósfera inflamable deben cumplir la clasificación de áreas (NFPA 70 / RETIE)."
    }
   ]
  },
  {
   "id": "M6",
   "codigo": "VAP-160",
   "nombre": "Operación, mantenimiento, monitoreo y aplicaciones avanzadas",
   "semanas": 3,
   "horas": 30,
   "insignia": "Operador de Alta Ingeniería",
   "color": "#7b2fd0",
   "objetivo": "Poner en marcha, operar, mantener y diagnosticar sistemas de vaporización, y conocer aplicaciones avanzadas como las mezclas propano–aire.",
   "asignaturas": [
    {
     "codigo": "VAP-161",
     "nombre": "Puesta en marcha y mantenimiento",
     "horas": 10,
     "temas": [
      "Pruebas de hermeticidad, purga e inertización antes del primer llenado",
      "Secuencia de arranque y parada; prueba funcional de la protección contra arrastre de líquido y del corte por falla de llama",
      "Mantenimiento: purga de residuos pesados, nivel y anticongelante del baño, limpieza del quemador, revisión de alivios",
      "Plan de mantenimiento y cronograma de actividades"
     ],
     "practica": "Redacta el procedimiento de arranque, parada y mantenimiento de la estación de tu proyecto y cárgalo como cronograma en el planificador ENTALPIA.",
     "herramientas": [
      {
       "nombre": "ENTALPIA Planner",
       "url": "../AppsPlataforma/app_entalpiaplaner.html"
      },
      {
       "nombre": "Calibrador de combustión",
       "url": "../AppsPlataforma/appcalibradorcombustion.html"
      }
     ]
    },
    {
     "codigo": "VAP-162",
     "nombre": "Diagnóstico de fallas y monitoreo",
     "horas": 10,
     "temas": [
      "Fallas típicas: escarcha en el tanque, baja presión en pico, arrastre de líquido, recondensación, disparos de alivio",
      "Fricciones de campo: hidrocarburos pesados (filtro obligatorio con GLP de calidad variable), transitorios eléctricos en electrónica de estado sólido y viento que apaga el piloto y agota la batería del reencendido",
      "Árbol de diagnóstico: de la queja del usuario a la causa raíz",
      "Sondas Psinapsis: temperatura del líquido, presión de salida y caudal como hoja de vida del equipo",
      "Comparar lo medido con lo simulado: calibrar U y la demanda real en VaporGLP"
     ],
     "practica": "Con datos de una sonda (reales o del ejemplo), compara la presión de salida medida contra la simulación de 24 h de VaporGLP, ajusta U y la demanda y explica la desviación.",
     "herramientas": [
      {
       "nombre": "Psinapsis · Sondas",
       "url": "../Modales Plataforma/modal_network.html"
      },
      {
       "nombre": "Colector de campo",
       "url": "../Modales Plataforma/ColectorCampo.html"
      },
      {
       "nombre": "VaporGLP · Simulador dinámico",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      },
      {
       "nombre": "Caso: Serie DF vs. Zimmer · fricciones de campo (PDF)",
       "url": "https://drive.google.com/file/d/1cPsc2_OD3r6MGdvh9OpCL2LVgsJNBkmO/view"
      }
     ]
    },
    {
     "codigo": "VAP-163",
     "nombre": "Aplicaciones avanzadas: propano–aire (SNG) y respaldo",
     "horas": 10,
     "temas": [
      "Gas natural sintético (SNG): GLP vaporizado mezclado con aire para sustituir gas natural",
      "Índice de Wobbe: intercambiabilidad de gases y por qué gobierna la mezcla",
      "Mezcla típica de referencia ≈ 53 % GLP / 47 % aire (en volumen) y control de la proporción",
      "Usos: respaldo (standby), recorte de picos (peak shaving) y combustible puente antes de la llegada del gas natural",
      "Límites de inflamabilidad y seguridad del mezclador"
     ],
     "practica": "Calcula el índice de Wobbe del gas natural de tu zona y la proporción propano–aire que lo iguala. Dimensiona el vaporizador que necesitaría una planta de respaldo para una demanda de 1 000 kW.",
     "herramientas": [
      {
       "nombre": "Convertidor universal GLP",
       "url": "../AppsPlataforma/app_convertidor_universal_glp.html"
      },
      {
       "nombre": "Índice de Wobbe (referencia)",
       "url": "https://en.wikipedia.org/wiki/Wobbe_index"
      },
      {
       "nombre": "GLP líquido",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      }
     ]
    }
   ],
   "proyecto": "Manual de operación y mantenimiento de una estación de vaporización, con árbol de fallas, plan de monitoreo con sondas y un estudio de prefactibilidad de respaldo propano–aire.",
   "reto": {
    "tarea": "Ante un síntoma dado (escarcha y baja presión a las 6 a. m.), identificar la causa con VaporGLP y proponer la corrección con su verificación numérica",
    "oro": "5 min",
    "plata": "8 min",
    "bronce": "12 min"
   },
   "quiz": [
    {
     "p": "Aparece escarcha en la parte inferior de un tanque en la hora pico. Indica que…",
     "o": [
      "El tanque está sobrepresionado",
      "El líquido se enfrió por debajo de 0 °C por vaporizar más de lo que entra de calor",
      "Hay una fuga de agua",
      "El tanque está vacío"
     ],
     "c": 1,
     "e": "La escarcha marca el área mojada a temperatura bajo cero: el tanque vaporiza más rápido de lo que recibe calor del ambiente; la presión cae."
    },
    {
     "p": "El índice de Wobbe se define como…",
     "o": [
      "Densidad × presión",
      "Poder calorífico dividido por la raíz cuadrada de la densidad relativa",
      "Caudal × temperatura",
      "Presión de vapor / temperatura"
     ],
     "c": 1,
     "e": "Wobbe = poder calorífico / √(densidad relativa). Dos gases con el mismo Wobbe entregan la misma potencia por el mismo inyector."
    },
    {
     "p": "Una aplicación típica de un sistema propano–aire es…",
     "o": [
      "Llenar cilindros",
      "Respaldo o recorte de picos de una red de gas natural sin cambiar quemadores",
      "Medir caudal",
      "Odorizar"
     ],
     "c": 1,
     "e": "El SNG propano–aire se mezcla a un Wobbe equivalente al del gas natural: sirve de respaldo, peak shaving o combustible puente sin cambiar inyectores."
    },
    {
     "p": "¿Qué mantenimiento es propio de los vaporizadores de baño de agua?",
     "o": [
      "Cambiar el odorizante",
      "Controlar nivel y anticongelante del baño y el estado del quemador",
      "Pintar el tanque cada mes",
      "Ninguno"
     ],
     "c": 1,
     "e": "La guía del software lo indica: en baño de agua se vigilan el nivel y el anticongelante del baño; si es a gas, también el quemador y su consumo."
    },
    {
     "p": "Si la presión medida por la sonda queda siempre por debajo de la simulada, el primer paso es…",
     "o": [
      "Cambiar el tanque",
      "Revisar y calibrar los supuestos del modelo (U, demanda real, composición) contra lo medido",
      "Ignorar la sonda",
      "Subir el regulador"
     ],
     "c": 1,
     "e": "Un modelo se calibra con medición: U, perfil de demanda y composición real son los supuestos con más incertidumbre."
    }
   ]
  },
  {
   "id": "PG",
   "codigo": "VAP-190",
   "nombre": "Proyecto de grado y sustentación",
   "semanas": 2,
   "horas": 30,
   "insignia": "Ingeniero en Vaporización ENTALPIA",
   "color": "#2f86e8",
   "objetivo": "Demostrar dominio integral diseñando, verificando y sustentando una estación de vaporización completa sobre un caso real.",
   "asignaturas": [
    {
     "codigo": "VAP-191",
     "nombre": "Proyecto de grado: estación de vaporización completa",
     "horas": 22,
     "temas": [
      "Bases de diseño: demanda, mezcla, clima y presiones",
      "Evaluación de vaporización natural (VaporGLP) y decisión técnica–económica",
      "Selección del vaporizador con N+1, línea de líquido (GLP líquido) y red de vapor (Isoflux)",
      "Expediente normativo, Auditor y ruta de certificación",
      "Manual de operación, mantenimiento y monitoreo"
     ],
     "practica": "Entrega en el proyecto del SGC: modelos .json de las tres herramientas, PDF consolidado, expediente normativo y manual de O&M.",
     "herramientas": [
      {
       "nombre": "VaporGLP",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      },
      {
       "nombre": "GLP líquido",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      },
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Portal de Proyectos (SGC)",
       "url": "../Modales Plataforma/ModalPortalProyectosClaude.html"
      }
     ]
    },
    {
     "codigo": "VAP-192",
     "nombre": "Sustentación técnica",
     "horas": 8,
     "temas": [
      "Presentación al cliente y al organismo de inspección",
      "Defensa de supuestos, márgenes y datos de fabricante",
      "Demostración en vivo en el software",
      "Lecciones aprendidas y mejoras propuestas al software"
     ],
     "practica": "Sustenta en 20 minutos con demostración en vivo y responde las preguntas del jurado.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    }
   ],
   "proyecto": "Proyecto de grado sustentado y aprobado por el jurado.",
   "reto": {
    "tarea": "Demostración en vivo: de la lista de consumos al vaporizador seleccionado y verificado en Isoflux",
    "oro": "15 min",
    "plata": "20 min",
    "bronce": "30 min"
   },
   "quiz": []
  }
 ]
};
var BASE = 'https://desarrollosdeia.org/CursosPlataforma/';
var PAGINA = BASE + 'Programa_Vaporizadores_GLP_ENTALPIA.html';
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
