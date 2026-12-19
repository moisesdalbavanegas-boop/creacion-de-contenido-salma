#!/usr/bin/env python3
"""Califica ganchos (primera frase de un reel/TikTok) de 0 a 100.

Uso:
  python3 herramientas/gancho.py "gancho 1" "gancho 2" ...
  python3 herramientas/gancho.py --archivo ganchos.txt   (uno por línea)

Idea adaptada de hookscore.py de Jakeschincariol/instagram-agent-skill (MIT),
reescrita para español costeño y una perfumería de Valledupar.
"""
import re
import sys

from comun import (LOCAL, PALABRAS_ROBOT, PROHIBIDAS_TONO, PROMESAS_FALSAS, SALUDOS,
                   encontrar, palabras, sin_tildes)


def calificar(g):
    notas, frenos = [], []
    pal = palabras(g)
    n = len(pal)
    t = sin_tildes(g)

    # 1. Corto: tiene que decirse en 3 segundos o menos (~8 palabras a ritmo de reel).
    if n <= 9:
        corto = 100 if n >= 3 else 80
    else:
        corto = max(0, 100 - (n - 9) * 12)
        notas.append(f"Largo ({n} palabras): en 3 segundos caben unas 8. Lo demás pásalo a la segunda frase.")
    # 2. Concreto: números, precios, nombres propios.
    concreto = 40
    if re.search(r"\d|\$|mil\b|uno|dos|tres|cinco|diez", t):
        concreto += 40
    if re.search(r"[A-ZÁÉÍÓÚ][a-záéíóú]+", g[1:]):
        concreto += 20
    concreto = min(concreto, 100)
    if concreto < 60:
        notas.append("Poco concreto: mete un número, un precio o un nombre.")
    # 3. Le habla a alguien (tú / ustedes / un grupo).
    habla = 100 if re.search(r"\b(tu|te|ti|tus|sabes|tienes|quieres|buscas|necesitas|ustedes|los dos|las dos|los que|las que|si tienes|si eres|si tu)\b", t) else 50
    if habla < 100:
        notas.append("No le habla a nadie: usa 'tú', 'te' o llama a un grupo.")
    # 4. Curiosidad o tensión.
    tension = 50
    if "?" in g or re.search(r"\b(nadie|error|secreto|nunca|deja de|no es|mal|verdad|mira|esto)\b", t):
        tension = 100
    if tension < 100:
        notas.append("Sin tensión: una pregunta, un error o un 'nadie te dice' ayuda.")
    # 5. Sabor local.
    local = 100 if encontrar(g, LOCAL) else 60

    puntaje = 0.25 * corto + 0.25 * concreto + 0.2 * habla + 0.2 * tension + 0.1 * local

    # Frenos (rompen el gancho).
    if any(t.strip().startswith(sin_tildes(s)) for s in SALUDOS):
        frenos.append("Empieza saludando. Nadie entró al feed a que lo saludaran.")
    for p in encontrar(g, PALABRAS_ROBOT):
        frenos.append(f"Suena a robot/publicidad vieja: '{p}'.")
    for p in encontrar(g, PROHIBIDAS_TONO):
        frenos.append(f"Expresión que no es de la costa: '{p}'.")
    for p in encontrar(g, PROMESAS_FALSAS):
        frenos.append(f"Promesa que no se puede cumplir: '{p}'.")
    puntaje -= 30 * len(frenos)
    return max(0.0, min(100.0, puntaje)), notas, frenos


def etiqueta(p):
    return "FUERTE" if p >= 75 else ("REGULAR" if p >= 55 else "MALO")


def main(args):
    if not args or args[0] in ("-h", "--help"):
        print(__doc__)
        return 1
    if args[0] == "--archivo":
        with open(args[1], encoding="utf-8") as f:
            ganchos = [l.strip() for l in f if l.strip()]
    else:
        ganchos = args
    res = sorted(((calificar(g), g) for g in ganchos), key=lambda x: -x[0][0])
    print("RANKING DE GANCHOS")
    print("=" * 70)
    for i, ((p, notas, frenos), g) in enumerate(res):
        flecha = "->" if i == 0 else "  "
        print(f"{flecha} {p:5.1f} {etiqueta(p):8} {g}")
        for fr in frenos:
            print(f"          ✗ {fr}")
        for n in notas[:2]:
            print(f"          · {n}")
    print("-" * 70)
    print("FUERTE = úsalo · REGULAR = mejóralo · MALO = cámbialo")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
