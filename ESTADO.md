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
- **Reel animado "¿A qué hueles?" (21 s, voz Tasharen grabada por Moisés, v5)**: PROGRAMADO dom 27-dic 12 m., IG Reel + TikTok (Metricool post 481798001, uuid -3424901568022427325). **Condición:** antes del domingo Moisés debe confirmar que Tasharen está de acuerdo con el uso de su voz; si no, borrar el post. Archivo: `/mnt/project-files/contenido/videos/practicas/salma-practica-motion-a-que-hueles_voz-tasharen_v5-audio-de-moises.mp4`.
- **Carrusel "6, 25 o 45 mil" (S2-02, mié 23-dic 12 m. (el kit animado sale a las 10 a. m.), IG + TikTok)**: APROBADO por Moisés y PROGRAMADO en Metricool (IG 481017861, TikTok 481017876). Después: revisar cómo le fue. `contenido/borradores/2026-12-23-regalo-6-25-45.md`. Si dice sí: programar en Metricool. El plan de la semana ya está ajustado (sin local, máx. 4 p. m.).
- **Video animado Creed Aventus ADN (45 s, voz El Faraón, v2)**: Moisés rechazó el de 65 s (frasco dibujado, muy largo). El nuevo usa la FOTO REAL del Aventus (Fragrantica, `fimgs.net`, ya permitido en la red) y está listo para que lo vea: `/mnt/project-files/aventus/aventus-adn-v2.mp4`. Guion y datos verificados: `contenido/borradores/2026-12-22-video-aventus-adn.md`. Referencia: `referencias/2026-12-22-danfragancias-aventus.md`. Programa: `plantillas/video-aventus-adn/` (voz.py, render.js, sonidos.py). Falta el sí de Moisés (y opcional su foto del frasco inspirado). Falta pedirle el punto 1 de sus reglas de animación.
- Historias en Metricool (IG): chat de WhatsApp hoy 22-dic **1 p. m.** (movida desde las 6 p. m.) · aviso "descansamos el 25, volvemos el 26" el **jue 24-dic 11 a. m.** (uuid 8225283054185104687; imagen en `contenido/publicar/`). Moisés dio el visto bueno del aviso y dejó la hora a mi criterio.
- Plan de la semana de Navidad (borrador, falta el sí de Moisés): `contenido/borradores/2026-12-21-plan-semana.md`. Preguntar hasta qué hora abren el 24-dic.
- Video 540 **publicado** el lun 21-dic, 10 a. m. (IG + TikTok). TikTok a las ~20 h: 190 vistas, 4 comentarios y 9 compartidos (lo más compartido hasta ahora). Moisés: responder los comentarios.
- Video "la ciencia de que el perfume dure" (voz Alex, 62 s): **aprobado por Moisés** y programado en Metricool para el **martes 22-dic a las 10 a. m.** en IG Reel + TikTok (post 477915527, uuid -7483985633835399097). Después de publicado: revisar cómo le fue.
- **Kit Nochebuena (S2-01)**: aprobado por Moisés y PROGRAMADO hoy mar 22-dic 3 p. m. en Metricool, carrusel de 4 imágenes sin fotos del local: Instagram post 480830636 y TikTok post 480830671 (ids nuevos tras corregir la imagen 3). Después: revisar cómo le fue.
- **Kit Nochebuena ANIMADO con voz Alex con emoción, sin eco y sin "ajá" ni "mi vida"** (28,7 s, v4): programado mié 23-dic 10 a. m., IG Reel + TikTok (uuid 7367274505857287364). Archivo: `/mnt/project-files/contenido/videos/salma-kit-nochebuena-animado_voz-alex_v4-sin-aja.mp4`. Plantilla: `plantillas/video-kit-nochebuena/`.
- Moisés pidió una historia: descanso el 25-dic y se retoma el 26 (la hace el otro hilo). Horario del local: **8 a. m. a 6 p. m.**: publicar todo antes de las 4 p. m.
- Historias del 22-dic: `contenido/borradores/2026-12-22-historias-y-estado.md`. Para el 23 y 24 falta: costo y hora de corte del domicilio, y horario del 24.
- Voz de los videos con energía: Alejandro (locutor de radio). Sin música de fondo. Nunca "eche".
- Volver a subir a TikTok los kits del 19-dic (falló, error 40002).
- Preguntar a Moisés: mensajes de WhatsApp y visitas que llegaron por redes.
