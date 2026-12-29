# ESTADO · lo que hay que saber hoy (leer esto primero)

> Una página. Si con esto alcanza, no abras más archivos (ahorra tokens). Actualízalo cada vez que algo cambie.
> Versión del agente: ver `VERSION` · historial en `CHANGELOG.md`.

## El negocio en 5 líneas
- Salma Perfum, Galería Popular de Valledupar, locales G135-G136. WhatsApp 315 835 5822.
- Perfumes $6.000 a $50.000; originales $250.000 (algunos $200.000, ej. Mandarin Sky). 90% se vende en el local.
- Kits de diciembre: Aguinaldo de Novena $25.000 · Navidad en Pareja $45.000 · Nochebuena (original) $200.000.
- Redes: IG perfum.salma · TikTok salmaperfum2 · Metricool brandId 8478924 (gratis: 20 publicaciones/mes por red).
- Nada se publica sin el sí de Moisés. Tono costeño. Nada que parezca IA. Reglas completas: `CLAUDE.md`.

## Lo que sabemos de las métricas (actualizado 22-dic-2026)
- **GANA: reels que enseñan o cuentan una historia.** "4 secretos para que tu perfume dure" (IG 1.317 vistas, 65 likes, 16 guardados, solo 31% se salta en 3 s) y "¿Por qué el Baccarat se llama 540?" (IG 1.241; TikTok 9 compartidos).
- **NO se mueven:** fotos/carruseles de kits con precio en IG (20-40 de alcance), animados de Salmita sola (57-105 vistas).
- Fórmula: gancho de curiosidad o promesa útil + tips concretos + "mándaselo al que…" + local y WhatsApp.
- Lo real (mostrador, persona a cámara) también gana. TikTok: el carrusel "regalo que sí van a usar" (2.740) sigue siendo el récord.
- Metricool volvió a traer IG el 22-dic (reels y posts; historias aún en 0). Si falla: plan B en `metricas/metricool.md`.
- Detalle: `metricas/informe-2026-12-22.md` (antes: `informe-2026-12-20.md`) · historial: `metricas/historial.csv`.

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

## Reglas nuevas de Moisés (22-dic)
- **Horario del local: 8 a. m. a 6 p. m.** Publicar o programar como tarde a las **4 p. m.**
- **Sin fotos ni videos del local por ahora** (lo está adecuando). Buscar otras opciones: diseños, Salmita, productos en fondo limpio, manos, chats.

## Pendientes
- **Carrusel "6, 25 o 45 mil" (S2-02)**: **NO salió** el 23-dic (Metricool: "límite de la cuenta"), ni en IG ni en TikTok. Si se reusa, cambiar "Mañana es Nochebuena" y la hora de cierre.
- Historias del 23-dic: **NO salieron** (mismo límite). "Dulce o fresco" se rehízo para el 24-dic, 2 p. m.: `contenido/borradores/2026-12-24-historias-y-estado.md` (falta el sí de Moisés).
- **28-dic (Inocentes):** historias "¿Verdad o inocentada?" (2 p. m.) y su respuesta (3:30 p. m.), estados de WhatsApp y texto del reel listos, falta el sí de Moisés: `contenido/borradores/2026-12-28-historias-y-estado.md`. La de "uno pa' todo" (27-dic) no tiene fecha: se puede reusar.
- **28-dic, 6:50 a. m. en Metricool:** Aventus en IG lleva 1.307 vistas y 44 likes, pero 51% se salta en 3 s (el de "4 secretos" va en 33%). "¿A qué hueles tú?" no aparece ni en IG ni en TikTok; Aventus tampoco en TikTok.
- **Preguntar a Moisés si abre los domingos.** Mientras no se sepa, no poner horario en lo del domingo.
- "¿Te cogió la tarde? Hoy abrimos hasta las 7": la foto de TikTok no salió por Metricool el 24-dic (límite); se le pasó a Moisés pa' subirla a mano, sin confirmar. Ya venció, no reusar.
- **Video Creed Aventus (v3, voz El Faraón)**: aprobado; reel de IG programado en Meta sáb 26-dic 12 m. **En TikTok va a mano** (la copia de Metricool es borrador). Falta el punto 1 de las reglas de animación de Moisés. **Salió en IG el 26-dic 12 m.**; en TikTok no aparece (visto el 27-dic, 12:07 p. m.).
- **"¿A qué hueles tú?"** (voz Tasharen, dom 27-dic 12 m.): falta que Moisés agregue el video en Meta y también programarlo en TikTok; la copia de Metricool (481798001) puede fallar por el límite. **El 27-dic NO salió** por el límite, ni en IG ni en TikTok: se le avisó a Moisés pa' subirlo a mano.
- Historias de IG programadas: 24-dic 11 a. m. (descanso; dice 24-dic de 8 a. m. a 7 p. m.) · 26-dic 9 a. m. "¡Ya volvimos!" · 27-dic 10 a. m. "¿Qué aroma estrenas este 31?" · 28-dic 10 a. m. "¿Te regalaron plata?".
- **Reel del jue 31, 10 a. m. "¿Por qué huele distinto en ti?"**: mismo sí; a mano, sin confirmar: `contenido/borradores/2026-12-31-video-huele-distinto.md`.
- Plan del 29 al 31 (falta el sí de Moisés y el precio de la recarga; horario ya confirmado). **Reel del mar 29 "3 errores con tu perfume": video HECHO (borrador, 29,3 s, El Faraón), Moisés dijo "Están bien" (28-dic, noche)**; lo sube él a mano, sin confirmar: `contenido/borradores/2026-12-29-video-3-errores.md` · `/mnt/project-files/contenido/videos/salma-3-errores-perfume_voz-faraon_v1.mp4`. Plan: `/mnt/project-files/contenido/borradores/2026-12-23-plan-29-al-31.md`.
- Video 540 **publicado** el lun 21-dic, 10 a. m. (IG + TikTok). TikTok a las ~20 h: 190 vistas, 4 comentarios y 9 compartidos (lo más compartido hasta ahora). Moisés: responder los comentarios.
- Video "la ciencia de que el perfume dure": publicado mar 22-dic 10 a. m. (IG y TikTok).
- **Kit Nochebuena (S2-01)**: publicado mar 22-dic 3 p. m. (IG y TikTok). Revisar cómo le fue.
- **Kit Nochebuena ANIMADO v4 (28,7 s, voz Alex)**: la historia de IG del 23-dic **NO salió** (límite de Metricool). Plantilla: `plantillas/video-kit-nochebuena/`.
- Voz de los videos con energía: Alejandro (locutor de radio). Sin música de fondo. Nunca "eche".
- Volver a subir a TikTok los kits del 19-dic (falló, error 40002).
- Preguntar a Moisés: mensajes de WhatsApp y visitas que llegaron por redes.

## Historias programadas en Meta Business Suite (24-dic, Metricool en límite)
- 24-dic 9:00 "¿Te cogió la tarde?" · 24-dic 11:00 descanso 25-dic · 26-dic 9:00 "¡Ya volvimos!" · 27-dic 10:00 "Estrena el 31" — todas programadas.
- 28-dic 10:00 "te regalaron plata" también programada. Imágenes 29, 30 y 31 listas (contenido/historias/2026-12-29-al-31/), falta programarlas. Reels 26 y 27 (12 m.): Moisés los sube a mano en Meta.
- Horario (Moisés, 24-dic): 30 y 31 abren 8 a. m.–7 p. m. (igual que el 24). Vuelven a abrir el **5 de enero**. Recarga: precio sin confirmar.
