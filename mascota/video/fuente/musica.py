import numpy as np, wave
sr=44100; dur=17.0; t=np.arange(int(sr*dur))/sr; out=np.zeros_like(t)
def note(f): return 440*2**((f-69)/12)
# acordes suaves: Cmaj7 Am7 Fmaj7 G (dos tiempos cada uno ~3.25 s)
chords=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,67]]
L=dur/4
for i,ch in enumerate(chords):
    a=int(i*L*sr); b=int((i+1)*L*sr); tt=t[a:b]-t[a]
    env=np.minimum(1,tt/0.6)*np.minimum(1,(L-tt)/0.5)
    for n in ch:
        f=note(n); out[a:b]+=0.06*env*(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt))
    f=note(ch[0]-12); out[a:b]+=0.08*env*np.sin(2*np.pi*f*tt)
# campanitas en corcheas con arpegio
bpm=96; step=60/bpm/2; k=0; s=0.0
while s<dur-0.3:
    ch=chords[min(3,int(s/L))]; n=ch[k%4]+24 if k%8<6 else ch[(k+2)%4]+12
    a=int(s*sr); m=min(len(t)-a,int(sr*1.2)); tt=np.arange(m)/sr; f=note(n)
    bell=(np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*f*2.76*tt)+0.2*np.sin(2*np.pi*f*5.4*tt))*np.exp(-tt*4)
    out[a:a+m]+=0.05*bell*(0.6 if k%2 else 1.0); k+=1; s+=step
# brillo final
a=int(11.2*sr); m=int(2.5*sr); tt=np.arange(m)/sr
for j,n in enumerate([84,88,91,96]):
    aa=a+int(j*0.08*sr); f=note(n); out[aa:aa+m]+=0.05*np.sin(2*np.pi*f*tt)*np.exp(-tt*2.5)
fade=np.minimum(1,(dur-t)/1.0); out*=fade
out=out/np.max(np.abs(out))*0.8
st=np.stack([out,np.roll(out,int(0.012*sr))*0.95],1)
w=wave.open('/root/estudio/out/musica.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((st*32767).astype(np.int16).tobytes()); w.close()
