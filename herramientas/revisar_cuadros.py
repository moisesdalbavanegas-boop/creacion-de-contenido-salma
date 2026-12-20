# Revisa un video cuadro por cuadro y dice qué cuadros salieron dañados (distintos al anterior y al siguiente).
# Uso: python3 herramientas/revisar_cuadros.py video.mp4   -> imprime los números de cuadro sospechosos.
# Después: mirar esos cuadros y congelarlos con ffmpeg freezeframes (ver plantillas/video-donde-ponerse-perfume/README.md).
import numpy as np, subprocess, sys
w,h=135,240
raw=subprocess.run(['ffmpeg','-loglevel','error','-i',sys.argv[1],'-vf',f'scale={w}:{h},format=gray','-f','rawvideo','-'],capture_output=True).stdout
F=np.frombuffer(raw,np.uint8).reshape(-1,h,w).astype(np.int16)
d=lambda a,b: np.abs(F[a]-F[b]).mean()
bad=[]
for n in range(1,len(F)-1):
    dp,dn,pn=d(n,n-1),d(n,n+1),d(n-1,n+1)
    if dp>6 and dn>6 and pn<0.5*min(dp,dn): bad.append(n)
# pares seguidos dañados
for n in range(1,len(F)-2):
    if n in bad or n+1 in bad: continue
    if d(n,n-1)>6 and d(n+1,n+2)>6 and d(n-1,n+2)<0.5*min(d(n,n-1),d(n+1,n+2)) : bad+= [n,n+1]
print(' '.join(map(str,sorted(set(bad)))))
