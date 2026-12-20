# Sonidos sutiles del video "dónde ponerse el perfume" (sin música). Cada cosa que entra suena.
import numpy as np, wave, sys
sr=44100; dur=48.5; N=int(sr*dur); out=np.zeros(N); rng=np.random.default_rng(7)
T=lambda d: np.arange(int(d*sr))/sr
def add(x,at,g=1.0):
    a=int(at*sr); m=min(len(x),N-a)
    if m>0: out[a:a+m]+=g*x[:m]
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def pop(f0=900,f1=380): t=T(.09); f=f1+(f0-f1)*np.exp(-t*60); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*45)
def tick(f=2400): t=T(.02); return np.sin(2*np.pi*f*t)*np.exp(-t*300)
def whoosh(d=.5): t=T(d); x=lp(rng.standard_normal(len(t)),40); return x*np.sin(np.pi*t/d)**3
def pss(d=.35): t=T(d); x=rng.standard_normal(len(t)); x=x-lp(x,6); return x*np.exp(-t*7)*np.minimum(1,t*80)
def shimmer(n=7,base=2300,d=.9):
    x=np.zeros(int((d+1)*sr))
    for i in range(n):
        f=base*2**(rng.integers(0,12)/12); t=T(.5); a=int(i*d/n*sr); x[a:a+len(t)]+=np.sin(2*np.pi*f*t)*np.exp(-t*9)*0.5
    return x
def ding(f=1568): t=T(.8); return (np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*2*f*t))*np.exp(-t*6)
def golpe(): t=T(.45); return (np.sin(2*np.pi*80*t)+0.5*lp(rng.standard_normal(len(t)),4))*np.exp(-t*14)
def frote(d): t=T(d); x=lp(rng.standard_normal(len(t)),12); return x*(0.6+0.4*np.sin(2*np.pi*4.1*t))
def error(): t=T(.35); return np.sign(np.sin(2*np.pi*180*t))*0.3*np.exp(-t*8)
def tictac(d,ritmo):
    x=np.zeros(int(d*sr)); k=0.0
    while k<d: a=int(k*sr); y=tick(2800 if int(k*ritmo)%2 else 2000); x[a:a+len(y)]+=y[:len(x)-a] if a<len(x) else 0; k+=1/ritmo
    return x
def notif(): t=T(.6); return (np.sin(2*np.pi*1318*t)*np.exp(-t*8)+np.concatenate([np.zeros(int(.11*sr)),np.sin(2*np.pi*1760*t)*np.exp(-t*8)])[:len(t)])
# gancho: Salmita atomiza, reloj corre rapidísimo
add(whoosh(.4),0.0,.25); add(pss(.6),0.15,.5); add(tictac(1.5,14),0.6,.35); add(pop(),1.35,.3)
add(whoosh(.6),2.0,.35)                       # entra el maniquí 3D
add(golpe(),4.5,.6); add(golpe(),5.26,.6)      # ¿DÓNDE? ¿CUÁNTO?
for at in [6.7,15.36,21.54,26.18]: add(ding(1175),at,.35); add(whoosh(.35),at-0.15,.2)   # números
for at in [8.72,8.85,9.46,9.55,10.58,10.66,11.94,12.05]: add(pop(1300,700),at,.25)        # puntos que prenden
for at in [8.72,9.46,10.58,11.94]: add(tick(3200),at+0.05,.25)                              # etiquetas
add(shimmer(9,2000,1.6),12.7,.22)              # calor
add(whoosh(.7),16.2,.3); add(shimmer(6,2600),17.8,.3)   # cámara al antebrazo
add(whoosh(.5),19.0,.35); add(shimmer(10,2800,1.4),19.4,.22)  # saluda y deja estela
add(frote(1.5),22.2,.18); add(error(),22.75,.35)        # frotar = no
add(pss(.5),23.95,.5); add(shimmer(5,3000,.8),24.8,.15)
add(ding(1760),25.45,.3)                       # ✓ solito
add(pop(500,250),26.9,.35); add(whoosh(.3),26.9,.2)     # abre la crema
add(whoosh(.5),28.4,.3)
for i in range(6): add(pop(1000,600),28.9+i*0.12,.15)   # gotitas
add(shimmer(6,2400),29.7,.2)
add(whoosh(.4),31.25,.35); add(golpe(),31.4,.7)          # LO MÁS IMPORTANTE
add(pss(.3),34.2,.45); add(error(),34.84,.3)              # ×1 no te dura
for k in range(6): add(pss(.28),35.6+k*0.36,.5); add(pop(900+k*90,500),35.62+k*0.36,.2)
add(shimmer(8,2600,1.0),37.3,.25)
add(whoosh(.5),38.05,.3); add(pop(1500,900),39.36,.35); add(notif(),40.4,.25)   # gotica / mándaselo
add(whoosh(.6),41.55,.35); add(shimmer(8,2200,1.0),41.9,.25)
for at in [43.0,43.3,44.6]: add(tick(2200),at,.25)
add(pop(),44.7,.3)
add(tictac(1.8,8),46.4,.25); add(ding(1568),48.0,.25)
out=out/np.max(np.abs(out))*0.7
st=np.stack([out,np.roll(out,int(0.008*sr))*0.95],1)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(st,-1,1)*32767).astype(np.int16).tobytes()); w.close(); print('ok')
