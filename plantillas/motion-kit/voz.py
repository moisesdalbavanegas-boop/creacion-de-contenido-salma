import json,subprocess as sp,urllib.request,os,sys,time
# Voz de "¿A qué hueles?": graba cada frase con ElevenLabs (clave la pone el proxy) y saca los tiempos de cada palabra.
# Uso: python3 voz.py carpeta_salida [voz]   -- voz: tasharen (default, clonada de Moisés) o faraon (la de Creed, para los próximos videos)
VOCES={"tasharen":"0dc6BXbwClTmVawBcrHw","faraon":"W1hAcdh0RNsPYUA7fkJh"}
D=(sys.argv[1] if len(sys.argv)>1 else "voz")+"/";V=VOCES[sys.argv[2] if len(sys.argv)>2 else "tasharen"];os.makedirs(D,exist_ok=True)
L=["[curious][smiling] ¿A qué hueles tú?","[playful] ¿Dulce?... ¿Fresco?... [warm] ¿O elegante?","[excited] ¡Sea cual sea tu aroma, ven a buscarlo!","[cheerful] Aquí, en la Galería Popular de Valledupar.","[excited] Perfumes inspirados en los que te gustan, ¡desde seis mil pesos!","[warm][smiling] Y sal oliendo a maravilla.","[cheerful] Salma. ¡Te esperamos!"]
def go(i,st):
    n=f"{D}{i}_{int(st*10)}"
    if not os.path.exists(n+'.mp3'):
        r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}?output_format=mp3_44100_128",data=json.dumps({"text":L[i],"model_id":"eleven_v3","voice_settings":{"stability":st,"similarity_boost":.85}}).encode(),headers={"xi-api-key":"x","Content-Type":"application/json"})
        try: open(n+'.mp3','wb').write(urllib.request.urlopen(r,timeout=120).read())
        except urllib.error.HTTPError as e: print(i,st,e.code,e.read()[:300]); return
    sp.run(["ffmpeg","-v","error","-y","-i",n+'.mp3',"-af","highpass=80,silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse","-ar","48000","-ac","1",n+'.wav'])
    j=json.loads(sp.run(["curl","-s","https://api.elevenlabs.io/v1/speech-to-text","-H","xi-api-key: x","--form-string","model_id=scribe_v1","--form-string","language_code=spa","-F",f"file=@{n}.wav"],capture_output=True,text=True).stdout)
    json.dump(j,open(n+'.json','w')); print(i,st,[(w['text'],round(w['start'],2),round(w['end'],2)) for w in j.get('words',[]) if w['type']!='spacing'] or j,flush=True)
from concurrent.futures import ThreadPoolExecutor
[go(i,.5) for i in range(7)]  # una frase a la vez: con varias a la vez da 429; 0.5 = estabilidad
