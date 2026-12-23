# Sonidos sutiles del video Aventus (sin música). Uso: python3 sonidos.py ev.json salida.wav
import numpy as np, wave, sys, json
ev=json.load(open(sys.argv[1])); sr=44100; dur=ev['dur']+0.5; N=int(sr*dur); out=np.zeros(N); rng=np.random.default_rng(5)
T=lambda d: np.arange(int(d*sr))/sr
def add(x,at,g=1.0):
    a=int(max(at,0)*sr); m=min(len(x),N-a)
    if m>0: out[a:a+m]+=g*x[:m]
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def pop(f0=900,f1=380): t=T(.09); f=f1+(f0-f1)*np.exp(-t*60); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*45)
def whoosh(d=.35): t=T(d); x=lp(rng.standard_normal(len(t)),30); return x*np.sin(np.pi*t/d)**3
def ding(f=1568): t=T(.8); return (np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*2*f*t))*np.exp(-t*6)
def golpe(): t=T(.35); return (np.sin(2*np.pi*80*t)+0.4*lp(rng.standard_normal(len(t)),4))*np.exp(-t*14)
def tick(f=2400): t=T(.02); return np.sin(2*np.pi*f*t)*np.exp(-t*300)
g=0.9
for c in ev['caps']: add(whoosh(.3),c-0.05,.22*g)          # cada frase: un "fiu" suave del barrido
for i,m in enumerate(ev['med']): add(pop(1000+i*50,500),m-0.1,.3*g)  # cada nota: pop
for s in ev['sc'][1:]: add(whoosh(.5),s-0.1,.25*g)
add(golpe(),ev['av'],.5*g); add(ding(1318),ev['av']+.05,.25*g)   # se revela el frasco
add(golpe(),ev['num'],.35*g)                                   # estampa del número
add(ding(1568),ev['dicen'],.25*g)                               # medalla
for i in range(3): add(tick(1800+i*200),ev['jug']-1.6+i*0.6,.4*g)  # ruleta se detiene
for i in range(12): add(tick(2500-i*40),ev['jug']-2.4+i*0.15,.15*g)
add(ding(1760),ev['ins'],.25*g); add(golpe(),ev['fort'],.2*g)
y=out/max(1e-9,np.abs(out).max())*0.8
w=wave.open(sys.argv[2],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
