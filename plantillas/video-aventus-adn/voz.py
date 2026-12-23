#!/usr/bin/env python3
"""Voz del video Aventus ADN: graba cada frase con ElevenLabs (El Faraón), saca los tiempos de cada palabra
y arma voz.wav + w.json. La clave la pone el proxy. Uso: python3 voz.py lineas.txt carpeta_salida [tempo=1.08]"""
import json, subprocess, sys, os, urllib.request
VOZ = "W1hAcdh0RNsPYUA7fkJh"; K = "proxy-pone-la-clave-real"
lineas = [l.strip() for l in open(sys.argv[1], encoding="utf8") if l.strip()]
out = sys.argv[2]; tempo = float(sys.argv[3]) if len(sys.argv) > 3 else 1.08
os.makedirs(out, exist_ok=True)
def tts(txt, dest):
    d = json.dumps({"text": txt, "model_id": "eleven_v3", "voice_settings": {"stability": 0.5, "similarity_boost": 0.8}}).encode()
    r = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOZ}?output_format=mp3_44100_128", data=d, headers={"xi-api-key": K, "Content-Type": "application/json"})
    open(dest, "wb").write(urllib.request.urlopen(r, timeout=180).read())
def scribe(path):
    c = ["curl", "-s", "-m", "120", "-X", "POST", "https://api.elevenlabs.io/v1/speech-to-text", "-H", f"xi-api-key: {K}", "--form-string", "model_id=scribe_v1", "--form-string", "language_code=spa", "-F", f"file=@{path}"]
    return json.loads(subprocess.run(c, capture_output=True, text=True).stdout)
pausa = 0.28  # silencio entre frases (antes de acelerar)
t0 = 0.0; words = []; lista = []
for i, l in enumerate(lineas, 1):
    mp3 = f"{out}/l{i:02d}.mp3"
    if not os.path.exists(mp3): tts(l, mp3)
    wav = f"{out}/l{i:02d}.wav"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", mp3, "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse", "-ar", "44100", "-ac", "1", wav])
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav], capture_output=True, text=True).stdout)
    js = f"{out}/l{i:02d}.json"
    if not os.path.exists(js): json.dump(scribe(wav), open(js, "w"))
    s = json.load(open(js))
    for w in s["words"]:
        if w.get("type") == "word": words.append({"t": w["text"], "s": round(t0 + w["start"], 2), "e": round(t0 + w["end"], 2)})
    lista.append((wav, t0)); t0 += dur + pausa
# juntar con pausas y acelerar
inp = []; fl = []
for i, (w, st) in enumerate(lista): inp += ["-i", w]; fl.append(f"[{i}:a]apad=pad_dur={pausa}[a{i}]")
fl_s = ";".join(fl) + ";" + "".join(f"[a{i}]" for i in range(len(lista))) + f"concat=n={len(lista)}:v=0:a=1[c];[c]atempo={tempo}[o]"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y"] + inp + ["-filter_complex", fl_s, "-map", "[o]", "-ar", "44100", f"{out}/voz.wav"])
for w in words: w["s"] = round(w["s"] / tempo, 2); w["e"] = round(w["e"] / tempo, 2)
json.dump(words, open(f"{out}/w.json", "w"), ensure_ascii=False)
print("duración", round(t0 / tempo, 2), "palabras", len(words))
