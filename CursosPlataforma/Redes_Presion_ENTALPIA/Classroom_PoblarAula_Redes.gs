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

var PLAN = {
 "programa": {
  "nombre": "Diseño y Modelado de Redes a Presión",
  "escuela": "Escuela de Ingeniería ENTALPIA",
  "nivel": "Nivel Ingeniería",
  "lema": "De la ecuación de estado a la red que funciona: diseña y modela redes a presión con el criterio de un ingeniero de fluidos.",
  "institucion": "Hub de Ingeniería Pioneer's · un desarrollo de Industrias I.A. Col",
  "version": "Pensum 2026-1 · v1.0",
  "modalidad": "Virtual, práctica y autodirigida, con aula permanente en Google Classroom",
  "escala": "0,0 – 5,0 · nota mínima de aprobación 3,5",
  "horasTotales": 218,
  "creditos": "4,5 créditos equivalentes (1 crédito = 48 h de trabajo académico)",
  "titulo": "Certificado de Dominio Profesional · Ingeniero en Diseño y Modelado de Redes a Presión",
  "notaInstitucional": "La Escuela de Ingeniería ENTALPIA es un programa de formación del Hub de Ingeniería Pioneer's. No es una institución de educación superior ni otorga títulos profesionales; el documento final es un Certificado de Dominio Profesional en diseño y modelado de redes a presión con ENTALPIA LABS, que no reemplaza la matrícula profesional (COPNIA u otra) exigida para firmar diseños. Su valor está en la evidencia: memorias de cálculo verificadas, retos cronometrados y sustentación."
 },
 "classroom": {
  "url": "https://classroom.google.com/c/NzcwNjE5Nzk4NjU4",
  "codigoClase": "tzhs3pga",
  "courseId": "770619798658",
  "nombreAula": "Diseño y Modelado de Redes a Presión · Cohorte 2026-1",
  "seccion": "Nivel Ingeniería",
  "sala": "Hub de Ingeniería Pioneer's · Aula virtual",
  "cohortes": "Cohortes semanales: cada estudiante inicia el lunes siguiente a su inscripción; entregas los domingos 23:59 (hora de Colombia), sin días de gracia."
 },
 "perfilEgreso": [
  {
   "icono": "🌡️",
   "titulo": "Domina la mecánica de gases",
   "texto": "Aplica la ecuación de estado, el factor Z, las condiciones base y las propiedades de GN, GLP, oxígeno, nitrógeno y aire para pasar de una demanda a un caudal de diseño correcto."
  },
  {
   "icono": "♨️",
   "titulo": "Piensa en termodinámica",
   "texto": "Usa continuidad, energía y cantidad de movimiento para explicar por qué cae la presión, cuándo el flujo es compresible, qué pasa en un regulador (Joule-Thomson) y cuándo el flujo se estrangula."
  },
  {
   "icono": "📐",
   "titulo": "Elige la ecuación con criterio",
   "texto": "Distingue las 16 ecuaciones de flujo del modelador por forma (lineal o cuadrática), régimen, diámetro y norma, y justifica por escrito por qué usas una y no otra."
  },
  {
   "icono": "🧮",
   "titulo": "Dimensiona y verifica",
   "texto": "Dimensiona redes ramificadas y malladas, resuelve anillos con Hardy Cross y verifica cada tramo con Darcy-Weisbach y Colebrook-White."
  },
  {
   "icono": "🛢️",
   "titulo": "Modela fluidos especiales",
   "texto": "Modela GLP en fase líquida y vapor, vaporización, bombas y NPSH, y redes de oxígeno, nitrógeno y aire comprimido."
  },
  {
   "icono": "📑",
   "titulo": "Entrega memorias de cálculo",
   "texto": "Produce memorias de cálculo trazables en el SGC, con hipótesis, ecuación, paso a paso y conclusiones de capacidad que resisten una revisión técnica."
  }
 ],
 "niveles": [
  {
   "nombre": "Operador",
   "estado": "Próximamente",
   "texto": "Conversión de unidades, propiedades de los gases y uso de calculadoras de caída de presión."
  },
  {
   "nombre": "Tecnólogo",
   "estado": "Próximamente",
   "texto": "Cálculo de instalaciones internas en baja presión con ecuaciones normativas."
  },
  {
   "nombre": "Ingeniería",
   "estado": "Disponible",
   "texto": "Mecánica de gases, termodinámica de fluidos, catálogo completo de ecuaciones, redes ramificadas y malladas, y fluidos especiales."
  },
  {
   "nombre": "Especialización",
   "estado": "Próximamente",
   "texto": "Transporte en alta presión, transitorios, ERM de gran capacidad y modelo calibrado con telemetría."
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
   "texto": "Dos asignaturas en paralelo; ideal para equipos de diseño con proyectos activos."
  },
  {
   "nombre": "Ruta por validación",
   "duracion": "Variable",
   "dedicacion": "Según diagnóstico",
   "texto": "Haz la prueba diagnóstica: los módulos que domines se homologan con su reto y su proyecto, sin cursar las clases."
  }
 ],
 "evaluacion": [
  {
   "componente": "Autoevaluaciones (cuestionarios)",
   "peso": 15,
   "texto": "Un cuestionario al cierre de cada módulo, con la explicación de cada respuesta."
  },
  {
   "componente": "Laboratorios de cálculo y modelado",
   "peso": 30,
   "texto": "Cálculo a mano u hoja de cálculo verificado en el modelador; se entrega la hoja, el .json del modelo y la memoria."
  },
  {
   "componente": "Reto de cálculo cronometrado",
   "peso": 15,
   "texto": "Parcial práctico por tiempo: mide la agilidad para plantear y resolver, no solo el conocimiento."
  },
  {
   "componente": "Proyecto integrador del módulo",
   "peso": 30,
   "texto": "Memoria de cálculo profesional sobre un caso real o simulado, guardada en un proyecto del SGC."
  },
  {
   "componente": "Bitácora técnica",
   "peso": 10,
   "texto": "Hipótesis, decisiones de diseño, elección de ecuaciones y dudas resueltas."
  }
 ],
 "rubrica": [
  {
   "criterio": "Fundamento físico",
   "peso": 30,
   "niveles": [
    "Aplica fórmulas sin entenderlas",
    "Explica el fenómeno con errores",
    "Explica el fenómeno y sus hipótesis",
    "Relaciona hipótesis, límites de validez y resultado"
   ]
  },
  {
   "criterio": "Corrección del cálculo",
   "peso": 30,
   "niveles": [
    "Resultados incorrectos o sin verificar",
    "Correctos con errores de unidades",
    "Correctos y verificados",
    "Correctos, verificados con dos métodos y justificados con la norma"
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
   "criterio": "Calidad de la memoria",
   "peso": 20,
   "niveles": [
    "Incompleta",
    "Completa sin trazabilidad",
    "Completa y ordenada",
    "Lista para revisión del cliente o la autoridad"
   ]
  }
 ],
 "modulos": [
  {
   "id": "M0",
   "codigo": "RDP-000",
   "nombre": "Inducción: el ingeniero de redes a presión",
   "semanas": 1,
   "horas": 8,
   "insignia": "Iniciado en Redes a Presión",
   "color": "#f5c542",
   "objetivo": "Conocer el programa, el aula y las herramientas, y nivelar unidades, presiones y matemática aplicada antes de entrar a la física del flujo.",
   "asignaturas": [
    {
     "codigo": "RDP-001",
     "nombre": "El programa, la plataforma y el aula",
     "horas": 3,
     "temas": [
      "Qué es una red a presión: fuente, regulación, conducción, medición y consumo",
      "Mapa de herramientas de ENTALPIA LABS para diseño y modelado",
      "Cómo usar el aula de Google Classroom, las cohortes y la bitácora técnica",
      "Qué es una memoria de cálculo y por qué vive en un proyecto del SGC"
     ],
     "practica": "Recorre la plataforma y abre Isoflux, el Modelador Renouard y el Convertidor universal. Publica en el tablón qué tipo de red diseñas o diseñarás en tu trabajo.",
     "herramientas": [
      {
       "nombre": "Portal ENTALPIA",
       "url": "../index.html"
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
     "codigo": "RDP-002",
     "nombre": "Nivelación: unidades, presiones y matemática aplicada",
     "horas": 3,
     "temas": [
      "Presión absoluta, manométrica y atmosférica (mbar, bar, kPa, psig, lpca, pulg c.a.)",
      "Caudal real y caudal estándar (m³/h, pie³/h, pcd); potencia (kW, BTU/h)",
      "Temperatura absoluta: K y °R; por qué las ecuaciones de gases usan escalas absolutas",
      "Potencias, logaritmos y solución iterativa (punto fijo y Newton) en hoja de cálculo"
     ],
     "practica": "Resuelve la hoja de 20 conversiones del módulo y comprueba cada una con el Convertidor universal. Registra los tres errores más comunes que encontraste.",
     "herramientas": [
      {
       "nombre": "Convertidor universal",
       "url": "../AppsPlataforma/Convertidor de unidades Todas las unidades.html"
      },
      {
       "nombre": "Calculadoras y convertidores",
       "url": "../Modales Plataforma/tjt_convertidores_calculadoras.html"
      }
     ]
    },
    {
     "codigo": "RDP-003",
     "nombre": "Primer modelo: de la demanda a la presión",
     "horas": 2,
     "temas": [
      "Del equipo al caudal: potencia, PCI y horas de uso",
      "Un tramo, dos presiones: qué significa la caída de presión",
      "Leer el resultado de un modelo: presión, velocidad y estado del tramo"
     ],
     "practica": "Modela en Isoflux una fuente, un regulador, un tramo de 15 m y una estufa. Cambia el diámetro tres veces y anota cómo cambian la caída y la velocidad.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Manual técnico de Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Manual_Tecnico_Isoflux_V33.6.pdf"
      }
     ]
    }
   ],
   "proyecto": "Ficha técnica de una red real que conozcas (fluido, presiones, equipos y potencias) con todas las magnitudes convertidas a SI y a unidades imperiales.",
   "reto": {
    "tarea": "Convertir 10 magnitudes mixtas (presión absoluta/manométrica, caudal estándar, potencia y temperatura) sin errores",
    "oro": "4 min",
    "plata": "6 min",
    "bronce": "9 min"
   },
   "quiz": [
    {
     "p": "Un regulador entrega 60 psig. ¿A cuánto equivale en bar manométricos?",
     "o": [
      "≈ 0,41 bar",
      "≈ 4,14 bar",
      "≈ 41,4 bar",
      "≈ 6,0 bar"
     ],
     "c": 1,
     "e": "1 psi = 0,0689476 bar → 60 × 0,0689476 ≈ 4,14 bar (manométricos)."
    },
    {
     "p": "La presión absoluta se obtiene como…",
     "o": [
      "Manométrica − atmosférica",
      "Manométrica + atmosférica del sitio",
      "Manométrica × 1,01325",
      "Igual a la manométrica"
     ],
     "c": 1,
     "e": "P abs = P man + P atm local; en altura la atmosférica es menor (≈ 898 mbar a 1 000 m)."
    },
    {
     "p": "1 pulgada de columna de agua (pulg c.a.) equivale a…",
     "o": [
      "24,9 mbar",
      "2,49089 mbar",
      "0,249 mbar",
      "1 mbar"
     ],
     "c": 1,
     "e": "Es la conversión que usan las ecuaciones de baja presión (Mueller, Spitzglass, NFPA 54)."
    },
    {
     "p": "En las ecuaciones de gas en unidades inglesas, «lpca» significa…",
     "o": [
      "Libras por pulgada cuadrada absoluta (psia)",
      "Litros por centímetro",
      "Libras por pie cúbico",
      "Lectura de presión calibrada"
     ],
     "c": 0,
     "e": "lpca = psia: las formas cuadráticas trabajan siempre con presiones absolutas."
    },
    {
     "p": "¿Por qué las ecuaciones de gases usan temperatura en K o °R?",
     "o": [
      "Por costumbre",
      "Porque la ecuación de estado es proporcional a la temperatura absoluta",
      "Porque así da números más grandes",
      "Solo para el GLP"
     ],
     "c": 1,
     "e": "PV = ZnRT: la proporcionalidad solo se cumple con temperatura absoluta."
    }
   ]
  },
  {
   "id": "M1",
   "codigo": "RDP-110",
   "nombre": "Mecánica de gases y propiedades de los fluidos",
   "semanas": 3,
   "horas": 30,
   "insignia": "Mecánico de Gases",
   "color": "#ffb020",
   "objetivo": "Describir el comportamiento de los gases reales y de los combustibles gaseosos para obtener, con unidades coherentes, el caudal, la densidad y la viscosidad que alimentan cualquier ecuación de flujo.",
   "asignaturas": [
    {
     "codigo": "RDP-111",
     "nombre": "Ecuación de estado y gas real",
     "horas": 10,
     "temas": [
      "Gas ideal: P·V = n·R·T, constante particular del gas y densidad ρ = P·M/(Z·R·T)",
      "Factor de compresibilidad Z: significado físico, correlaciones (Standing-Katz) y cuándo Z ≈ 1",
      "Condiciones base o estándar: 15 °C / 1,01325 bar y 60 °F / 14,73 psia (Tb/Pb en las ecuaciones)",
      "Caudal estándar frente a caudal real a la presión de la línea",
      "Densidad relativa G (o S): aire = 1; GN ≈ 0,6, propano ≈ 1,52, butano ≈ 2,0"
     ],
     "practica": "Para un tramo a 4 bar man y 20 °C, calcula ρ, el caudal real equivalente a 50 m³/h estándar y el error de suponer Z = 1. Verifica con el Convertidor.",
     "herramientas": [
      {
       "nombre": "Convertidor universal",
       "url": "../AppsPlataforma/Convertidor de unidades Todas las unidades.html"
      },
      {
       "nombre": "Convertidor universal GLP",
       "url": "../AppsPlataforma/app_convertidor_universal_glp.html"
      },
      {
       "nombre": "Calculadoras y convertidores",
       "url": "../Modales Plataforma/tjt_convertidores_calculadoras.html"
      }
     ]
    },
    {
     "codigo": "RDP-112",
     "nombre": "Combustibles gaseosos y gases técnicos",
     "horas": 10,
     "temas": [
      "Gas natural: composición, PCI, PCS y densidad relativa",
      "GLP: mezcla propano–butano, presión de vapor y densidad relativa mayor que la del aire",
      "Índice de Wobbe e intercambiabilidad de gases",
      "Viscosidad dinámica de gases (cP; ≈ 0,0108 GN, ≈ 0,008 GLP) y su efecto en el flujo",
      "Oxígeno, nitrógeno y aire comprimido: propiedades y riesgos específicos"
     ],
     "practica": "Construye la tabla de propiedades de diseño (G, PCI, Wobbe, μ) para GN, GLP 70/30, oxígeno y aire, y configúralas en Iteraciones ▸ Cálculo de Isoflux.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Convertidor universal GLP",
       "url": "../AppsPlataforma/app_convertidor_universal_glp.html"
      }
     ]
    },
    {
     "codigo": "RDP-113",
     "nombre": "Demanda, potencia y caudal de diseño",
     "horas": 10,
     "temas": [
      "Del equipo al caudal: Q = Potencia / PCI (kW → m³/h)",
      "Consumos por potencia o por L/min (gases técnicos)",
      "Factor de simultaneidad y perfiles horarios de demanda",
      "Caudal de diseño por tramo: suma aguas abajo",
      "Altura sobre el nivel del mar: efecto en la presión atmosférica y en los equipos"
     ],
     "practica": "Para un restaurante con 8 equipos, calcula el caudal de cada uno, el caudal por tramo y el caudal de diseño con simultaneidad. Compáralo con el que reporta Isoflux.",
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
   "proyecto": "Memoria de bases de diseño de una red comercial: fluido, propiedades, condiciones base, demanda por equipo, simultaneidad y caudales de diseño por tramo.",
   "reto": {
    "tarea": "Dada una mezcla y unas condiciones de línea, obtener G, ρ, caudal real y caudal de diseño de 6 equipos",
    "oro": "6 min",
    "plata": "9 min",
    "bronce": "13 min"
   },
   "quiz": [
    {
     "p": "Un factor de compresibilidad Z < 1 indica que el gas…",
     "o": [
      "Se comporta como ideal",
      "Ocupa menos volumen que un gas ideal a la misma P y T",
      "Está en fase líquida",
      "Tiene viscosidad nula"
     ],
     "c": 1,
     "e": "Z = PV/(nRT); a presiones moderadas las fuerzas de atracción hacen Z < 1."
    },
    {
     "p": "Una estufa de 52 kW con gas natural de PCI 10,4 kWh/m³ consume…",
     "o": [
      "0,2 m³/h",
      "5 m³/h",
      "52 m³/h",
      "10,4 m³/h"
     ],
     "c": 1,
     "e": "Q = 52 / 10,4 = 5 m³/h (estándar)."
    },
    {
     "p": "¿Por qué el GLP se acumula en zonas bajas si hay una fuga?",
     "o": [
      "Porque su densidad relativa es mayor que 1",
      "Porque es más viscoso",
      "Porque tiene menor PCI",
      "Porque su Z es 1"
     ],
     "c": 0,
     "e": "El propano (G ≈ 1,52) y el butano (≈ 2,0) son más pesados que el aire."
    },
    {
     "p": "El índice de Wobbe se usa para…",
     "o": [
      "Calcular la rugosidad",
      "Evaluar la intercambiabilidad de gases en un quemador",
      "Medir la viscosidad",
      "Elegir la ecuación de flujo"
     ],
     "c": 1,
     "e": "Wobbe = PCS/√G: gases con el mismo Wobbe entregan potencia similar por el mismo inyector."
    },
    {
     "p": "En las ecuaciones inglesas, Tb/Pb = 520/14,73 representa…",
     "o": [
      "Condiciones de operación",
      "Condiciones base: 60 °F y 14,73 psia",
      "Temperatura del suelo",
      "Factor de seguridad"
     ],
     "c": 1,
     "e": "Tb/Pb fijan a qué condiciones se refiere el caudal estándar."
    }
   ]
  },
  {
   "id": "M2",
   "codigo": "RDP-120",
   "nombre": "Termodinámica y dinámica de fluidos a presión",
   "semanas": 3,
   "horas": 30,
   "insignia": "Termodinámico de Fluidos",
   "color": "#ff8a1f",
   "objetivo": "Explicar con las leyes de conservación y la termodinámica por qué cae la presión en una tubería, cuándo el flujo es compresible y cómo la fricción depende del régimen y del material.",
   "asignaturas": [
    {
     "codigo": "RDP-121",
     "nombre": "Leyes de conservación en conductos",
     "horas": 10,
     "temas": [
      "Continuidad: caudal másico constante, ṁ = ρ·v·A; por qué la velocidad sube cuando la presión baja",
      "Primera ley para flujo estable: entalpía h = u + P·v y balance de energía en un tramo",
      "Bernoulli generalizado: energía de presión, cinética, potencial y pérdidas",
      "Cantidad de movimiento: equilibrio entre presión, fricción y gravedad",
      "Efecto de la altura en gases (más livianos y más pesados que el aire)"
     ],
     "practica": "Plantea el balance de energía de un elevador de 30 m con GN y con GLP y calcula la ganancia o pérdida de presión por altura. Verifícalo con un tramo vertical en Isoflux.",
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
    },
    {
     "codigo": "RDP-122",
     "nombre": "Flujo compresible y regulación",
     "horas": 10,
     "temas": [
      "Flujo isotérmico frente a adiabático en tuberías largas",
      "Origen de la forma P₁² − P₂²: integrar la cantidad de movimiento con densidad variable",
      "Velocidad del sonido, número de Mach y flujo estrangulado (crítico)",
      "Expansión en el regulador: efecto Joule-Thomson (≈ 0,5 °C por bar en GN), hidratos y escarcha",
      "Velocidad de erosión, ruido y límites de velocidad de diseño"
     ],
     "practica": "Calcula la temperatura de salida de un regulador de 60 psig → 21 mbar y decide si necesita calentamiento. Calcula el Mach en el tramo más rápido de tu modelo.",
     "herramientas": [
      {
       "nombre": "Selector de reguladores GN / GLP",
       "url": "../AppsPlataforma/CadgasV2/Selector_de_Reguladores_GN_GLP_Pioneer's_V2.html"
      },
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Calculadoras y convertidores",
       "url": "../Modales Plataforma/tjt_convertidores_calculadoras.html"
      }
     ]
    },
    {
     "codigo": "RDP-123",
     "nombre": "Fricción, régimen y rugosidad",
     "horas": 10,
     "temas": [
      "Número de Reynolds para gases: Re = ρ·v·D/μ (y la forma 0,0004778·(Pb/Tb)·G·Q/(μ·d))",
      "Régimen laminar, transición y turbulento; liso y rugoso",
      "Darcy-Weisbach y el diagrama de Moody",
      "Colebrook-White (implícita) y Churchill para laminar/transición",
      "Rugosidad por material: acero, cobre, PE y PE-AL-PE",
      "Factor de transmisión F = 2/√f: el puente entre las ecuaciones de gas y Darcy"
     ],
     "practica": "Para 4 tramos (acero y PE, 1\" y 4\"), calcula Re, ε/D y f por Colebrook iterando a mano u hoja, y compáralos con el «🔎 Cálculo paso a paso» de Isoflux.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Manual técnico de Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Manual_Tecnico_Isoflux_V33.6.pdf"
      },
      {
       "nombre": "Calculadoras y convertidores",
       "url": "../Modales Plataforma/tjt_convertidores_calculadoras.html"
      }
     ]
    }
   ],
   "proyecto": "Informe técnico «Física de mi red»: régimen de cada tramo, f de Colebrook, Mach máximo, efecto de la altura y temperatura después de la regulación, con conclusiones de diseño.",
   "reto": {
    "tarea": "Calcular Re, f (Colebrook) y ΔP por Darcy-Weisbach de un tramo dado, y verificar contra el paso a paso del modelador",
    "oro": "7 min",
    "plata": "10 min",
    "bronce": "15 min"
   },
   "quiz": [
    {
     "p": "¿Por qué en media y alta presión la caída se escribe como P₁² − P₂²?",
     "o": [
      "Por simplicidad algebraica",
      "Porque la densidad del gas cambia con la presión a lo largo del tramo",
      "Porque la tubería se dilata",
      "Porque el caudal es cero"
     ],
     "c": 1,
     "e": "Al integrar la ecuación de cantidad de movimiento con ρ proporcional a P aparece la diferencia de cuadrados de presiones absolutas."
    },
    {
     "p": "Un flujo con Re = 1 500 en una tubería es…",
     "o": [
      "Turbulento rugoso",
      "Laminar",
      "De transición alta",
      "Supersónico"
     ],
     "c": 1,
     "e": "Por debajo de ≈ 2 000–2 300 el flujo es laminar; por encima de 4 000, turbulento."
    },
    {
     "p": "La ecuación de Colebrook-White se resuelve…",
     "o": [
      "Directamente",
      "Por iteración, porque f aparece a ambos lados",
      "Solo con tablas",
      "Con el diagrama de Wobbe"
     ],
     "c": 1,
     "e": "Es implícita en f; se itera (punto fijo o Newton) o se usan explícitas como Swamee-Jain o Churchill."
    },
    {
     "p": "Al bajar la presión en un regulador de gas natural, el gas…",
     "o": [
      "Se calienta mucho",
      "Se enfría (efecto Joule-Thomson)",
      "Mantiene exactamente su temperatura",
      "Se licúa siempre"
     ],
     "c": 1,
     "e": "Por Joule-Thomson el GN se enfría ≈ 0,5 °C por bar de caída: puede formar escarcha o hidratos."
    },
    {
     "p": "En flujo estrangulado (Mach 1 en la salida), si bajas más la presión aguas abajo…",
     "o": [
      "El caudal aumenta mucho",
      "El caudal ya no aumenta",
      "El caudal se anula",
      "Se invierte el flujo"
     ],
     "c": 1,
     "e": "El caudal máximo queda fijado por las condiciones aguas arriba."
    }
   ]
  },
  {
   "id": "M3",
   "codigo": "RDP-130",
   "nombre": "Ecuaciones de flujo para gases: catálogo y criterio",
   "semanas": 3,
   "horas": 30,
   "insignia": "Maestro de Ecuaciones",
   "color": "#ff6a1f",
   "objetivo": "Conocer las 16 ecuaciones de flujo del modelador: su origen, forma, régimen, unidades y dominio de validez, y elegir y defender la adecuada para cada fluido, presión, diámetro y norma.",
   "asignaturas": [
    {
     "codigo": "RDP-131",
     "nombre": "Baja presión: las ecuaciones lineales",
     "horas": 10,
     "temas": [
      "Forma lineal ΔP = P₁ − P₂: cuándo la compresibilidad es despreciable (≲ 50–100 mbar)",
      "Renouard lineal: ΔP = 23 200·S·L·Q^1,82/D^4,82 (mbar, m, m³/h, mm) y la condición Q/D < 150",
      "Mueller de baja presión: menos conservadora (caídas menores)",
      "Spitzglass de baja presión: corrección por diámetro (1 + 3,6/d + 0,03·d)",
      "NFPA 54 / IFGC de baja presión: la ecuación de las tablas de capacidad (Cr = 0,6094 GN · 1,2462 GLP)",
      "Cuál es más conservadora y por qué: comparación en un mismo tramo"
     ],
     "practica": "Resuelve una instalación interna de 6 tramos con las 4 ecuaciones lineales (Isoflux ▸ 📐 Ecuaciones de flujo) y con el Modelador Renouard; ordena los resultados de la más a la menos conservadora y explica la diferencia.",
     "herramientas": [
      {
       "nombre": "Isoflux · 📐 Ecuaciones de flujo",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Modelador Renouard",
       "url": "../AppsPlataforma/Modelador Renoaurd-V_Pro.html"
      },
      {
       "nombre": "Modelador Mueller",
       "url": "../AppsPlataforma/Modelador Mueller V_Pro (1211).html"
      },
      {
       "nombre": "Atlas de ecuaciones del programa",
       "url": "../CursosPlataforma/Programa_Redes_Presion_ENTALPIA.html#ecuaciones"
      }
     ]
    },
    {
     "codigo": "RDP-132",
     "nombre": "Media presión: las ecuaciones cuadráticas de distribución",
     "horas": 10,
     "temas": [
      "Forma cuadrática P₁² − P₂² con presiones absolutas",
      "Renouard cuadrática: P₁² − P₂² = 48,6·S·L·Q^1,82/D^4,82 (bar abs, m, m³/h, mm)",
      "Pole: factor de transmisión tabulado por diámetro (9,56 a 12,90)",
      "NFPA 54 de alta presión (Y = 0,9992 GN · 0,9910 GLP) y Spitzglass de alta presión",
      "IGT y Mueller de alta presión: ecuaciones con viscosidad",
      "Exponentes de Q y D: qué dicen sobre el régimen que supone cada ecuación"
     ],
     "practica": "Calcula una acometida de 120 m en media presión con Renouard, Pole, IGT y NFPA 54 AP; usa «⚖️ Comparar en mi red» y justifica cuál adoptas según la norma del proyecto.",
     "herramientas": [
      {
       "nombre": "Isoflux · 📐 Ecuaciones de flujo",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Modelador Renouard",
       "url": "../AppsPlataforma/Modelador Renoaurd-V_Pro.html"
      },
      {
       "nombre": "Modelador Mueller",
       "url": "../AppsPlataforma/Modelador Mueller V_Pro (1211).html"
      },
      {
       "nombre": "Atlas de ecuaciones del programa",
       "url": "../CursosPlataforma/Programa_Redes_Presion_ENTALPIA.html#ecuaciones"
      }
     ]
    },
    {
     "codigo": "RDP-133",
     "nombre": "Alta presión, ecuación general y verificación",
     "horas": 10,
     "temas": [
      "La ecuación general de flujo: Q = 38,77·F·(Tb/Pb)·[(P₁²−P₂²)/(G·Tf·L·Z)]^0,5·d^2,5",
      "Weymouth: flujo totalmente turbulento, conservadora en diámetros pequeños",
      "Panhandle A y B: gasoductos de gran diámetro y alto Reynolds",
      "Fritzsche: aire comprimido y gas en plantas industriales",
      "AGA turbulento: F = 4·log(3,7·d/e) según la rugosidad",
      "Colebrook-White (ecuación general): cualquier régimen y material; eficiencia E de la tubería",
      "Árbol de decisión: fluido → presión → diámetro → norma → ecuación"
     ],
     "practica": "Resuelve una línea de 2 km en acero de 6\" a 7 bar con Weymouth, Panhandle A, AGA y Colebrook-White; tabula la diferencia porcentual y verifica una de ellas con Darcy-Weisbach.",
     "herramientas": [
      {
       "nombre": "Isoflux · 📐 Ecuaciones de flujo",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Manual técnico de Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Manual_Tecnico_Isoflux_V33.6.pdf"
      },
      {
       "nombre": "Atlas de ecuaciones del programa",
       "url": "../CursosPlataforma/Programa_Redes_Presion_ENTALPIA.html#ecuaciones"
      }
     ]
    }
   ],
   "proyecto": "Estudio comparativo de ecuaciones sobre una red real: los mismos tramos resueltos con todas las ecuaciones aplicables, tabla de diferencias y elección justificada con régimen, diámetro y norma.",
   "reto": {
    "tarea": "Para 3 escenarios (interna BP, acometida MP, línea AP) elegir la ecuación, justificarla en una línea y resolver la caída en el modelador",
    "oro": "8 min",
    "plata": "12 min",
    "bronce": "17 min"
   },
   "quiz": [
    {
     "p": "¿Qué ecuación usarías en una instalación interna de GN a 21 mbar?",
     "o": [
      "Panhandle B",
      "Renouard lineal (o NFPA 54 BP)",
      "Weymouth",
      "Fritzsche"
     ],
     "c": 1,
     "e": "En baja presión se usan las formas lineales: Renouard lineal, NFPA 54 BP, Spitzglass BP o Mueller BP."
    },
    {
     "p": "Si una ecuación eleva Q al exponente 2 (ΔP ∝ Q²), supone flujo…",
     "o": [
      "Laminar",
      "Totalmente turbulento (f constante)",
      "De transición",
      "Estrangulado"
     ],
     "c": 1,
     "e": "Weymouth, Pole y AGA turbulento suponen f independiente de Re; las de exponente ≈ 1,8 suponen tubería lisa parcialmente turbulenta."
    },
    {
     "p": "Panhandle B está pensada para…",
     "o": [
      "Instalaciones internas",
      "Gasoductos de transporte de gran diámetro y alto Reynolds",
      "Aire comprimido en talleres",
      "GLP en fase líquida"
     ],
     "c": 1,
     "e": "Reynolds de 4×10⁶ a 4×10⁷ y diámetros ≥ 24\"; no apta para redes internas."
    },
    {
     "p": "Entre las ecuaciones de baja presión, Mueller tiende a dar…",
     "o": [
      "Caídas mayores que NFPA 54",
      "Caídas menores: es menos conservadora",
      "Los mismos valores que Spitzglass siempre",
      "Resultados solo para GLP"
     ],
     "c": 1,
     "e": "Por eso se usa con criterio y suele compararse con Spitzglass o NFPA 54."
    },
    {
     "p": "¿Qué ecuación conviene para verificar cualquier régimen y material?",
     "o": [
      "Pole",
      "Colebrook-White (ecuación general)",
      "Renouard lineal",
      "Panhandle A"
     ],
     "c": 1,
     "e": "Calcula f con Re y rugosidad en cada tramo; es la referencia de verificación junto con Darcy-Weisbach."
    }
   ]
  },
  {
   "id": "M4",
   "codigo": "RDP-140",
   "nombre": "Diseño hidráulico de redes ramificadas",
   "semanas": 3,
   "horas": 30,
   "insignia": "Diseñador de Redes",
   "color": "#e0457b",
   "objetivo": "Dimensionar redes ramificadas de gas que cumplan presión mínima, caída admisible y velocidad, con regulación por etapas y materiales adecuados, dejando la memoria de cálculo trazable.",
   "asignaturas": [
    {
     "codigo": "RDP-141",
     "nombre": "Criterios y parámetros de diseño",
     "horas": 10,
     "temas": [
      "Presión de suministro, presiones por etapa y presión mínima de los equipos (17 mbar GN, 25 mbar GLP por defecto)",
      "Caída de presión admisible por tramo y acumulada",
      "Velocidad máxima: ruido, erosión y arrastre de partículas",
      "Longitud equivalente por accesorios: Leq = L·(1 + e/100) y método de coeficientes K",
      "Parámetros del cálculo en Iteraciones ▸ Cálculo: fluido, método, G, PCI, T, Z, μ, E"
     ],
     "practica": "Define y documenta los criterios de diseño de tu proyecto (presiones, caídas, velocidades, % de accesorios) y cárgalos como parámetros en Isoflux.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Manual técnico de Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Manual_Tecnico_Isoflux_V33.6.pdf"
      }
     ]
    },
    {
     "codigo": "RDP-142",
     "nombre": "Dimensionamiento de tramos",
     "horas": 10,
     "temas": [
      "Método del tramo más largo y reparto de la caída admisible",
      "Diámetro nominal frente a diámetro interno; materiales y rugosidad",
      "Sensibilidad: ΔP ∝ Q^n / D^m (duplicar el diámetro reduce la caída ≈ 28 veces)",
      "Iterar: calcular, leer estados (Cumple, Velocidad alta, Caída excedida, Presión agotada) y corregir",
      "Optimizar: diámetro mínimo que cumple frente a capacidad futura"
     ],
     "practica": "Dimensiona una red ramificada de 12 tramos para un edificio comercial hasta dejar todos los tramos en «Cumple» con el menor diámetro posible; explica cada cambio.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Modelador Renouard",
       "url": "../AppsPlataforma/Modelador Renoaurd-V_Pro.html"
      },
      {
       "nombre": "Modelador Mueller",
       "url": "../AppsPlataforma/Modelador Mueller V_Pro (1211).html"
      }
     ]
    },
    {
     "codigo": "RDP-143",
     "nombre": "Regulación, medición y etapas de presión",
     "horas": 10,
     "temas": [
      "Esquemas de regulación: una etapa, dos etapas y regulación por equipo",
      "Selección del regulador por capacidad, presiones y caída",
      "Medición: medidores, pérdidas y conversión a condiciones base",
      "Joule-Thomson y calentamiento en estaciones de regulación",
      "Venteos, alivio y protección por sobrepresión"
     ],
     "practica": "Selecciona los reguladores de primera y segunda etapa para tu red con el Selector y verifica en Isoflux las presiones aguas abajo con la demanda máxima.",
     "herramientas": [
      {
       "nombre": "Selector de reguladores GN / GLP",
       "url": "../AppsPlataforma/CadgasV2/Selector_de_Reguladores_GN_GLP_Pioneer's_V2.html"
      },
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      }
     ]
    }
   ],
   "proyecto": "Memoria de cálculo completa de una red ramificada comercial o industrial: bases de diseño, ecuación justificada, cálculo por tramo, regulación y conclusiones.",
   "reto": {
    "tarea": "Dejar en «Cumple» una red de 8 tramos con 3 no conformes, con el menor diámetro posible",
    "oro": "6 min",
    "plata": "9 min",
    "bronce": "13 min"
   },
   "quiz": [
    {
     "p": "Con accesorios estimados en e = 10 %, un tramo de 20 m se calcula con…",
     "o": [
      "18 m",
      "20 m",
      "22 m",
      "30 m"
     ],
     "c": 2,
     "e": "Leq = L·(1 + e/100) = 20 × 1,10 = 22 m."
    },
    {
     "p": "Presión mínima de operación por defecto de un equipo a gas natural en el modelador:",
     "o": [
      "17 mbar",
      "25 mbar",
      "60 psi",
      "1 bar"
     ],
     "c": 0,
     "e": "17 mbar para GN y 25 mbar para GLP, ajustables por equipo."
    },
    {
     "p": "Si duplicas el diámetro de un tramo (ΔP ∝ 1/D^4,82), la caída queda aproximadamente…",
     "o": [
      "A la mitad",
      "28 veces menor",
      "4 veces menor",
      "Igual"
     ],
     "c": 1,
     "e": "2^4,82 ≈ 28: el diámetro es la palanca más fuerte del diseño."
    },
    {
     "p": "¿Por qué se limita la velocidad del gas en una tubería?",
     "o": [
      "Para aumentar la caída",
      "Por ruido, erosión y arrastre de partículas",
      "Porque lo exige el PCI",
      "No se limita"
     ],
     "c": 1,
     "e": "Velocidades altas generan ruido, desgaste y arrastre; además elevan la caída."
    },
    {
     "p": "Una ventaja de la regulación en dos etapas es…",
     "o": [
      "Elimina el medidor",
      "Presión estable en los equipos y diámetros menores en el tramo de media presión",
      "Aumenta el PCI",
      "Evita calcular"
     ],
     "c": 1,
     "e": "La media presión transporta más gas por el mismo diámetro y la segunda etapa estabiliza la presión de uso."
    }
   ]
  },
  {
   "id": "M5",
   "codigo": "RDP-150",
   "nombre": "Redes malladas, métodos numéricos y simulación",
   "semanas": 3,
   "horas": 30,
   "insignia": "Analista de Redes",
   "color": "#b03fd0",
   "objetivo": "Resolver redes con anillos y varias fuentes con Hardy Cross y Newton, verificar la convergencia y simular la operación para concluir sobre la capacidad de la red.",
   "asignaturas": [
    {
     "codigo": "RDP-151",
     "nombre": "La red como grafo y el método de Hardy Cross",
     "horas": 10,
     "temas": [
      "Nodos, tramos, mallas y demanda: leyes de Kirchhoff para fluidos",
      "Árbol de expansión desde la fuente y cuerdas que cierran anillos",
      "Corrección por malla: ΔQ = −Σ(σ·h) / Σ|dh/dQ|",
      "Potencial P² con ecuaciones cuadráticas y P con las lineales",
      "Criterio de convergencia y número de iteraciones"
     ],
     "practica": "Resuelve a mano u hoja una red de 2 anillos (3 iteraciones de Hardy Cross) y compara caudales y presiones con el balance que muestra Isoflux.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Manual técnico de Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Manual_Tecnico_Isoflux_V33.6.pdf"
      },
      {
       "nombre": "Calculadoras y convertidores",
       "url": "../Modales Plataforma/tjt_convertidores_calculadoras.html"
      }
     ]
    },
    {
     "codigo": "RDP-152",
     "nombre": "Métodos numéricos y verificación",
     "horas": 10,
     "temas": [
      "Newton-Raphson global sobre todo el sistema (caudales y presiones)",
      "Varias fuentes: zonas de suministro y limitaciones de cada método",
      "Sensibilidad del resultado a la ecuación elegida",
      "Verificación independiente: Darcy-Weisbach con Colebrook-White frente a la ecuación de diseño",
      "Errores típicos: unidades, presión manométrica en ecuaciones absolutas y diámetro nominal"
     ],
     "practica": "Verifica 5 tramos de tu red mallada con Darcy-Weisbach (hoja propia) y reporta la diferencia porcentual frente al modelador; explica cualquier diferencia mayor al 2 %.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Manual técnico de Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Manual_Tecnico_Isoflux_V33.6.pdf"
      }
     ]
    },
    {
     "codigo": "RDP-153",
     "nombre": "Simulación de operación y capacidad",
     "horas": 10,
     "temas": [
      "▶ Iterar: abrir y cerrar válvulas y niveles de cada equipo",
      "Perfiles de 24 h, horas de uso y reloj simulado",
      "Capacidad de la red: factor K por presión y por velocidad",
      "Capacidad remanente y crecimiento de la demanda",
      "Escenarios de falla: tramo fuera de servicio en una red mallada"
     ],
     "practica": "Simula un día de operación de una red mallada con dos fuentes; identifica la hora pico, el nodo crítico y la capacidad remanente, y prueba un escenario con un tramo cerrado.",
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
   "proyecto": "Memoria de cálculo de una red mallada (mínimo 2 anillos) con Hardy Cross, verificación independiente y simulación de 24 h con conclusiones de capacidad.",
   "reto": {
    "tarea": "Completar 2 iteraciones de Hardy Cross de una red de 2 anillos y verificar el resultado en el modelador",
    "oro": "9 min",
    "plata": "13 min",
    "bronce": "18 min"
   },
   "quiz": [
    {
     "p": "En cada nodo de una red se cumple que…",
     "o": [
      "La suma de presiones es cero",
      "Entra tanto caudal como sale más la demanda del nodo",
      "La velocidad es constante",
      "El diámetro no cambia"
     ],
     "c": 1,
     "e": "Es la primera ley de Kirchhoff aplicada a la continuidad."
    },
    {
     "p": "Al recorrer un anillo cerrado, la suma algebraica de las caídas debe ser…",
     "o": [
      "Máxima",
      "Cero",
      "Igual a la presión de la fuente",
      "Igual a la demanda"
     ],
     "c": 1,
     "e": "Segunda ley: el potencial vuelve a su valor inicial al cerrar la malla."
    },
    {
     "p": "La corrección de Hardy Cross en cada malla es…",
     "o": [
      "ΔQ = Σh",
      "ΔQ = −Σ(σ·h) / Σ|dh/dQ|",
      "ΔQ = Q/2",
      "ΔQ = Σ|h|·n"
     ],
     "c": 1,
     "e": "Es un paso de Newton por malla; se repite hasta que Σh ≈ 0 en todos los anillos."
    },
    {
     "p": "Con una ecuación cuadrática, el «potencial» que se equilibra en las mallas es…",
     "o": [
      "P",
      "P²",
      "Q²",
      "√P"
     ],
     "c": 1,
     "e": "Las ecuaciones cuadráticas relacionan Q con P₁² − P₂²; con las lineales el potencial es P."
    },
    {
     "p": "Si la verificación con Darcy-Weisbach difiere mucho del modelador, lo primero que revisas es…",
     "o": [
      "El color del tramo",
      "Unidades, presión absoluta/manométrica y diámetro interno",
      "El nombre del proyecto",
      "La escala del dibujo"
     ],
     "c": 1,
     "e": "Son las fuentes más comunes de error en cálculos de gases."
    }
   ]
  },
  {
   "id": "M6",
   "codigo": "RDP-160",
   "nombre": "Fluidos especiales: GLP, gases técnicos y aire comprimido",
   "semanas": 3,
   "horas": 30,
   "insignia": "Especialista en Fluidos",
   "color": "#7b2fd0",
   "objetivo": "Modelar sistemas donde cambia la física: GLP con equilibrio líquido–vapor, redes en fase líquida con bombas y redes de oxígeno, nitrógeno y aire comprimido.",
   "asignaturas": [
    {
     "codigo": "RDP-161",
     "nombre": "GLP: equilibrio líquido–vapor y vaporización",
     "horas": 10,
     "temas": [
      "Presión de vapor del propano, del butano y de sus mezclas (Wagner)",
      "Por qué la presión del tanque depende de la temperatura y no del nivel de llenado",
      "Calor latente y vaporización natural: área mojada, temperatura ambiente y nivel",
      "Vaporizadores: cuándo se necesitan y cómo se dimensionan",
      "Butano a baja temperatura: riesgo de no vaporizar"
     ],
     "practica": "Con VaporGLP, determina la capacidad de vaporización natural de un tanque de 1 000 gal a 10 °C y al 30 % de nivel, y decide si la demanda de tu red exige vaporizador.",
     "herramientas": [
      {
       "nombre": "VaporGLP (vaporización)",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      },
      {
       "nombre": "Convertidor universal GLP",
       "url": "../AppsPlataforma/app_convertidor_universal_glp.html"
      }
     ]
    },
    {
     "codigo": "RDP-162",
     "nombre": "Redes de GLP en fase líquida",
     "horas": 10,
     "temas": [
      "Flujo incompresible: Pa − Pb = ρ·g·Δz + (f·L/D + ΣK)·ρv²/2",
      "Presión de burbuja y vaporización súbita (flash) en la línea",
      "Bombas: curva ΔP = ΔP₀ − c·Q², by-pass y NPSH disponible frente a requerido",
      "Cavitación, golpe de ariete y alivio hidrostático",
      "Carrotanques como fuente y acoplamiento tanque–red"
     ],
     "practica": "Modela una línea de GLP líquido tanque → bomba → vaporizador: verifica que no haya flash, que NPSH disponible supere el requerido con margen y que las velocidades estén en rango.",
     "herramientas": [
      {
       "nombre": "GLP en fase líquida",
       "url": "../AppsPlataforma/CadgasV2/GLP_Liquido_V2.18_Entalpia_Lab.html"
      },
      {
       "nombre": "VaporGLP (vaporización)",
       "url": "../AppsPlataforma/CadgasV2/Vaporizador_V5.html"
      }
     ]
    },
    {
     "codigo": "RDP-163",
     "nombre": "Oxígeno, nitrógeno y aire comprimido",
     "horas": 10,
     "temas": [
      "Propiedades y unidades de consumo (L/min, Nm³/h) de los gases técnicos",
      "Ecuaciones aplicables: Fritzsche para aire comprimido; Colebrook-White para verificar",
      "Oxígeno: límites de velocidad, limpieza y compatibilidad de materiales",
      "Aire comprimido: fugas, caída admisible y costo energético",
      "Redes de gases medicinales: criterios generales de diseño"
     ],
     "practica": "Dimensiona una red de aire comprimido de un taller (8 tomas, 7 bar) con Fritzsche y verifícala con Colebrook-White; cuantifica el costo anual de una fuga de 1 mm.",
     "herramientas": [
      {
       "nombre": "Isoflux",
       "url": "../AppsPlataforma/CadgasV2/Isoflux_V18_Entalpia_Lab (1).html"
      },
      {
       "nombre": "Convertidor universal",
       "url": "../AppsPlataforma/Convertidor de unidades Todas las unidades.html"
      }
     ]
    }
   ],
   "proyecto": "Memoria de cálculo de un sistema de GLP completo (tanque, vaporización o fase líquida, regulación y red de vapor) o de una red de gas técnico, con justificación de cada ecuación.",
   "reto": {
    "tarea": "Verificar una línea de GLP líquido: presión de burbuja, NPSH y velocidad, y corregir lo que no cumpla",
    "oro": "8 min",
    "plata": "12 min",
    "bronce": "17 min"
   },
   "quiz": [
    {
     "p": "La presión dentro de un tanque de GLP depende principalmente de…",
     "o": [
      "El nivel de llenado",
      "La temperatura del líquido (presión de vapor)",
      "El diámetro de la salida",
      "La altura del sitio"
     ],
     "c": 1,
     "e": "Mientras haya líquido y vapor en equilibrio, la presión es la de vapor a esa temperatura."
    },
    {
     "p": "La vaporización natural de un tanque disminuye cuando…",
     "o": [
      "Sube la temperatura ambiente",
      "Baja la temperatura y baja el nivel (menos área mojada)",
      "Se aumenta el diámetro de la red",
      "Se usa propano puro"
     ],
     "c": 1,
     "e": "El calor entra por el área mojada; con frío y nivel bajo cae la capacidad."
    },
    {
     "p": "Para que una bomba de GLP líquido no cavite se requiere…",
     "o": [
      "NPSH disponible > NPSH requerido con margen",
      "NPSH disponible = 0",
      "Velocidad máxima en la succión",
      "Cerrar el by-pass"
     ],
     "c": 0,
     "e": "Si el disponible cae por debajo del requerido, el líquido vaporiza en la succión."
    },
    {
     "p": "En una línea de GLP líquido hay «flash» cuando…",
     "o": [
      "La presión cae por debajo de la presión de burbuja",
      "La velocidad es baja",
      "La bomba está apagada",
      "El tramo es de PE"
     ],
     "c": 0,
     "e": "Se forma vapor dentro de la tubería: se corrige reduciendo pérdidas, evitando subidas o presurizando."
    },
    {
     "p": "Una ecuación clásica para redes de aire comprimido en plantas es…",
     "o": [
      "Renouard lineal",
      "Fritzsche",
      "NFPA 54 BP",
      "Mueller BP"
     ],
     "c": 1,
     "e": "Fritzsche se desarrolló para gas comprimido y aire; se verifica con Colebrook-White."
    }
   ]
  },
  {
   "id": "PG",
   "codigo": "RDP-190",
   "nombre": "Proyecto de grado y sustentación",
   "semanas": 3,
   "horas": 30,
   "insignia": "Ingeniero en Redes a Presión",
   "color": "#ffe14d",
   "objetivo": "Integrar todo el programa en el diseño y modelado de una red real o realista, entregado como lo haría una firma de ingeniería, y sustentarlo ante jurado.",
   "asignaturas": [
    {
     "codigo": "RDP-191",
     "nombre": "Taller de proyecto de grado",
     "horas": 18,
     "temas": [
      "Elección del caso: red residencial, comercial, industrial, GLP o gas técnico",
      "Bases de diseño, propiedades del fluido, ecuación justificada y cálculo completo",
      "Redes ramificadas y malladas, regulación, verificación independiente y simulación",
      "Revisiones semanales con el tutor en el aula"
     ],
     "practica": "Avances semanales en Classroom: modelo .json, hoja de verificación y bitácora.",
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
     "codigo": "RDP-192",
     "nombre": "Sustentación y examen de criterio",
     "horas": 12,
     "temas": [
      "Memoria de cálculo final con trazabilidad en el SGC",
      "Sustentación de 20 minutos ante jurado + 10 de preguntas",
      "Examen de criterio: elegir y defender ecuaciones en un caso nuevo, en vivo"
     ],
     "practica": "Sustentación pública agendada desde el aula (Google Meet).",
     "herramientas": [
      {
       "nombre": "Atlas de ecuaciones del programa",
       "url": "../CursosPlataforma/Programa_Redes_Presion_ENTALPIA.html#ecuaciones"
      }
     ]
    }
   ],
   "proyecto": "Proyecto de grado completo guardado en el SGC + sustentación ante jurado.",
   "reto": {
    "tarea": "Caso sorpresa: definir bases, elegir ecuación, dimensionar y verificar una red nueva de 20 tramos con un anillo",
    "oro": "25 min",
    "plata": "35 min",
    "bronce": "50 min"
   },
   "quiz": []
  }
 ],
 "graduacion": [
  "Aprobar los 7 módulos (M0–M6) con nota ≥ 3,5 / 5,0.",
  "Lograr al menos nivel Plata en 4 de los 7 retos de cálculo.",
  "Tener las memorias de cálculo de los proyectos integradores guardadas en proyectos del SGC.",
  "Aprobar y sustentar el Proyecto de Grado (RDP-190).",
  "Mantener la bitácora técnica completa en el aula."
 ],
 "atajos": [
  {
   "k": "P·V = Z·n·R·T",
   "a": "Ecuación de estado del gas real (Z = 1 en gas ideal)"
  },
  {
   "k": "Re = ρ·v·D / μ",
   "a": "Laminar < 2 000 · transición · turbulento > 4 000"
  },
  {
   "k": "ΔP = f·(L/D)·ρv²/2",
   "a": "Darcy-Weisbach: la base de todas las verificaciones"
  },
  {
   "k": "1/√f = −2·log(ε/3,7D + 2,51/Re√f)",
   "a": "Colebrook-White (implícita, se itera)"
  },
  {
   "k": "F = 2/√f",
   "a": "Factor de transmisión ↔ factor de fricción de Darcy"
  },
  {
   "k": "P₁ − P₂",
   "a": "Baja presión (≲ 50–100 mbar): forma lineal"
  },
  {
   "k": "P₁² − P₂²",
   "a": "Media y alta presión: forma cuadrática, presiones absolutas"
  },
  {
   "k": "Q = Potencia / PCI",
   "a": "Caudal de diseño a partir de la potencia del equipo"
  },
  {
   "k": "1 pulg c.a. = 2,49089 mbar",
   "a": "Conversión clave de las ecuaciones de baja presión"
  }
 ],
 "ecuaciones": [
  {
   "nombre": "Renouard lineal (baja presión)",
   "autor": "P. Renouard (Gaz de France)",
   "anio": "1952",
   "forma": "lineal",
   "regimen": [
    "BP"
   ],
   "familia": "Renouard simplificada",
   "formula": "P₁ − P₂ = 23 200 · S · L · Q^1,82 / D^4,82",
   "unidades": "ΔP mbar · L m · Q m³/h · D mm · S densidad relativa corregida",
   "aplica": "Instalaciones internas residenciales y comerciales después del regulador (≤ 50 mbar).",
   "ventajas": "Unidades métricas directas; adoptada en normas UNE y en Latinoamérica; sencilla de verificar a mano.",
   "limites": "Solo si Q/D < 150; no usar en media presión (no considera la compresibilidad).",
   "expQ": "1,82",
   "expD": "4,82"
  },
  {
   "nombre": "Mueller (baja presión)",
   "autor": "Mueller · tablas de plomería",
   "anio": "—",
   "forma": "lineal",
   "regimen": [
    "BP"
   ],
   "familia": "Empírica de baja presión",
   "formula": "Qh = 2 971 · d^2,725 / G^0,425 · [(H₁ − H₂)/L]^0,575",
   "unidades": "Qh pie³/h · H pulg c.a. · d pulg · L pie",
   "aplica": "Baja presión (≤ 1,5 psig ≈ 100 mbar) en instalaciones internas de GN.",
   "ventajas": "Considera la densidad con exponente propio; rápida.",
   "limites": "Menos conservadora: da caídas menores que Spitzglass o NFPA 54. Compárala antes de adoptarla.",
   "expQ": "1,74",
   "expD": "4,74"
  },
  {
   "nombre": "Spitzglass (baja presión)",
   "autor": "J. M. Spitzglass",
   "anio": "1912",
   "forma": "lineal",
   "regimen": [
    "BP"
   ],
   "familia": "Empírica con corrección por diámetro",
   "formula": "Qh = 3 550 · [ΔH · d^5 / (G · L · (1 + 3,6/d + 0,03·d))]^0,5",
   "unidades": "Qh pie³/h · ΔH pulg c.a. · d pulg · L pie",
   "aplica": "Baja presión (≤ 1 psig ≈ 70 mbar) en diámetros pequeños y medianos; ventilación de gas.",
   "ventajas": "La corrección por diámetro mejora los diámetros pequeños; conservadora.",
   "limites": "Supone flujo totalmente turbulento (ΔP ∝ Q²): sobrestima la caída a caudales bajos.",
   "expQ": "2",
   "expD": "≈ 5"
  },
  {
   "nombre": "NFPA 54 / IFGC (baja presión)",
   "autor": "NFPA 54 / ANSI Z223.1 – International Fuel Gas Code",
   "anio": "—",
   "forma": "lineal",
   "regimen": [
    "BP"
   ],
   "familia": "Ecuación normativa de dimensionamiento",
   "formula": "D = Q^0,381 / {19,17 · [ΔH / (Cr · L)]^0,206}  (Cr = 0,6094 GN · 1,2462 GLP)",
   "unidades": "Q pie³/h · ΔH pulg c.a. · D pulg · L pie",
   "aplica": "Instalaciones internas de GN y GLP en baja presión (< 1,5 psig) cuando el proyecto sigue NFPA 54 / IFGC.",
   "ventajas": "Es la ecuación con la que se construyen las tablas del código: tus resultados coinciden con ellas.",
   "limites": "Conservadora en la región turbulenta; propia del marco normativo estadounidense.",
   "expQ": "1,85",
   "expD": "4,85"
  },
  {
   "nombre": "Renouard (cuadrática)",
   "autor": "P. Renouard (Gaz de France)",
   "anio": "1952",
   "forma": "cuadrática",
   "regimen": [
    "MP"
   ],
   "familia": "Renouard simplificada",
   "formula": "P₁² − P₂² = 48,6 · S · L · Q^1,82 / D^4,82",
   "unidades": "P bar abs · L m · Q m³/h · D mm (48 600 con L en km)",
   "aplica": "Media presión (> 50 mbar hasta unos 4 bar) en acometidas, redes de distribución e instalaciones receptoras.",
   "ventajas": "Métrica, práctica y muy difundida en normas europeas y latinoamericanas.",
   "limites": "Válida si Q/D < 150; no apta para alta presión ni grandes diámetros.",
   "expQ": "1,82",
   "expD": "4,82"
  },
  {
   "nombre": "Pole",
   "autor": "Pole (adaptada por M. Martínez)",
   "anio": "—",
   "forma": "cuadrática",
   "regimen": [
    "MP"
   ],
   "familia": "Ecuación general con F tabulado",
   "formula": "Q = 38,77 · F · (Tb/Pb) · [(P₁² − P₂²)/(G·Tf·L·Z)]^0,5 · d^2,5 ; F = 9,56 (¾\"–1\") … 12,90 (≥ 4\")",
   "unidades": "Q pcd · P lpca · d pulg · L mi · Tf °R",
   "aplica": "Redes de distribución y acometidas en media presión; instalaciones comerciales e industriales hasta 4\".",
   "ventajas": "Factores empíricos por diámetro, muy usada en diseño latinoamericano; es el método por defecto del modelador.",
   "limites": "F escalonado por diámetro (no continuo); fuera de ≤ 4\" pierde respaldo.",
   "expQ": "2",
   "expD": "5"
  },
  {
   "nombre": "NFPA 54 / IFGC (alta presión)",
   "autor": "NFPA 54 / ANSI Z223.1 – International Fuel Gas Code",
   "anio": "—",
   "forma": "cuadrática",
   "regimen": [
    "MP"
   ],
   "familia": "Ecuación normativa de dimensionamiento",
   "formula": "D = Q^0,381 / {18,93 · [(P₁² − P₂²) · Y / (Cr · L)]^0,206}  (Y = 0,9992 GN · 0,9910 GLP)",
   "unidades": "Q pie³/h · P lpca · D pulg · L pie",
   "aplica": "Instalaciones internas, comerciales e industriales a 1,5 psig o más bajo NFPA 54 / IFGC.",
   "ventajas": "Coherente con las tablas de alta presión del código.",
   "limites": "Marco normativo específico; conservadora en turbulento.",
   "expQ": "1,85",
   "expD": "4,85"
  },
  {
   "nombre": "Spitzglass (alta presión)",
   "autor": "J. M. Spitzglass",
   "anio": "1912",
   "forma": "cuadrática",
   "regimen": [
    "MP"
   ],
   "familia": "Empírica con corrección por diámetro",
   "formula": "Q = 729,6087 · E · (Tb/Pb) · [(P₁² − P₂²)/(G·Tf·L·Z·(1 + 3,6/d + 0,03·d))]^0,5 · d^2,5",
   "unidades": "Q pcd · P lpca · d pulg · L mi · Tf °R",
   "aplica": "Media presión (> 1 psig) en tuberías de diámetro pequeño (≤ 12\").",
   "ventajas": "Corrige bien los diámetros pequeños; conservadora.",
   "limites": "No recomendada en grandes diámetros ni en alta presión de transporte.",
   "expQ": "2",
   "expD": "≈ 5"
  },
  {
   "nombre": "IGT",
   "autor": "Institute of Gas Technology",
   "anio": "—",
   "forma": "cuadrática",
   "regimen": [
    "MP"
   ],
   "familia": "Parcialmente turbulenta con viscosidad",
   "formula": "Q = 136,9 · E · (Tb/Pb) · [(P₁² − P₂²)/(G^0,8·Tf·L·μ^0,2)]^0,555 · d^2,667",
   "unidades": "Q pcd · P lpca · d pulg · L mi · μ lb/pie·s",
   "aplica": "Redes urbanas de distribución de GN en media presión, diámetros pequeños y medianos.",
   "ventajas": "Incluye la viscosidad; representa bien el régimen parcialmente turbulento de la distribución.",
   "limites": "Requiere μ; no pensada para transporte de gran diámetro.",
   "expQ": "1,80",
   "expD": "4,81"
  },
  {
   "nombre": "Mueller (alta presión)",
   "autor": "Mueller (en E. S. Menon, Gas Pipeline Hydraulics)",
   "anio": "—",
   "forma": "cuadrática",
   "regimen": [
    "MP",
    "AP"
   ],
   "familia": "Empírica con viscosidad",
   "formula": "Q = 85,7368 · E · (Tb/Pb) · [(P₁² − P₂²)/(G^0,7391·Tf·L·μ^0,2617)]^0,575 · d^2,725",
   "unidades": "Q pcd · P lpca · d pulg · L mi · μ lb/pie·s",
   "aplica": "Media y alta presión en redes de distribución y líneas industriales.",
   "ventajas": "Incluye la viscosidad; menos conservadora que Weymouth en diámetros medianos.",
   "limites": "Da caídas menores: compárala con una ecuación conservadora.",
   "expQ": "1,74",
   "expD": "4,74"
  },
  {
   "nombre": "Weymouth",
   "autor": "T. R. Weymouth",
   "anio": "1912",
   "forma": "cuadrática",
   "regimen": [
    "MP",
    "AP"
   ],
   "familia": "Ecuación general con F = 11,19·d^(1/6)",
   "formula": "Q = 433,5 · E · (Tb/Pb) · [(P₁² − P₂²)/(G·Tf·L·Z)]^0,5 · d^2,667",
   "unidades": "Q pcd · P lpca · d pulg · L mi · Tf °R",
   "aplica": "Media y alta presión, redes de distribución y líneas de recolección hasta ~15\"; dimensionamiento conservador.",
   "ventajas": "Simple y conservadora: un diseño con Weymouth tiene margen.",
   "limites": "Supone turbulencia total: sobredimensiona en diámetros pequeños.",
   "expQ": "2",
   "expD": "5,33"
  },
  {
   "nombre": "Panhandle A",
   "autor": "Panhandle Eastern Pipe Line Co.",
   "anio": "1940",
   "forma": "cuadrática",
   "regimen": [
    "AP"
   ],
   "familia": "Parcialmente turbulenta",
   "formula": "Q = 435,87 · E · (Tb/Pb)^1,0788 · [(P₁² − P₂²)/(G^0,8539·Tf·L·Z)]^0,5394 · d^2,6182",
   "unidades": "Q pcd · P lpca · d pulg · L mi",
   "aplica": "Gasoductos y troncales de gran diámetro (≥ 12\") con Reynolds de 5×10⁶ a 11×10⁶.",
   "ventajas": "Buena para transporte en régimen parcialmente turbulento.",
   "limites": "No recomendada para instalaciones internas ni diámetros pequeños.",
   "expQ": "1,85",
   "expD": "4,85"
  },
  {
   "nombre": "Panhandle B",
   "autor": "Panhandle Eastern Pipe Line Co. (modificada)",
   "anio": "1956",
   "forma": "cuadrática",
   "regimen": [
    "AP"
   ],
   "familia": "Totalmente turbulenta",
   "formula": "Q = 737 · E · (Tb/Pb)^1,02 · [(P₁² − P₂²)/(G^0,961·Tf·L·Z)]^0,51 · d^2,53",
   "unidades": "Q pcd · P lpca · d pulg · L mi",
   "aplica": "Gasoductos de transporte de gran diámetro (≥ 24\") y Reynolds de 4×10⁶ a 4×10⁷.",
   "ventajas": "Representa el transporte de alto caudal.",
   "limites": "No apta para redes internas ni de distribución.",
   "expQ": "1,96",
   "expD": "4,96"
  },
  {
   "nombre": "Fritzsche",
   "autor": "H. Fritzsche",
   "anio": "1908",
   "forma": "cuadrática",
   "regimen": [
    "MP",
    "AP"
   ],
   "familia": "Empírica",
   "formula": "Q = 410,1688 · E · (Tb/Pb) · [(P₁² − P₂²)/(G^0,8587·Tf·L)]^0,538 · d^2,69",
   "unidades": "Q pcd · P lpca · d pulg · L mi",
   "aplica": "Aire comprimido y gas en plantas industriales, en media y alta presión.",
   "ventajas": "Clásica de la práctica europea para gas comprimido y aire.",
   "limites": "No incluye Z ni rugosidad; verifícala con Colebrook-White.",
   "expQ": "1,86",
   "expD": "5,0"
  },
  {
   "nombre": "AGA (turbulento)",
   "autor": "American Gas Association – NB-13",
   "anio": "1965",
   "forma": "cuadrática",
   "regimen": [
    "MP",
    "AP"
   ],
   "familia": "Ecuación general con F = 4·log(3,7·d/e)",
   "formula": "Q = 38,77 · F · (Tb/Pb) · [(P₁² − P₂²)/(G·Tf·L·Z)]^0,5 · d^2,5 ; F = 4 · log₁₀(3,7·d/e)",
   "unidades": "Q pcd · P lpca · d pulg · L mi · e pulg",
   "aplica": "Media y alta presión con Reynolds altos; transporte y distribución en acero.",
   "ventajas": "El factor depende de la rugosidad real del material.",
   "limites": "Solo para turbulencia plena: con Re moderados subestima la fricción.",
   "expQ": "2",
   "expD": "5"
  },
  {
   "nombre": "Colebrook-White (ecuación general)",
   "autor": "Ecuación general con fricción de Colebrook-White",
   "anio": "1939",
   "forma": "cuadrática",
   "regimen": [
    "BP",
    "MP",
    "AP"
   ],
   "familia": "Darcy–Weisbach para gases",
   "formula": "Q = 77,54 · E · (Tb/Pb) · [(P₁² − P₂²)/(G·Tf·L·Z·f)]^0,5 · d^2,5 ; 1/√f = −2·log₁₀(e/(3,7·d) + 2,51/(Re·√f))",
   "unidades": "Q pcd · P lpca · d pulg · L mi · μ lb/pie·s · e pulg",
   "aplica": "Cualquier rango de presión y régimen; referencia para verificar resultados y para materiales con rugosidad conocida.",
   "ventajas": "La más general y física: f se calcula en cada tramo con Re y ε/D (Churchill por debajo de Re 4 000).",
   "limites": "Necesita viscosidad y rugosidad; implícita (se itera).",
   "expQ": "≈ 1,75 – 2",
   "expD": "≈ 4,75 – 5"
  },
  {
   "nombre": "Darcy-Weisbach (líquidos y verificación)",
   "autor": "H. Darcy y J. Weisbach",
   "anio": "1845–1857",
   "forma": "lineal",
   "regimen": [
    "LIQ",
    "BP",
    "MP",
    "AP"
   ],
   "familia": "Ecuación fundamental de pérdida por fricción",
   "formula": "ΔP = f · (L/D) · ρ · v²/2 + ΣK · ρ · v²/2",
   "unidades": "ΔP Pa · L m · D m · ρ kg/m³ · v m/s",
   "aplica": "Líquidos (GLP en fase líquida, agua) y verificación independiente de cualquier tramo de gas con densidad media.",
   "ventajas": "Exacta en su planteamiento; vale para cualquier fluido y régimen con el f correcto.",
   "limites": "En gases con caídas grandes (> 10 % de P₁) hay que usar la forma compresible o dividir el tramo.",
   "expQ": "2 (turbulento)",
   "expD": "5"
  }
 ]
};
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
