# Escuela de Ingeniería ENTALPIA · Ingeniería en Software ENTALPIA (Nivel Ingeniería)

Programa de formación tipo universidad para dominar ENTALPIA LABS (Isoflux y las demás apps de la plataforma).

| Archivo | Qué es |
|---|---|
| `plan_estudios.json` | **Fuente única**: programa, módulos, asignaturas, temas, laboratorios, retos de fluidez, cuestionarios, evaluación y datos del aula de Classroom. |
| `plantilla.html` | Diseño de la página (tema ENTALPIA). |
| `plantilla_classroom.gs` | Plantilla del Apps Script que crea el aula. |
| `build.py` | Genera la página y el Apps Script desde el JSON. |
| `Classroom_CrearAula_ENTALPIA.gs` | **Generado.** Script para crear el aula en Google Classroom. |
| `../Programa_Ingenieria_Software_ENTALPIA.html` | **Generado.** Página publicada (tarjeta en "Programas de adopción de conocimientos afines"). |

## Cambiar el contenido
Edita `plan_estudios.json` y ejecuta `python3 build.py`. No edites los archivos generados.

## Crear el aula en Google Classroom (una vez)
1. Con la cuenta Pioneer's del docente abre <https://script.google.com> → Nuevo proyecto.
2. Pega `Classroom_CrearAula_ENTALPIA.gs`.
3. **Servicios (+)** → agrega **Google Classroom API**.
4. Ejecuta `crearAulaEntalpia()` y autoriza (Classroom y Forms).
5. Del registro de ejecución copia **ENLACE DEL AULA** y **CÓDIGO DE CLASE** en `plan_estudios.json → classroom.url / classroom.codigoClase` y ejecuta `python3 build.py`.

Se crean: aula con calificación ponderada (15/30/15/30/10), un tema por módulo, materiales por asignatura con enlaces a las herramientas, laboratorios, retos de fluidez y proyectos (en borrador para fijar fechas) y un cuestionario autocalificable en Google Forms por módulo.

## Progreso del estudiante en la página
Los temas marcados, la mejor nota de cada autoevaluación y la mejor marca de cada reto se guardan en el navegador del estudiante (localStorage). La calificación oficial es la de Classroom.
