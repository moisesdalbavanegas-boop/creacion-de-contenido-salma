# Arma la pista de voz: cada frase empieza en el segundo indicado. Uso: python3 voz-pista.py carpeta_con_wavs salida.wav
import sys, subprocess
D, out = sys.argv[1], sys.argv[2]
# (archivo, segundo en que empieza)
P = [("0_5", .5), ("1_5", 2.0), ("2_5", 6.4), ("3_5", 9.6), ("4_5", 12.5), ("5_5", 18.0), ("6_5", 20.4)]
a = []; f = []
for i, (n, t) in enumerate(P): a += ["-i", f"{D}/{n}.wav"]; f.append(f"[{i}:a]adelay={int(t*1000)}|{int(t*1000)}[v{i}]")
f = ";".join(f) + ";" + "".join(f"[v{i}]" for i in range(len(P))) + f"amix=inputs={len(P)}:normalize=0,highpass=f=90,afftdn=nf=-30,alimiter=limit=0.95,apad=whole_dur=24.4[o]"
subprocess.run(["ffmpeg", "-v", "error", "-y"] + a + ["-filter_complex", f, "-map", "[o]", "-t", "24.4", "-ar", "48000", out], check=True)
