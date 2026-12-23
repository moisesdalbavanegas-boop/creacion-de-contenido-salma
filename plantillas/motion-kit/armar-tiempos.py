# Saca los tiempos de la animación a partir de lo que dice la voz. Uso: python3 armar.py carpeta_h sufijo salida.json pista_starts.json
import json,sys
D,sx,out,pst=sys.argv[1:5]
W=lambda t:{w['text'].strip('¿?¡!,.:"').lower():(w['start'],w['end']) for w in json.load(open(f'{D}/{t}{sx}.json'))['words'] if w['type']=='word'}
A,B,C,Dd=W('A'),W('B'),W('C'),W('D'); dur=lambda t:json.load(open(f'{D}/{t}{sx}.json'))['words'][-1]['end']
a0=.5; st=[a0+A['dulce'][0]-.08,a0+A['fresco'][0]-.08,a0+A['elegante'][0]-.08]
T={'iris':round(st[0]-.25,2),'stops':[round(x,2) for x in st]}
T['fall']=round(st[2]+1.05,2); T['land']=round(T['fall']+.7,2)
b0=T['land']+1.15-B['ven'][0]; T['buscar']=round(b0+B['ven'][0]-.1,2)
T['fold']=round(max(b0+B['galería'][0]-.3, b0+B['buscarlo'][1]+.35),2); T['hop']=round(T['fold']-1.05,2); T['pin']=round(T['hop']+.5,2); T['net']=round(T['hop']+.6,2)
T['open']=round(T['fold']+2.05,2)
c0=max(T['open']+.25, b0+B['valledupar'][1]+.25)
T['gustan']=round(c0+C['inspirados'][0]-.15,2); T['precio']=round(c0+C['desde'][0]-.1,2)
T['dive']=round(max(T['precio']+2.3,c0+C['pesos'][1]+.5),2); T['dark']=round(T['dive']+.57,2); T['sal']=round(T['dark']+.13,2)
d0=T['sal']+.15-Dd['sal'][0]; T['gap']=round(max(.35,(Dd['maravilla'][0]-Dd['sal'][0])/2-.05),2)
T['fly']=round(max(d0+Dd['maravilla'][1]+.15, d0+Dd['salma'][0]-.4),2); T['end']=round(d0+Dd['esperamos'][1]+1.6,2)
json.dump(T,open(out,'w')); json.dump([['A',a0],['B',round(b0,2)],['C',round(c0,2)],['D',round(d0,2)]],open(pst,'w')); print(T); print([round(a0,2),round(b0,2),round(c0,2),round(d0,2)])
