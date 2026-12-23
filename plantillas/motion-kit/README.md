# Motion kit (23-dic-2026)
Piezas de animación reutilizables sacadas del video de @itskeo5, más una muestra propia ("¿A qué hueles?", 20,4 s, 60 cuadros por segundo). Vista: `vista-previa.jpg`.

| Archivo | Qué es |
|---|---|
| `kit.js` | Las 9 técnicas listas para usar en cualquier video (rebote, máscara, iris, ruta, cámara, caja, letras, gota, 3D a pantalla) |
| `muestra.html` | La muestra. Los tiempos están en `T`; `window.seek(t)` dibuja el segundo t |
| `render.js` | Saca fotos sueltas o el video completo (unos 3 min con 4 navegadores) |
| `sonidos.py` | Sonidos por código; copiar los tiempos de `T` |
| `frascos/` | Fotos reales recortadas (de fimgs.net) de 9 perfumes del catálogo |

```bash
W=/tmp/mk; mkdir -p $W && (cd $W && npm init -y && npm i three @fontsource/poppins @fontsource/playfair-display)
export KIT_WORK=$W
node plantillas/motion-kit/render.js --fotos 1.2,5,10.6,14 $W/fotos     # mirar primero
node plantillas/motion-kit/render.js $W/v.mp4 && python3 plantillas/motion-kit/sonidos.py $W/s.wav
ffmpeg -i $W/v.mp4 -i $W/s.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -af loudnorm=I=-16:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest final.mp4
```
- Si se corrige solo un pedazo: borrar esas partes en `v.mp4_partes/` (cada una dura 1,7 s) y volver a correr; las demás se reutilizan.
- Video nuevo = copiar `muestra.html`, cambiar historia, paleta y objeto hilo. **No repetir la gota, el barrio y la caja tal cual.** `PAGINA=`, `DUR=` y `RAPIDO=` (momentos con desenfoque) se pasan por variable.
- Recortar frascos: `convert foto -fuzz 5% -fill none -draw 'matte 0,0 floodfill'`; con vidrio claro usar 0.8% o se come el borde.

## Con voz (v3 humana, 23-dic)
La voz se graba en **4 frases largas de corrido** (`voz.py`), con texto como habla la gente y pocas etiquetas de emoción. La v2, grabada en 7 pedacitos con `afftdn` y similitud alta, a Moisés no le sonó humana.
Los tiempos de la animación **salen de la voz**: `armar-tiempos.py` lee en qué segundo dice cada palabra clave y escribe `tiempos-voz.json` y los segundos de cada frase.
```bash
W=/tmp/mk; cd $W
python3 plantillas/motion-kit/voz.py                                   # graba y transcribe en ./h
python3 plantillas/motion-kit/armar-tiempos.py h 1 t.json p.json       # tiempos desde la voz
python3 plantillas/motion-kit/voz-pista.py h 1 p.json pista.wav        # pone cada frase en su segundo
python3 plantillas/motion-kit/sonidos.py s.wav t.json
E=$(python3 -c "import json;print(json.load(open('t.json'))['end'])")
ffmpeg -i pista.wav -i s.wav -filter_complex "[0:a]apad=whole_dur=$E,asplit=2[v1][v2];[1:a]volume=.5[s];[s][v2]sidechaincompress=threshold=0.02:ratio=6:attack=5:release=250[d];[v1][d]amix=inputs=2:normalize=0,loudnorm=I=-15:TP=-1.5[o]" -map "[o]" -t $E mezcla.wav
TIEMPOS=$W/t.json node plantillas/motion-kit/render.js v.mp4   # y unir con mezcla.wav
```
Para la voz de Creed, cambiar `V` en `voz.py` por `W1hAcdh0RNsPYUA7fkJh` (El Faraón).
