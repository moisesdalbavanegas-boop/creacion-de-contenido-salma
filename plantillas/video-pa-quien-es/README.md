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

## Voz con ElevenLabs (19-dic-2026)

Versión con voz: `contenido/videos/salma-pa-quien-es-regalo_con_voz.mp4` (frases en
`contenido/borradores/2026-12-20-pa-quien-es-voz.txt`). Se hizo así:

```
python3 herramientas/voz_elevenlabs.py \
  --texto contenido/borradores/2026-12-20-pa-quien-es-voz.txt \
  --inicios 0,2.5,5,8.5,12,15.5,19,22.67 \
  --video <video solo música> --salida <video con voz>
```

Lo que se aprendió:
- En el plan gratis de ElevenLabs solo sirven las voces de fábrica. "Angela - Colombiana" (de la
  biblioteca) y crear voces propias piden plan pago.
- La que mejor queda gratis: **Jessica** con el modelo **eleven_v3** y la pista
  `[warm Colombian Caribbean accent][cheerful]` (no se lee en voz alta).
- Cada escena dura 2,5 a 3,5 s: la frase hablada debe ser de 4 a 7 palabras. La pantalla ya
  muestra el detalle (aroma, precio), la voz solo dice lo clave.
- Escribir números y letras como se dicen ("ge ciento treinta y cinco", "veinticinco mil").

### Versión con Angela (la que escogió Moisés, 19-dic)
`contenido/videos/salma-pa-quien-es-regalo_voz-angela.mp4`. La voz se generó en la página de
ElevenLabs (allí Angela sí funciona en el plan gratis; por la API no) y se montó con:
```
python3 herramientas/voz_elevenlabs.py --audio contenido/videos/voz-angela_pa-quien-es.mp3 \
  --cortes 0,2.3,4.8,7.8,11.6,14.8,17.6,20.8 --inicios 0,2.5,5,8.5,12,15.5,19,22.67 \
  --video <video solo música> --salida <video con voz>
```
Para sacar los cortes: transcribir el mp3 con el speech-to-text de ElevenLabs (da el segundo de cada palabra).
