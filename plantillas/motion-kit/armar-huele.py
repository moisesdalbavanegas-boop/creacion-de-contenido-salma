# Tiempos del video "¿Por qué huele distinto en ti?": lee las 6 frases de la voz (h/A1..F1.json) y escribe, para cada palabra, el segundo exacto en el video.
# Uso: python3 armar-huele.py carpeta_h salida_tiempos.json salida_starts.json
import json,sys
D,out,pst=sys.argv[1:4]; GAP=.25; t=.15; W={}; S=[]
for k in "ABCDEF":
    j=json.load(open(f'{D}/{k}1.json')); ws=[x for x in j['words'] if x['type']=='word']
    W[k]=[[x['text'].strip('¿?¡!,.:"').lower(),round(t+x['start'],2)] for x in ws]
    S.append([k,round(t,2)]); t+=ws[-1]['end']+GAP
end=round(t+.9,2); json.dump({'w':W,'end':end},open(out,'w')); json.dump(S,open(pst,'w')); print(S,end)
