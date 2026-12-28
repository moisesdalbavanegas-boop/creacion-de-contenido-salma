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

## Pendientes
- **Plan vigente (falta el sí de Moisés): `contenido/borradores/2026-12-28-plan-semana.md`**, del 28-dic al 11-ene.
- **Metricool en el límite desde el 23-dic:** lo programado sale con ERROR. Hasta el 31 todo va a mano; el 1 de enero probar con una sola publicación. Después de cada publicación, comprobar que salió.
- **Lun 28:** "¿A qué hueles tú?" no aparece ni en IG ni en TikTok (se le pasó a Moisés pa' subirlo a mano) e historias de Inocentes (`contenido/borradores/2026-12-28-historias-y-estado.md`).
- **Mar 29:** reel "3 errores" HECHO, falta el sí: `contenido/borradores/2026-12-29-video-3-errores.md` · `/mnt/project-files/contenido/videos/salma-3-errores-perfume_voz-faraon_v1.mp4`.
- **Jue 31:** reel "¿Por qué huele distinto en ti?" v2 HECHO (69 s), falta el sí: `/mnt/project-files/contenido/videos/practicas/salma-practica-motion-huele-distinto_v2.mp4`. Su código está en el PR 23.
- **Aventus en TikTok:** no aparece; se sube a mano.
- Historias del 29, 30 y 31 listas en `contenido/historias/2026-12-29-al-31/`, sin programar.
- **PR 23** (v1.20 a v1.23, video "huele distinto") choca con esta rama en CHANGELOG, ESTADO, VERSION, `render.js` y `versiones/v1.21.tar.gz`. Por eso esta versión es la v1.24.
- **Preguntar a Moisés:** qué dos perfumes mezcla · si abre los domingos y el lunes 11 de enero · si responde WhatsApp del 1 al 4 · precio de la recarga · cuántos mensajes o visitas llegaron por redes.
