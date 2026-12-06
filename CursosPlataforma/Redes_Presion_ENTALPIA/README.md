# Escuela de Ingeniería ENTALPIA · Diseño y Modelado de Redes a Presión (Nivel Ingeniería)

Programa de formación tipo universidad en mecánica de gases, termodinámica de fluidos y diseño y modelado de redes a presión, con el **atlas de las 16 ecuaciones de flujo** del modelador (más Darcy-Weisbach): diferencias, usos y aplicaciones. Mismo nivel, tema visual, evaluación y forma de cohortes que *Ingeniería en Software ENTALPIA* (`../Ingenieria_ENTALPIA`).

| Archivo | Qué es |
|---|---|
| `plan_estudios.json` | **Fuente única**: programa, módulos, asignaturas, temas, laboratorios, retos, cuestionarios, evaluación, atlas de ecuaciones (`ecuaciones`) y datos del aula. |
| `plantilla.html` | Diseño de la página (tema ENTALPIA) con la sección «Atlas de ecuaciones» y el comparador de un tramo. |
| `plantilla_classroom.gs` | Plantilla del Apps Script que monta el programa en el aula existente. |
| `plantilla_cohortes.gs` | Plantilla del Apps Script de cohortes semanales. |
| `build.py` | Genera la página y los Apps Script desde el JSON. |
| `Classroom_PoblarAula_Redes.gs` | **Generado.** Monta el programa en la clase existente (código `tzhs3pga`). |
| `Classroom_CohortesSemanales_Redes.gs` | **Generado.** Cohortes semanales automáticas. |
| `../Programa_Redes_Presion_ENTALPIA.html` | **Generado.** Página publicada (tarjeta en "Programas de adopción de conocimientos afines"). |

## Cambiar el contenido
Edita `plan_estudios.json` y ejecuta `python3 build.py`. No edites los archivos generados.

## Montar el programa en el aula existente (una vez)
1. Con la cuenta Pioneer's que es docente de la clase `tzhs3pga` abre <https://script.google.com> → Nuevo proyecto.
2. Pega `Classroom_PoblarAula_Redes.gs`.
3. **Servicios (+)** → agrega **Google Classroom API**.
4. Ejecuta `poblarAulaRedes()` y autoriza (Classroom y Forms). Busca la clase por su código, actualiza nombre/sección/descripción y crea temas, materiales, atlas, laboratorios, retos, proyectos (en borrador) y un cuestionario en Forms por módulo. Si se ejecuta dos veces no duplica (constante `FORZAR`).
5. Del registro copia **ENLACE DEL AULA** e **ID DEL AULA** en `plan_estudios.json → classroom.url / classroom.courseId` y ejecuta `python3 build.py`.

## Cohortes semanales automáticas (idénticas al programa de Software)
- Cada estudiante queda en la cohorte del **lunes siguiente** a su inscripción (si entra un lunes, ese mismo día).
- Las entregas vencen el **domingo 23:59 hora de Colombia** de su semana, según la ruta estándar; **sin días de gracia**.
- Las tareas en **borrador** son las **plantillas**: no se publican. El script las copia por cohorte, asignadas solo a sus integrantes.
- Instalación: pega `Classroom_CohortesSemanales_Redes.gs` en el **mismo** proyecto de Apps Script y ejecuta `instalarCohortes()` (activador cada hora). `verCohortes()` y `verPlantillas()` para revisar.
- La página tiene el bloque «Mi calendario de entregas» con la misma regla.
