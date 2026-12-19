---
name: salma-video-motion
description: Usar para hacer videos animados (motion graphics), videos explicativos o videos con Salmita para Reels/TikTok de Salma Perfum, con Remotion o HyperFrames.
---

# Video motion

Primero corre la habilidad de cuenta **`estudio-video-salma`** (instala Remotion, HyperFrames, FFmpeg, Whisper, yt-dlp y la voz Piper). Si no está, sigue los pasos de su paso 1, que están copiados en `plantillas/video-explicativo.md`.

## Qué estilo usar

| Estilo | Para qué | Base |
|---|---|---|
| **Pizarra explicativa** (fondo crema, títulos grandes, etiquetas que aparecen con la voz) | Tips, errores, "cómo escoger" | `plantillas/video-explicativo.md` |
| **Ambiente cálido** (pared oscura, repisa, bombillo, partículas doradas, palabra por palabra) | Marca, emoción, regalo | Descrito en `conocimiento/origen-del-bot-de-contenido.md` §3 |
| **Salmita presenta** | Personaje, anuncios, juegos | `mascota/video/fuente/` (Remotion) |
| **Encima de video real** | Subtítulos animados y textos sobre lo que grabó Moisés | Descript (subtítulos) o HyperFrames |

## Reglas

- Vertical 1080x1920, 30 fps. Colores del manual (`conocimiento/marca.md`), letras Poppins/Playfair.
- Antes del render completo: sacar cuadros fijos (`npx remotion still`) de los momentos más cargados y mirarlos.
- Voz: lo mejor es la voz de Moisés grabada con el celular. Piper es plan B (suena básica y a España; avisarlo).
- Música: generada por código (original, TikTok no la silencia) o de librería de Descript. El audio en tendencia se pone desde la app.
- Entregar dos versiones: con voz y solo música. Volumen final `loudnorm=I=-14`.
- Cierre con Galería Popular · Valledupar, WhatsApp y @perfum.salma.

## Skills externas útiles (ver `catalogo/repos-github.md`)

- `remotion-dev/skills`: buenas prácticas oficiales de Remotion.
- `heygen-com/hyperframes`: videos desde HTML, subtítulos animados.
- `charlie947/motion-graphics-skills` y `Barty-Bart/motion-graphics`: estilos de motion.
Se instalan con `bash scripts/instalar-skills-externas.sh video`.
