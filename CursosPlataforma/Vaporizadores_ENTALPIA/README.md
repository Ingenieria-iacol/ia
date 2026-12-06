# Escuela de Ingeniería ENTALPIA · Ingeniería en Vaporización de GLP (Nivel Ingeniería)

Programa de formación tipo universidad para calcular, seleccionar, diseñar, verificar y operar sistemas de vaporización de GLP con VaporGLP, el módulo GLP líquido e Isoflux. Misma estructura que `Ingenieria_ENTALPIA`.

| Archivo | Qué es |
|---|---|
| `plan_fuente.py` | **Fuente**: programa, módulos, asignaturas, temas, laboratorios, retos, cuestionarios, evaluación, aula y materiales previos. Genera `plan_estudios.json`. |
| `plan_estudios.json` | **Generado** por `plan_fuente.py`. |
| `plantilla.html` | Diseño de la página (tema ENTALPIA). |
| `plantilla_classroom.gs` / `plantilla_cohortes.gs` | Plantillas de los Apps Script. |
| `build.py` | Ejecuta `plan_fuente.py` y genera la página y los dos scripts. |
| `Classroom_Aula_Vaporizadores.gs` | **Generado.** Llena el aula existente (no crea otra). |
| `Classroom_Cohortes_Vaporizadores.gs` | **Generado.** Cohortes semanales automáticas. |
| `../Programa_Vaporizadores_GLP_ENTALPIA.html` | **Generado.** Página publicada (tarjeta en "Programas de adopción de conocimientos afines"). |

## Cambiar el contenido
Edita `plan_fuente.py` y ejecuta `python3 build.py`. No edites los archivos generados.

## Aula de Google Classroom (ya existe)
- Aula: **Vaporizadores · Curso Básico** → se renombra a *Ingeniería en Vaporización de GLP ENTALPIA · Cohorte 2026-1*.
- Código de clase **o7tizlio** · ID `700351684017` · <https://classroom.google.com/c/NzAwMzUxNjg0MDE3>

Construcción (una vez, con la cuenta Pioneer's dueña del aula):
1. <https://script.google.com> → Nuevo proyecto → pega `Classroom_Aula_Vaporizadores.gs`.
2. **Servicios (+)** → **Google Classroom API**.
3. Ejecuta `prepararAulaVaporizadores()` y autoriza (Classroom y Forms).
4. Revisa el registro: indica a qué tema mover cada material previo.

No duplica si se ejecuta dos veces (`olvidarConstruccion()` quita el candado). No borra nada de lo que ya había.

## Materiales previos del aula (jul-2025) integrados al pensum
La API de Classroom no deja mover materiales creados a mano, así que se mueven desde la web (⋮ ▸ Editar ▸ Tema):

| Material | Tema viejo | Destino |
|---|---|---|
| Que es un vaporizador | Introduccion | M0 |
| Como funciona un vaporizador | Introduccion | M0 |
| Importancia de la vaporización | Introduccion | M0 |
| Tipos de vaporizadores de GLP | Introduccion | M3 |
| Partes de un vaporizador | Modulo 1 | M3 |
| Como elegir un vaporizador | Modulo 1 | M3 (con dos precisiones: altitud y combustible del fuego directo) |

También se integran como lecturas el **Informe ENT-2026-GLP-01** (M1, M2) y el **caso Serie DF vs. Zimmer** (M3, M6), ambos en el Drive del Hub: deben compartirse con los alumnos para que abran.

## Cohortes semanales
Igual que en Ingeniería en Software: pega `Classroom_Cohortes_Vaporizadores.gs` en el **mismo** proyecto de Apps Script y ejecuta `instalarCohortes()`.
