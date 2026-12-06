#!/usr/bin/env python3
"""Compila el Programa de Ingeniería en Vaporización de GLP ENTALPIA.

Fuente: plan_fuente.py  →  plan_estudios.json
Salidas:
  ../Programa_Vaporizadores_GLP_ENTALPIA.html   (página publicada)
  Classroom_Aula_Vaporizadores.gs               (Apps Script: llena el aula existente)
  Classroom_Cohortes_Vaporizadores.gs           (Apps Script: cohortes semanales)

Uso:  python3 build.py
"""
import json, pathlib, subprocess, sys

AQUI = pathlib.Path(__file__).resolve().parent
PAGINA = "Programa_Vaporizadores_GLP_ENTALPIA.html"
subprocess.run([sys.executable, str(AQUI / "plan_fuente.py")], check=True)
plan = json.loads((AQUI / "plan_estudios.json").read_text(encoding="utf-8"))
datos = json.dumps(plan, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
mods = plan["modulos"]
ndiag = 2 * sum(1 for m in mods if m["quiz"])

html = (AQUI / "plantilla.html").read_text(encoding="utf-8").replace("/*__PLAN__*/null", datos)
html = (html.replace("__HORAS__", str(plan["programa"]["horasTotales"]))
            .replace("__NMOD__", str(len(mods))).replace("__NDIAG__", str(ndiag)))
(AQUI.parent / PAGINA).write_text(html, encoding="utf-8")

gs_datos = json.dumps(plan, ensure_ascii=False, indent=1)
for plantilla, salida in [("plantilla_classroom.gs", "Classroom_Aula_Vaporizadores.gs"),
                          ("plantilla_cohortes.gs", "Classroom_Cohortes_Vaporizadores.gs")]:
    s = (AQUI / plantilla).read_text(encoding="utf-8").replace("/*__PLAN__*/null", gs_datos).replace("__PAGINA__", PAGINA)
    (AQUI / salida).write_text(s, encoding="utf-8")
print("OK: página y Apps Script generados")
