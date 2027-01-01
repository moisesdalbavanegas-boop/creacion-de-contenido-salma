# Bitácora de aprendizajes · Salma Perfum

Lo más nuevo va arriba. El agente la lee antes de crear y la escribe después de revisar resultados (habilidad `salma-aprender`). La copia corta va en la pestaña "Aprendizajes" del Sheet.

## 2026-12-28 · Rutina semanal (21 al 27 de dic)

- IG: 3 reels, 3.976 vistas ("4 secretos" 1.408, Aventus 1.307, 540 1.261). El carrusel de kit: alcance 37. TikTok: 401, 225 y 199.
- Promesa útil retiene más que pregunta de historia (33% se va en 3 s contra 51 y 61%). Pista con 3 videos, seguir midiendo.
- Los que dicen "mándaselo al que…" tienen 7 y 8 compartidos; Aventus, que cerró con pregunta, 1.
- Metricool en el límite desde el 23-dic tumbó 7 publicaciones. Historias: Metricool no trae datos.
- Nuevo: etiquetar como IA todo video con voz de IA (regla de Instagram del 2-dic). Detalle: `tendencias/2026-12-28.md`, `metricas/informe-2026-12-28.md`.

## 2026-12-22 · Los reels que enseñan explotaron

- "4 secretos para que tu perfume dure" (IG 1.317 vistas, 65 likes, 16 guardados, 8 compartidos) y "¿Por qué el Baccarat 540?" (IG 1.241; TikTok 9 compartidos) = 20 veces más que fotos de kits (20-40).
- Lección: curiosidad o promesa útil + tips concretos + "mándaselo al que…". Fotos de kits = catálogo, no traen gente nueva. Salmita sola no pega.
- Metricool volvió a traer IG el 22-dic (tardó ~3 días tras reconectar).

## 2026-12-21 · v1.9: gastar menos tokens sin bajar la calidad

- Moisés pidió revisar el gasto de tokens y la eficiencia del super agente. Se encontró una contradicción de lectura (`CLAUDE.md` vs el agente) y que `errores-y-soluciones.md` iba a crecer sin tope.
- Cambios: lectura por niveles, errores divididos en resumen por temas + detalle completo (nada se borró), 3 subagentes en Sonnet (`salma-guionista`, `salma-revisor-video`, `salma-estudio-referencia`), habilidad `salma-referencia-video` y herramienta `ficha_video.py`.
- Regla de calidad: lo creativo importante lo sigue haciendo el agente principal; los subagentes hacen borradores y revisiones.
- **Medir en los próximos videos:** `/automode:usage` al final de cada sesión de video, para comparar con v1.8. Si v1.9 no ahorra o baja la calidad: `bash scripts/version.sh volver v1.8`.

## 2026-12-19 · Publicado "¿Pa' quién es el regalo?" con Angela

- Moisés escogió la voz de **Angela** (las gringas de fábrica no le gustaron). Se generó en la página de ElevenLabs y se montó con `voz_elevenlabs.py --audio`.
- Programado en Metricool: Reel de Instagram + TikTok, hoy 19-dic 6:15 p. m. (6 p. m. es la mejor hora del sábado en las dos redes). Marcado como contenido con IA por la voz.
- Moisés pidió: un super agente editor que aprenda de cada error al momento, variar colores/formatos/diseños y usar sus videos de referencia. Quedó en el agente, `aprendizajes/errores-y-soluciones.md`, `aprendizajes/variedad.md` y `referencias/`.
- Medir el lunes: guardados y compartidos (es una guía pa' mandar).

## 2026-12-20 · Estudio de los 17 videos de referencia de Moisés · v1.2

- Moisés mandó 17 videos que le gustan por su fluidez, motion, estilo y guion (no por el tema).
- Lo que tienen en común: voz desde el segundo 0, 40-60 s a unas 3 palabras por segundo, gancho con pregunta/error/mito, lista de 3-5 o historia, una sola escena que se transforma (casi sin cortes), subtítulos palabra por palabra arriba con la palabra clave resaltada, cierre con resumen + "mándaselo a…".
- Corrección: decíamos "videos de 7-10 s". Eso vale para video grabado sin voz; para animado con voz, 40-60 s funciona si el gancho atrapa.
- Video de tips (Resulta que): 1) tema que todos tienen, 2) primer segundo grande y en movimiento, 3) enséñalo, no lo cuentes.
- Primer video propuesto: historia del Baccarat Rouge 540 (estilo Lummen), porque Moisés pidió usar solo perfumes que maneja (`conocimiento/catalogo-perfumes.md`). Borrador en `contenido/borradores/2026-12-20-video-historia-baccarat540.md`.
- Detalle: `referencias/2026-12-20-estudio-17-videos.md` · fórmula: `conocimiento/formula-video-animado.md`.

## 2026-12-20 · Primer análisis de métricas (1-19 dic) · v1.1

- Ganó: carrusel de fotos en TikTok "El regalo que sí van a usar" (2.734 vistas, casi todo de "Para ti"). Único publicado de noche (7 p. m.).
- No funcionó: la gente mira 1-3 s (IG: 68-71% se salta en 3 s). 0 guardados y casi 0 compartidos en el mes.
- Por qué creemos: primera imagen tipo anuncio (foto + texto), sin cara ni local real; cierre sin razón para reenviar.
- Qué cambiamos: cara real en el segundo 1, videos de 7-10 s, publicar TikTok 6-8 p. m., cerrar con "mándaselo a quien…".
- Fallos: post de kits del 19-dic no salió en TikTok (error 40002); Metricool no trae estadísticas de posts/historias de IG (reconectar).
- Detalle: `metricas/informe-2026-12-19.md`.

## 2026-12-19 · Video de prueba y voces

- Moisés decidió usar **ElevenLabs** para las voces. En este entorno falta permitir `api.elevenlabs.io` y la clave; mientras tanto se entrega solo música.
- Piper descartada: mete pausas largas entre palabras.
- Video de prueba: "¿Pa' quién es el regalo?" (tarjetas numeradas + Salmita, 28,7 s). Escogido porque es una guía que se guarda y se manda, y es la pieza S1-06 del calendario. Medir guardados y compartidos cuando salga.
- Moisés va a mandar videos de referencia de contenidos que le gustan: estudiar estilo y ritmo, sin copiar.

## 2026-12-19 · Arranque del super agente

- Se creó el repositorio con el agente, sus 9 habilidades y las herramientas de revisión.
- Lo que ya sabemos de antes (del chat de origen y diciembre):
  - El calendario de diciembre está lleno en Metricool (plan gratis, 20 publicaciones/mes). Lo extra va a historias, estados de WhatsApp y TikTok a mano.
  - Ya se hicieron: video de marca (motion cálido), video explicativo "3 errores que hacen que tu perfume no dure" (1:07) y el video de presentación de Salmita (17 s).
  - La voz Piper suena básica y a España → mejor la voz de Moisés.
- Pendiente medir: cómo le fue a S1-01 (carrusel de precios, 14 dic) y S1-02 (3 pistas para escoger, 15 dic). Revisar en Metricool el lunes.
- Correcciones hechas hoy:
  - Colores de video unificados con el manual (dorado `#D9A35E`, negro `#0B0806`); la habilidad vieja usaba otros.
  - Varias piezas del calendario cierran con "Escribir QUIERO al WhatsApp". En 2026 los llamados tipo "comenta PALABRA" pierden alcance; en el WhatsApp no aplica igual, pero mejor variar con una pregunta real ("¿pa' quién sería el tuyo?").
- Confirmado por Moisés: originales a $250.000 estándar; algunos a $200.000 según margen (ej. Mandarin Sky). Moisés va a mandar videos e ideas de referencia para inspirarse.

## 2026-12-20 (madrugada) · Video 540 con frasco real (v1.3)
- Moisés aprobó el video y mandó la foto real del Baccarat Rouge 540. Se quitó el fondo y reemplazó el dibujo en las 6 escenas donde sale el frasco (v3).
- Programado en Metricool: lunes 21-dic 7 p. m., Reel IG + TikTok (post 476759538).
- Moisés pide: anotar siempre lo aprendido, avisarle en un mensaje la versión de cada actualización, aprovechar el super agente y crear subagentes si hace falta para videos mucho mejores.

## 2026-12-20 (noche) · Video 3D "dónde ponerse el perfume" (v1.4)
- Referencia: Harue perfumes (Dg0GF3whVEX). Se tomó la forma de explicar con objetos que se transforman; tema, colores y dibujos son nuestros. Moisés pidió Salmita, antebrazos y "no le niegues atomizaciones".
- Motor nuevo: Three.js dentro de Remotion. Primer uso de un ayudante revisor (subagente) que miró la hoja de cuadros: 12 detalles corregidos.
- Archivo: /mnt/project-files/contenido/videos/salma-donde-ponerse-perfume_voz-alejandro_v1.mp4 (48,5 s, 4,8 MB). Pendiente aprobación de Moisés y hora (mejor hora de la mañana).

## 2026-12-21 · Video "La ciencia de que el perfume dure" (v1.6)
- Moisés pagó ElevenLabs Starter y creó su voz **Federico**; se usa con `eleven_v3` (la toma de `multilingual_v2` dijo "Salma Perfume" y juntó frases).
- Rehecho sin maniquí: brazos ilustrados, perfiles de personas, piel de cerca, balanza cítricos vs. vainilla/maderas, corte de piel con la sangre, nariz que se acostumbra, ×1…×6 con Salmita. Guion con "secreto" en el gancho (ya no hueles tu propio perfume) que se resuelve al final.
- Revisado por un subagente (nota 7/10 → se corrigieron tamaños, contraste y cruces de texto).

## 2026-12-21 · Voz Alex y más motion (v1.8)
- Moisés cambió la voz a **Alex - Colombian Neutral Narrator** y pidió motion design excelente donde cada secuencia tenga su sonido. Se hizo con un "traductor de tiempos" (warp) para no rehacer las animaciones, acercamiento suave por escena, barridos de luz y una capa de sonidos por cada cosa que entra.

## 2026-12-21 · Rutina semanal (lunes)
- **TikTok 14-20 dic** (Metricool): 6 piezas, 3.606 vistas. Ganó el carrusel "regalo que sí van a usar" (2.740, publicado 7 p. m.). Los 4 carruseles de kits/pistas publicados a las 10 a. m.: 161 a 221. El reel animado "¿Pa' quién es el regalo?" (19-dic, 5:29 p. m.): 96 vistas, la gente vio 4 de 28 s.
- Casi cero guardados y compartidos (1 en toda la semana). La gente mira 2-3 s.
- **Lección**: en TikTok el carrusel de fotos rinde más que el video animado, y la hora de la noche (7 p. m.) le ganó a la mañana. Metricool marca 10 a. m. y 6 p. m. como las mejores; probar 6-7 p. m. en lo nuevo y comparar con los videos del 21 y 22 (10 a. m.).
- **Instagram**: Metricool sigue en 0 filas (reels, feed e historias) desde el 5-dic. El plan B (panel de IG en el Chrome de Moisés) no se corrió en la rutina automática porque necesita que Moisés escoja su navegador.
- Plan de la semana: `contenido/borradores/2026-12-21-plan-semana.md`. Tendencias: `tendencias/2026-12-21.md`.

## 2026-12-22 · Rutina diaria (martes)
- **Video del 540 en TikTok** (lun 21-dic, 10 a. m.; medido a las ~20 horas): 190 vistas, 11 likes, 4 comentarios, **9 compartidos**, 1 guardado; la gente vio 6 de 53 s en promedio. El del regalo (19-dic) va en 161 vistas, 4 likes y 0 compartidos.
- **Lección (por confirmar con más videos):** contar una historia con un dato curioso hace que la gente lo mande; en toda la semana del 14 al 20 hubo 1 compartido. No trajo más vistas que los otros de las 10 a. m. Comparar con "que tu perfume dure".
- Kit Nochebuena: en TikTok ya había salido con diseño el 18-dic (113 vistas). Se le agregó un plan fácil: carrusel de 4 fotos reales a las 6 p. m.
- Instagram: Metricool sigue en 0 filas de reels.

## 2026-12-22 · Carrusel '6, 25 o 45 mil' (pa'l 23)
- Hecho sin fotos del local: letreros de tienda con precio grande, un color por imagen. Falta el sí de Moisés. Medir contra el Kit Nochebuena (precio alto) pa' ver qué mueve más.

## 2026-12-23 · Aprender motions (referencia @itskeo5)
- La fluidez viene de tres cosas: cero cortes (cada escena nace de un objeto), 60 cuadros por segundo y desenfoque en lo rápido.
- Three.js dentro del navegador, dibujado cuadro por cuadro, da 3D limpio en unos 3 min por video de 20 s.
- Errores corregidos en la práctica: la gota cambiaba de tamaño al pasar de 2D a 3D (ahora crece con rebote al caer); el pin se salía de pantalla (la cámara ahora se corre con él); el toldo tapaba los números del local.

## 2026-12-23 · Voz Tasharen y vocabulario de diseño
- Moisés aprobó la práctica de motions ("captaste lo que quería"). Para ese video quiere su voz clonada **Tasharen** (ElevenLabs 0dc6BXbwClTmVawBcrHw); **desde ahora, los videos usan la voz de Creed: El Faraón (W1hAcdh0RNsPYUA7fkJh)**.
- Mandó 2 videos de @josh.gtz.mkt sobre pedirle diseño a la IA por nombre de técnica. Guardado en `conocimiento/vocabulario-diseno.md`.
- Voz: la voz clonada va en eleven_v3 con etiquetas de emoción y estabilidad 0,5. Evitar que la voz diga "Perfum": se transcribe como "perfume"; en el cierre se dice solo "Salma".
- 23-dic: Moisés pasó los 4 ayudantes a Sonnet 5.6 (v1.17). Probado: responden con claude-sonnet-5-6. Ojo: PR 21 también usa v1.16; al unir, renumerar una.

## 2026-12-28 · Voz de Tasharen para "¿Por qué ya no hueles tu perfume?"
- Una sola toma en 4 bloques largos: 52 s, 8 frases, transcripción revisada contra el guion. Audio y tiempos en `contenido/audios/2026-12-29-ya-no-hueles/`.
- Se encontró y se bajó un zumbido grave de la voz clonada (viene de las muestras). Si algún día se vuelve a clonar, grabar en un cuarto callado, sin ventilador ni aire.
- Falta el oído de Moisés: se midió, no se escuchó. El guion todavía no está aprobado.

## 2026-12-29 · Rutina diaria (martes)
- El reel "3 errores" y la historia "Pa' estrenar aroma el 31" ya estaban programados en Meta pa' las 10 a. m.; se preparó una historia con encuesta sobre los agüeros del 31 (2 p. m.) y los estados de WhatsApp.
- Salmita volvió a salir sin cara por el nombre mal escrito: arreglado en el dibujo mismo, pa' que no pase otra vez.
- Esta rama junta los PR 24 al 31 (menos el 23), pa' que Moisés una uno solo.

## 2026-12-30 · Rutina diaria (miércoles)
- No tocaba pieza grande. Se preparó la historia con encuesta "¿Quién te da el primer abrazo a las 12?" (2 p. m.), los estados de WhatsApp y el texto del Aventus pa' TikTok con primera frase más corta (86 contra 70).
- Instagram: "¿A qué hueles?" 248 vistas y 73% se va en 3 segundos. Igual que la semana pasada: la pregunta que no promete nada útil pierde gente al arrancar. "3 errores" lleva 119 en 21 horas; volver a mirarlo.
- El borrador del reel del 31 apuntaba al video viejo (voz El Faraón); ahora apunta al del audio de Moisés.

## 2026-12-31 · Rutina diaria (jueves)
- El reel del día ya estaba hecho. Se preparó la historia con encuesta "¿Qué te falta pa' esta noche?" (2 p. m.) y los estados de WhatsApp.
- "3 errores" lleva 173 vistas en casi 2 días y 63% se va en 3 segundos, aunque su gancho sacó 96 en el revisor: la nota del gancho no asegura vistas.
- Los videos que quedan pa' después no deben llevar en el texto "hoy" ni fechas: si se atrasan en TikTok, toca corregirlos.
- Meta Business Suite en el computador no tiene encuesta pa' historias, y su herramienta de texto daña el tamaño de la letra. Si la historia se sube desde el computador, hacer de una vez la versión `-dm` (respuestas dibujadas y "Respóndeme por mensaje"). Los archivos los agrega Moisés: desde aquí no se pueden subir a su Chrome.

## 2027-01-01 · Rutina diaria (viernes)
- Local cerrado hasta el 5: historia de deseos "¿A qué quieres que huela tu 2027?" y estados de WhatsApp, sin invitar a ir. La encuesta deja una lista de gente pa' escribirle el martes 5.
- El reel "¿Ya no hueles tu perfume?" dice "volvemos el 5 de enero", así que vence el 4: se propuso pa'l sábado 2. Un cierre con fecha obliga a publicar antes; en los próximos videos dejar la fecha solo en el texto.
