# Sonidos sutiles del Kit Nochebuena animado (sin música ni voz). Uso: python3 sonidos.py salida.wav
import numpy as np, wave, sys
sr=44100; dur=30; N=sr*dur; out=np.zeros(N); rng=np.random.default_rng(3)
T=lambda d: np.arange(int(d*sr))/sr
def add(x,at,g=1.0):
    a=int(at*sr); m=min(len(x),N-a)
    if m>0: out[a:a+m]+=g*x[:m]
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def pop(f0=900,f1=380): t=T(.09); f=f1+(f0-f1)*np.exp(-t*60); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*45)
def tick(f=2400): t=T(.02); return np.sin(2*np.pi*f*t)*np.exp(-t*300)
def whoosh(d=.5): t=T(d); x=lp(rng.standard_normal(len(t)),40); return x*np.sin(np.pi*t/d)**3
def ding(f=1568): t=T(.8); return (np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*2*f*t))*np.exp(-t*6)
def golpe(): t=T(.3); return (np.sin(2*np.pi*90*t)+0.4*lp(rng.standard_normal(len(t)),4))*np.exp(-t*16)
def shimmer(n=7,base=2300,d=.9):
    x=np.zeros(int((d+1)*sr))
    for i in range(n):
        f=base*2**(rng.integers(0,12)/12); t=T(.5); a=int(i*d/n*sr); x[a:a+len(t)]+=np.sin(2*np.pi*f*t)*np.exp(-t*9)*0.5
    return x
import json
SC=json.loads(sys.argv[2]) if len(sys.argv)>2 else [[0,3.2],[3.2,6.4],[6.4,9.6],[9.6,12.6],[12.6,16]]
a2,a3,a4,a5=SC[1][0],SC[2][0],SC[3][0],SC[4][0]; d2=SC[1][1]-a2; d5=SC[4][1]-a5
g=0.45  # bajitos pa' que la voz quede limpia
add(whoosh(.8),0.0,.4*g*2); add(golpe(),0.75,.3*g*2)
add(whoosh(.5),a2,.3*g*2)
for i in range(10): add(tick(1800+i*120),a2+0.5+i*0.15,.2*g*2)
add(golpe(),a2+d2*0.62,.35*g*2); add(ding(1318),a2+d2*0.62+.05,.2*g*2)
add(whoosh(.5),a3,.3*g*2)
for i in range(5): add(pop(1100+i*60,600),a3+0.5+i*0.4,.2*g*2)
add(whoosh(.5),a4,.3*g*2); add(golpe(),a4+0.7,.25*g*2); add(shimmer(6,2600,.9),a4+1.0,.15*g*2)
add(whoosh(.5),a5,.3*g*2); add(ding(1568),a5+d5*0.55,.2*g*2)
y=out/ max(1e-9,np.abs(out).max())*0.8
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
