#!/usr/bin/env python3
"""Calcula cuánto dura cada frase de un guion de reel y avisa los problemas.

Uso:
  python3 herramientas/tiempos.py guion.txt --meta 30

El archivo tiene una frase por línea (lo que se DICE). La primera es el gancho
y la última el cierre. Velocidad: 170 palabras por minuto (ritmo normal de un reel en español).
Idea adaptada de beats.py de Jakeschincariol/instagram-agent-skill (MIT).
"""
import argparse
import sys

from comun import CTA_LOCAL, encontrar, palabras, sin_tildes

PPM = 170


def dur(linea):
    return max(0.8, len(palabras(linea)) / (PPM / 60.0) + 0.25)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("archivo")
    ap.add_argument("--meta", type=float, default=30.0, help="duración deseada en segundos")
    a = ap.parse_args()
    with open(a.archivo, encoding="utf-8") as f:
        lineas = [l.strip() for l in f if l.strip() and not l.startswith("#")]
    if not lineas:
        print("El archivo está vacío.")
        return 1
    total_pal = sum(len(palabras(l)) for l in lineas)
    t, avisos, filas = 0.0, [], []
    for i, l in enumerate(lineas):
        d = dur(l)
        tipo = "GANCHO" if i == 0 else ("CIERRE" if i == len(lineas) - 1 else "")
        filas.append((t, d, tipo, l))
        if i == 0 and d > 3:
            avisos.append(f"El gancho dura {d:.1f} s. Tiene que caber en 3 s o menos: recórtalo.")
        elif d > 4:
            avisos.append(f"La frase {i+1} dura {d:.1f} s. Pártela o cambia lo que se ve en pantalla en la mitad (una toma quieta es donde la gente se va).")
        t += d
    print(f"TIEMPOS DEL GUION · {total_pal} palabras · ~{t:.1f} s · meta {a.meta:.0f} s")
    print("=" * 72)
    for ini, d, tipo, l in filas:
        m, s = divmod(ini, 60)
        print(f"  {int(m)}:{s:04.1f}  {d:4.1f}s  {tipo:7} {l[:52]}{'…' if len(l) > 52 else ''}")
    print("-" * 72)
    if not encontrar(lineas[-1], CTA_LOCAL) and not encontrar(" ".join(lineas[-2:]), CTA_LOCAL):
        avisos.append("El cierre no invita a la Galería Popular ni al WhatsApp. Agrégalo.")
    primeras = set(w for w in palabras(sin_tildes(lineas[0])) if len(w) > 3)
    ultimas = set(w for w in palabras(sin_tildes(lineas[-1])) if len(w) > 3)
    if primeras & ultimas:
        print("  ✓ Bucle: el final repite algo del gancho (la gente lo ve dos veces).")
    else:
        avisos.append("Sin bucle: si la última frase repite una palabra del gancho, el video se ve dos veces.")
    dif = t - a.meta
    if dif > 3:
        avisos.append(f"Te pasas {dif:.0f} s de la meta. Quita unas {int(dif * 2.5)} palabras.")
    elif dif < -5:
        avisos.append(f"Te faltan {-dif:.0f} s. Está bien: corto casi siempre es mejor.")
    for av in avisos:
        print(f"  ✗ {av}")
    if not avisos:
        print("  ✓ Todo en orden.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
