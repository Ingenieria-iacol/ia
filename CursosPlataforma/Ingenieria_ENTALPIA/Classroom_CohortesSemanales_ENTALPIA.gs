/**
 * ============================================================================
 *  ESCUELA DE INGENIERÍA ENTALPIA · Cohortes semanales automáticas
 *  Programa: Ingeniería en Software ENTALPIA (Nivel Ingeniería)
 * ----------------------------------------------------------------------------
 *  ARCHIVO GENERADO por build.py a partir de plan_estudios.json.
 *
 *  REGLA
 *   - Cada estudiante que entra al aula queda en la cohorte que arranca el
 *     LUNES siguiente (si se inscribe un lunes, entra a la cohorte de ese día).
 *   - Las fechas de entrega se calculan desde el lunes de inicio, con la ruta
 *     estándar del pensum. Cada entrega vence el DOMINGO a las 23:59 (hora de
 *     Colombia) de su semana. Sin días de gracia.
 *   - Las tareas en BORRADOR del aula (creadas por crearAulaEntalpia) son las
 *     PLANTILLAS: no las publiques. Este script las copia para cada cohorte,
 *     asignadas solo a sus integrantes y con sus fechas.
 *
 *  INSTALACIÓN (una vez)
 *   1. Pega este archivo en el MISMO proyecto de Apps Script donde ejecutaste
 *      crearAulaEntalpia() (Classroom solo deja modificar tareas creadas por
 *      el mismo proyecto).
 *   2. Ejecuta instalarCohortes() y autoriza. Queda un activador que revisa
 *      el aula cada hora. Los estudiantes que ya estén inscritos entran a la
 *      primera cohorte.
 *   3. Para ver el estado: ejecuta verCohortes() y mira el registro.
 *      verPlantillas() muestra las tareas plantilla y sus fechas (solo lectura).
 * ============================================================================
 */

var PLAN_C = {
 "programa": {
  "nombre": "Ingeniería en Software ENTALPIA",
  "escuela": "Escuela de Ingeniería ENTALPIA",
  "nivel": "Nivel Ingeniería",
  "lema": "Del primer trazo a la entrega del proyecto: domina ENTALPIA LABS con fluidez de ingeniero.",
  "institucion": "Hub de Ingeniería Pioneer's · un desarrollo de Industrias I.A. Col",
  "version": "Pensum 2026-1 · v1.0",
  "modalidad": "Virtual, práctica y autodirigida, con aula permanente en Google Classroom",
  "escala": "0,0 – 5,0 · nota mínima de aprobación 3,5",
  "horasTotales": 218,
  "creditos": "4,5 créditos equivalentes (1 crédito = 48 h de trabajo académico)",
  "titulo": "Certificado de Dominio Profesional · Ingeniero en Software ENTALPIA",
  "notaInstitucional": "La Escuela de Ingeniería ENTALPIA es un programa de formación de producto del Hub de Ingeniería Pioneer's. No es una institución de educación superior ni otorga títulos profesionales; el documento final es un Certificado de Dominio Profesional en el uso del software ENTALPIA, que no reemplaza la matrícula profesional (COPNIA u otra) exigida para firmar diseños. Su valor está en la evidencia: proyectos reales, pruebas de fluidez cronometradas y sustentación."
 },
 "classroom": {
  "url": "https://classroom.google.com/c/ODk0MDc2NzkyMTkz",
  "codigoClase": "qmf423s3",
  "courseId": "894076792193",
  "nombreAula": "Ingeniería en Software ENTALPIA · Cohorte 2026-1",
  "seccion": "Nivel Ingeniería",
  "sala": "Hub de Ingeniería Pioneer's · Aula virtual",
  "cohortes": "Cohortes semanales: cada estudiante inicia el lunes siguiente a su inscripción; entregas los domingos 23:59 (hora de Colombia), sin días de gracia."
 },
 "perfilEgreso": [
  {
   "icono": "📐",
   "titulo": "Modela con fluidez",
   "texto": "Dibuja redes de fluidos a presión en isométrico 3D o CAD unifilar, con accesorios en dimensiones reales, usando atajos, copiar/pegar conectado y dibujo por voz."
  },
  {
   "icono": "🧮",
   "titulo": "Calcula con criterio",
   "texto": "Elige la ecuación de flujo por rango de presión, fluido y norma; interpreta velocidades, caídas, capacidad de la red y balances de Hardy Cross."
  },
  {
   "icono": "🛡️",
   "titulo": "Verifica y cumple",
   "texto": "Audita el diseño frente a la librería de normas, corrige con la revisión del modelado y deja trazabilidad en el SGC."
  },
  {
   "icono": "💲",
   "titulo": "Cotiza y planea",
   "texto": "Obtiene despiece, presupuesto con base de precios propia, informe de costos de producción, plan de trabajo con Gantt y Plan SST."
  },
  {
   "icono": "📡",
   "titulo": "Opera el modelo real",
   "texto": "Levanta campo con el colector georreferenciado y calibra el modelo con sondas (Psinapsis) para diagnosticar la red en operación."
  },
  {
   "icono": "🎬",
   "titulo": "Presenta como un profesional",
   "texto": "Entrega con «Proceder», videos de recorrido, HTML de solo lectura, Mundo VR y el asistente Psinapsis según el público."
  }
 ],
 "niveles": [
  {
   "nombre": "Operador",
   "estado": "Próximamente",
   "texto": "Uso básico de calculadoras, convertidores y apps de validación."
  },
  {
   "nombre": "Tecnólogo",
   "estado": "Próximamente",
   "texto": "Dibujo y cálculo de instalaciones internas residenciales y comerciales."
  },
  {
   "nombre": "Ingeniería",
   "estado": "Disponible",
   "texto": "Dominio integral de ENTALPIA LABS: diseño, cálculo, normativa, costos, operación y entrega."
  },
  {
   "nombre": "Especialización",
   "estado": "Próximamente",
   "texto": "Redes de gran escala, ERM, gases medicinales e industriales y modelo real."
  }
 ],
 "rutas": [
  {
   "nombre": "Ruta estándar",
   "duracion": "22 semanas",
   "dedicacion": "≈10 h/semana",
   "texto": "Un módulo cada 3 semanas, con su parcial práctico y proyecto integrador."
  },
  {
   "nombre": "Ruta intensiva",
   "duracion": "11 semanas",
   "dedicacion": "≈20 h/semana",
   "texto": "Dos asignaturas en paralelo; ideal para equipos que adoptan ENTALPIA en una obra activa."
  },
  {
   "nombre": "Ruta por validación",
   "duracion": "Variable",
   "dedicacion": "Según diagnóstico",
   "texto": "Haz la prueba diagnóstica: los módulos que domines se homologan con su reto de fluidez y su proyecto, sin cursar las clases."
  }
 ],
 "evaluacion": [
  {
   "componente": "Autoevaluaciones (cuestionarios)",
   "peso": 15,
   "texto": "Un cuestionario corto al cierre de cada asignatura, con retroalimentación inmediata."
  },
  {
   "componente": "Laboratorios en el software",
   "peso": 30,
   "texto": "Prácticas guiadas dentro de ENTALPIA LABS; se entrega el .json del plano y las capturas o PDF pedidos."
  },
  {
   "componente": "Reto de fluidez cronometrado",
   "peso": 15,
   "texto": "Parcial práctico por tiempo: mide la agilidad real, no solo el conocimiento."
  },
  {
   "componente": "Proyecto integrador del módulo",
   "peso": 30,
   "texto": "Entregable profesional sobre un caso real o simulado, guardado en un proyecto del SGC."
  },
  {
   "componente": "Bitácora técnica",
   "peso": 10,
   "texto": "Registro de decisiones, dudas resueltas y mejoras propuestas al software."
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
    "Combina funciones y atajos de forma óptima"
   ]
  },
  {
   "criterio": "Corrección técnica",
   "peso": 30,
   "niveles": [
    "Resultados incorrectos o sin verificar",
    "Correctos con observaciones",
    "Correctos y verificados",
    "Correctos, verificados y justificados con la norma"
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
    "Listo para el cliente"
   ]
  }
 ],
 "modulos": [
  {
   "id": "M0",
   "codigo": "ENT-000",
   "nombre": "Inducción al ecosistema ENTALPIA",
   "semanas": 1,
   "horas": 8,
   "insignia": "Iniciado ENTALPIA",
   "color": "#f5c542",
   "objetivo": "Conocer la plataforma, la cuenta Pioneer's, el aula de Classroom y la forma de trabajar con proyectos del SGC antes de abrir el primer plano.",
   "asignaturas": [
    {
     "codigo": "ENT-001",
     "nombre": "La plataforma y la cuenta Pioneer's",
     "horas": 3,
     "temas": [
      "Mapa de www.desarrollosdeia.org: Campus, Mundo Virtual, Psinapsis, Planes y Labs",
      "Tecnologías básicas, herramientas de colaboración y alta ingeniería",
      "Cuenta Pioneer's: Google Workspace, almacenamiento y membresías",
      "Cómo usar esta aula de Google Classroom y la bitácora"
     ],
     "practica": "Recorre la plataforma, abre tres herramientas de cada grupo y publica en el tablón del aula cuál usarás primero en tu trabajo y por qué.",
     "herramientas": [
      {
       "nombre": "Portal ENTALPIA",
       "url": "../index.html"
      },
      {
       "nombre": "Planes",
       "url": "../Modales Plataforma/modal_precios.html"
      }
     ]
    },
    {
     "codigo": "ENT-002",
     "nombre": "Proyectos, planos y trazabilidad en el SGC",
     "horas": 3,
     "temas": [
      "Qué es el SGC / SIG del Hub y por qué el plano vive dentro de un proyecto",
      "Persistencia: copia local automática, .json, SGC con versiones y coworking",
      "El HTML de solo lectura para compartir sin permisos de edición",
      "Cierre de sesión por inactividad y guardado automático"
     ],
     "practica": "Crea (o pide) tu proyecto de práctica en el Portal de Proyectos y deja registrado su código en la bitácora.",
     "herramientas": [
      {
       "nombre": "Portal de Proyectos (SGC)",
       "url": "../Modales Plataforma/ModalPortalProyectosClaude.html"
      }
     ]
    },
    {
     "codigo": "ENT-003",
     "nombre": "Primer contacto con Isoflux",
     "horas": 2,
     "temas": [
      "Isoflux como un único archivo HTML: sin instalación, funciona sin conexión",
      "Video demostrativo: así se dibuja un sistema completo",
      "Manual técnico y guía integrada de Ayuda: dónde buscar"
     ],
     "practica": "Mira el video demo, abre Isoflux y descarga el manual técnico y la guía desde «Ayuda». Anota 5 funciones que quieras dominar.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Video demo Isoflux",
       "url": "../AppsPlataforma/CadgasV2/isoflux-demo-modal.html"
      },
      {
       "nombre": "Manual técnico (PDF)",
       "url": "../AppsPlataforma/CadgasV2/Manual_Tecnico_Isoflux_V33.6.pdf"
      }
     ]
    }
   ],
   "proyecto": "Ficha de ingreso: perfil, proyecto SGC asignado, objetivos personales y captura de Isoflux abierto con el manual descargado.",
   "reto": {
    "tarea": "Abrir el proyecto del SGC, cargar el plano de ejemplo y exportar el HTML de solo lectura",
    "oro": "3 min",
    "plata": "5 min",
    "bronce": "8 min"
   },
   "quiz": [
    {
     "p": "¿Dónde se guardan los planos de Isoflux con control de versiones y edición compartida (coworking)?",
     "o": [
      "Solo en el disco del equipo",
      "En los proyectos del SGC del Hub Pioneer's",
      "En el correo del cliente",
      "En una carpeta pública sin control"
     ],
     "c": 1,
     "e": "Isoflux se integra con el SGC mediante un servidor en Apps Script: los planos viven en los proyectos, con versiones y coworking."
    },
    {
     "p": "Si el navegador se cierra de forma inesperada mientras dibujas…",
     "o": [
      "Se pierde todo el trabajo",
      "Debes volver a importar el PDF",
      "La copia automática local permite recuperar el dibujo",
      "Solo se recupera si estabas en coworking"
     ],
     "c": 2,
     "e": "Isoflux guarda una copia automática en el navegador (IndexedDB) y la recupera tras un cierre inesperado."
    },
    {
     "p": "¿Para qué sirve el HTML de solo lectura?",
     "o": [
      "Para que otros naveguen y consulten el sistema sin modificarlo",
      "Para editar en grupo",
      "Para cargar planos de AutoCAD",
      "Para cambiar la licencia"
     ],
     "c": 0,
     "e": "Es un archivo que se comparte para consultar, rotar y ver fichas sin permisos de edición."
    },
    {
     "p": "¿Qué necesita Isoflux para funcionar?",
     "o": [
      "Instalar un programa de escritorio",
      "Un servidor propio",
      "Nada: es un HTML autocontenido que se abre en el navegador",
      "Una tarjeta gráfica dedicada"
     ],
     "c": 2,
     "e": "Es un único documento HTML; solo las librerías de PDF/Excel se cargan bajo demanda."
    },
    {
     "p": "Tras una hora sin actividad en la sesión del portal…",
     "o": [
      "Se borra el plano",
      "Pregunta «¿Continúas ahí?» y, sin respuesta en 60 s, guarda y cierra la sesión",
      "Se publica el plano",
      "No pasa nada"
     ],
     "c": 1,
     "e": "La sesión se cierra tras una hora de inactividad, guardando antes los cambios."
    }
   ]
  },
  {
   "id": "M1",
   "codigo": "ENT-110",
   "nombre": "Interfaz y modelado isométrico con fluidez",
   "semanas": 3,
   "horas": 30,
   "insignia": "Trazador Isométrico",
   "color": "#ffb020",
   "objetivo": "Dibujar redes completas en isométrico 3D o CAD unifilar con velocidad profesional, dominando la interfaz, la paleta, el panel de propiedades y los atajos.",
   "asignaturas": [
    {
     "codigo": "ENT-111",
     "nombre": "Anatomía de la interfaz",
     "horas": 8,
     "temas": [
      "Barra por áreas: 📁 Archivo, 👁️ Vista, 📋 Control, 🧮 Iteraciones, 🛠️ Operación",
      "Menú lateral: zoom, encuadre 1:1, girar, orbitar, vistas, medir y buscar",
      "Pestaña de la hoja: tarjetas, cotas, textos, cuadrícula, nodos y flujo animado",
      "Capas de visualización, fondos, rosa de los vientos y triedro",
      "Unidades declarables y equivalencias en cada campo"
     ],
     "practica": "Configura tu espacio: capas, unidades (mbar, m³/h, kW), fondo y parámetros de trazado. Entrega captura y el .json.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    },
    {
     "codigo": "ENT-112",
     "nombre": "Trazado de redes y componentes",
     "horas": 14,
     "temas": [
      "Paleta del diseñador y barra de últimos usados",
      "Trazado: punto inicial, dirección (subir, nivel, bajar) y longitud escrita (2.5, 250mm)",
      "Insertar componentes sobre la tubería: el tramo se divide y el componente toma su tamaño real",
      "Copiar/pegar conectado: Ctrl+C/X, Ctrl+V con imán, Tab (anclaje) y R (girar 90°)",
      "Acoples automáticos, niples, reducciones y uniones (roscada, bridada, soldada, termofusión, prensada)",
      "Selección múltiple y asignación masiva de propiedades",
      "Muros, planta del recinto, piso y tramos enterrados"
     ],
     "practica": "Dibuja una red ramificada residencial (fuente, regulador, medidor, 4 equipos) y una comercial con elevadores y tramos enterrados.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    },
    {
     "codigo": "ENT-113",
     "nombre": "Propiedades, fichas y dibujo por voz",
     "horas": 8,
     "temas": [
      "Panel de propiedades: Identificación, Ubicación en terreno, Condiciones de instalación, Operación",
      "Tarjetas, ficha completa del elemento y exportación a PDF",
      "Imágenes por elemento: enlace, foto cargada o cámara",
      "Dibujo por voz en tableta o celular (🎙 o tecla V)",
      "Isométrico a mano alzada, PDF y documentos de apoyo como fuente del dibujo"
     ],
     "practica": "Dicta por voz un ramal de 6 tramos y completa las fichas con fotos. Luego reconstruye una red desde un isométrico a mano alzado.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    }
   ],
   "proyecto": "Modelo isométrico completo de una vivienda multifamiliar (mínimo 20 tramos), con fichas, fotos, cotas, cajetín y HTML de solo lectura.",
   "reto": {
    "tarea": "Dibujar una red ramificada de 10 tramos con regulador, medidor, 3 válvulas y 4 equipos, completamente parametrizada",
    "oro": "6 min",
    "plata": "9 min",
    "bronce": "14 min"
   },
   "quiz": [
    {
     "p": "¿Cómo terminas un trazado de tubería?",
     "o": [
      "Con Supr",
      "Con Esc o doble clic",
      "Cerrando el panel",
      "Con Ctrl+S"
     ],
     "c": 1,
     "e": "Esc o doble clic termina el trazado; Ctrl+Z deshace."
    },
    {
     "p": "Después de Ctrl+V, ¿qué haces para conectar la copia a una tubería existente?",
     "o": [
      "Arrastrar con clic derecho",
      "Clic sobre la tubería: la divide y conecta",
      "Escribir la coordenada",
      "Usar Archivo ▸ Importar"
     ],
     "c": 1,
     "e": "Ctrl+V muestra una sombra con imán: clic sobre un nodo lo une, clic sobre una tubería la divide para conectar."
    },
    {
     "p": "Mientras pegas, las teclas Tab y R sirven para…",
     "o": [
      "Guardar y renombrar",
      "Cambiar el punto de anclaje y girar 90°",
      "Abrir el auditor y la ayuda",
      "Cambiar de capa"
     ],
     "c": 1,
     "e": "Tab cambia el punto de anclaje y R gira 90°; las etiquetas se renumeran."
    },
    {
     "p": "En el dibujo por voz, «norte» y «derecha» se interpretan…",
     "o": [
      "Ambos según la pantalla",
      "Norte según la rosa de los vientos; derecha relativa a la pantalla",
      "Ambos según la rosa de los vientos",
      "Según el último tramo"
     ],
     "c": 1,
     "e": "Norte, sur, este y oeste se leen en la rosa de los vientos; derecha, izquierda, adelante y atrás son relativas a la pantalla."
    },
    {
     "p": "¿Qué efecto tienen las capas del usuario sobre el cálculo y el despiece?",
     "o": [
      "Excluyen los elementos ocultos del cálculo",
      "Ninguno: son solo de visualización",
      "Duplican los costos",
      "Cambian la ecuación de flujo"
     ],
     "c": 1,
     "e": "Las capas del usuario no alteran el cálculo, el despiece ni los costos."
    }
   ]
  },
  {
   "id": "M2",
   "codigo": "ENT-120",
   "nombre": "Hidráulica computacional de redes a presión",
   "semanas": 3,
   "horas": 30,
   "insignia": "Hidráulico Computacional",
   "color": "#ff8a1f",
   "objetivo": "Calcular, simular e interpretar redes de gas natural, GLP, oxígeno, aire comprimido y nitrógeno eligiendo con criterio la ecuación y verificando cada resultado.",
   "asignaturas": [
    {
     "codigo": "ENT-121",
     "nombre": "Fundamentos: fluidos, rangos de presión y ecuaciones",
     "horas": 10,
     "temas": [
      "La red como grafo: nodos, tramos y demanda",
      "Baja presión (diferencia lineal P₁−P₂) frente a media/alta (P₁²−P₂²)",
      "Catálogo de ecuaciones: Renouard, Mueller, Pole, Colebrook-White y su dominio de validez",
      "Longitud equivalente por accesorios: Leq = L·(1 + e/100)",
      "Conversión de unidades de presión, caudal, potencia y velocidad"
     ],
     "practica": "Resuelve los mismos tramos con Renouard y Mueller en los modeladores especializados y compara con Isoflux; justifica la ecuación aplicable.",
     "herramientas": [
      {
       "nombre": "Modelador Mueller",
       "url": "../AppsPlataforma/Modelador Mueller V_Pro (1211).html"
      },
      {
       "nombre": "Modelador Renouard",
       "url": "../AppsPlataforma/Modelador Renoaurd-V_Pro.html"
      },
      {
       "nombre": "Convertidor universal",
       "url": "../AppsPlataforma/Convertidor de unidades Todas las unidades.html"
      }
     ]
    },
    {
     "codigo": "ENT-122",
     "nombre": "Cálculo de flujo y lectura de resultados",
     "horas": 12,
     "temas": [
      "Fuente, reguladores y presión de salida; consumos por potencia o L/min",
      "Iteraciones ▸ Cálculo: fluido, método y parámetros",
      "Resultados por tramo y nodo; memoria matemática paso a paso",
      "Estados: Cumple, Velocidad alta, Caída excedida, Presión agotada, Sin flujo",
      "Redes cerradas: balance de Hardy Cross",
      "Varias fuentes: zonas por Dijkstra multifuente y sus limitaciones"
     ],
     "practica": "Calcula el modelo del M1, corrige todos los tramos que no cumplan y explica cada corrección. Repite los casos de validación A–D del manual.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Manual técnico (cap. 5 y 9)",
       "url": "../AppsPlataforma/CadgasV2/Manual_Tecnico_Isoflux_V33.6.pdf"
      }
     ]
    },
    {
     "codigo": "ENT-123",
     "nombre": "Simulación de operación y capacidad",
     "horas": 8,
     "temas": [
      "▶ Iterar: abrir y cerrar válvulas, niveles de cada equipo",
      "Presión mínima de operación (17 mbar GN, 25 mbar GLP por defecto)",
      "Capacidad de la red: factor K por presión y por velocidad",
      "Horas de uso, perfiles de 24 h y reloj simulado",
      "Rendimiento con dibujos grandes"
     ],
     "practica": "Simula un día de operación de un restaurante: identifica la hora pico, el equipo crítico y la capacidad remanente de la red.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Calculadoras y convertidores",
       "url": "../Modales Plataforma/tjt_convertidores_calculadoras.html"
      }
     ]
    }
   ],
   "proyecto": "Memoria de cálculo de una red comercial con anillo (Hardy Cross) y simulación de operación de 24 h, con conclusiones de capacidad.",
   "reto": {
    "tarea": "Configurar fuente y consumos, calcular, y dejar en «Cumple» una red con 3 tramos no conformes",
    "oro": "5 min",
    "plata": "8 min",
    "bronce": "12 min"
   },
   "quiz": [
    {
     "p": "En baja presión (instalaciones internas, ≈ ≤ 50–100 mbar) la caída se expresa como…",
     "o": [
      "Diferencia de cuadrados de presiones absolutas",
      "Diferencia lineal de presiones P₁ − P₂",
      "Relación P₂/P₁",
      "Porcentaje de velocidad"
     ],
     "c": 1,
     "e": "En baja presión se usa la forma lineal; en media y alta, la diferencia de cuadrados porque la densidad cambia a lo largo del tramo."
    },
    {
     "p": "¿Con qué criterio se elige la ecuación de flujo?",
     "o": [
      "La que dé el resultado más favorable",
      "Por rango de presión, fluido y norma del proyecto",
      "Siempre Colebrook-White",
      "La que use menos datos"
     ],
     "c": 1,
     "e": "La ecuación se elige por su dominio de validez, no por el resultado."
    },
    {
     "p": "Una red con anillos (cerrada) se resuelve con…",
     "o": [
      "Dijkstra",
      "Método de Hardy Cross",
      "Bisección simple",
      "No se puede calcular"
     ],
     "c": 1,
     "e": "Isoflux muestra el balance de Hardy Cross cuando hay anillos."
    },
    {
     "p": "Presión mínima de operación por defecto de un equipo:",
     "o": [
      "17 mbar en GN y 25 mbar en GLP",
      "25 mbar en GN y 17 mbar en GLP",
      "60 psi en ambos",
      "1 bar en ambos"
     ],
     "c": 0,
     "e": "Por defecto: 17 mbar en gas natural y 25 mbar en GLP."
    },
    {
     "p": "Un tramo marcado «Presión agotada» significa que…",
     "o": [
      "La velocidad es baja",
      "El radicando de la ecuación es ≤ 0: no alcanza la presión",
      "Falta el precio",
      "La válvula está abierta"
     ],
     "c": 1,
     "e": "Si P₁² − k²·G·Tf·L·Z ≤ 0 la presión se agota en el tramo."
    }
   ]
  },
  {
   "id": "M3",
   "codigo": "ENT-130",
   "nombre": "Regulación, medición y GLP",
   "semanas": 3,
   "horas": 30,
   "insignia": "Maestro de Regulación",
   "color": "#ff5a36",
   "objetivo": "Diseñar y verificar estaciones de regulación y medición, seleccionar reguladores y modelar sistemas de GLP en fase vapor y líquida, incluida la vaporización.",
   "asignaturas": [
    {
     "codigo": "ENT-131",
     "nombre": "Modelador de ERM",
     "horas": 10,
     "temas": [
      "Flujo guiado en 4 pasos: servicio, configuración, cálculos y resultado",
      "Cg del regulador y del monitor, aperturas y ajustes en cascada",
      "Enfriamiento Joule-Thomson y precalentamiento",
      "Tuberías por velocidad, filtro, medidor por caudal real y orificio de la válvula de alivio",
      "Medidores, electrocorrectores y registro en simulación"
     ],
     "practica": "Diseña la ERM de un cliente industrial y compara el resultado con el de la red aguas abajo en Isoflux.",
     "herramientas": [
      {
       "nombre": "Isoflux · Iteraciones ▸ ERM",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    },
    {
     "codigo": "ENT-132",
     "nombre": "Selección de reguladores GN / GLP",
     "horas": 8,
     "temas": [
      "Selector de reguladores GN/GLP: datos de entrada y criterios",
      "Catálogo de reguladores y fichas técnicas",
      "Primera y segunda etapa; regulación en cascada",
      "Componentes direccionales e instalación al revés: efectos en la simulación"
     ],
     "practica": "Selecciona la regulación de un edificio con GLP y de un comercio con GN; justifica marca, modelo y presiones de ajuste.",
     "herramientas": [
      {
       "nombre": "Selector de reguladores",
       "url": "../AppsPlataforma/CadgasV2/Selector_de_Reguladores_GN_GLP_Pioneer's_V2.html"
      },
      {
       "nombre": "Catálogo de reguladores",
       "url": "../AppsPlataforma/app_catalogo_reguladores.html"
      }
     ]
    },
    {
     "codigo": "ENT-133",
     "nombre": "GLP: almacenamiento, vaporización y fase líquida",
     "horas": 12,
     "temas": [
      "Tanques como fuente y acoplamiento tanque–red",
      "VaporGLP: capacidad de vaporización y dimensionamiento de tanques",
      "Redes de GLP en fase líquida y carrotanques como fuente",
      "Convertidor universal GLP y distanciamientos de tanques"
     ],
     "practica": "Dimensiona el almacenamiento de GLP de un conjunto residencial: vaporización, tanques, red líquida y red en vapor.",
     "herramientas": [
      {
       "nombre": "VaporGLP",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      },
      {
       "nombre": "GLP Líquido",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      },
      {
       "nombre": "Convertidor GLP",
       "url": "../AppsPlataforma/app_convertidor_universal_glp.html"
      }
     ]
    }
   ],
   "proyecto": "Sistema de GLP completo para un conjunto residencial: tanques, vaporización, regulación en dos etapas, red y memoria técnica.",
   "reto": {
    "tarea": "Ejecutar el modelador de ERM de punta a punta para un caudal dado y entregar el resultado",
    "oro": "7 min",
    "plata": "10 min",
    "bronce": "15 min"
   },
   "quiz": [
    {
     "p": "El Modelador de ERM sigue un flujo guiado de…",
     "o": [
      "2 pasos",
      "4 pasos: servicio, configuración, cálculos y resultado",
      "6 pasos",
      "Un único formulario"
     ],
     "c": 1,
     "e": "Es un flujo guiado en cuatro pasos."
    },
    {
     "p": "¿Qué fenómeno térmico considera el modelador de ERM?",
     "o": [
      "Efecto Seebeck",
      "Enfriamiento Joule-Thomson y precalentamiento",
      "Radiación solar",
      "Dilatación del concreto"
     ],
     "c": 1,
     "e": "Calcula el enfriamiento Joule-Thomson y la necesidad de precalentamiento."
    },
    {
     "p": "En la simulación, un regulador instalado al revés…",
     "o": [
      "Funciona igual",
      "Bloquea el paso: aguas abajo queda sin suministro",
      "Duplica la presión",
      "Se ignora"
     ],
     "c": 1,
     "e": "Los elementos direccionales al revés se modelan: reguladores y cheques bloquean el paso."
    },
    {
     "p": "El electrocorrector aplica la expresión…",
     "o": [
      "Vb = Vm·(P/Pb)·(Tb/T)",
      "Vb = Vm + P",
      "Vb = Vm·T/P",
      "Vb = Vm"
     ],
     "c": 0,
     "e": "Corrige el volumen medido a condiciones base: Vb = Vm·(P/Pb)·(Tb/T)."
    },
    {
     "p": "La capacidad de la red se obtiene buscando…",
     "o": [
      "El diámetro mínimo",
      "El mayor factor K que multiplica la demanda sin que ningún equipo baje de su presión mínima (y sin superar la velocidad máxima)",
      "El tramo más largo",
      "La presión de la fuente"
     ],
     "c": 1,
     "e": "Capacidad = Qinst·mín(Kp, Kv)."
    }
   ]
  },
  {
   "id": "M4",
   "codigo": "ENT-140",
   "nombre": "Normativa, validación técnica y costos",
   "semanas": 3,
   "horas": 30,
   "insignia": "Auditor Normativo",
   "color": "#e0457b",
   "objetivo": "Verificar el cumplimiento normativo del diseño, usar las apps de validación técnica y transformar el modelo en despiece, presupuesto e informe de costos de producción.",
   "asignaturas": [
    {
     "codigo": "ENT-141",
     "nombre": "Auditor normativo y librería de normas",
     "horas": 10,
     "temas": [
      "Auditor: comparación del dibujo con requisitos por numerales y auditoría en vivo",
      "Librería de normas filtrada por fluido (Res. 90902, NTC 2505, 3631, 3728, NFPA 54, 58, 99, ISO 7396-1, RETIE…)",
      "🔎 Revisión del modelado: ecuación, modelado e hidráulica, con correcciones una por una",
      "Gestor normativo de la plataforma"
     ],
     "practica": "Audita el proyecto del M2, aplica las correcciones pertinentes y documenta las que rechazas y por qué.",
     "herramientas": [
      {
       "nombre": "Isoflux · Control ▸ Auditor",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Gestor normativo",
       "url": "../AppsPlataforma/app_gestor_normativo.html"
      }
     ]
    },
    {
     "codigo": "ENT-142",
     "nombre": "Validaciones técnicas especializadas",
     "horas": 8,
     "temas": [
      "Ventilación de recintos (NTC 3631) con la calculadora especializada",
      "Ubicación y requisitos de artefactos (NTC 3833) con las apps evaluadoras",
      "Inspector de vacíos internos y calibrador de combustión",
      "Códigos de error de calentadores"
     ],
     "practica": "Valida la ventilación y la ubicación de artefactos de la vivienda del M1 y anexa los informes.",
     "herramientas": [
      {
       "nombre": "Validaciones técnicas",
       "url": "../Modales Plataforma/tjt_validacionestecnicas.html"
      },
      {
       "nombre": "Calculadora de ventilación NTC 3631",
       "url": "../AppsPlataforma/Calculadora de ventilacion 3631 V_Pro.html"
      }
     ]
    },
    {
     "codigo": "ENT-143",
     "nombre": "Despiece, presupuesto e informe de costos",
     "horas": 12,
     "temas": [
      "Operación ▸ Despiece: tuberías, accesorios deducidos, componentes, soportería y mano de obra",
      "Lista de precios y base histórica propia (mediana de datos recientes)",
      "Informe de costos de producción: Parte A (propuesta al cliente, AIU, curva S) y Parte B (compras)",
      "Análisis ABC, desperdicio, indicadores (costo por metro, kW y punto) y sensibilidad ±10 %",
      "Pintura, protección catódica y señalización en el presupuesto"
     ],
     "practica": "Genera el presupuesto y el informe de costos del proyecto del M3 y redacta la propuesta económica para el cliente.",
     "herramientas": [
      {
       "nombre": "Isoflux · Despiece",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    }
   ],
   "proyecto": "Expediente de cumplimiento normativo + propuesta económica (Parte A) e informe de compras (Parte B) de un proyecto comercial.",
   "reto": {
    "tarea": "Auditar, corregir y generar el presupuesto en PDF y Excel de un plano dado",
    "oro": "8 min",
    "plata": "12 min",
    "bronce": "18 min"
   },
   "quiz": [
    {
     "p": "¿Qué hace el auditor normativo?",
     "o": [
      "Calcula precios",
      "Compara el dibujo con los requisitos de las normas por numerales y sugiere correcciones",
      "Dibuja la red",
      "Envía el plano al cliente"
     ],
     "c": 1,
     "e": "Compara por numerales, sugiere correcciones y puede auditar en vivo."
    },
    {
     "p": "La librería de normas se filtra por…",
     "o": [
      "Fecha de compra",
      "Fluido",
      "Color de la tubería",
      "Nombre del cliente"
     ],
     "c": 1,
     "e": "La librería se filtra por fluido e incluye plantillas de referencia."
    },
    {
     "p": "¿De dónde salen los precios del despiece?",
     "o": [
      "De una consulta Web obligatoria",
      "De la lista de precios y la base histórica propia (mediana reciente)",
      "Se inventan",
      "Del fabricante automáticamente"
     ],
     "c": 1,
     "e": "La consulta Web se retiró por su costo; se usa la base histórica propia."
    },
    {
     "p": "En el análisis ABC del informe de costos, la clase A agrupa…",
     "o": [
      "Los ítems hasta el 80 % acumulado del costo",
      "Los ítems más baratos",
      "Solo la mano de obra",
      "Los ítems sin precio"
     ],
     "c": 0,
     "e": "Clase A hasta el 80 % acumulado; B hasta el 95 %."
    },
    {
     "p": "La Parte A del informe de costos de producción está dirigida a…",
     "o": [
      "Compras",
      "El cliente (propuesta económica)",
      "El interventor",
      "La DIAN"
     ],
     "c": 1,
     "e": "Parte A: propuesta económica para el cliente; Parte B: costos de producción para compras."
    }
   ]
  },
  {
   "id": "M5",
   "codigo": "ENT-150",
   "nombre": "Gestión de proyectos, campo y operación",
   "semanas": 3,
   "horas": 30,
   "insignia": "Gestor de Operación",
   "color": "#9b5cff",
   "objetivo": "Llevar el diseño a obra y a operación: levantamiento georreferenciado, plan de trabajo, SST, mantenimiento, instrumentación y modelo real con sondas.",
   "asignaturas": [
    {
     "codigo": "ENT-151",
     "nombre": "Levantamiento de campo georreferenciado",
     "horas": 10,
     "temas": [
      "📍 Campo ▸ Plantilla y colector: enlace de campo con proyecto, correos y vigencia",
      "Colector móvil: tag, GPS promediado, cinta en dos pasos, fotos, firma y bitácora",
      "Trabajo sin señal: borrador recuperable y cola de publicación",
      "Importar y trazar: JSON del colector, Excel, KML/KMZ, GPX, GeoJSON y CSV",
      "Geodesia del levantamiento (CTM12)"
     ],
     "practica": "Levanta con el colector un recorrido real (mínimo 10 puntos) e impórtalo en Isoflux para trazar la red.",
     "herramientas": [
      {
       "nombre": "Colector de campo",
       "url": "../Modales Plataforma/ColectorCampo.html"
      },
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    },
    {
     "codigo": "ENT-152",
     "nombre": "Plan de trabajo, SST y mantenimiento",
     "horas": 10,
     "temas": [
      "🛠️ Operación ▸ Plan de trabajo: fases, predecesoras, responsables y Gantt",
      "«Generar desde el dibujo»: horas-hombre por unidad; duración = h-h ÷ (8 h × cuadrillas)",
      "Plan SST: permisos, EPP, matriz de peligros GTC 45 y ATS",
      "Fichas de trabajo y cronograma de mantenimiento",
      "ENTALPIA Planner y sincronización con el SGC"
     ],
     "practica": "Genera el plan de obra y el Plan SST del proyecto del M4 con dos cuadrillas y exporta a PDF y Excel.",
     "herramientas": [
      {
       "nombre": "Isoflux · Operación",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "ENTALPIA Planner",
       "url": "../AppsPlataforma/app_entalpiaplaner.html"
      }
     ]
    },
    {
     "codigo": "ENT-153",
     "nombre": "Instrumentación, telemetría y modelo real",
     "horas": 10,
     "temas": [
      "Electricidad, telemetría y puesta a tierra (Dwight, IEEE 142)",
      "Instrumentación y control (P&ID), etiquetas en vivo y panel de sensores",
      "Psinapsis · Sondas: hoja de vida de cada sensor",
      "Modelo real: calibración con lecturas de presión, temperatura y caudal"
     ],
     "practica": "Instrumenta la red con 3 sondas, calibra el modelo real y explica la desviación frente al teórico.",
     "herramientas": [
      {
       "nombre": "Psinapsis · Sondas",
       "url": "../Modales Plataforma/modal_network.html"
      },
      {
       "nombre": "Isoflux · Iteraciones",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    }
   ],
   "proyecto": "Paquete de obra y operación: levantamiento, plan de trabajo con Gantt, Plan SST, cronograma de mantenimiento y modelo real calibrado.",
   "reto": {
    "tarea": "Importar un levantamiento KML, trazar la red y generar el plan de trabajo desde el dibujo",
    "oro": "6 min",
    "plata": "9 min",
    "bronce": "14 min"
   },
   "quiz": [
    {
     "p": "En «Generar desde el dibujo», la duración de una actividad es…",
     "o": [
      "h-h × cuadrillas",
      "h-h ÷ (8 h × cuadrillas)",
      "Siempre 1 día",
      "La que escriba el cliente"
     ],
     "c": 1,
     "e": "Cada actividad tiene horas-hombre por unidad y diámetro; duración = h-h ÷ (8 h × cuadrillas)."
    },
    {
     "p": "El avance de una ficha de trabajo «en curso» se toma como…",
     "o": [
      "0 %",
      "25 %",
      "50 %",
      "100 %"
     ],
     "c": 2,
     "e": "Programada 0 %, en curso 50 %, realizada 100 %."
    },
    {
     "p": "El Plan SST usa como matriz de peligros…",
     "o": [
      "GTC 45",
      "ISO 9001",
      "NFPA 58",
      "RETIE"
     ],
     "c": 0,
     "e": "Incluye permisos, EPP, matriz de peligros GTC 45 y el ATS de cada actividad."
    },
    {
     "p": "Si el técnico de campo se queda sin señal…",
     "o": [
      "Pierde los puntos",
      "Todo se guarda en el celular y la publicación sale sola al volver la conexión",
      "Debe repetir el levantamiento",
      "El colector no abre"
     ],
     "c": 1,
     "e": "Borrador recuperable, cola de publicación y colector instalado que abre sin internet."
    },
    {
     "p": "El modelo real es…",
     "o": [
      "Un dibujo en 2D",
      "El mismo cálculo calibrado con lecturas de sondas en campo",
      "Una foto de la obra",
      "El presupuesto final"
     ],
     "c": 1,
     "e": "Calibra con presión de suministro, temperatura y caudal medidos para diagnosticar desviaciones."
    }
   ]
  },
  {
   "id": "M6",
   "codigo": "ENT-160",
   "nombre": "Inteligencia artificial, presentación e inmersión",
   "semanas": 3,
   "horas": 30,
   "insignia": "Presentador Inmersivo",
   "color": "#3f7bff",
   "objetivo": "Acelerar el trabajo con el asistente Psinapsis y entregar proyectos de alto impacto: paquete «Proceder», videos de recorrido, solo lectura y Mundo VR.",
   "asignaturas": [
    {
     "codigo": "ENT-161",
     "nombre": "Psinapsis: el asistente del dibujo",
     "horas": 10,
     "temas": [
      "«Pregúntale a Psinapsis…» y Ctrl+Espacio",
      "Consultas en lenguaje natural: presión, caudal, tramo crítico, presupuesto, duración, riesgos y normas",
      "«¿Qué debo mejorar?»: buenas prácticas y correcciones con «Aplicar» y confirmación",
      "Resumen según el público: cliente, contratista o interventor"
     ],
     "practica": "Resuelve 15 preguntas de diseño solo con Psinapsis y compara el tiempo con hacerlo por menús.",
     "herramientas": [
      {
       "nombre": "Isoflux · Psinapsis",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    },
    {
     "codigo": "ENT-162",
     "nombre": "Entrega profesional y presentación en video",
     "horas": 10,
     "temas": [
      "🚀 Iteraciones ▸ Proceder: cálculo, revisión, planes, costos y paquete .zip por carpetas",
      "👁️ Vista ▸ Presentación y video: construcción progresiva, dron, caminata, inspección e inmersivo",
      "MP4 en HD, Full HD, vertical o cuadrado; portada, rótulos y cajetín",
      "Expediente PDF y HTML de solo lectura para el cliente"
     ],
     "practica": "Produce el paquete de entrega y un video vertical de 60 s para redes sociales del proyecto del M5.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    },
    {
     "codigo": "ENT-163",
     "nombre": "Mundo VR y visualización avanzada",
     "horas": 10,
     "temas": [
      "Recorrido inmersivo en primera persona y visor estéreo (64 mm) con giroscopio",
      "Mundo Virtual ENTALPIA: «Mis planos» desde los proyectos del SGC",
      "Visores VR Box y Meta Quest",
      "Diagramas de Voronoi para zonificación y cobertura"
     ],
     "practica": "Presenta tu proyecto en el Mundo Virtual con un visor y graba la experiencia para la bitácora.",
     "herramientas": [
      {
       "nombre": "Mundo VR",
       "url": "../Modales Plataforma/modal_catalogovr.html"
      },
      {
       "nombre": "Voronoi",
       "url": "../AppsPlataforma/Voronoi_V1_Entalpia_Lab.html"
      }
     ]
    }
   ],
   "proyecto": "Presentación ejecutiva del proyecto ante un cliente simulado: paquete «Proceder», video y recorrido en VR.",
   "reto": {
    "tarea": "Ejecutar «Proceder» y exportar un video Full HD de sobrevuelo de un plano dado",
    "oro": "4 min",
    "plata": "6 min",
    "bronce": "10 min"
   },
   "quiz": [
    {
     "p": "¿Cuál es el atajo para preguntarle a Psinapsis desde la barra superior?",
     "o": [
      "Ctrl+P",
      "Ctrl+Espacio",
      "Alt+F4",
      "Shift+Q"
     ],
     "c": 1,
     "e": "Ctrl+Espacio abre la pregunta a Psinapsis."
    },
    {
     "p": "La versión gratuita de Psinapsis…",
     "o": [
      "Cobra por pregunta",
      "Usa un motor local: no necesita conexión ni tiene costo por pregunta",
      "Requiere GPU",
      "Solo funciona en inglés"
     ],
     "c": 1,
     "e": "La V23.0 gratuita reconoce intenciones con reglas y consulta las funciones del propio Isoflux."
    },
    {
     "p": "Las correcciones que propone Psinapsis se aplican…",
     "o": [
      "Automáticamente",
      "Solo con «Aplicar» y confirmación; quedan registradas y se deshacen con Ctrl+Z",
      "Al cerrar el plano",
      "Nunca"
     ],
     "c": 1,
     "e": "Siempre con confirmación, registro de revisiones y deshacer."
    },
    {
     "p": "¿Qué hace 🚀 Proceder?",
     "o": [
      "Borra el plano",
      "Ejecuta cálculo, revisiones, planes, SST, protección catódica y costos, y empaqueta todo en un .zip",
      "Abre el correo",
      "Cambia de versión"
     ],
     "c": 1,
     "e": "Genera los documentos de conclusiones y los empaqueta por carpetas con un resumen de entrega."
    },
    {
     "p": "Si el dibujo no tiene datos de alimentación, el video de recorrido…",
     "o": [
      "No se genera",
      "Usa una copia con datos de prueba y lo advierte en pantalla",
      "Inventa resultados sin avisar",
      "Se exporta en blanco"
     ],
     "c": 1,
     "e": "Usa datos de prueba dimensionados con la capacidad de la red y lo advierte."
    }
   ]
  },
  {
   "id": "PG",
   "codigo": "ENT-190",
   "nombre": "Proyecto de grado y sustentación",
   "semanas": 3,
   "horas": 30,
   "insignia": "Ingeniero en Software ENTALPIA",
   "color": "#ffe14d",
   "objetivo": "Integrar todo el programa en un proyecto real o realista, entregado como lo haría una firma de ingeniería, y sustentarlo ante jurado.",
   "asignaturas": [
    {
     "codigo": "ENT-191",
     "nombre": "Taller de proyecto de grado",
     "horas": 18,
     "temas": [
      "Elección del caso: residencial, comercial, industrial, gases medicinales o red externa",
      "Diseño, cálculo, regulación, normativa, costos, plan y operación en un solo modelo",
      "Revisiones semanales con el tutor en el aula"
     ],
     "practica": "Avances semanales en Classroom (modelo .json + bitácora).",
     "herramientas": [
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
     "codigo": "ENT-192",
     "nombre": "Sustentación y examen de fluidez final",
     "horas": 12,
     "temas": [
      "Paquete de entrega «Proceder» y presentación en video o VR",
      "Sustentación de 20 minutos ante jurado + 10 de preguntas",
      "Examen de fluidez final: resolver un caso nuevo en vivo"
     ],
     "practica": "Sustentación pública agendada desde el aula (Google Meet).",
     "herramientas": [
      {
       "nombre": "Mundo VR",
       "url": "../Modales Plataforma/modal_catalogovr.html"
      }
     ]
    }
   ],
   "proyecto": "Proyecto de grado completo guardado en el SGC + sustentación ante jurado.",
   "reto": {
    "tarea": "Caso sorpresa: modelar, calcular, auditar y presupuestar una red nueva de 25 tramos",
    "oro": "25 min",
    "plata": "35 min",
    "bronce": "50 min"
   },
   "quiz": []
  }
 ],
 "graduacion": [
  "Aprobar los 7 módulos (M0–M6) con nota ≥ 3,5 / 5,0.",
  "Lograr al menos nivel Plata en 4 de los 7 retos de fluidez.",
  "Tener los proyectos integradores guardados en proyectos del SGC.",
  "Aprobar y sustentar el Proyecto de Grado (ENT-190).",
  "Mantener la bitácora técnica completa en el aula."
 ],
 "atajos": [
  {
   "k": "Esc / doble clic",
   "a": "Terminar el trazado"
  },
  {
   "k": "Ctrl + Z",
   "a": "Deshacer (también un dictado completo)"
  },
  {
   "k": "Ctrl + C / Ctrl + X",
   "a": "Copiar / cortar la selección"
  },
  {
   "k": "Ctrl + V",
   "a": "Pegar conectado con imán"
  },
  {
   "k": "Tab",
   "a": "Cambiar el punto de anclaje al pegar"
  },
  {
   "k": "R",
   "a": "Girar 90° la copia"
  },
  {
   "k": "V",
   "a": "Presionar para hablar (dibujo por voz)"
  },
  {
   "k": "Ctrl + Espacio",
   "a": "Preguntar a Psinapsis"
  },
  {
   "k": "2.5 · 250mm",
   "a": "Escribir la longitud del tramo en m o mm"
  }
 ]
};
var CURSO_ID = PLAN_C.classroom.courseId;
var ZONA = 'America/Bogota';
var PAGINA_C = 'https://desarrollosdeia.org/CursosPlataforma/Programa_Ingenieria_Software_ENTALPIA.html';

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
      var cod = (c.title.match(/ENT-\d{3}/) || [])[0];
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
  if (!lista.length) throw new Error('No encontré tareas plantilla en borrador. ¿Ejecutaste crearAulaEntalpia() en este aula?');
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
  var txt = '🎓 ¡Bienvenido(a) a la Escuela de Ingeniería ENTALPIA!\n\nQuedaste en la COHORTE del lunes ' + clave +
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
