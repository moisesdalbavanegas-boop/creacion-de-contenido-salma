# Sonidos suaves hechos por código (sin música). Uso: python3 sonidos.py salida.wav [tiempos-voz.json]
import sys, json, wave, numpy as np
T=dict(iris=1.55,stops=[2.1,3.15,4.2],fall=5.35,land=6.05,hop=9.35,pin=9.85,net=9.95,fold=10.4,open=12.45,dive=15.05,dark=15.62,sal=15.75,fly=17.55,gap=.28,end=20.4)
if len(sys.argv)>2: T.update(json.load(open(sys.argv[2])))
P=T.get('precio',T['open']+.3)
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
put(whoosh(.7,2400,500,.9),0,.10); put(plink(620),.72,.5); put(whoosh(.4,500,1500),.55,.08)
put(whoosh(.6,300,2600),T['iris']-.25,.30)
for i,s in enumerate(T['stops']):
    put(whoosh(.45,700,1900),s-.45,.16,(-.4,.4,0)[i]); put(bell((523,587,784)[i],.9),s-.03,.17)
for k in range(9): put(tick(),T['iris']+.1+.05*k+.004*k*k,.10)
put(plink(880,.25),T['fall']-.35,.3); put(whoosh(.7,2200,350,.8),T['fall']-.05,.30); put(plink(480),T['land'],.5); put(thud(),T['land'],.35)
d=T['hop']-T['land']; u=np.linspace(0,1,int(d*SR)); put(band(d,260,420,.7)*np.sin(np.pi*u)**.8,T['land'],.10)
for u_,p in((.27,-.5),(.45,.5),(.59,.5),(.73,-.5)): put(whoosh(.4,600,1500),T['land']+d*u_-.2,.10,p)
put(whoosh(.5,500,1900),T['hop'],.16); put(thud(100),T['pin'],.55); put(plink(700),T['pin'],.3)
put(whoosh(.35,500,1500),T['net'],.16)
for i in range(4): put(paper(),T['net']+.12+i*.05,.22)
for i,o in enumerate((0,.1,.2,.5)): put(paper(.2),T['fold']+o+.1,.32); put(thud(120+i*18,.18),T['fold']+o+.26,.28)
put(paper(.2),T['fold']+.85,.25); put(thud(150,.15),T['fold']+1.0,.25); put(bell(1047,1.0),T['fold']+1.12,.15); put(bell(1319,1.0),T['fold']+1.2,.10)
put(paper(.25),T['open'],.35); put(whoosh(.5,500,2300),T['open']+.05,.2)
for i in range(7): put(plink(520*2**((0,2,4,7,9,12,14)[i]/12),.22),T['open']+.32+i*.1,.24,(i%3-1)*.4)
for i in range(12): put(tick(),P+.1+.07*i*(1-.02*i),.09)
put(bell(1047,1.3),P+.9,.2)
put(whoosh(.75,250,2800,.8),T['dive']-.05,.42); put(thud(60,.5),T['dark']+.05,.5)
for i in range(3): put(whoosh(.3,600,1700),T['sal']+i*T['gap']-.05,.13); put(thud(110+i*25,.2),T['sal']+i*T['gap']+.15,.3)
put(whoosh(.6,400,2400),T['fly']-.05,.28)
for i in range(5): put(tick(),T['fly']+.33+i*.04,.2)
for f in(523,659,784): put(bell(f,2.2),T['fly']+.5,.12)
put(plink(620),T['fly']+.95,.45); put(bell(1568,1.2),T['fly']+.97,.08)
x=np.stack([L,R],1)[:int(DUR*SR)]; x=np.tanh(x*1.6); x*=.85/np.abs(x).max(); x[-9600:]*=np.linspace(1,0,9600)[:,None]
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
