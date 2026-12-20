# Diseño de sonido sutil para el video del 540 (sin música). Cada cosa que entra suena.
import numpy as np, wave
sr=44100; dur=53.5; N=int(sr*dur); out=np.zeros(N); rng=np.random.default_rng(3)
T=lambda d: np.arange(int(d*sr))/sr
def add(x,at,g=1.0):
    a=int(at*sr); m=min(len(x),N-a)
    if m>0: out[a:a+m]+=g*x[:m]
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def pop(f0=900,f1=380):  t=T(.09); f=f1+(f0-f1)*np.exp(-t*60); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*45)
def tick(f=2400): t=T(.02); return np.sin(2*np.pi*f*t)*np.exp(-t*300)
def whoosh(d=.5): t=T(d); x=lp(rng.standard_normal(len(t)),40); return x*np.sin(np.pi*t/d)**3
def impacto(): t=T(1.0); return np.sin(2*np.pi*(42+70*np.exp(-t*10))*t)*np.exp(-t*4)+0.3*lp(rng.standard_normal(len(t)),6)*np.exp(-t*25)
def clink(b=2600): t=T(1.2); return sum(np.sin(2*np.pi*b*r*t)*np.exp(-t*d) for r,d in [(1,5),(1.42,7),(1.97,9),(2.63,12)])/3
def brillo(n=7,base=2200): x=np.zeros(int(1.2*sr))
def shimmer(n=7,base=2300,d=.9):
    x=np.zeros(int((d+1)*sr))
    for i in range(n):
        f=base*2**(rng.integers(0,12)/12); t=T(.5); a=int(i*d/n*sr); x[a:a+len(t)]+=np.sin(2*np.pi*f*t)*np.exp(-t*9)*0.5
    return x
def golpe(): t=T(.45); return (np.sin(2*np.pi*80*t)+0.5*lp(rng.standard_normal(len(t)),4))*np.exp(-t*14)
def chisporroteo(d): x=np.zeros(int(d*sr)); 
def crepita(d):
    x=np.zeros(int(d*sr))
    for k in rng.integers(0,len(x)-200,int(d*28)): x[k:k+120]+=rng.standard_normal(120)*np.exp(-np.arange(120)/25)*rng.uniform(.2,1)
    return x
def sube(a,b,d): t=T(d); f=a*(b/a)**(t/d); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/d)
def kaching(): return 0.6*clink(3200)+0.5*np.concatenate([np.zeros(int(.09*sr)),clink(4200)])[:int(1.2*sr)]
def notif(): t=T(.6); return (np.sin(2*np.pi*1318*t)*np.exp(-t*8)+np.concatenate([np.zeros(int(.11*sr)),np.sin(2*np.pi*1760*t)*np.exp(-t*8)])[:len(t)])
# --- línea de tiempo (segundos de la voz de Alejandro) ---
add(whoosh(.4),0.0,.25); add(impacto(),0.42,.9); add(clink(2900),0.45,.35); add(shimmer(6),1.0,.25)
for at in [3.45,6.75,11.15,14.35,19.35,24.85,29.65,35.35,39.45,42.05,46.45]: add(whoosh(.55),at,.32)
add(crepita(3.0),3.7,.10); add(crepita(5.3),19.6,.12)
add(golpe(),7.35,.8)
for i,at in enumerate([7.1,7.35,7.6]): add(clink(2500+i*300),at,.22)
for k in range(40): add(tick(2600),11.7+1.3*(k/40)**0.6,.25)
for at in [11.8,12.0,12.2,12.4]: add(pop(),at,.35)
add(shimmer(8,2600),13.0,.25)
for at in [13.2,14.6,29.85,39.75,42.25]: add(whoosh(.3),at,.2)   # cintas que barren
for k in range(26): add(tick(3600+rng.integers(0,1500)),17.1+k*0.05,.12)  # polvo de oro
add(shimmer(9,2400,1.0),18.45,.4); add(pop(1100,500),18.5,.3)
add(sube(220,880,1.9),19.8,.10); add(crepita(1.2)*1.5,22.6,.12)
for k in range(12): add(tick(1800+k*60),25.2+k*0.1,.18)
for k in range(14): add(pop(700,300),28.0+k*0.055,.10)
add(golpe(),28.15,.9)
for at in [30.38,31.4,32.06,33.3]: add(pop(),at,.38)
for i in range(5): add(pop(600+i*90,300+i*40),32.6+0.15+i*0.12,.22)
add(shimmer(7,2800),34.55,.28)
for i,at in enumerate([35.8,36.15,36.5]): add(pop(800,350),at,.35)
for k in range(10): add(pop(1300,900),36.2+k*0.3+rng.uniform(0,.15),.10)
add(kaching(),40.4,.45); add(impacto()*0.5,40.4,.35)
add(pop(),42.25,.35); add(whoosh(.5),43.55,.4); add(notif(),43.95,.3)
add(shimmer(8,2200,1.0),46.7,.3)
for at in [47.0,47.4,47.7,48.0,49.0]: add(tick(2200),at,.25)
add(impacto(),51.4,.8); add(clink(2900),51.45,.35); add(shimmer(8,2500),51.6,.25)
out=out/np.max(np.abs(out))*0.7
st=np.stack([out,np.roll(out,int(0.008*sr))*0.95],1)
w=wave.open('out/efectos.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(st,-1,1)*32767).astype(np.int16).tobytes()); w.close(); print('ok')
