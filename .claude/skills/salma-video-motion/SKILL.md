---
name: salma-video-motion
description: Usar para hacer videos animados (motion graphics), videos explicativos o videos con Salmita para Reels/TikTok de Salma Perfum, con Remotion o HyperFrames.
---

# Video motion

Primero corre la habilidad de cuenta **`estudio-video-salma`** (instala Remotion, HyperFrames, FFmpeg, Whisper, yt-dlp y la voz Piper). Si no está, sigue los pasos de su paso 1, que están copiados en `plantillas/video-explicativo.md`.

## Antes de empezar (obligatorio)

- Lee `aprendizajes/errores-y-soluciones.md` (secciones *Voz*, *Video* y *Subir y programar*) y `aprendizajes/variedad.md`. Si Moisés mandó un video de referencia, corre primero `salma-referencia-video` y espera su "va". El video nuevo debe cambiar al menos 2 de 3 cosas frente al anterior: paleta, formato y plantilla. Al terminar, agrega su fila en `variedad.md`.
- **Lee `conocimiento/tecnicas-motion.md`** (23-dic): escribe primero la cadena de objetos que une las escenas sin cortes. Las piezas ya hechas están en `plantillas/motion-kit/kit.js`.
- **Lee `conocimiento/formula-video-animado.md`** (guion, motion y estilo sacados de los 17 videos que le gustan a Moisés). Moisés quiere esa fluidez, ese motion y ese estilo. Revisa también `referencias/` por si mandó más.
- Voz: El Faraón (`W1hAcdh0RNsPYUA7fkJh`, `eleven_v3`), montada con `herramientas/voz_elevenlabs.py`. Subir con la etiqueta de IA.
- Exporta para redes comprimido (`-crf 23`, 3-4 MB).

## Qué estilo usar

| Estilo | Para qué | Base |
|---|---|---|
| **Pizarra explicativa** (fondo crema, títulos grandes, etiquetas que aparecen con la voz) | Tips, errores, "cómo escoger" | `plantillas/video-explicativo.md` |
| **Ambiente cálido** (pared oscura, repisa, bombillo, partículas doradas, palabra por palabra) | Marca, emoción, regalo | Descrito en `conocimiento/origen-del-bot-de-contenido.md` §3 |
| **Salmita presenta** | Personaje, anuncios, juegos | `mascota/video/fuente/` (Remotion) |
| **Tarjetas numeradas con Salmita** | Guías ("¿pa' quién es el regalo?"), listas, tops | `plantillas/video-pa-quien-es/` |
| **Encima de video real** | Subtítulos animados y textos sobre lo que grabó Moisés | Descript (subtítulos) o HyperFrames |

## Reglas

- Vertical 1080x1920, 30 fps. Colores del manual (`conocimiento/marca.md`), letras Poppins/Playfair.
- Antes del render completo: sacar cuadros fijos (`npx remotion still`) de los momentos más cargados y mirarlos.
- **Voz: ElevenLabs** (decisión de Moisés, 19-dic-2026). Necesita la clave `ELEVENLABS_API_KEY` y que el entorno deje entrar a `api.elevenlabs.io`. Usar el modelo multilingüe, voz en español latino cálida y alegre (probar acento costeño/caribe), escribir los números como se dicen ("veinticinco mil") y sacar un audio por frase para cuadrar los tiempos. Si no hay acceso, entregar la versión solo música y decirlo.
- Otra opción buena: la voz de Moisés grabada con el celular.
- **Piper quedó descartada**: con piper-tts 1.9 y la voz es-mls mete pausas largas entre palabras y suena a España.
- Música: generada por código (original, TikTok no la silencia) o de librería de Descript. El audio en tendencia se pone desde la app.
- Entregar dos versiones: con voz y solo música. Volumen final `loudnorm=I=-14`.
- Cierre con Galería Popular · Valledupar, WhatsApp y @perfum.salma.

## Skills externas útiles (ver `catalogo/repos-github.md`)

- `remotion-dev/skills`: buenas prácticas oficiales de Remotion.
- `heygen-com/hyperframes`: videos desde HTML, subtítulos animados.
- `charlie947/motion-graphics-skills` y `Barty-Bart/motion-graphics`: estilos de motion.
Se instalan con `bash scripts/instalar-skills-externas.sh video`.
