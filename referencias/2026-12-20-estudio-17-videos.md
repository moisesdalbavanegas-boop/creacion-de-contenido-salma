# Estudio de los videos de referencia de Moisés (20-dic-2026)

Moisés mandó 17 enlaces (15 de Instagram y 2 de TikTok). Pidió **no fijarse tanto en el tema** sino en la **fluidez, el motion design, el estilo y el guion**.
Cómo se estudiaron: se bajaron, se transcribió la voz (ElevenLabs) y se sacaron 7 cuadros por video. Cuadros en `referencias/2026-12-20/grid_*.png`.
La fórmula que sale de aquí está en **`conocimiento/formula-video-animado.md`** (eso es lo que se usa al crear).

| Video | Cuenta | Qué es | Dur. | Pal/s | Qué tomamos |
|---|---|---|---|---|---|
| TikTok 7715… | esencia.azteca | Top perfumes "levanta duraznos" | 42 s | 2,6 | Un color de fondo por ítem, frasco al centro, notas en chips abajo, cierre "¿tu #1?" con frasco con "?" |
| TikTok 7716… | mono.entrenador | Espalda: dominadas + remo + face pull | 47 s | 3,1 | "Si solo haces X… pero…" que suma de a una pieza; fondo blanco, un personaje que cambia |
| DectlCLPpXo | sebastianlanka.ia | 4 complementos para Claude | 58 s | 3,0 | "Tiene 4 manías y las pagas tú": problema → 4 soluciones numeradas; estilo pixel/voxel |
| **DexEEAjo4xN** | Resulta que | **Los tips (ver abajo)** | 60 s | 3,4 | Las 3 reglas de los videos virales |
| DfqR2NyNI2l | Naza Sakovich | Adivina el perfume sin ver el frasco | 60 s | 2,7 | Juego de 3 pistas + cuenta regresiva 5-4-3-2-1 + revelación |
| Dg-_Ijhzz4P | Perfumes Indomable (1 M likes) | Dónde aplicarte el perfume | 62 s | 3,2 | "Estás perdiendo tu dinero sin saberlo" + 5 puntos con gotas numeradas; personaje 3D |
| Dg0GF3whVEX | Harue perfumes | Por qué tu perfume no te dura | 67 s | 3,4 | Mito ("no es el pH") → explicación con comparaciones caseras (sartén con aceite) → resumen en 1 línea |
| Dg3lvvhy4Yi / DhHELfeSTYK / Dgftp-ytvHQ | 8bitScience, 1upMechanics | Cómo funciona (rodilla, herida, grapadora) | 26-33 s | sin voz | Pixel art, "rebobinar" y adelantar el tiempo (MINUTES/DAYS), zoom adentro de las cosas |
| DgDnXGAhoKk | Ramiro Cubria | Claude publica un video al día | 65 s | 3,4 | Pasos 1-2-3 con tarjetas tipo app sobre fondo crema |
| DgSpu6nohfW | Perfumes Montana (Colombia) | 5 Odyssey: cuál es el tuyo | 50 s | 2,5 | "Casi todos compran el equivocado"; un ambiente por ocasión (noche, playa, viaje); cierre "compra el de tu plan" |
| DgV_rYQM8qz | Luiz Alcorta | Máquina de reels animados | 28 s | 2,9 | Cortes cada 1,2 s, cada escena un estilo distinto |
| DgdnRbusv7d | Viani | "Si vendes un producto, explícalo así" | 43 s | 2,8 | Frasco atomizador animado al primer segundo |
| DgfzbWKKD8L | Bella Dama | Por qué hay chicas que huelen rico todo el día | 44 s | 3,1 | Rosa, siluetas, estela de olor visible que viaja de una persona a otra |
| **Dgm3Aytj4bP** | **Lummen** | **Historia de La Bomba (Carolina Herrera)** | 49 s | 2,8 | **"¿Sabías que…?" + historia real + pirámide de notas (salida, corazón, fondo) + "envíalo a esa amiga que…"** |
| **DhA4HDHERQG** | **Lummen** | **Khamrah: un perfume pa' cada momento** | 45 s | 2,3 | **Tragamonedas "¿cuál te toca?", contador, resumen en tabla, "JACKPOT"** |

## Los consejos del video de tips (DexEEAjo4xN, "Resulta que")
Mismo canal, misma voz: un video 60 mil vistas y el otro 10,5 millones. Cambiaron 3 cosas:
1. **De qué hablas**: algo que TODO el mundo tiene o está tocando (la pantalla del celular), no algo que pocos tienen (un AirTag). → Para nosotros: el perfume que ya usas, cómo te dura, dónde te lo echas, el regalo de diciembre. No hablar de perfumes raros que nadie conoce.
2. **El primer segundo**: ya tiene que haber algo grande y en movimiento (un dedo gigante tocando la pantalla), nunca una imagen quieta. Ahí la gente decide si se queda.
3. **No lo cuentes, enséñalo**: en vez de decir "un detective en tu bolsillo", se VE. Si decimos "el olor se va volando", se ve el olor saliendo de la piel.
Además: muestra números que suben (60 mil → 10,5 M) como prueba.

## Lo que NO copiamos
Sus frases exactas, su música, sus personajes ni sus marcas. Varios de estos videos se hacen con IA (lo dicen ellos mismos); nosotros hacemos el motion con **fotos reales de los frascos recortadas** + dibujos vectoriales + Salmita, para que no parezca IA.

## Video 18 (DghtUADlbeF, Lummen · Good Girl), mandado aparte: "házmelo similar pero que no parezca copia"
Cuadros en `referencias/2026-12-20/lummen-good-girl.png`. Lo que tiene: foto del frasco al centro sobre fondo claro con un halo del color de cada ítem; título grande con una barra de color detrás; 4 íconos en círculos blancos alrededor del frasco; notas abajo con su nombre y un medidor de "intensidad"; ondas detrás del frasco; sello "¿EQUIVOCADO?"; resumen final en tarjetas; sonidos sutiles en cada cosa que aparece.
Cómo lo hicimos distinto (video 540 v2): cinta inclinada que barre (no barra recta), íconos que GIRAN en órbita, medidor hecho de gotitas, reflejo del frasco en el piso, escenas oscuras de horno intercaladas, Salmita, y diseño de sonido propio (`plantillas/video-historia-540/efectos.py`).
