# Plantilla: video 3D "¿Dónde ponerse el perfume pa' que dure?"

Primer video con **motor 3D (Three.js dentro de Remotion)**. Maniquí dorado hecho con piezas (esferas y cápsulas), puntos que se prenden, cámara que viaja, y capas 2D encima (subtítulos con píldora dorada, etiquetas que siguen al maniquí, Salmita, contador ×1…×6). 48,5 s, voz Alejandro, sin música, efectos sutiles.

## Cómo rehacerlo
1. Proyecto Remotion 4 (como el del 540) + `npm i @remotion/three@<misma versión de remotion> three @react-three/fiber @types/three`.
2. Copiar `src/`, poner en `public/`: `voz.mp3`, `logo.png` y las fuentes woff2 (Poppins 400/600/800, Playfair 900 y 700 itálica).
3. Voz: generar en la página de ElevenLabs (voz Alejandro, etiqueta `[enérgico]`), traer el mp3 con `GET /v1/history` y `/v1/history/<id>/audio`, sacar tiempos con speech-to-text (`scribe_v1`) → `src/words.json`.
4. Render: `npx remotion render src/index.ts Donde out/mudo.mp4 --muted --gl=swangle --browser-executable=/usr/bin/google-chrome --concurrency=4`
5. Revisar cuadros dañados: `python3 herramientas/revisar_cuadros.py out/mudo.mp4`. Mirar los que salgan (los del cierre y cortes de escena suelen ser normales) y congelar los dañados:
   `ffmpeg -i mudo.mp4 -filter_complex "[0:v]split[a][b];[a][b]freezeframes=first=N:last=N:replace=N-1[v]" -map "[v]" ...` (encadenar uno por cuadro).
6. Sonidos: `python3 efectos.py out/efectos.wav`. Mezcla: voz + efectos a 0,55, `loudnorm=I=-14`, crf 26 (queda en ~4,8 MB).

## Lo que aprendimos haciéndolo
- `--gl=angle` daña muchos cuadros (salen los subtítulos repetidos en mosaico). `--gl=swangle` daña muchos menos y es más rápido. Siempre pasar el revisor de cuadros.
- Volver a renderizar un cuadro solo sale con otro tono (más lavado): mejor congelar el cuadro anterior.
- Las llaves de cámara arrancan a moverse hacia la siguiente en cuanto empiezan: para que la cámara se quede quieta, repetir la misma llave justo antes del siguiente movimiento.
- Etiquetas 2D sobre el 3D: se calcula la posición con el mismo esqueleto en memoria (`rig()` + `proyectar()`), y se limitan a los bordes de la pantalla.
- Un ayudante revisor (subagente) con la hoja de cuadros encontró 12 detalles (letras pequeñas, cosas cortadas en el borde, escenas vacías) que se corrigieron antes de mostrarlo.
