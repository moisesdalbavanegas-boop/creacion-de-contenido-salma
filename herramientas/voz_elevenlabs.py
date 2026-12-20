#!/usr/bin/env python3
"""Ponerle voz de ElevenLabs a un video de Salma Perfum.

Cómo se usa (explicado sencillo):
  1. Un archivo de texto con una frase por línea (una por escena).
  2. Los segundos donde empieza cada escena.
  3. El video con solo música.
El programa graba cada frase con ElevenLabs, la pone en su escena,
le baja la música cuando habla la voz y saca el video final.

Ejemplo (video "¿Pa' quién es el regalo?"):
  python3 herramientas/voz_elevenlabs.py \
    --texto contenido/borradores/2026-12-20-pa-quien-es-voz.txt \
    --inicios 0,2.5,5,8.5,12,15.5,19,22.67 \
    --video /mnt/project-files/contenido/videos/salma-pa-quien-es-regalo_solo-musica.mp4 \
    --salida /mnt/project-files/contenido/videos/salma-pa-quien-es-regalo_con_voz.mp4

La clave NO va aquí: el proxy de la nube la pone sola (xi-api-key de mentira).
Para ver voces en español:  python3 herramientas/voz_elevenlabs.py --listar
"""
import argparse, json, os, subprocess, sys, tempfile, urllib.request

API = "https://api.elevenlabs.io/v1"
CLAVE_MENTIRA = "proxy-pone-la-clave-real"


def pedir(ruta, datos=None):
    req = urllib.request.Request(API + ruta, data=json.dumps(datos).encode() if datos else None,
                                 headers={"xi-api-key": CLAVE_MENTIRA, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def listar():
    voces = json.loads(pedir("/voices"))["voices"]
    for v in voces:
        l = v.get("labels") or {}
        print(v["voice_id"], "|", v["name"], "|", l.get("accent", ""), l.get("gender", ""), l.get("language", ""))


def duracion(archivo):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", archivo],
                         capture_output=True, text=True).stdout
    return float(out.strip())


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--listar", action="store_true")
    p.add_argument("--texto"); p.add_argument("--inicios"); p.add_argument("--video"); p.add_argument("--salida")
    # Plan gratis: solo sirven las voces "de fábrica" de ElevenLabs (las de la biblioteca, como
    # "Angela - Colombiana", piden plan pago). Jessica + eleven_v3 + pista de acento costeño es la
    # que mejor queda por ahora.
    p.add_argument("--voz", default=os.environ.get("SALMA_VOZ", "cgSgspJ2msm6clMCkdW9"))
    p.add_argument("--modelo", default="eleven_v3")
    p.add_argument("--acento", default="[warm Colombian Caribbean accent][cheerful]",
                   help="pista de acento/tono (solo eleven_v3; no se lee en voz alta). Vacío para quitarla")
    p.add_argument("--velocidad", type=float, default=1.08, help="1.0 normal; un poquito más rápido suena más alegre")
    p.add_argument("--rapidez", type=float, default=1.1,
                   help="acelera cada frase sin volverla de pito (1.0 = igual; hasta 1.2 suena natural)")
    p.add_argument("--musica", type=float, default=0.25, help="volumen de la música mientras habla (0 a 1)")
    p.add_argument("--audio", help="un mp3 ya hecho (por ejemplo bajado de la página de ElevenLabs) con todas las frases seguidas")
    p.add_argument("--cortes", help="con --audio: segundos donde empieza cada frase dentro del mp3, separados por coma")
    a = p.parse_args()
    if a.listar:
        return listar()

    inicios = [float(x) for x in a.inicios.split(",")]
    largo_video = duracion(a.video)
    tmp = tempfile.mkdtemp()
    pistas = []
    if a.audio:  # cortar un mp3 largo en frases y poner cada una en su escena
        cortes = [float(x) for x in a.cortes.split(",")] + [duracion(a.audio)]
        if len(cortes) - 1 != len(inicios):
            sys.exit(f"Hay {len(cortes)-1} cortes y {len(inicios)} inicios: deben ser iguales.")
        for i, t in enumerate(inicios):
            fin = inicios[i + 1] if i + 1 < len(inicios) else largo_video
            crudo, mp3 = os.path.join(tmp, f"c{i}.wav"), os.path.join(tmp, f"v{i}.wav")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.audio, "-ss", str(cortes[i]), "-to", str(cortes[i + 1]),
                            "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                            "silenceremove=start_periods=1:start_threshold=-45dB,areverse", crudo], check=True)
            d = duracion(crudo)
            rap = max(1.0, d / (fin - t - 0.1))  # solo acelera si no cabe
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", crudo, "-af", f"atempo={min(rap, 1.25):.3f}", mp3], check=True)
            print(f"Escena {i+1}: {duracion(mp3):.1f} s de voz, cabe en {fin - t:.1f} s" + (f" (acelerada x{rap:.2f})" if rap > 1 else ""))
            pistas.append((mp3, t))
    frases = [] if a.audio else [l.strip() for l in open(a.texto, encoding="utf-8") if l.strip()]
    if frases and len(frases) != len(inicios):
        sys.exit(f"Hay {len(frases)} frases y {len(inicios)} inicios: deben ser iguales.")
    for i, (f, t) in enumerate(zip(frases, inicios)):
        mp3 = os.path.join(tmp, f"v{i}.mp3")
        if a.modelo == "eleven_v3":  # v3 solo acepta estabilidad 0, 0.5 o 1
            cuerpo = {"text": f"{a.acento} {f}".strip(), "model_id": a.modelo, "language_code": "es",
                      "voice_settings": {"stability": 0.5}}
        else:
            cuerpo = {"text": f, "model_id": a.modelo, "language_code": "es",
                      "voice_settings": {"stability": 0.4, "similarity_boost": 0.8, "style": 0.45,
                                         "use_speaker_boost": True, "speed": a.velocidad}}
        fin = inicios[i + 1] if i + 1 < len(inicios) else largo_video
        for intento in range(3):  # la voz sale un poco distinta cada vez: si no cabe, se vuelve a grabar
            crudo = os.path.join(tmp, f"crudo{i}.mp3")
            open(crudo, "wb").write(pedir(f"/text-to-speech/{a.voz}?output_format=mp3_44100_128", cuerpo))
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", crudo, "-af",
                            f"silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                            f"silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo={a.rapidez}",
                            mp3], check=True)
            d = duracion(mp3)
            if t + d <= fin:
                break
        aviso = "  <-- NO CABE, acortar la frase" if t + d > fin else ""
        print(f"Escena {i+1}: {d:.1f} s de voz, cabe en {fin - t:.1f} s{aviso}")
        pistas.append((mp3, t))

    # Mezcla: voces en su sitio + música más bajita cuando hay voz (ducking).
    entradas = ["-i", a.video]
    filtros = []
    for i, (mp3, t) in enumerate(pistas):
        entradas += ["-i", mp3]
        filtros.append(f"[{i+1}:a]adelay={int(t*1000)}|{int(t*1000)},apad[v{i}]")
    voces = "".join(f"[v{i}]" for i in range(len(pistas)))
    filtros.append(f"{voces}amix=inputs={len(pistas)}:normalize=0,volume=1.6,asplit[voz][llave]")
    filtros.append(f"[0:a][llave]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[musica]")
    filtros.append(f"[musica]volume={a.musica / 0.25 * 0.9:.2f}[mus]")
    filtros.append("[mus][voz]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[final]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *entradas, "-filter_complex", ";".join(filtros),
                    "-map", "0:v", "-map", "[final]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                    "-shortest", a.salida], check=True)
    print("Listo:", a.salida)


if __name__ == "__main__":
    main()
