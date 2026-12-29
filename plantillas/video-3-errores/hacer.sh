#!/bin/bash
# Arma el video completo. Antes: carpeta KIT_WORK con node_modules (npm i three @fontsource/poppins) y python3 voz.py $KIT_WORK/v
set -e; cd "$(dirname "$0")/../.."; V=plantillas/video-3-errores; export KIT_WORK=${KIT_WORK:-/tmp/mk} BASE=$V PAGINA=index.html TIEMPOS=$V/tiempos.json; W=$KIT_WORK
export RAPIDO=$(python3 -c "import json;T=json.load(open('$TIEMPOS'));print(json.dumps([[b-.35,b+.6] for b in T['b']]+[[T['v'][1]+.5,T['v'][1]+3.1],[T['v'][4]+.5,T['v'][4]+1.8],[T['end']-.5,T['end']]]))")
node plantillas/motion-kit/render.js $W/v.mp4 & python3 $V/sonidos.py $W/s.wav $TIEMPOS; wait %1
D=$(python3 -c "import json;print(json.load(open('$TIEMPOS'))['end'])")
python3 - <<P
import json,subprocess as s
v=json.load(open('$TIEMPOS'))['v'];a=[];f=''
for i,t in enumerate(v): a+=['-i',f'$W/v/{i}_5.wav'];f+=f'[{i}:a]adelay={int(t*1000)}[v{i}];'
f+=''.join(f'[v{i}]' for i in range(len(v)))+f'amix=inputs={len(v)}:normalize=0,highpass=f=90,afftdn=nf=-30,alimiter=limit=0.95,apad=whole_dur=$D[o]'
s.run(['ffmpeg','-v','error','-y']+a+['-filter_complex',f,'-map','[o]','-t','$D','-ar','48000','$W/pista.wav'],check=True)
P
ffmpeg -v error -y -i $W/pista.wav -i $W/s.wav -filter_complex "[1:a]volume=.5[s];[s][0:a]sidechaincompress=threshold=0.02:ratio=6:attack=5:release=250[d];[0:a][d]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[o]" -map "[o]" -t $D -ar 48000 $W/mezcla.wav
ffmpeg -v error -y -i $W/v.mp4 -i $W/mezcla.wav -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -t $D $W/final.mp4; ls -la $W/final.mp4
