# Errores y soluciones (leer SIEMPRE antes de crear o editar)

Cada vez que algo sale mal o Moisés corrige algo, se anota aquí **en ese mismo momento**,
con la solución que funcionó. Así el próximo video no repite el error.

| Fecha | Qué pasó | Solución que funciona |
|---|---|---|
| 2026-12-19 | Se dijo que la voz "Angela - Colombiana" no se podía usar porque la API de ElevenLabs la bloquea en el plan gratis. Moisés recordó que ya la habíamos usado. | **Angela SÍ se puede:** en la PÁGINA de ElevenLabs (De texto a voz), dentro del Chrome de Moisés, se escribe el guion y se genera (salen 2 versiones). Moisés escoge, la baja y la manda. Se monta con `herramientas/voz_elevenlabs.py --audio <mp3> --cortes ...` (los cortes salen del speech-to-text, que da el segundo de cada palabra). Nunca decir "no se puede" sin revisar primero cómo se hizo antes (hilos viejos, bitácora). |
| 2026-12-19 | Se le mostraron voces gringas de fábrica (Jessica, Laura, Bella): no le gustaron. | Voz oficial de Salma: **Angela**. Solo usar otra si Moisés la pide. Opciones costeñas en la biblioteca: Alejo (Colombian Costeño), Carlos (de la costa). |
| 2026-12-19 | Las frases de la voz eran más largas que las escenas y se montaban. | 4 a 7 palabras por escena de 3 s. La pantalla muestra el detalle; la voz dice lo clave. La herramienta avisa "NO CABE" y acelera solo un poquito si hace falta. |
| 2026-12-19 | Se abrió ElevenLabs en una ventana aparte de Chrome y Moisés no la veía. | Al usar su Chrome, decirle claro en qué ventana/pestaña quedó (es un grupo de pestañas aparte). |
| 2026-12-19 | El video de 7,8 MB no se pudo subir al Drive (límite ~7,5 MB por envío) para que Metricool lo tomara. | Exportar los videos para redes ya comprimidos (`-crf 23`, quedan de 3-4 MB y se ven igual). |
| 2026-12-19 | Plan gratis de ElevenLabs = sin uso comercial. | Recordarlo una vez por video. Starter a US$1 el primer mes hasta el 29-dic. |

- **2026-12-20 · Chat falso que no parecía WhatsApp.** Moisés pidió que el chat se vea como WhatsApp de verdad: barra verde #008069, fondo #EFEAE2, burbujas blancas (entran) y #D9FDD3 (salen), chulitos azules, hora pequeña, y **emojis estilo iPhone** (PNG de Apple de `raw.githubusercontent.com/iamcal/emoji-data/master/img-apple-160/<código>.png`; el Chrome del servidor pinta emojis de Android). Plantilla: `contenido/historias/2026-12-20-al-22/generar-chat-whatsapp.py`. Ojo con las fechas dentro del texto (decía "ya es el 24" y sale el 22).
- A Moisés le gusta el formato **"captura pequeña + diseño alrededor"**: el chat como screenshot dentro de un celular, y afuera el titular, la marca y el botón. Plantilla: `generar-chat-whatsapp.py` (saca el chat) + `generar-marco-celular.py` (lo mete en el diseño).
- **Letra legible en el celular:** dentro de una captura, el texto tiene que verse de al menos ~30 px en la imagen final de 1080×1920 (Moisés tuvo que forzar la vista con ~20 px). Truco: sacar el chat a 900×1600 y meterlo en un celular de 670 px de ancho.
