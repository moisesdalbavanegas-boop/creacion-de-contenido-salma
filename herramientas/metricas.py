#!/usr/bin/env python3
"""Analista de métricas de Salma Perfum (sin instalar nada).

Recibe la respuesta JSON de Metricool (getAnalyticsDataByMetrics) guardada en un
archivo y saca un resumen corto: ranking, diagnóstico de cada pieza y lecciones.
Así el agente no tiene que "leer" tablas grandes: lee 15 líneas.

Uso:
  python3 herramientas/metricas.py metricas/datos/2026-12-19_tiktok.json [--guardar]
  python3 herramientas/metricas.py --historial          # compara todo lo guardado

--guardar agrega las filas a metricas/historial.csv (sin repetir) para comparar después.
Los IDs de métricas que hay que pedir están en metricas/metricool.md.
"""
import csv
import json
import os
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HISTORIAL = os.path.join(RAIZ, "metricas", "historial.csv")

# ID de Metricool -> nombre corto. Solo los que usamos.
CAMPOS = {
    # TikTok (videos y fotos)
    "TKPO02": "fecha", "TKPO05": "texto", "TKPO06": "duracion", "TKPO07": "vistas",
    "TKPO11": "alcance", "TKPO08": "likes", "TKPO09": "comentarios", "TKPO10": "compartidos",
    "TKPO23": "guardados", "TKPO13": "vio_completo", "TKPO15": "seg_vistos", "TKPO16": "para_ti",
    # Instagram reels
    "IGRE02": "fecha", "IGRE03": "texto", "IGRE11": "alcance", "IGRE23": "vistas",
    "IGRE12": "guardados", "IGRE21": "compartidos", "IGRE07": "comentarios", "IGRE10": "likes",
    "IGRE27": "retencion", "IGRE30": "se_salta", "IGRE24": "seg_vistos", "IGRE26": "duracion",
    # Instagram posts del feed (fotos y carruseles)
    "IGPO02": "fecha", "IGPO03": "texto", "IGPO07": "tipo", "IGPO14": "alcance", "IGPO28": "vistas",
    "IGPO15": "guardados", "IGPO27": "compartidos", "IGPO08": "comentarios", "IGPO13": "likes",
    "IGPO29": "seguidores_nuevos",
    # Instagram historias
    "IGST02": "fecha", "IGST03": "texto", "IGST10": "alcance", "IGST11": "respuestas",
    "IGST08": "salidas", "IGST13": "toques_adelante",
}
RED = {"TKPO": "TikTok", "IGRE": "IG reel", "IGPO": "IG post", "IGST": "IG historia"}
COLUMNAS_CSV = ["red", "fecha", "texto", "vistas", "alcance", "likes", "comentarios",
                "compartidos", "guardados", "seg_vistos", "duracion", "se_salta", "puntaje"]


def num(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        return 0.0


def leer(ruta):
    with open(ruta, encoding="utf-8") as f:
        datos = json.load(f)
    filas, i = [], 0
    for h in datos.get("headers", []):
        cols = h["columns"]
        red = RED.get(cols[0][:4], cols[0][:4])
        for fila in datos["rows"][i:i + h["rowCount"]]:
            d = {"red": red}
            for c, v in zip(cols, fila):
                d[CAMPOS.get(c, c)] = v
            filas.append(d)
        i += h["rowCount"]
    return filas


def puntaje(d):
    """Lo que vende pesa más: compartidos y guardados valen mucho más que un like."""
    vistas = max(num(d.get("vistas")) or num(d.get("alcance")), 1)
    acciones = (num(d.get("compartidos")) * 10 + num(d.get("guardados")) * 8
                + num(d.get("comentarios")) * 5 + num(d.get("respuestas")) * 6
                + num(d.get("likes")) * 1)
    return round(acciones / vistas * 1000, 1)  # acciones de valor por cada 1.000 vistas


def diagnostico(d):
    notas = []
    vistas = num(d.get("vistas")) or num(d.get("alcance"))
    seg = num(d.get("seg_vistos"))
    dur = num(d.get("duracion"))
    salta = num(d.get("se_salta"))
    if salta >= 60:
        notas.append(f"{salta:.0f}% se va en los primeros 3 s: el gancho no amarra")
    if seg and seg <= 3:
        notas.append(f"solo {seg:.0f} s de mirada: falta una primera imagen que pare el dedo")
    if dur and seg and seg / dur < 0.3:
        notas.append(f"ven {seg:.0f} de {dur:.0f} s: el video es largo o se cae en la mitad")
    if vistas >= 1000 and num(d.get("compartidos")) + num(d.get("guardados")) == 0:
        notas.append("llegó a mucha gente pero nadie lo guardó ni lo mandó: le falta una razón para reenviarlo")
    if num(d.get("para_ti")) >= 0.9:
        notas.append("casi todo vino de 'Para ti' (gente que no te sigue): buen tema")
    if num(d.get("compartidos")) >= 1 or num(d.get("guardados")) >= 1:
        notas.append("alguien lo guardó o lo mandó: repetir la idea")
    return notas or ["sin señales claras todavía (pocas vistas)"]


def corto(t, n=48):
    t = " ".join(str(t or "").split())
    return t if len(t) <= n else t[:n - 1] + "…"


def fecha(v):
    v = str(v or "")
    return f"{v[6:8]}-{v[4:6]} {v[8:10]}:{v[10:12]}" if len(v) >= 12 else v


def resumen(filas):
    for d in filas:
        d["puntaje"] = puntaje(d)
    filas.sort(key=lambda d: (num(d.get("vistas")), d["puntaje"]), reverse=True)
    print(f"{'red':<11} {'fecha':<11} {'vistas':>6} {'punt':>5}  pieza")
    for d in filas:
        print(f"{d['red']:<11} {fecha(d.get('fecha')):<11} {num(d.get('vistas')):>6.0f} "
              f"{d['puntaje']:>5}  {corto(d.get('texto'))}")
    print("\nDiagnóstico:")
    for d in filas:
        print(f"- {corto(d.get('texto'), 36)}: " + "; ".join(diagnostico(d)))
    total = sum(num(d.get("vistas")) for d in filas)
    valor = sum(num(d.get("compartidos")) + num(d.get("guardados")) for d in filas)
    print(f"\nTotal: {len(filas)} piezas, {total:.0f} vistas, {valor:.0f} compartidos+guardados.")
    print("(puntaje = compartidos×10 + guardados×8 + comentarios×5 + likes, por cada 1.000 vistas)")


def guardar(filas):
    existentes = set()
    if os.path.exists(HISTORIAL):
        with open(HISTORIAL, encoding="utf-8") as f:
            existentes = {(r["red"], r["fecha"]) for r in csv.DictReader(f)}
    nuevo = not os.path.exists(HISTORIAL)
    n = 0
    with open(HISTORIAL, "a", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=COLUMNAS_CSV, extrasaction="ignore")
        if nuevo:
            w.writeheader()
        for d in filas:
            if (d["red"], str(d.get("fecha"))) in existentes:
                continue
            d = dict(d, texto=corto(d.get("texto"), 80))
            w.writerow({k: d.get(k, "") for k in COLUMNAS_CSV})
            n += 1
    print(f"\nGuardadas {n} filas nuevas en metricas/historial.csv")


def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        return 1
    if args[0] == "--historial":
        with open(HISTORIAL, encoding="utf-8") as f:
            resumen(list(csv.DictReader(f)))
        return 0
    filas = []
    for ruta in [a for a in args if not a.startswith("--")]:
        filas += leer(ruta)
    resumen(filas)
    if "--guardar" in args:
        guardar(filas)
    return 0


if __name__ == "__main__":
    sys.exit(main())
