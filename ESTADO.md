# ESTADO · lo que hay que saber hoy (leer esto primero)

> Una página. Si con esto alcanza, no abras más archivos (ahorra tokens). Actualízalo cada vez que algo cambie.
> Versión del agente: ver `VERSION` · historial en `CHANGELOG.md`.

## El negocio en 5 líneas
- Salma Perfum, Galería Popular de Valledupar, locales G135-G136. WhatsApp 315 835 5822.
- Perfumes $6.000 a $50.000; originales $250.000 (algunos $200.000, ej. Mandarin Sky). 90% se vende en el local.
- Kits de diciembre: Aguinaldo de Novena $25.000 · Navidad en Pareja $45.000 · Nochebuena (original) $200.000.
- Redes: IG perfum.salma · TikTok salmaperfum2 · Metricool brandId 8478924 (gratis: 20 publicaciones/mes por red).
- Nada se publica sin el sí de Moisés. Tono costeño. Nada que parezca IA. Reglas completas: `CLAUDE.md`.

## Lo que sabemos de las métricas (actualizado 28-dic-2026)
- **GANA: reels que enseñan o cuentan una historia.** En IG: "4 secretos" 1.408 vistas y 17 guardados, Aventus 1.307, 540 1.261.
- La promesa útil retiene más (33% se va en 3 s) que la pregunta de historia (51 a 61%). Cerrar SIEMPRE con "mándaselo al que…".
- **NO se mueven:** fotos y carruseles de kits con precio en IG (20-40 de alcance) ni los animados de Salmita sola.
- TikTok: los videos van en 225 a 401; el récord sigue siendo el carrusel "regalo que sí van a usar" (2.759).
- Metricool no trae datos de historias de IG. Detalle: `metricas/informe-2026-12-28.md` · historial: `metricas/historial.csv`.

## Dónde está cada cosa (abrir solo si hace falta)
| Para… | Abre |
|---|---|
| Analizar métricas | agente `salma-analista` + `metricas/metricool.md` + `herramientas/metricas.py` |
| Crear contenido | agente `salma-super-agente` y la habilidad que toque |
| Errores ya resueltos | `aprendizajes/errores-y-soluciones.md` (solo la sección que toca) · historia completa: `errores-detalle.md` con `grep` |
| Variar diseños | `aprendizajes/variedad.md` |
| Saber qué perfumes hay | `conocimiento/catalogo-perfumes.md` (solo nombrar esos) |
| Lo que Moisés pide en videos | `conocimiento/lecciones-videos-moises.md` |
| Hacer un video animado | `conocimiento/formula-video-animado.md` (guion) + `conocimiento/tecnicas-motion.md` (movimientos) · código: `plantillas/motion-kit/` · vocabulario pa' diseñar (bento, vidrio, exploded view…): `conocimiento/vocabulario-diseno.md` · voz de los próximos videos: **El Faraón** (23-dic) |
| Moisés manda un video de referencia | habilidad `salma-referencia-video` (mide, propone y pregunta antes de crear) |
| Borrador / revisar video | agentes `salma-guionista` · `salma-revisor-video` (Sonnet, más baratos) |
| Tendencias | el archivo más nuevo de `tendencias/` |
| Volver a una versión | `bash scripts/version.sh lista` / `volver vX.Y` |

## Reglas vigentes
- **Horario del local: 8 a. m. a 6 p. m.** Publicar o programar como tarde a las **4 p. m.**
- **Sin fotos ni videos del local por ahora** (lo está adecuando). Buscar otras opciones: diseños, Salmita, productos en fondo limpio, manos, chats.

- **30 y 31-dic: 8 a. m. a 7 p. m. · del 1 al 4 de enero cerrado (no invitar a ir) · vuelve el martes 5 de enero.**
- **Todo video con voz de IA se sube con la etiqueta de IA** (Instagram, desde el 2-dic).

## Pendientes (30-dic, 7 a. m.)
- **Metricool en el límite desde el 23-dic.** Instagram se programa en **Meta Business Suite** desde el Chrome de Moisés (él agrega el archivo). El 1 de enero probar Metricool con una sola publicación.
- **Ya programado en Meta, Instagram:** mié 30, 8 a. m., historia de horario · jue 31, 8 a. m., historia "Último día". **No repetirlas.**
- **Jue 31, 10 a. m., reel "¿Por qué huele distinto en ti?":** la versión buena es la del audio de Moisés (68 s): `/mnt/project-files/contenido/publicar-a-mano/2026-12-31-reel-huele-distinto-tu-audio.mp4`. En Meta falta que él agregue el video y se programe. Su código está en el PR 23.
- **TikTok, a mano:** hoy 30, 12 m., Aventus (texto en `2026-12-30-historias-y-estado.md`); después "3 errores", "¿A qué hueles?" y "huele distinto". Uno por día. Metricool no muestra nada en TikTok desde el 24-dic.
- **Hoy, 2 p. m.:** historia "¿Quién te da el primer abrazo a las 12?", falta el sí: `contenido/borradores/2026-12-30-historias-y-estado.md`.
- **"¿Por qué ya no hueles tu perfume?"** (voz Tasharen): lo arma el hilo de la Mac.
- Plan hasta el 11-ene (falta el sí a lo de enero): `contenido/borradores/2026-12-28-plan-semana.md`.
- Instagram al 30-dic, 7 a. m.: "¿A qué hueles?" 248 vistas y 73% se va en 3 s (flojo) · "3 errores" 119 en 21 h, 59% (recién subido, volver a mirar).
- **PR 23** (v1.20 a v1.23) choca con esta rama en CHANGELOG, ESTADO, VERSION, `render.js` y `versiones/v1.21.tar.gz`; va aparte.
- **Preguntar a Moisés:** qué dos perfumes mezcla · si abre los domingos y el lunes 11 de enero · si responde WhatsApp del 1 al 4 · precio de la recarga · cuántos mensajes o visitas llegaron por redes.
