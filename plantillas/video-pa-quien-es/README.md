# Plantilla: "¿Pa' quién es el regalo?" (tarjetas numeradas con Salmita)

Primer video de prueba del super agente (19 dic 2026). 28,7 s, vertical 1080x1920, 30 fps.
Formato: guía de regalo por persona (mamá, él, la novia, amigo secreto) → precio → cierre con local y WhatsApp.
Por qué: es contenido que se **guarda y se manda** ("mándaselo a quien está buscando regalo"), resuelve un problema real de diciembre y coincide con la pieza S1-06 del calendario (20 dic).

## Cómo rehacerlo con otro tema

1. `mkdir -p ~/estudio && cd ~/estudio && npm i remotion @remotion/cli react@19 react-dom@19`
2. Copiar `src/` aquí y las letras a `public/` (Poppins 400/600/800 y Playfair Display 700 normal/itálica, de fonts.gstatic.com; ver la URL en la habilidad salma-video-motion).
3. Cambiar el arreglo `T` en `src/PaQuien.tsx` (cada tarjeta: quién, aroma, frase, expresión de Salmita).
4. Revisar cuadros: `npx remotion still src/index.ts PaQuien out/f.png --frame=300 --browser-executable=/usr/bin/google-chrome`
5. Render: `npx remotion render src/index.ts PaQuien out/mudo.mp4 --browser-executable=/usr/bin/google-chrome --concurrency=4`
6. Música: `python3 musica.py` (ajustar `dur`), y unir: `ffmpeg -i out/mudo.mp4 -i out/musica.wav -map 0:v -map 1:a -c:v copy -c:a aac -af loudnorm=I=-14 -shortest final.mp4`
7. Voz: ElevenLabs (ver `.claude/skills/salma-video-motion`). Piper quedó descartada: con la versión nueva mete pausas largas entre palabras.
