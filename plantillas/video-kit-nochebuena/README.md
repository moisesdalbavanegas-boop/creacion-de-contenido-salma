# Video Kit Nochebuena animado (29,5 s, voz Alex con emoción y sin eco, sin música, sin fotos del local)
Hecho el 22-dic a pedido de Moisés ("que sea animado"). Etiqueta de regalo que cuelga de una cinta, precio que cuenta, aromas que aparecen uno a uno, caja con lazo, y Salmita en cada escena.
0. Voz: `guion-voz.txt`, una línea por escena, Alex (`HQ5bXqNBmx4NxyFLSjCA`, `eleven_v3`); se quitan silencios, `highpass=90`, `afftdn` y `loudnorm` (sin eco ni reverberación). La duración de cada escena sale de la voz: `KIT_SC=[[0,5.45],[5.45,11.95],[11.95,16.55],[16.55,19.35],[19.35,29.45]]`. Voz con emoción (v3): etiquetas `[excited]`, `[warm][smiling]`, `[playful]`, `[cheerful]` en `guion-voz.txt`, estabilidad 0 (creativa) y se comprueba con speech-to-text que diga lo escrito; una sola petición a la vez (más da error 429).
1. `KIT_SC=... node plantillas/video-kit-nochebuena/render.js /tmp/kitf` (798 cuadros; en 3 tandas con `F0`/`F1`, ~45 s)
2. `python3 plantillas/video-kit-nochebuena/sonidos.py /tmp/kit.wav "$KIT_SC"` y mezclar con las voces (`adelay`, `amix normalize=0`)
3. `ffmpeg -framerate 30 -i /tmp/kitf/f%04d.jpg -i /tmp/kit.wav -c:v libx264 -crf 23 -pix_fmt yuv420p -c:a aac -shortest -movflags +faststart kit.mp4`
Revisado con `herramientas/revisar_cuadros.py`: sin cuadros dañados. Para cambiar el original o el precio: texto de `#e2` en `render.js`.
