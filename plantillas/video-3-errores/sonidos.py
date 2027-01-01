# Sonidos suaves hechos por código (sin música). Uso: python3 sonidos.py salida.wav tiempos.json
import sys, json, wave, numpy as np
T=json.load(open(sys.argv[2]))
SR=48000; DUR=T['end']; L=np.zeros(int(SR*(DUR+1))); R=L.copy(); rg=np.random.default_rng(7)
def put(x,t,v=1,pan=0):
    i=int(t*SR); x=x[:len(L)-i]; L[i:i+len(x)]+=x*v*(1-max(0,pan)); R[i:i+len(x)]+=x*v*(1+min(0,pan))
def tt(d): return np.arange(int(d*SR))/SR
def band(d,f0,f1,q=.5):  # soplido: ruido filtrado que sube o baja de tono
    n=int(d*SR); x=rg.standard_normal(n); f=np.geomspace(f0,f1,n); y=np.zeros(n); lo=bd=0.
    k=2*np.sin(np.pi*np.minimum(f,7000)/SR)
    for i in range(n): lo+=k[i]*bd; hi=x[i]-lo-q*bd; bd+=k[i]*hi; y[i]=bd
    return y/np.abs(y).max()
def whoosh(d,a,b,pk=.6): u=np.linspace(0,1,int(d*SR)); e=np.where(u<pk,(u/pk)**2,((1-u)/(1-pk))**1.6); return band(d,a,b)*e
def plink(f,d=.35): t=tt(d); return np.sin(2*np.pi*(f*t+f*.5*(1-np.exp(-t*30))/30))*np.exp(-t*13)
def bell(f,d=1.2): t=tt(d); return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for m,a,k in((1,1,4),(2.01,.4,6),(3.02,.2,9)))*np.minimum(1,t*300)/1.6
def thud(f=85,d=.3): t=tt(d); return np.sin(2*np.pi*(f*t+f*.8*(1-np.exp(-t*35))/35))*np.exp(-t*14)
def tick(): t=tt(.03); return np.sin(2*np.pi*2300*t)*np.exp(-t*220)
def paper(d=.16): e=np.exp(-tt(d)*22); return band(d,2600,1300,.9)*e
v=T['v']; B=[0]+T['b']
def fizz(d=.45): u=np.linspace(0,1,int(d*SR)); return band(d,5200,3000,.9)*np.minimum(1,u*30)*(1-u)**1.4   # atomizador
put(whoosh(.7,2200,400,.9),0,.12); put(fizz(),.05,.16); [put(tick(),.35+.12*i,.06) for i in range(12)]
for i,b in enumerate(B[1:]):  # cada cambio: el aro toca y se abre la escena
    put(plink((700,880,620,820,660,900,740,980)[i]),b-.28,.28); put(whoosh(.5,350,2400),b-.05,.26); put(whoosh(.3,900,2000),b+.08,.07)
for k in range(9): put(whoosh(.2,(700,1100)[k%2],(1100,700)[k%2],.5),v[1]+.5+k*.21,.14,(-.4,.4)[k%2])          # muñecas que se frotan
for k in range(8): put(plink(1200-k*70,.15),v[1]+2.15+k*.08,.10,(k%3-1)*.5)                                      # el olor se escapa
put(fizz(),v[2]+.8,.30); [put(plink(560+60*k,.18),v[2]+1.02+k*.04,.10) for k in range(5)]; [put(tick(),v[2]+1.4+.16*k,.14) for k in range(6)]  # reloj
put(thud(100),B[3]+.45,.35); put(bell(1300,.5),B[3]+.7,.08); put(whoosh(1.2,300,1800,.8),v[3]+1.9,.14); [put(plink(400+45*k,.16),v[3]+2.1+k*.08,.13) for k in range(8)]
put(whoosh(.4,300,900),B[4]+.35,.22); put(thud(120),B[4]+.6,.25); put(thud(140,.2),v[4]+.8,.35,-.2); put(thud(155,.2),v[4]+.93,.35,.2); put(whoosh(.45,900,300),v[4]+1.35,.24); put(thud(75,.35),v[4]+1.72,.5); put(whoosh(.5,1500,300),v[4]+2.2,.12)
put(fizz(.8),v[5]+.55,.30); [put(plink(300-22*k,.25),v[5]+.88+k*.16,.26,(k%3-1)*.4) for k in range(5)]
[put(tick(),v[6]+1.75+.045*k,.16) for k in range(15)]; put(bell(1047,.8),v[6]+2.45,.12); put(fizz(),v[6]+2.55,.30)
put(bell(784,1),B[7]+.35,.14); put(bell(1047,1.1),B[7]+.5,.13); put(whoosh(.3,600,1700),v[7]+1.2,.12); put(whoosh(.3,600,1700),v[7]+2.6,.12); put(plink(988),v[7]+2.75,.25); put(plink(1319),v[7]+2.85,.2)
for k in range(3): put(whoosh(.25,600,1500),v[8]+.35+.3*k,.12); put(paper(.2),v[8]+1.1+.3*k,.16); put(plink((660,784,988)[k],.3),v[8]+1.3+.3*k,.22)
put(whoosh(.45,350,2400),T['end']-.45,.2)
x=np.stack([L,R],1)[:int(DUR*SR)]; x=np.tanh(x*1.6); x*=.85/np.abs(x).max(); x[-9600:]*=np.linspace(1,0,9600)[:,None]
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
