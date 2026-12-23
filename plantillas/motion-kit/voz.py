# Voz de "¿A qué hueles?" (v3 humana): 4 frases largas, no pedacitos. Clave la pone el proxy. Uso: python3 voz.py (graba en ./h/). Luego: armar-tiempos.py h 1 t.json p.json y voz-pista.py h 1 p.json pista.wav
import json,subprocess as sp,urllib.request,os,sys
from concurrent.futures import ThreadPoolExecutor
V="0dc6BXbwClTmVawBcrHw"; D=os.path.dirname(os.path.abspath(__file__))+"/h/"
TX={"A":"[curious] ¿A qué hueles tú? ¿Dulce? ¿Fresco? [smiling] ¿O elegante?",
"B":"[warmly] Sea cual sea tu aroma, ven a buscarlo... aquí, en la Galería Popular de Valledupar.",
"C":"[excited] Perfumes inspirados en los que te gustan... desde seis mil pesos.",
"D":"[softly] Y sal oliendo a maravilla... [cheerful] Salma, ¡te esperamos!"}
VAR={"1":dict(stability=.3,similarity_boost=.6,use_speaker_boost=False),"2":dict(stability=.5,similarity_boost=.6,use_speaker_boost=False),"3":dict(stability=.0,similarity_boost=.6,use_speaker_boost=False)}
def go(k):
    t,v=k; n=f"{D}{t}{v}"
    if not os.path.exists(n+".mp3"):
        r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}?output_format=mp3_44100_128",data=json.dumps({"text":TX[t],"model_id":"eleven_v3","voice_settings":VAR[v]}).encode(),headers={"xi-api-key":"x","Content-Type":"application/json"})
        try: open(n+".mp3","wb").write(urllib.request.urlopen(r,timeout=120).read())
        except urllib.error.HTTPError as e: print(k,e.code,e.read()[:200]); return
    sp.run(["ffmpeg","-v","error","-y","-i",n+".mp3","-af","highpass=70,silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse","-ar","48000","-ac","1",n+".wav"])
    j=json.loads(sp.run(["curl","-s","https://api.elevenlabs.io/v1/speech-to-text","-H","xi-api-key: x","--form-string","model_id=scribe_v1","--form-string","language_code=spa","-F",f"file=@{n}.wav"],capture_output=True,text=True).stdout)
    json.dump(j,open(n+".json","w"))
    print(k,round(float(sp.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",n+".wav"],capture_output=True,text=True).stdout),2),j.get("text"),flush=True)
ks=[(t,v) for v in VAR for t in TX]
with ThreadPoolExecutor(2) as e: list(e.map(go,ks))
