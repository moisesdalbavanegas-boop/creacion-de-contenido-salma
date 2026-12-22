# Sonidos sutiles del Kit Nochebuena animado (sin música ni voz). Uso: python3 sonidos.py salida.wav
import numpy as np, wave, sys
sr=44100; dur=16; N=sr*dur; out=np.zeros(N); rng=np.random.default_rng(3)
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
add(whoosh(.8),0.0,.4); add(golpe(),0.75,.35); add(pop(),0.9,.25)          # etiqueta y Salmita
add(whoosh(.5),3.2,.3); add(pop(),3.6,.25)
for i in range(10): add(tick(1800+i*120),3.55+i*0.09,.2)                     # precio contando
add(golpe(),4.6,.4); add(ding(1318),4.65,.28)                                # +30 ml
add(whoosh(.5),6.4,.3)
for i in range(5): add(pop(1100+i*60,600),7.05+i*0.35,.22)                   # aromas
add(whoosh(.5),9.6,.3); add(golpe(),10.45,.3); add(shimmer(6,2600,.9),10.8,.2); add(pop(),10.9,.2)  # caja y lazo
add(whoosh(.5),12.6,.3); add(pop(700,350),13.0,.25); add(ding(1568),14.4,.22)
y=out/ max(1e-9,np.abs(out).max())*0.8
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
