---
name: salma-referencia-video
description: Usar cuando Moisés manda un video (enlace o archivo) y pide "házmelo parecido", "mira este video" o "quiero este formato". Estudia el video con datos medidos, propone qué tomar y qué cambiar, y pregunta ANTES de crear, para no rehacer videos por no haber captado la idea.
---

# Entender un video de referencia (antes de crear nada)

Problema que resuelve: al mandar un video, a veces el agente no capta qué es lo que le gustó a Moisés y se rehace el trabajo. Aquí se entiende primero, con números, y se confirma con una sola pregunta.

## 1. Qué se quiere parecer (una sola pregunta, solo si falta)
Si Moisés no lo dijo, pregunta **una** cosa, con opciones sencillas:
"¿Qué te gustó de este video: **el ritmo**, **cómo se ve** (colores y dibujos), **cómo cuenta la historia** (el guion), o **todo**?"
Si ya lo dijo o se deduce ("háblame del Baccarat parecido a este"), no preguntes.

## 2. Conseguir el video
- Si es un enlace: bájalo con la habilidad de cuenta `estudio-video-salma` (trae yt-dlp, FFmpeg y Whisper) como en el estudio del 20-dic (`referencias/2026-12-20-estudio-17-videos.md`).
- Si no se puede bajar (cuenta privada, bloqueo), **dilo** y pídele a Moisés el archivo. No adivines por el título.

## 3. Medirlo (no mirarlo a ojo)
```bash
python3 herramientas/ficha_video.py <video> --palabras <N> --salida /tmp/ref_<nombre>
```
Da: duración, cuándo entra la voz, silencio, palabras por segundo, colores por momento y **una hoja de cuadros** (una sola imagen con 8 momentos de principio a fin). Mira esa imagen: de ahí salen la letra, el estilo de dibujo y el tipo de movimiento.
Los cambios de escena salen como un rango (no hay una cifra exacta; ver el aviso de la herramienta). **Manda la hoja, no el número.**
Transcribe la voz (speech-to-text) para contar las palabras y sacar el gancho exacto.

## 4. Llenar la ficha (máximo 15 líneas, en `referencias/AAAA-MM-DD-nombre.md`)
```
## <cuenta> · <tema> · <duración> s
- Gancho (primeros 3 s): ...
- Estructura: ... (gancho → N puntos → cierre con ...)
- Ritmo: N pal/s, voz desde el seg. X, cambios de escena ...
- Cómo se ve: colores ..., letra ..., movimiento ...
- Qué tomamos: ...
- Qué NO copiamos: sus frases, su música, su marca, sus personajes.
- Mi versión a lo Salma (3 líneas): ...
```

## 5. Confirmar ANTES de crear
Muéstrale a Moisés en 5 líneas sencillas: **qué entendí de tu video / qué tomo / qué cambio / cómo quedaría el nuestro**, y pregunta: "¿Va por ahí?". Solo con su sí se empieza el guion y el video.

## 6. Después
- Anota en la ficha en qué video se usó y luego cómo le fue.
- Si Moisés corrige "no era eso", agrégalo a `aprendizajes/errores-detalle.md` y una línea en `errores-y-soluciones.md`.
