# Metricool · datos fijos (para no gastar tokens)

No llames `getBrandSettings` ni `getAnalyticsAvailableMetrics`: todo lo que dan ya está aquí.
Si algún día fallan estos IDs, ahí sí vuelve a pedirlos y actualiza este archivo.

- **brandId:** `8478924` · **zona horaria:** `America/Bogota`
- Redes: Instagram `perfum.salma`, TikTok `salmaperfum2`.

## Las 4 llamadas que se hacen (una por formato, solo las columnas útiles)

`getAnalyticsDataByMetrics` con `brandId=8478924`, `from`/`to` en ISO con `-05:00`:

| Formato | metrics |
|---|---|
| TikTok (videos y fotos) | `TKPO02 TKPO05 TKPO06 TKPO07 TKPO11 TKPO08 TKPO09 TKPO10 TKPO23 TKPO13 TKPO15 TKPO16` |
| IG reels | `IGRE02 IGRE03 IGRE11 IGRE23 IGRE12 IGRE21 IGRE07 IGRE10 IGRE27 IGRE30 IGRE24` |
| IG posts del feed | `IGPO02 IGPO03 IGPO07 IGPO14 IGPO28 IGPO15 IGPO27 IGPO08 IGPO13 IGPO29` |
| IG historias | `IGST02 IGST10 IGST11 IGST08 IGST13` |

Qué es cada una: fecha, texto, duración, vistas, alcance, likes, comentarios, compartidos,
guardados, % que vio completo, segundos vistos en promedio, % que vino de "Para ti".
En reels: `IGRE30` = % que se salta en los primeros 3 s (el mejor medidor del gancho).

Mejor hora: `getBestTimeToPostByNetwork` (máx. 1 semana, `timezone=America/Bogota`).
Estado de lo programado (¿falló algo?): `getScheduledPosts` → mirar `providers[].status`.

## Cómo se procesa (paso que ahorra más)

1. Guarda la respuesta tal cual en `metricas/datos/AAAA-MM-DD_<red>.json`.
2. `python3 herramientas/metricas.py metricas/datos/AAAA-MM-DD_*.json --guardar`
3. Usa SOLO el resumen que imprime (15-20 líneas). `--historial` compara con semanas pasadas.

## Ojo (conocido)

- TikTok `TKPO06 = 0` → es un post de fotos (carrusel), no video.
- Guardados de TikTok solo existen para videos desde el 19-nov-2026; vacío ≠ cero.
- 19-dic-2026: los posts del feed y las historias de IG SÍ se publicaron (lo dice `getScheduledPosts`),
  pero Metricool devuelve 0 filas de estadísticas para ellos. Revisar si en Metricool la cuenta de
  Instagram está conectada como profesional y con permisos de estadísticas (reconectar si hace falta).

## Subir imágenes a Metricool (probado 20-dic)

El repo es público, así que una imagen subida a GitHub sirve como `media` en Metricool con su enlace "raw" fijo al commit:
`https://raw.githubusercontent.com/moisesdalbavanegas-boop/creacion-de-contenido-salma/<commit>/<ruta>.png`
Metricool la copia a su servidor. Para cambiar la imagen de un post programado: `updateScheduledPost` con el `id` y `uuid` de `getScheduledPosts` (el id cambia después; el uuid no).

## Plan B: estadísticas de Instagram sin Metricool (probado 20-dic)

(22-dic: Metricool volvió a traer reels y posts de IG después de reconectar; tardó ~3 días. Historias aún en 0.)

Metricool dejó de traer Instagram el 5-dic. Alternativa que sí funciona (Moisés ya tiene sesión abierta en su Chrome):
1. Abrir `https://www.instagram.com/accounts/insights/?timeframe=30` (Panel para profesionales → Insights).
2. Leer: visualizaciones (seguidores / no seguidores), espectadores, interacciones, contenido destacado (por vistas y por interacciones), visitas al perfil, seguidores y horas de actividad.
3. Para un reel o post: abrirlo y mirar likes/compartidos; o en la app "Ver estadísticas".
Meta Business Suite (`business.facebook.com`) pide iniciar sesión: eso lo hace Moisés, nunca el agente.
