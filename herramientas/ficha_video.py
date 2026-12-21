#!/usr/bin/env python3
"""Ficha medida de un video de referencia (para no adivinar a ojo).

Uso:
  python3 herramientas/ficha_video.py VIDEO.mp4
  python3 herramientas/ficha_video.py VIDEO.mp4 --palabras 140 --salida /tmp/ficha_x

Qué mide (con FFmpeg, nada más que instalar):
  duración, tamaño, cambios de escena (con tres sensibilidades) y cuánto dura cada plano, cuándo entra la voz,
  cuánto silencio hay, colores promedio de cada momento y una HOJA DE CUADROS (una sola imagen)
  con los momentos clave. Con --palabras N (palabras del guion) calcula palabras por segundo.

Qué NO mide (eso se mira en la hoja de cuadros): tipo de letra, estilo de dibujo, tipo de movimiento.

OJO con los cortes: no hay una sensibilidad perfecta. Con la fina cuentan como "cambio" los movimientos internos
de una animación; con la gruesa se pierden cortes entre colores parecidos o fundidos (en una prueba con 4 cortes
conocidos, la gruesa encontró 2 y la media 3). Por eso se muestra un RANGO y la hoja de cuadros es la que manda.

Lo que sale se compara con la fórmula de `conocimiento/formula-video-animado.md`
(40-60 s, voz desde el segundo 0, 0-5 cortes, 2,5-3 palabras por segundo).
"""
import argparse
import json
import os
import re
import subprocess
import sys
import tempfile


def correr(cmd, binario=False):
    p = subprocess.run(cmd, capture_output=True)
    salida = p.stdout if binario else p.stdout.decode("utf-8", "replace")
    return p.returncode, salida, p.stderr.decode("utf-8", "replace")


def sondear(ruta):
    rc, out, err = correr(["ffprobe", "-v", "error", "-show_entries",
                           "format=duration:stream=codec_type,width,height,r_frame_rate",
                           "-of", "json", ruta])
    if rc != 0:
        sys.exit(f"No pude leer el video: {err.strip()[:200]}")
    d = json.loads(out)
    dur = float(d["format"]["duration"])
    video = next((s for s in d["streams"] if s["codec_type"] == "video"), {})
    audio = any(s["codec_type"] == "audio" for s in d["streams"])
    return dur, video.get("width"), video.get("height"), audio


def cortes(ruta, umbral):
    _, _, err = correr(["ffmpeg", "-hide_banner", "-i", ruta, "-an", "-vf",
                        f"select='gt(scene,{umbral})',showinfo", "-f", "null", "-"])
    # el primer cuadro siempre aparece como "cambio" (artefacto): se descarta lo que ocurre antes de 0,1 s
    return sorted({round(float(t), 2) for t in re.findall(r"pts_time:([0-9.]+)", err) if float(t) >= 0.1})


def voz(ruta, dur):
    """Devuelve (segundo en que entra la voz, % de silencio)."""
    _, _, err = correr(["ffmpeg", "-hide_banner", "-i", ruta, "-vn", "-af",
                        "silencedetect=n=-35dB:d=0.3", "-f", "null", "-"])
    ini = [float(x) for x in re.findall(r"silence_start: (-?[0-9.]+)", err)]
    fin = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", err)]
    silencio = 0.0
    for i, s in enumerate(ini):
        e = fin[i] if i < len(fin) else dur
        silencio += max(0.0, e - max(0.0, s))
    entra = fin[0] if (ini and ini[0] <= 0.05 and fin) else 0.0
    return entra, 100.0 * silencio / dur if dur else 0.0


def momentos(dur, maximo=8):
    """8 momentos repartidos parejo, el primero casi al arrancar (el gancho) y el último casi al final."""
    ini, fin = 0.15, max(0.3, dur - 0.5)
    return [ini + (fin - ini) * k / (maximo - 1) for k in range(maximo)]


def color_promedio(png):
    rc, out, _ = correr(["ffmpeg", "-v", "error", "-i", png, "-vf", "scale=1:1",
                         "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], binario=True)
    if rc != 0 or len(out) < 3:
        return "?"
    return "#%02X%02X%02X" % tuple(out[:3])


def hoja(ruta, tiempos, carpeta):
    os.makedirs(carpeta, exist_ok=True)
    pngs = []
    for i, t in enumerate(tiempos):
        p = os.path.join(carpeta, f"c{i:02d}.png")
        correr(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", ruta,
                "-frames:v", "1", "-vf", "scale=270:-2", p])
        if os.path.exists(p):
            pngs.append(p)
    colores = [color_promedio(p) for p in pngs]
    sheet = os.path.join(carpeta, "hoja.png")
    if pngs:
        cols = 4
        filas = (len(pngs) + cols - 1) // cols
        correr(["ffmpeg", "-v", "error", "-y", "-framerate", "1", "-i",
                os.path.join(carpeta, "c%02d.png"), "-vf", f"tile={cols}x{filas}",
                "-frames:v", "1", sheet])
    return (sheet if os.path.exists(sheet) else None), colores, pngs


def main():
    ap = argparse.ArgumentParser(description="Ficha medida de un video de referencia")
    ap.add_argument("video")
    ap.add_argument("--umbral", type=float, default=0.15, help="sensibilidad media, la que se usa para listar los segundos (0.08 más cambios, 0.30 menos)")
    ap.add_argument("--palabras", type=int, help="palabras del guion, para calcular palabras por segundo")
    ap.add_argument("--salida", help="carpeta para la hoja de cuadros (por defecto una temporal)")
    a = ap.parse_args()
    if not os.path.exists(a.video):
        sys.exit(f"No existe: {a.video}")

    dur, w, h, hay_audio = sondear(a.video)
    ct = cortes(a.video, a.umbral)
    fino, grueso = cortes(a.video, 0.08), cortes(a.video, 0.30)
    entra, pct_sil = voz(a.video, dur) if hay_audio else (None, None)
    carpeta = a.salida or tempfile.mkdtemp(prefix="ficha_")
    tiempos = momentos(dur)
    sheet, colores, _ = hoja(a.video, tiempos, carpeta)

    planos = len(ct) + 1
    media = dur / planos
    primer = ct[0] if ct else dur

    print(f"# Ficha medida: {os.path.basename(a.video)}")
    print(f"- Duración: {dur:.1f} s · Tamaño: {w}x{h}" + (" · vertical" if (w and h and h > w) else ""))
    print(f"- Cambios de escena (rango según sensibilidad): duros {len(grueso)} · medios {len(ct)} · finos {len(fino)} (los finos cuentan también el movimiento interno)")
    print(f"- Con la sensibilidad media ({a.umbral}): {planos} planos, cada uno dura ~{media:.1f} s")
    if ct:
        print("- Segundos de los cortes: " + ", ".join(f"{c:g}" for c in ct[:40]) + (" …" if len(ct) > 40 else ""))
    print(f"- Primer plano dura: {primer:.1f} s" + (" (hay movimiento/cambio en el primer segundo)" if primer <= 1.0 else ""))
    if hay_audio:
        print(f"- Voz/sonido entra en el segundo: {entra:.1f} · silencio total: {pct_sil:.0f}%")
        if a.palabras and dur - entra > 0:
            print(f"- Palabras por segundo: {a.palabras / (dur - entra):.1f}")
    else:
        print("- Sin audio")
    if colores:
        print("- Color promedio por momento: " + " ".join(f"{t:.1f}s={c}" for t, c in zip(tiempos, colores)))
    if sheet:
        print(f"- HOJA DE CUADROS (míralo en una sola imagen): {sheet}")

    print("\n## Comparado con la fórmula de Salma (`conocimiento/formula-video-animado.md`)")
    print("(solo lo que se mide con seguridad; el ritmo de cortes se juzga en la hoja de cuadros)")
    chk = []
    chk.append(("Duración 40-60 s", 40 <= dur <= 62))
    if hay_audio:
        chk.append(("Voz desde el segundo 0 (antes de 0,3 s)", entra <= 0.3))
    for nombre, ok in chk:
        print(f"- {'✓' if ok else '✗'} {nombre}")
    print("\nLo que falta (se mira en la hoja): tipografía, estilo de dibujo, tipo de movimiento, cómo cierra.")


if __name__ == "__main__":
    main()
