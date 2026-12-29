# Errores y soluciones · REGLAS VIGENTES (leer la sección del tema antes de crear)

Resumen por temas de todo lo que ya salió mal y cómo se arregló. **Cada regla trae todo lo necesario para aplicarla**
(comandos, medidas, nombres). La historia completa de cada caso está en `aprendizajes/errores-detalle.md`
(búscalo con `grep -in "palabra"`; la fecha entre paréntesis te dice cuál fila).

**Qué sección leer:** guion, texto, historia o carrusel → *Tono y marca*. Video → *Voz*, *Video* y *Subir y programar*. Publicar → *Subir y programar*.
Si Moisés dice "como la vez que…" o una regla no alcanza, busca en el detalle antes de decir "no se puede".

**Cuando algo falle o Moisés te corrija, en ese momento:** (1) agrega la fila completa en `errores-detalle.md`; (2) agrega UNA línea con la regla aquí, bajo su tema; (3) haz commit.

## Tono y marca
- **Por ahora NO usar fotos ni videos del local** (Moisés aún lo está adecuando, 22-dic). Usar diseños, Salmita, frascos/productos en fondo limpio, manos, o capturas tipo chat. Volver a lo real cuando él avise.
- **"Ajá" y "mi vida" no a cada rato** (Moisés, 22-dic): casi nada, máximo uno por pieza y nunca en la voz de cada video. Tampoco la frase de Salmita "Ajá, ¿y pa' quién es el regalo?" en cada pieza. Revisar texto, voz y estados antes de mostrar. (22-dic)
- **Nunca** "eche"; sí "ajá", "mi vida". (20-dic)
- **El local abre de 8 a. m. a 6 p. m.: no programar nada a las 6 p. m. ni después; lo mejor, antes de las 4 p. m.** (22-dic, pedido de Moisés)
- **Sin fotos del local** hasta que Moisés termine de adecuarlo: usar diseños con Salmita, frascos de cerca o manos sobre fondo liso. (22-dic)
- **Carruseles con Playwright:** si se reusa la misma página con `setContent`, un `const` en el script falla en la 2.ª imagen (Salmita desaparece sin avisar). Poner el script en un bloque `{}`, y verificar que Salmita mide más de 0 px. (22-dic)
- **Salmita sin cara (pasó el 28 y el 29-dic):** el nombre de la cara estaba mal escrito ("guino" sin ñ). `mascota/svg/salmita.js` ahora acepta "guino" y da error si la cara no existe. Igual, mirar siempre la imagen final. (29-dic)
- **Voz con emoción y humana (pedido de Moisés, 22-dic):** `eleven_v3` con etiquetas de emoción (`[excited]`, `[warm][smiling]`, `[playful]`, `[cheerful]`), estabilidad 0, frases como habla la gente ("¡Ajá!", "mi vida"), velocidad casi natural (atempo 1.04) y comprobar con speech-to-text que diga lo escrito. Pedir una voz a la vez: con varias a la vez da 429. (22-dic)
- **Voz sin eco (pedido de Moisés, 22-dic):** una toma por escena, sin reverberación ni efectos de sala; limpiar con `highpass=90`, `afftdn` y `loudnorm`, y sonidos bajitos (45 %) pa' que no tapen la voz. La duración de cada escena sale de la voz, no al revés. (22-dic)
- Regalo extra = **"ñapa"**, no "yapa" (no es costeño). (22-dic)
- Hashtags solo propios y de tema (#PerfumeTok). Nunca el de la marca original (por ejemplo #baccaratrouge540). (20-dic)
- **Sin música de fondo**, por ahora: solo voz + efectos sutiles. Cada etiqueta, gota, objeto y cambio de escena lleva su sonido (pop, tic, barrido, burbuja, latido) sincronizado con lo que entra. (20 y 21-dic)
- Revisar las fechas escritas dentro de un texto o chat (uno decía "ya es el 24" y salía el 22). (20-dic)

## Voz (ElevenLabs)
- Antes de decir "no se puede", revisa cómo se hizo antes (detalle, bitácora). Con Angela ya nos pasó. (19-dic)
- **Voz de los videos: El Faraón** (22-dic). Solo otra si Moisés la pide; antes fue Angela. Opciones costeñas de la biblioteca: Alejo (Colombian Costeño), Carlos (de la costa). Para videos con energía: **Alejandro, locutor de radio** (id `sDSHR4NP2A6Ol4x03K76`; en la página buscar "Alejandro Energetic Colombian Radio" → Usar; etiqueta [enérgico]). Las voces gringas de fábrica (Jessica, Laura, Bella) no le gustaron. Otras voces usadas después (Federico, Alex): ver `CHANGELOG.md`. (19 y 20-dic)
- **Cómo se genera:** en la PÁGINA de ElevenLabs (De texto a voz), en el Chrome de Moisés; se escribe el guion y salen 2 versiones. La API no deja generar Angela en el plan gratis, pero sí **traerla**: `GET /v1/history` y `GET /v1/history/<id>/audio`. A Moisés no le toca bajar ni mandar nada. Se monta con `herramientas/voz_elevenlabs.py --audio <mp3> --cortes ...` (los cortes salen del speech-to-text, que da el segundo de cada palabra). (19 y 20-dic)
- Dile a Moisés en qué ventana o pestaña quedó ElevenLabs (es un grupo de pestañas aparte). (19-dic)
- **Plan gratis = sin uso comercial:** recordarlo una vez por video (Starter a US$1 el primer mes, hasta el 29-dic). Los créditos se acaban: escribir el texto bien la primera vez; para borrar el texto viejo del editor usar JavaScript (Ctrl+A no lo borra todo). Tras el video 540 quedaban ~230 créditos. (19 y 20-dic)
- **Grabar un guion nuevo por la API:** `python3 herramientas/voz_guion.py contenido/audios/<pieza>` (lee `guion.json`; deja `voz.wav`, `voz.mp3` y `tiempos.json` con cada frase y palabra). Va en bloques largos de 2 o 3 frases, no frase por frase; para repetir un bloque se borra solo ese mp3. Tasharen: estabilidad 0,5, similitud 0,6, sin refuerzo, sin "..." ni `afftdn`. (28-dic)
- **La voz de Tasharen trae un zumbido grave (117 Hz)** que viene de las grabaciones con que se clonó: `"corte_graves": 145` en el guion lo baja sin tocar la voz. Además, bajar 6 dB antes de pasar a wav, porque los picos del mp3 se cortan. (28-dic)
- **Frases y escenas:** 4 a 7 palabras por escena de 3 s. La pantalla muestra el detalle, la voz dice lo clave. La herramienta avisa "NO CABE" y acelera un poquito si hace falta. (19-dic)
- **Cambiar de voz sin rehacer el video:** con el mismo guion, emparejar palabra por palabra los tiempos (speech-to-text) y convertirlos (`warp.json`, `herramientas/tiempos.py`). Se cambia la voz en minutos. (21-dic)
- **Mezclar voz y video:** poner `apad` a la voz, `duration=shortest` en amix y `-t` con la duración del video. Con `-shortest` se pierde el final. (20-dic)

## Video
- **Frasco = foto real** con fondo quitado, no dibujado. Quitar fondo blanco con Python + numpy, rellenando desde los bordes (el floodfill de PIL falló sin avisar). Ya hecho: `plantillas/video-historia-540/public/frasco540.png`. (20-dic)
- **Personas:** no maniquí 3D. Brazos y manos ilustrados en varios tonos de piel (`Brazo` en la plantilla nueva) y piel de cerca. El 3D sirve para escenarios, no para personas. Gancho con un "secreto" que se resuelve al final. (20-dic)
- **3D (Three.js en Remotion):** renderizar con `--gl=swangle` (no `angle`), pasar `herramientas/revisar_cuadros.py` y congelar los cuadros dañados con `freezeframes`. Un cuadro re-renderizado suelto sale con otro tono. Para que la cámara no se corra sola a la escena siguiente, repetir la llave de cámara antes del próximo movimiento. (20-dic)
- **Sin WebGL** cuando el piso de piel desaparezca o salgan mosaicos: perspectiva pre-hecha en Python como imagen, `mask-image` de CSS en vez de `<mask>` SVG, imágenes con `<Img>`. Revisar el video completo comparando cuadros vecinos. (21-dic)
- **Letra:** etiquetas de al menos 48-52 px; subtítulos oscuros sobre fondos claros (el gris sobre beige no se lee); apagar los textos de una escena antes de que entre la siguiente. (21-dic)
- **Formato "captura pequeña + diseño alrededor"** (le gusta): chat como screenshot dentro de un celular y afuera titular, marca y botón. Plantillas: `generar-chat-whatsapp.py` + `generar-marco-celular.py` en `contenido/historias/2026-12-20-al-22/`. (20-dic)
- **Chat que parezca WhatsApp de verdad:** barra verde #008069, fondo #EFEAE2, burbujas blancas (entran) y #D9FDD3 (salen), chulitos azules, hora pequeña, emojis estilo iPhone (PNG de Apple de `raw.githubusercontent.com/iamcal/emoji-data/master/img-apple-160/<código>.png`; el Chrome del servidor pinta emojis de Android). (20-dic)
- **Letra legible en el celular:** dentro de una captura, mínimo ~30 px en la imagen final de 1080×1920. Truco: sacar el chat a 900×1600 y meterlo en un celular de 670 px de ancho. (20-dic)
- **Reglas de animación de Moisés (22-dic):** rebote al final de cada entrada, entradas escalonadas, parallax, micro movimiento, cámara que sigue lo importante, texto con máscara (no pop ni fade), máx. 2 líneas y texto por encima de y≈1180. Detalle: `conocimiento/reglas-animacion-moises.md`.
- **Fotos de internet (22-dic):** solo Wikimedia (upload/commons/en.wikipedia) pasa la red y limita fuerte (429). Bajar de a una con pausa de 20-40 s, URL del original, y reintentar; tarda minutos. No hay foto libre de frascos de marca (ej. Aventus): pedirle a Moisés foto de SU frasco. Si el motor (Playwright) se cae con `IM is not defined`/`EV undefined`, es que se midió antes de cargar la página: esperar `waitForFunction(()=>window.EV)`. En un video de 1080×1920, todo lo importante (incl. fotos y tarjetas) arriba de y≈1180; los hijos de `#hero` miden desde y=600.
- **Tildes en títulos con máscara (28-dic):** el renglón necesita espacio arriba en píxeles (`padding:26px 0 4px;margin-top:-22px`); en `em` no sirve y la tilde de la mayúscula sale mocha. Y lo que entra a escena, que entre de lado: si cae desde arriba tapa el letrero y el título.

## Subir y programar
- **Exportar comprimido** (`-crf 23`, quedan de 3-4 MB y se ven igual): el Drive no deja más de ~7,5 MB por envío. (19-dic)
- **Metricool necesita un enlace público al mp4:** copiar el mp4 a `contenido/publicar/` con `git add -f`, subir y usar la URL raw de GitHub; Metricool lo copia a su servidor. (20-dic)
- **El local abre de 8 a. m. a 6 p. m.** Nada se publica ni se programa después de las 4 p. m. (en una historia o un post tardío nadie llega a tiempo a un local cerrado). Regla de Moisés, 22-dic. Esto manda sobre cualquier "mejor hora" de las métricas.
- **Etiqueta de IA:** todo video con voz de IA se publica con la etiqueta puesta, a mano o por Metricool (`isAiGenerated: true`). Sin ella Instagram puede dejar de recomendarlo. (28-dic)
- **Antes de programar,** revisar que Metricool no esté en el límite (estado ERROR, "account limit") y después comprobar que sí salió. (28-dic)
- **Antes de programar,** mirar `getBestTimeToPostByNetwork` del día (el lunes 21-dic IG y TikTok tenían el pico a las 10 a. m.; Moisés no quería el video en la noche). (20-dic)

## Código
- Al reemplazar texto con Python, verificar que aparece exactamente 1 vez (`assert s.count(a)==1`); un pedazo vacío dañó un archivo entero. La copia del repo lo salvó. (20-dic)

## Cómo trabaja el agente
- **Leer por niveles:** siempre `CLAUDE.md` + `ESTADO.md`; del resto, solo la sección que toca. La bitácora y `errores-detalle.md` se buscan con `grep`, no se leen enteros. (21-dic)
- **`ESTADO.md` no retrocede** al volver a una versión: no forma parte de lo que guarda `version.sh`. (21-dic)
- **Videos de referencia:** antes de crear, `salma-referencia-video`: medir, proponer "tomo / cambio / mi versión" y esperar el "va" de Moisés. (21-dic)
