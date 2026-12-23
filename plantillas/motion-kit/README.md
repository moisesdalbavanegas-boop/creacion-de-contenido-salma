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
