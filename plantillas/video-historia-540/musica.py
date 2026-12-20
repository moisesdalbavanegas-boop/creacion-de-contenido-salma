import numpy as np, wave, sys
sr=44100; dur=53.0; N=int(sr*dur); t=np.arange(N)/sr; mus=np.zeros(N); sfx=np.zeros(N)
note=lambda m:440*2**((m-69)/12)
rng=np.random.default_rng(7)
# Pad elegante: Am F C G (cuerdas suaves con vibrato)
chords=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]]
L=4.8
for i in range(int(dur/L)+1):
    ch=chords[i%4]; a=int(i*L*sr); b=min(N,int((i+1)*L*sr+0.6*sr))
    if a>=N: break
    tt=np.arange(b-a)/sr; env=np.minimum(1,tt/1.2)*np.minimum(1,np.maximum(0,(L+0.6-tt))/1.0)
    for n in ch:
        f=note(n); vib=1+0.003*np.sin(2*np.pi*5*tt)
        mus[a:b]+=0.035*env*(np.sin(2*np.pi*f*vib*tt)+0.5*np.sin(2*np.pi*2*f*tt)+0.25*np.sin(2*np.pi*3*f*tt))
    mus[a:b]+=0.07*env*np.sin(2*np.pi*note(ch[0]-12)*tt)
# Pulso suave (kick) y arpegio de campanita, 100 bpm, entra a los 3.6 s
bpm=100; beat=60/bpm
s=3.6
while s<dur-1.5:
    a=int(s*sr); m=int(0.35*sr); tt=np.arange(m)/sr
    mus[a:a+m]+=0.22*np.sin(2*np.pi*(55+90*np.exp(-tt*30))*tt)*np.exp(-tt*9)
    s+=beat
k=0; s=3.6
while s<dur-1.5:
    ch=chords[int(s/L)%4]; n=ch[k%4]+12
    a=int(s*sr); m=min(N-a,int(sr*1.0)); tt=np.arange(m)/sr; f=note(n)
    mus[a:a+m]+=0.03*(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.76*tt))*np.exp(-tt*5)
    k+=1; s+=beat/2
# Efectos: impactos, whooshes, brillos
def add(x,at,g):
    a=int(at*sr); m=min(len(x),N-a); sfx[a:a+m]+=g*x[:m]
def boom(): tt=np.arange(int(1.2*sr))/sr; return np.sin(2*np.pi*(45+60*np.exp(-tt*8))*tt)*np.exp(-tt*3)
def whoosh(d=0.6):
    m=int(d*sr); x=rng.standard_normal(m); tt=np.arange(m)/sr; env=np.sin(np.pi*tt/d)**2
    x=np.convolve(x,np.ones(30)/30,'same'); return x*env
def ding(f=1760): tt=np.arange(int(1.5*sr))/sr; return (np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*f*1.5*tt)+0.3*np.sin(2*np.pi*f*2.01*tt))*np.exp(-tt*3)
def sparkle(): x=np.zeros(int(1.2*sr)); 
def thud(): tt=np.arange(int(0.5*sr))/sr; return (np.sin(2*np.pi*70*tt)+0.4*rng.standard_normal(len(tt))*np.exp(-tt*40))*np.exp(-tt*10)
add(boom(),0.25,0.9)
for at in [3.45,6.45,10.95,14.15,19.25,24.55,29.25,34.75,38.75,41.95,46.35]: add(whoosh(),at,0.35)
add(thud(),7.05,0.8); add(thud(),27.95,0.9)
add(ding(1568),18.4,0.35); add(ding(2093),18.55,0.25)
for j,f in enumerate([1319,1568,1976,2637]): add(ding(f),11.6+j*0.12,0.12)
for j in range(6): add(ding(2637+j*200),35.0+j*0.4,0.06)
add(boom(),40.4,0.5); add(whoosh(0.5),43.6,0.5)
for j,f in enumerate([1047,1319,1568,2093]): add(ding(f),50.8+j*0.08,0.15)
fade=np.minimum(1,(dur-t)/1.5); mus*=fade/np.max(np.abs(mus))*0.55
sfx=sfx/np.max(np.abs(sfx))*0.6
for name,x in [('musica',mus+sfx)]:
    x=np.clip(x,-1,1); st=np.stack([x,np.roll(x,int(0.011*sr))*0.95],1)
    w=wave.open(f'out/{name}.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((st*32767).astype(np.int16).tobytes()); w.close()
print('ok')
