#!/usr/bin/env python3
"""Graba un guion con ElevenLabs por bloques largos (suena más humano que frase por frase) y saca los tiempos.
Uso: python3 herramientas/voz_guion.py carpeta     (la carpeta trae guion.json; ver contenido/audios/)
Deja voz.wav, voz.mp3 y tiempos.json (inicio y fin de cada frase y de cada palabra).
Lo ya grabado (bloqueN.mp3) no se vuelve a pagar: para repetir un bloque, borrar solo ese mp3.
La clave la pone el proxy. Reglas: sin "..." ni [pause] (meten 2 s de silencio), sin limpiador afftdn."""
import json, os, re, subprocess as sp, sys, unicodedata, urllib.error, urllib.request

PAUSA = 0.35  # silencio entre bloques
D = sys.argv[1]
G = json.load(open(f"{D}/guion.json"))
GRAVE = G.get("corte_graves", 70)  # voz de mujer con zumbido: 145; voz de hombre: 70


def dur(f):
    return float(sp.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f],
                        capture_output=True, text=True, check=True).stdout)


def limpio(t):
    t = unicodedata.normalize("NFD", t.lower())
    return re.findall(r"[a-z0-9]+", "".join(c for c in t if unicodedata.category(c) != "Mn"))


wavs, frases, t0, n = [], [], 0.0, 0
for i, b in enumerate(G["bloques"], 1):
    m = f"{D}/bloque{i}"
    if not os.path.exists(m + ".mp3"):
        texto = " ".join(f"{e} {f}".strip() for e, f in zip(b["etiquetas"], b["frases"]))
        r = urllib.request.Request(
            f"https://api.elevenlabs.io/v1/text-to-speech/{G['voz']}?output_format=mp3_44100_128",
            data=json.dumps({"text": texto, "model_id": "eleven_v3", "language_code": "es", "voice_settings": G["ajustes"]}).encode(),
            headers={"xi-api-key": "x", "Content-Type": "application/json"})
        try:
            datos = urllib.request.urlopen(r, timeout=180).read()
        except urllib.error.HTTPError as e:
            sys.exit(f"Bloque {i}: {e.code} {e.read()[:300]}")
        open(m + ".mp3", "wb").write(datos)
        if os.path.exists(m + ".json"):
            os.remove(m + ".json")
    corte = "silenceremove=start_periods=1:start_threshold=-51dB:start_silence=0.05"  # -51 porque antes se baja 6 dB
    sp.run(["ffmpeg", "-v", "error", "-y", "-i", m + ".mp3", "-af", f"volume=-6dB,highpass=f=70,{corte},areverse,{corte},areverse",
            "-ar", "48000", "-ac", "1", m + ".wav"], check=True)
    if not os.path.exists(m + ".json"):
        s = sp.run(["curl", "-s", "https://api.elevenlabs.io/v1/speech-to-text", "-H", "xi-api-key: x",
                    "--form-string", "model_id=scribe_v1", "--form-string", "language_code=spa",
                    "-F", f"file=@{m}.wav"], capture_output=True, text=True).stdout
        if "words" not in json.loads(s):
            sys.exit(s[:300])
        open(m + ".json", "w").write(s)
    j = json.load(open(m + ".json"))
    pal = [w for w in j["words"] if w["type"] == "word"]
    print(f"Bloque {i}: {dur(m + '.wav'):.2f} s · {j['text']}")
    # Reparte las palabras oídas entre las frases del guion, en orden: cada frase termina donde empieza la siguiente.
    p = 0
    for k, f in enumerate(b["frases"]):
        n += 1
        fin = len(pal)
        if k + 1 < len(b["frases"]):
            sig = limpio(b["frases"][k + 1])[:2]
            for q in range(p + 1, len(pal) - 1):
                if limpio(pal[q]["text"]) + limpio(pal[q + 1]["text"]) == sig:
                    fin = q
                    break
            else:
                sys.exit(f"No encuentro dónde empieza la frase {n + 1}: {sig}")
        g = pal[p:fin]
        frases.append({"n": n, "texto": f, "inicio": round(t0 + g[0]["start"], 2), "fin": round(t0 + g[-1]["end"], 2),
                       "palabras": [[w["text"], round(t0 + w["start"], 2), round(t0 + w["end"], 2)] for w in g]})
        p = fin
    t0 += dur(m + ".wav") + PAUSA
    wavs.append(m + ".wav")

# El highpass doble quita el zumbido grave (117 Hz) que trae la voz clonada de Tasharen.
# Los -6 dB evitan que los picos del mp3 se corten; agate baja el ruidito SOLO en las pausas, sin tocar la voz.
ent = sum((["-i", w] for w in wavs), [])
fl = "".join(f"[{i}:a]" + ("apad=pad_dur=%s" % PAUSA if i < len(wavs) - 1 else "anull") + f"[a{i}];" for i in range(len(wavs)))
fl += "".join(f"[a{i}]" for i in range(len(wavs))) + f"concat=n={len(wavs)}:v=0:a=1[j];[j]highpass=f={GRAVE},highpass=f={GRAVE},agate=threshold=0.008:ratio=2:range=0.2:attack=5:release=250:knee=4[c]"
sp.run(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", fl, "-map", "[c]", f"{D}/junto.wav"], check=True)
# Volumen parejo con ganancia fija: no cambia el tono.
e = sp.run(["ffmpeg", "-hide_banner", "-i", f"{D}/junto.wav", "-af", "loudnorm=I=-16:TP=-1.5:print_format=json", "-f", "null", "-"],
           capture_output=True, text=True).stderr
I = float(json.loads(e[e.rindex("{"):])["input_i"])
sp.run(["ffmpeg", "-v", "error", "-y", "-i", f"{D}/junto.wav", "-af", f"volume={-16 - I:.2f}dB,alimiter=limit=0.84:level=false",
        "-ar", "48000", f"{D}/voz.wav"], check=True)
sp.run(["ffmpeg", "-v", "error", "-y", "-i", f"{D}/voz.wav", "-b:a", "192k", f"{D}/voz.mp3"], check=True)
os.remove(f"{D}/junto.wav")
total = round(dur(f"{D}/voz.wav"), 2)
json.dump({"duracion": total, "frases": frases}, open(f"{D}/tiempos.json", "w"), ensure_ascii=False, indent=1)
print("Total", total, "s")
for f in frases:
    print(f["n"], f["inicio"], f["fin"], " ".join(w[0] for w in f["palabras"]))
