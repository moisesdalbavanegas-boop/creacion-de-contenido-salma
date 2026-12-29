# Versiones del super agente

Cada mejora es una versión. Para volver a una anterior: `bash scripts/version.sh volver v1.0`
(o dile al agente "vuelve a la versión v1.0"). Lo nuevo va arriba.

## v1.27 · 2026-12-29
- Salmita ya no puede salir sin cara: el dibujo avisa si el nombre de la cara está mal escrito; la habilidad de historias saca una imagen pa' Instagram (con espacio de encuesta) y otra pa' WhatsApp (v1.26 está apartada pa'l video "¿Por qué ya no hueles tu perfume?")

## v1.25 · 2026-12-29
- Grabar guiones por la API con herramientas/voz_guion.py (bloques largos, tiempos por frase y palabra), arreglo del zumbido grave de la voz de Tasharen y su permiso para todos los videos (v1.20 a v1.24 están en otras ramas)

## v1.24 · 2026-12-28
- Rutina semanal: etiqueta de IA en todo video con voz de IA, voz El Faraón como voz vigente (el agente todavía decía Angela), revisar el límite de Metricool antes de programar, regreso a clases de Valledupar y 3 repos nuevos (v1.20, v1.22 y v1.23 están en el PR 23)

## v1.21 · 2026-12-28
- Video '3 errores con tu perfume' (aro dorado sin cortes, voz El Faraón) como plantilla nueva; el motor de motion-kit sirve pa' páginas de otras carpetas; regla de tildes en títulos (v1.20 está en el PR 23)

## v1.19 · 2026-12-23
- Lección de métricas del 22-dic: reels que enseñan o dan curiosidad ganan 20 a 1 contra fotos de kits; Instagram volvió a Metricool

## v1.18 · 2026-12-23
- Voz Tasharen en la práctica de motions (cuadrada con la animación); vocabulario de diseño (10 técnicas de 2 videos de referencia); voz de los próximos videos: El Faraón

## v1.17 · 2026-12-23
- Los 4 ayudantes (guionista, revisor de video, estudio de referencia, analista) pasan a Sonnet 5.6 (claude-sonnet-5-6); probado con llamada corta

## v1.16 · 2026-12-23
- Motion kit: 9 técnicas de animación sin cortes aprendidas del video de @itskeo5, con código reutilizable y una muestra propia

## v1.15 · 2026-12-22
- El super agente corre en Opus 5.6 (los 4 ayudantes y las tareas programadas siguen igual)

## v1.14 · 2026-12-22
- Carrusel 23-dic '6, 25 o 45 mil' con estilo letrero de tienda; plan de Navidad ajustado (sin local, máx. 4 p. m.); arreglo pa' que Salmita no desaparezca en los carruseles

## v1.13 · 2026-12-22
- Horario del local (8 a. m. a 6 p. m.): publicar antes de las 4 p. m.; sin fotos del local; Kit Nochebuena en carrusel y animado

## v1.12 · 2026-12-22
- Rutina 22-dic: se dice "ñapa" y no "yapa"; el video con historia (540) fue el más compartido; Kit Nochebuena con plan fácil de 4 fotos reales

## v1.11 · 2026-12-21
- Rutina 21-dic: en TikTok el carrusel de fotos reales a las 6-7 p. m. rinde más que el video animado; plan de la semana de Navidad

## v1.10 · 2026-12-21
- Los mods de ahorro (limits-meter, automode, cache-keeper, collision-guard, goal-meter) quedan declarados en .claude/settings.json del proyecto, y volver de versión ya no borra ese archivo

## v1.9 · 2026-12-21
- Gastar menos sin bajar calidad: lectura por niveles (sin la contradicción de CLAUDE.md vs agente), errores en resumen por temas + detalle completo, 3 subagentes en Sonnet (guionista, revisor de video, estudio de referencias), habilidad salma-referencia-video con herramienta ficha_video.py, y ESTADO.md ya no retrocede al volver de versión

## v1.8 · 2026-12-21
- Voz Alex (Colombian Neutral Narrator), traductor de tiempos para cambiar de voz sin rehacer animaciones, más motion (acercamientos y barridos de luz) y un sonido por cada cosa que entra

## v1.7 · 2026-12-21
- Junta la v1.6 (estilo ilustrado de videos) con la v1.5 (plan B de métricas de Instagram). Es la versión completa de hoy.

## v1.6 · 2026-12-21
- Estilo ilustrado (brazos y perfiles de personas, piel de cerca en 2D), voz Federico, plantilla 'la ciencia de que el perfume dure' y reglas para que no salgan cuadros dañados

## v1.5 · 2026-12-20
- Plan B de estadísticas de Instagram sin Metricool (panel profesional en Chrome) y reporte del 20-dic
- Historia del 22-dic sin "eche" (regla nueva de Moisés)

## v1.4 · 2026-12-20
- Motor 3D (Three.js en Remotion) con plantilla del video 'dónde ponerse el perfume', revisor de cuadros dañados (herramientas/revisar_cuadros.py) y ayudante revisor de video

## v1.3 · 2026-12-20
- Foto real del frasco en los videos de historia (quitar fondo), truco para subir mp4 a Metricool desde el repo, y regla: avisar a Moisés la versión en cada actualización

## v1.2 · 2026-12-20
- Fórmula de video animado sacada de los 17 videos de referencia de Moisés

## v1.1 · 2026-12-20
- Nuevo **analista de métricas** (`.claude/agents/salma-analista.md`), corre en un modelo más barato (Sonnet).
- `herramientas/metricas.py`: convierte lo que da Metricool en un resumen de 15 líneas con diagnóstico y lo guarda en `metricas/historial.csv`.
- `metricas/metricool.md`: IDs fijos de Metricool (ya no se piden cada vez → ahorra tokens).
- `ESTADO.md`: una sola página con lo que hay que saber hoy. Se lee primero, en vez de 10 archivos.
- Sistema de versiones (`VERSION`, este archivo, `scripts/version.sh` y copias en `versiones/`).
- Incluye lo del video del regalo con voz de Angela (editor que aprende de errores, variedad de diseños, referencias).
- Primer análisis real de diciembre en `metricas/informe-2026-12-19.md`.

## v1.0 · 2026-12-19
- Arranque: reglas, super agente, 9 habilidades, conocimiento, herramientas de revisión, catálogo, rutinas, Salmita.
