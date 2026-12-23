# Arma la pista de voz: cada frase empieza en su segundo. Uso: python3 voz-pista.py carpeta sufijo starts.json salida.wav
import sys, json, subprocess
D, sx, st, out = sys.argv[1:5]; P = [(f"{n}{sx}", t) for n, t in json.load(open(st))]; end = json.load(open(st.replace('p2','t2'))) ['end'] if False else 40
a = []; f = []
for i, (n, t) in enumerate(P): a += ["-i", f"{D}/{n}.wav"]; f.append(f"[{i}:a]adelay={int(t*1000)}|{int(t*1000)}[v{i}]")
f = ";".join(f) + ";" + "".join(f"[v{i}]" for i in range(len(P))) + f"amix=inputs={len(P)}:normalize=0,alimiter=limit=0.95[o]"
subprocess.run(["ffmpeg", "-v", "error", "-y"] + a + ["-filter_complex", f, "-map", "[o]", "-ar", "48000", out], check=True)
