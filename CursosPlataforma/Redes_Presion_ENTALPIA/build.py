#!/usr/bin/env python3
"""Compila el Programa de Diseño y Modelado de Redes a Presión (Escuela de Ingeniería ENTALPIA).

Fuente única: plan_estudios.json
Salidas:
  ../Programa_Redes_Presion_ENTALPIA.html   (página publicada)
  Classroom_PoblarAula_Redes.gs              (Apps Script: monta el programa en el aula existente)
  Classroom_CohortesSemanales_Redes.gs       (Apps Script: cohortes semanales)

Uso:  python3 build.py
"""
import json, pathlib

AQUI = pathlib.Path(__file__).resolve().parent
plan = json.loads((AQUI / "plan_estudios.json").read_text(encoding="utf-8"))
datos = json.dumps(plan, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

html = (AQUI / "plantilla.html").read_text(encoding="utf-8").replace("/*__PLAN__*/null", datos)
(AQUI.parent / "Programa_Redes_Presion_ENTALPIA.html").write_text(html, encoding="utf-8")

gs_datos = json.dumps(plan, ensure_ascii=False, indent=1)
gs = (AQUI / "plantilla_classroom.gs").read_text(encoding="utf-8").replace("/*__PLAN__*/null", gs_datos)
(AQUI / "Classroom_PoblarAula_Redes.gs").write_text(gs, encoding="utf-8")
co = (AQUI / "plantilla_cohortes.gs").read_text(encoding="utf-8").replace("/*__PLAN__*/null", gs_datos)
(AQUI / "Classroom_CohortesSemanales_Redes.gs").write_text(co, encoding="utf-8")
print("OK: página y Apps Script generados")
