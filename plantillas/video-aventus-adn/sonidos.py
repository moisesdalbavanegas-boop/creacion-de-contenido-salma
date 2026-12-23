# Sonidos sutiles del video Aventus ADN (sin música). Uso: python3 sonidos.py ev.json salida.wav
import numpy as np, wave, sys, json
ev=json.load(open(sys.argv[1])); sr=44100; N=int(sr*(ev['dur']+0.5)); out=np.zeros(N); rng=np.random.default_rng(9)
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
def beep(f=1900,d=.08): t=T(d); return np.sin(2*np.pi*f*t)*np.exp(-t*25)
def sweep(d,f0=250,f1=1900): t=T(d); f=f0+(f1-f0)*(t/d)**2; return np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/d)**0.5*0.5
def shimmer(n=7,base=2300,d=.9):
    x=np.zeros(int((d+1)*sr))
    for i in range(n):
        f=base*2**(rng.integers(0,12)/12); t=T(.5); a=int(i*d/n*sr); x[a:a+len(t)]+=np.sin(2*np.pi*f*t)*np.exp(-t*9)*0.5
    return x
def clunk(): t=T(.25); return (np.sin(2*np.pi*140*t)*np.exp(-t*22)+0.6*lp(rng.standard_normal(len(t)),3)*np.exp(-t*60))
g=0.9
for c in ev['caps']: add(whoosh(.3),c-0.05,.2*g)
add(sweep(1.5),0.9,.25*g); add(golpe(),ev['rev'],.6*g); add(shimmer(8,2400,1.0),ev['rev']+.05,.2*g); add(ding(1318),ev['rev']+.1,.25*g)
for i in range(12): add(tick(1700+i*90),ev['salio']+i*0.075,.25*g)
add(golpe(),ev['salio']+0.9,.3*g)
add(pop(1100,600),ev['oliv'],.3*g); add(whoosh(.5),ev['nap'],.3*g); add(golpe(),ev['nap']+.55,.3*g)
add(whoosh(.5),ev['sc'][2],.3*g)
for i,l in enumerate(ev['lay']): add(pop(700+i*110,300),l,.35*g); add(beep(1200+i*150,.05),l+.03,.12*g)
add(whoosh(.5),ev['sc'][3],.3*g); add(clunk(),ev['ahora']+.1,.6*g)
add(tick(3000),ev['cada'],.5*g); add(clunk(),ev['cada']+.05,.5*g); add(ding(1760),ev['cada']+.12,.25*g)
add(golpe(),ev['cada']+.7,.4*g)
add(pop(1000,500),ev['unos'],.35*g); add(pop(800,400),ev['otros'],.35*g)
add(whoosh(.45),ev['cod'],.3*g); add(golpe(),ev['cod']+.3,.25*g)
for i in range(7): add(beep(1500+i*140),ev['cod']+.9+i*0.2,.22*g)
add(ding(2093),ev['cod']+2.4,.25*g)
add(whoosh(.5),ev['sc'][4],.3*g); add(pop(1000,500),ev['nos'],.35*g); add(golpe(),ev['nos']+.5,.3*g)
add(whoosh(.5),ev['sc'][5],.3*g)
for i in range(24): add(tick(2300+(i%5)*120),ev['y']+.1+i*0.045,.2*g)
add(ding(1568),ev['com']+.1,.25*g)
y=out/max(1e-9,np.abs(out).max())*0.8
w=wave.open(sys.argv[2],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
