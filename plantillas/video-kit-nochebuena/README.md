# Video Kit Nochebuena animado (16 s, sin voz ni música, sin fotos del local)
Hecho el 22-dic a pedido de Moisés ("que sea animado"). Etiqueta de regalo que cuelga de una cinta, precio que cuenta, aromas que aparecen uno a uno, caja con lazo, y Salmita en cada escena.
1. `node plantillas/video-kit-nochebuena/render.js /tmp/kitf` (480 cuadros, ~40 s)
2. `python3 plantillas/video-kit-nochebuena/sonidos.py /tmp/kit.wav`
3. `ffmpeg -framerate 30 -i /tmp/kitf/f%04d.jpg -i /tmp/kit.wav -c:v libx264 -crf 23 -pix_fmt yuv420p -c:a aac -shortest -movflags +faststart kit.mp4`
Revisado con `herramientas/revisar_cuadros.py`: sin cuadros dañados. Para cambiar el original o el precio: texto de `#e2` en `render.js`.
