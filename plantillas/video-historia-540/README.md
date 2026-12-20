# Plantilla: video de historia de un perfume (estilo de las referencias de Moisés)

Primer video hecho con `conocimiento/formula-video-animado.md` (20-dic-2026): "¿Por qué el Baccarat Rouge se llama 540?". 53 s, 1080x1920, 30 fps.
12 escenas que se transforman (entran acercándose y salen con zoom, como una sola cámara), subtítulos palabra por palabra arriba con la palabra activa en caja roja, partículas doradas, efectos de sonido en cada cambio.

## Cómo rehacerlo con otro perfume
1. Voz: escribir el guion en la página de ElevenLabs (Angela) desde el Chrome de Moisés y darle "Generar". **No hace falta que Moisés baje nada**: el audio se trae por la API con `GET /v1/history` (las 2 versiones salen ahí) y `GET /v1/history/<id>/audio`.
2. Tiempos de cada palabra: `POST /v1/speech-to-text` (scribe_v1) → `src/words.json` ({t, s, e}).
3. `mkdir ~/estudio && cd ~/estudio && npm i remotion@4 @remotion/cli@4 react@19 react-dom@19 @fontsource/poppins @fontsource/playfair-display`; copiar `src/`, las letras .woff2 de @fontsource a `public/`, `logo.png` (Drive: logo_transparente.png) y `voz.mp3`.
4. Cambiar los tiempos de `S` (escenas) y el dibujo de cada escena en `src/B540.tsx`. `ARREGLOS` corrige palabras mal transcritas (ej. "Perfume" → "Perfum").
5. Cuadros de prueba: `npx remotion still src/index.ts B540 out/f.png --frame=300 --scale=0.25 --browser-executable=/usr/bin/google-chrome`.
6. Render: `npx remotion render src/index.ts B540 out/mudo.mp4 --browser-executable=/usr/bin/google-chrome --concurrency=4`.
7. Música y efectos: `python3 musica.py` (cambiar los segundos de los whooshes/impactos).
8. Mezcla (la música baja sola cuando habla Angela) y compresión para que pese menos de 7,5 MB:
```
ffmpeg -i out/mudo.mp4 -i voz.mp3 -i out/musica.wav -filter_complex "[1:a]aresample=44100,aformat=channel_layouts=stereo,volume=1.6,apad,asplit=2[v][vsc];[2:a]volume=0.55[m];[m][vsc]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=300[md];[v][md]amix=inputs=2:normalize=0:duration=shortest,loudnorm=I=-14:TP=-1.5[a]" -map 0:v -map "[a]" -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart -t 53 final.mp4
```
