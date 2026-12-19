#!/usr/bin/env python3
"""Revisa el texto (caption) de un post de Salma Perfum.

Uso:
  python3 herramientas/texto_post.py texto.txt [--red tiktok]

Muestra lo que se ve antes del "… más" (unos 125 caracteres) y revisa:
largo, gancho concreto, hashtags, llamada a la acción, tono y promesas.
Idea adaptada de caption.py de Jakeschincariol/instagram-agent-skill (MIT).
"""
import argparse
import re
import sys
import textwrap

from comun import (CTA_LOCAL, PALABRAS_ROBOT, PROHIBIDAS_TONO, PROMESAS_FALSAS,
                   encontrar)

VENTANA = 125


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("archivo")
    ap.add_argument("--red", default="instagram", choices=["instagram", "tiktok"])
    a = ap.parse_args()
    texto = open(a.archivo, encoding="utf-8").read().strip()
    ok, mal = [], []

    vis = texto[:VENTANA]
    print("  LO QUE SE VE EN EL FEED (antes del '… más')")
    print("  +" + "-" * 56 + "+")
    for l in textwrap.wrap(vis.replace("\n", " "), 54) or [""]:
        print(f"  | {l:<54} |")
    print("  +" + "-" * 46 + " ... más +")

    limite = 2200 if a.red == "instagram" else 4000
    (ok if len(texto) <= limite else mal).append(f"LARGO {len(texto)}/{limite} caracteres")
    primera = texto.split("\n")[0]
    if len(primera) > VENTANA:
        mal.append(f"PRIMERA LÍNEA: {len(primera)} caracteres, se corta a mitad de idea. Déjala en menos de {VENTANA}.")
    else:
        ok.append("PRIMERA LÍNEA cabe completa")
    if re.search(r"\d|\$", vis):
        ok.append("GANCHO CONCRETO: hay número o precio a la vista")
    else:
        mal.append("GANCHO CONCRETO: pon un número o precio en la primera línea")
    tags = re.findall(r"#\w+", texto)
    if 3 <= len(tags) <= 5:
        ok.append(f"HASHTAGS {len(tags)}: {' '.join(tags)}")
    else:
        mal.append(f"HASHTAGS {len(tags)}: usa entre 3 y 5")
    if not any(t.lower() in ("#valledupar", "#perfumesvalledupar") for t in tags):
        mal.append("HASHTAGS: falta #Valledupar o #PerfumesValledupar")
    (ok if encontrar(texto, CTA_LOCAL) else mal).append("LLAMADA A LA ACCIÓN: Galería Popular o WhatsApp")
    if re.search(r"comenta\s+[\"'“]?[A-ZÁÉÍÓÚ]{3,}", texto):
        mal.append("TRUCO 'Comenta PALABRA': en 2026 baja el alcance. Mejor pregunta real o 'escríbenos al WhatsApp'.")
    for p in encontrar(texto, PROHIBIDAS_TONO):
        mal.append(f"TONO: '{p}' no es costeño")
    for p in encontrar(texto, PALABRAS_ROBOT):
        mal.append(f"SUENA A ROBOT: '{p}'")
    for p in encontrar(texto, PROMESAS_FALSAS):
        mal.append(f"PROMESA PELIGROSA: '{p}'")
    emojis = len(re.findall(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]", texto))
    if emojis > 6:
        mal.append(f"EMOJIS: {emojis}, son muchos (2 a 4 está bien)")

    print()
    for o in ok:
        print(f"  ✓ {o}")
    for m in mal:
        print(f"  ✗ {m}")
    print("\n  " + ("Listo para mostrarle a Moisés." if not mal else f"Arregla {len(mal)} cosa(s) antes de mostrarlo."))
    return 0


if __name__ == "__main__":
    sys.exit(main())
