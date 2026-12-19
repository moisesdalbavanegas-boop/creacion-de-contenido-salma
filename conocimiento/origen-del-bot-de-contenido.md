# Origen del bot de contenido de Salma Perfum (contexto del chat anterior)

Fuente: chat compartido https://claude.ai/share/f62e8d8d-0651-46f9-aeca-8c0a6f71aabd (30 nov – 1 dic 2026).
Este documento resume TODO lo que se habló y decidió ahí, para que cualquier chat de este proyecto arranque con el contexto completo.

---

## 1. Qué se quiere (la idea del bot)

- Moisés NO tiene bots todavía. Quiere uno que le haga contenido para la perfumería (Instagram y TikTok).
- Que se "alimente solo": de lo que está en tendencia, de cómo se mueve el mercado y de cómo le va a cada publicación.
- Para eso NO hace falta servidor ni hosting: el "bot" es Claude + tareas programadas + conectores.
- Diciembre es el mes fuerte → prioridad: que el bot ayude a vender YA.

### Cómo funciona el bot (diseño acordado)
1. **Cerebro en Google Sheets**: las tareas programadas arrancan desde cero cada vez (no se acuerdan de ayer), por eso todo se anota en un Sheet: calendario de contenido, lo publicado, resultados y aprendizajes.
2. Cada vez que corre el bot:
   - Lee el cerebro (qué se publicó, qué funcionó y qué no).
   - Busca tendencias en internet (perfumes virales en TikTok, fechas especiales en Colombia/Valledupar, audios en tendencia).
   - Crea el contenido del día (idea, texto con hashtags, guion de reel/historia, diseño).
   - Anota en el cerebro lo que hizo y lo que aprendió.
3. **Todos los días**: contenido nuevo (idea: tarea programada tipo 7 a.m.).
4. **Cada lunes**: reporte sencillo de qué funcionó la semana pasada, qué no y qué se cambia.
5. **Publicación**: Moisés aprueba todo. Se puede programar por Metricool, pero nada sale sin su visto bueno.
6. **Calendario de contenido**: va dentro del Sheet. Moisés dijo explícitamente que **NO quiere usar Google Calendar**.

### Ideas de contenido para diciembre que salieron
- Combos y promos de liquidación para esencias que casi no rotan.
- "Regalo de Navidad" por rango de precio (de 6 mil, de 20 mil, de 50 mil).
- "Ven y prueba tu aroma" para atraer gente a la Galería Popular.
- Los originales (200 mil) como regalo especial.
- Fechas que venden: novenas, 24 y 31 de diciembre, San Valentín, Día de la Madre, Amor y Amistad.
- Idea del video de referencia (pendiente de confirmar si Moisés lo ofrece): avisarle al cliente antes de que se le acabe el perfume.

---

## 2. Conectores (estado al final del chat)

| Conector | Estado | Para qué |
|---|---|---|
| Canva | ✅ Conectado | Imágenes, posts, historias, flyers, quitar fondos, videos sencillos |
| Adobe | ✅ Conectado | Retocar fotos reales de productos, recortes rápidos de video, versiones por red |
| Descript | ✅ Conectado | Editar videos (cortar, subtítulos), música de librería, voces con IA |
| Metricool | ✅ Conectado y enlazado | Instagram **perfum.salma** y TikTok **salmaperfum2**: estadísticas, mejor hora, programar |
| Google Sheets | ✅ Conectado | El "cerebro" del bot |
| GitHub | ✅ Conectado | Cuenta moisesdalbavanegas-boop (repo "patrimonio-"). Para código de bots futuros |
| Gmail / Drive / Docs / Slides | ✅ Conectados | — |
| Google Calendar | ❌ Descartado por Moisés | — |
| Google Compute Engine | ❌ Descartado | Era para servidores; no se necesita para contenido. La prueba gratis de Google Cloud ya se acabó y pide tarjeta. |

### Conectores recomendados para después (en este orden)
1. **Windsor.ai for Social Media**: maneja la ficha de Google (Google Maps / perfil de negocio): que salga al buscar "perfumería en Valledupar", contestar reseñas. Como el 90% de ventas es en el local, esto es plata directa.
2. **MyChatBot**: asistente que contesta solo en Instagram (precios, horario, ubicación). Normalmente de pago.
3. **Adspirer**: anuncios pagos en FB/IG/TikTok y ver anuncios de la competencia. Para cuando haya contenido andando.

Consejo: no conectar todo de una; cada conector es una cuenta más y algunos cobran.

---

## 3. Videos tipo motion graphics (referencia TikTok)

- Video de referencia: https://vt.tiktok.com/ZSsuUnUcv/ — animación de ~2 min: fondo oscuro de pared con repisa de perfumes, luz cálida, partículas brillando, frases palabra por palabra con palabras resaltadas, tarjetas numeradas y voz narrando.
- Se hizo una muestra para Salma Perfum (vertical, 23 s → luego 31 s con audio):
  - Pared de ladrillo, repisa con frascos, bombillo cálido, partículas doradas.
  - Frases palabra por palabra con palabras clave en dorado; corazones en la parte del "abrazo".
  - Tarjetas: "Para todo bolsillo" ($6.000 a $50.000) y "Originales".
  - Cierre: Galería Popular, WhatsApp e Instagram.
  - Archivos: salma_perfum_con_voz.mp4 (voz + música que baja cuando habla) y salma_perfum_solo_musica.mp4.
- Guion de la voz usado:
  1. "En Salma Perfum, no vendemos perfumes."
  2. "Vendemos el recuerdo que dejas en cada abrazo."
  3. "Aquí encuentras perfumes para todo bolsillo, desde seis mil hasta cincuenta mil pesos."
  4. "Y si buscas un regalo especial, tenemos originales seleccionados, y te ayudamos a escoger."
  5. "Ven y prueba tu aroma en la Galería Popular de Valledupar. Escríbenos al WhatsApp."
- Voz: Piper (gratis, calidad básica, probablemente acento de España). Mejor opción recomendada: que Moisés la grabe con su acento costeño, o usar la voz de TikTok / Descript.
- Música: compuesta por código (original, sin derechos → TikTok no la silencia).

### Herramientas que Moisés pidió instalar (y verificar que funcionen)
- **Remotion** y **HyperFrames**: arman los videos y los motion graphics.
- **FFmpeg**: corta y exporta.
- **Whisper**: crea los subtítulos.
- **yt-dlp**: descarga videos de referencia.
- (+ voz Piper)
Esto quedó convertido en la habilidad **"estudio-video-salma"** (instala Remotion, HyperFrames, FFmpeg, Whisper, yt-dlp y voz Piper, y sigue el estilo de marca). Úsala siempre que se haga un video/reel/TikTok.

### Música y audio con IA
- Opción 1 (ya disponible): música de librería y voces de Descript/Canva.
- Opción 2: VideoDB (github.com/video-db/skills) para crear música/audio con IA. Necesita clave de console.videodb.io ($20 de crédito gratis) y habilitar el dominio api.videodb.io en Settings > Capabilities (el plan de Moisés es **Pro**, así que sí se puede). Queda como opción para un jingle de marca.
- Regla clave: los **audios en tendencia** se ponen desde la app de IG/TikTok al publicar. El bot revisa cada semana cuáles pegan y los anota en el cerebro.

---

## 4. Habilidad de marca (pendiente)
Se propuso crear una habilidad "Salma Perfum – Marca" (manual que Claude lee cada vez):
- Colores, letras y logo.
- Tono para Valledupar (cercano y costeño).
- Rangos de precio (6 mil a 50 mil; originales 200 mil).
- Reglas: que no parezca IA, dirección del local en la Galería Popular, WhatsApp e Instagram.
- Hashtags que sí y que no.
Del repo anthropics/skills: casi todo ya está activo. Útiles: canvas-design (plan B a Canva), theme-factory (paletas para catálogo). brand-guidelines trae la marca de Anthropic, solo sirve la idea.

---

## 5. Pendientes para arrancar el bot
- [ ] Subir al proyecto: **logo**, **colores** de la marca, la **guía en PDF de contenido** y 10–15 **fotos reales** de perfumes y del local.
- [ ] Confirmar número de **WhatsApp** del local (para ponerlo en el contenido).
- [ ] Crear el **cerebro en Google Sheets**.
- [ ] Crear la **habilidad de marca**.
- [ ] Crear la **tarea programada diaria** + reporte de los lunes.
- [ ] Decidir: frecuencia de publicación (diaria o 3 por semana).
- [ ] Opcional: grabar la voz de Moisés para los videos.

---

## 6. Correcciones y avisos que ya se detectaron
- **Instagram**: en notas viejas aparecía "@perfum_salma" (guion bajo), pero la cuenta conectada en Metricool es **perfum.salma** (con punto). Se usa la de Metricool. Si existen dos cuentas, Moisés debe confirmar cuál es la buena.
- Hay otro proyecto llamado **"perfumeria"** (brochure, plantilla de costeo de facturas). Ese queda para eso; este proyecto es solo para contenido de redes.
- El repositorio de GitHub **"patrimonio-" está público**: si tiene trabajos de la U o cosas personales, ponerlo privado (Settings > Change visibility > Make private).

---

## 7. Otras decisiones del chat
- Claude Code: se usará más adelante (enero) para bots de verdad (WhatsApp, Telegram), página web de Salma Perfum con catálogo, GitHub y Vercel. El bot de contenido se queda en la app de Claude.
- Se creó aparte el proyecto **"Aprendiendo Claude Code, GitHub y Vercel"** con su ruta de 4 semanas (Claude → GitHub → Claude Code → Vercel). Eso NO se mezcla con este proyecto.
- Moisés autorizó que Claude use su PC (navegador de la app y Chrome) para hacer cosas por él, mostrándole lo que hace. Contraseñas, tarjetas y aceptar términos los hace él.
