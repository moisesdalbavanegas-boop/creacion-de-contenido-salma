# Reel "¿Ya no hueles tu perfume?" · propuesta pa'l sábado 2 de enero, 10 a. m. (falta el sí de Moisés)

Reemplaza a "3 trucos pa'l calor", que solo tiene guion y queda pa' después.
Video: **versión 2** `/mnt/project-files/contenido/publicar-a-mano/2027-01-02-reel-ya-no-hueles-v2.mp4` (52 s, voz Tasharen).
La versión 1 sigue en `/mnt/project-files/2026-12-29-ya-no-hueles-tu-perfume_voz-tasharen_v1.mp4`.

**Qué cambió en la versión 2 (2-ene):** todo bajó un poco, pa' que los botones de Instagram no tapen el título y no quede tanto vacío abajo, y al arrancar sale "Haz estas 3 cosas y ya". Se hizo porque en los 3 últimos reels entre 62 y 74 de cada 100 personas se fueron en los primeros 3 segundos. La voz no se tocó.

- **Por qué el sábado 2:** el video dice "volvemos el 5 de enero". Después del lunes 4 ya no sirve sin cambiarle el final.
- **Qué puede flojear:** la primera frase dura unos 6 s (lo ideal son 3) y eso no se pudo acortar sin volver a grabar la voz. No daña el mensaje; tenerlo en cuenta al medirlo.
- Instagram y TikTok, a mano, con la **etiqueta de contenido hecho con IA** prendida (la voz es de IA).
- Audio: el del video. Si se le pone una canción, muy bajita.

## Texto (IG y TikTok)
Título en TikTok: ¿Ya no hueles tu perfume?

```
¿Ya no hueles tu perfume? Haz estas 3 cosas 👃

No se fue: se aburrió tu nariz. Se acostumbra a un olor que no cambia y tu cerebro deja de contarlo.

1. Tres atomizaciones y listo
2. A un palmo, en el cuello y detrás de las orejas
3. Pregúntale a un amigo, no a tu nariz

Mándaselo al que se baña en perfume 😅

📲 Escríbenos al WhatsApp 315 835 5822
📍 Volvemos el martes 5 de enero: Galería Popular de Valledupar, locales G135 y G136

#Valledupar #PerfumesValledupar #TipsDePerfume #Perfumes #SalmaPerfum
```

Revisado: gancho del texto 96 (fuerte), 5 hashtags, llamada a WhatsApp.

## Cómo se hizo la versión 2 (sin el código del video)
Letrero "Haz estas 3 cosas y ya" en PNG transparente de 1080×160 (Bricolage Grotesque) y este comando:
```
ffmpeg -i v1.mp4 -loop 1 -t 6.2 -framerate 60 -i letrero.png -filter_complex "[0:v]crop=1080:1760:0:0,pad=1080:1920:0:160,fillborders=top=160:mode=smear[a];[1:v]format=rgba,fade=in:st=1.0:d=0.25:alpha=1,fade=out:st=5.6:d=0.25:alpha=1[p];[a][p]overlay=0:1455:eof_action=pass:enable='lt(t,5.9)',format=yuv420p[v]" -map "[v]" -map 0:a -c:v libx264 -crf 17 -c:a copy -movflags +faststart v2.mp4
```
