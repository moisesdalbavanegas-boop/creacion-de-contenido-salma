# Sonidos sutiles del video "dónde ponerse el perfume" (sin música). Cada cosa que entra suena.
import numpy as np, wave, sys
sr=44100; dur=71.0; N=int(sr*dur); out=np.zeros(N); rng=np.random.default_rng(7)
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

add(whoosh(.5),0.0,.3); add(shimmer(6,2400,1.2),0.6,.18); add(pop(),2.35,.3)
add(whoosh(.6),3.7,.35); add(pop(700,350),4.5,.25); add(ding(1318),5.9,.3)
add(whoosh(.5),7.1,.3); add(pop(),7.3,.25)
for i in range(8): add(pop(1100+i*40,600),8.3+i*0.05,.12)
add(tick(3000),8.45,.25); add(tick(3000),8.95,.25)
add(tictac(1.4,12),10.6,.3); add(whoosh(.7),11.0,.25); add(shimmer(7,2600,1.0),12.5,.2); add(ding(1568),13.5,.25)
add(whoosh(.5),14.4,.3); add(tick(2600),14.9,.25); add(whoosh(.6),16.5,.25)
add(golpe(),18.2,.45); add(pop(600,300),17.95,.25); add(pop(600,300),18.7,.25); add(tictac(1.2,8),20.1,.2)
add(whoosh(.8),21.2,.35); add(shimmer(8,2000,1.2),23.0,.2)
add(error(),24.9,.3); add(whoosh(.9),27.3,.35)
add(pop(500,250),29.4,.3); add(whoosh(.8),29.5,.2); add(shimmer(6,2600,1.0),30.6,.2)
add(whoosh(.6),31.8,.3); add(shimmer(9,2000,1.4),32.2,.18)
for at in [33.55,34.4,35.15,36.45]: add(pop(1300,700),at,.25); add(tick(3200),at+0.05,.2)
add(whoosh(.6),37.6,.3)
for i in range(6): add(golpe(),38.0+i*0.55,.12)
for i in range(9): add(pop(1200,800),39.7+i*0.18,.1)
add(whoosh(.6),41.8,.3); add(shimmer(6,2600,.9),42.2,.25); add(whoosh(.4),43.4,.25); add(whoosh(.4),44.3,.25); add(shimmer(10,2800,1.4),44.5,.2)
add(whoosh(.5),46.5,.3); add(frote(1.1),47.3,.2); add(error(),48.1,.35); add(pss(.6),49.3,.2)
add(whoosh(.6),50.5,.3); add(pop(),53.5,.2); add(whoosh(.5),54.8,.3); add(notif(),55.85,.25)
add(whoosh(.4),56.8,.35); add(golpe(),57.0,.6)
for k in range(6): add(pss(.28),58.0+k*0.36,.5); add(pop(900+k*90,500),58.02+k*0.36,.2)
add(shimmer(8,2600,1.0),60.6,.25)
add(whoosh(.5),61.9,.3); add(pop(1500,900),62.15,.3); add(whoosh(.7),63.4,.35)
add(whoosh(.6),64.5,.35); add(shimmer(8,2200,1.0),64.8,.25)
for at in [66.0,66.3,67.6]: add(tick(2200),at,.25)
add(pop(),68.3,.3); add(ding(1568),69.0,.25)
out=out/np.max(np.abs(out))*0.7
st=np.stack([out,np.roll(out,int(0.008*sr))*0.95],1)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(st,-1,1)*32767).astype(np.int16).tobytes()); w.close(); print('ok')
