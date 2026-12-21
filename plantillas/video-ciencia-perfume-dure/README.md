# Plantilla: "La ciencia de que el perfume dure" (v1.6, voz Alex en v1.8)

Video explicativo de 71 s, voz **Federico** (voz clonada de Moisés en ElevenLabs, id `L6jdT9mxSzPHrGyEAIIq`, modelo `eleven_v3`), **sin música**, solo efectos sutiles.
Estilo **ilustrado cálido** (lo que Moisés pidió después de rechazar el maniquí 3D): brazos y manos en varios tonos de piel, perfiles de personas, piel vista de cerca con gotitas de aceite, balanza de notas, corte de la piel con la sangre, Salmita encima.

## Cómo rehacerlo
1. Proyecto Remotion (4.0.x + React 19). Copiar `src/*`, `public/*` y las fuentes/logo de `plantillas/video-donde-ponerse-perfume`.
2. Voz: `POST /v1/text-to-speech/<voz>` con `guion.txt` → `public/voz-federico.mp3`. Tiempos por palabra: speech-to-text (`scribe_v1`, `timestamps_granularity=word`) → `src/words2.json` (`[{t,s,e}]`).
3. Ajustar la tabla `S` de `Ciencia.tsx` (segundo en que empieza cada escena) con los tiempos nuevos.
4. Revisar cuadros sueltos: `node stills.mjs Ciencia out/c 1.5 9.5 ...` (una sola compilación, muchos cuadros).
5. Render: `npx remotion render src/index.ts Ciencia out/mudo.mp4 --muted --concurrency=4` (**sin WebGL**).
6. Sonidos: `python3 efectos.py efectos.wav`; mezclar voz + efectos (0,55) con `loudnorm I=-14`, `crf 27` → ~6 MB.

## Lecciones de este video
- **Nada de 3D (WebGL) ni CSS 3D (`rotateX` con `perspective`) en el render**: salían cuadros en mosaico o el piso de piel desaparecía. La piel en perspectiva se hace **una vez en Python** (`piel-suelo.jpg`) y se pone como imagen plana.
- **Máscaras SVG (`<mask>`) hacen desaparecer los brazos en algunos cuadros** → usar `mask-image` de CSS.
- Imágenes grandes: con `<Img>` de Remotion (espera a que cargue), nunca como `background-image` con dataURL.
- Revisor de cuadros: comparar cada cuadro con sus vecinos y mirar a ojo los marcados (las animaciones que titilan dan falsos avisos).

## v1.8 · Cambiar la voz sin rehacer las animaciones
- Moisés escogió **Alex - Colombian Neutral Narrator** (`HQ5bXqNBmx4NxyFLSjCA`, `eleven_v3`, 58 s).
- Todas las animaciones están escritas con los tiempos de Federico. `src/warp.json` empareja palabra por palabra (mismo guion) los tiempos de la voz vieja con la nueva, y `Ciencia.tsx` convierte el tiempo del video con eso. `efectos.py` también convierte cada sonido. Para otra voz: transcribir, rehacer `warp.json` y renderizar.
- Más motion: acercamiento suave en cada escena (`pz`) y barrido de luz dorada en cada cambio (`Barrido`).
- Más sonido: pop + tic en cada etiqueta, barrido en cada cambio, crujido de balanza, burbujitas en las gotas, latido en la escena de la sangre.
- Ojo: ElevenLabs pronuncia "Salma Perfum" como "Perfume" con cualquier escritura que se probó.
