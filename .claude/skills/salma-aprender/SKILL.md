---
name: salma-aprender
description: Usar para revisar cómo le fue a las publicaciones de Salma Perfum en Metricool, sacar lecciones sencillas y anotarlas en la bitácora y en el Sheet, para que el próximo contenido salga mejor.
---

# Aprender de los resultados

## Qué mirar (en orden de importancia para Salma)

1. **Mensajes al WhatsApp / DMs y ventas con "Vengo por Salmita"** (preguntarle a Moisés: es lo único que Metricool no ve).
2. **Compartidos (envíos)** y **guardados**: dicen si el contenido sirvió.
3. **Retención / tiempo de reproducción** en reels y TikTok: si la gente se va en el segundo 2, el gancho falló.
4. **Alcance** y **visitas al perfil**.
5. Likes: lo último.

## Pasos

1. Con los IDs fijos de `metricas/metricool.md` (no pidas la lista de métricas), saca los últimos 7 días: TikTok, IG reels, IG posts del feed e IG historias (4 llamadas). Guarda cada respuesta en `metricas/datos/` y corre `python3 herramientas/metricas.py metricas/datos/<archivos> --guardar`. Trabaja con ese resumen. Si un formato sale en 0, revisa `getScheduledPosts` antes de concluir (puede que falló o que Metricool no trae sus datos).
2. Arma un ranking: la mejor y la peor pieza de la semana, y por qué crees que pasó (gancho, hora, formato, tema).
3. Pide la mejor hora para publicar en cada red.
4. Escribe en `aprendizajes/bitacora.md` (arriba, lo más nuevo):

```
## Semana del AAAA-MM-DD
- Lo que mejor funcionó: ... (dato)
- Lo que no funcionó: ... (dato)
- Por qué creemos: ...
- Qué cambiamos la próxima semana: ...
- Mejor hora: IG ..., TikTok ...
```

5. Copia el resumen en la pestaña `Aprendizajes` del Sheet (fecha, pieza, red, métrica clave, lección, acción).
6. Actualiza la sección de métricas de `ESTADO.md`.
7. Cuéntale a Moisés en 3 frases sencillas: qué pegó, qué no, y qué vamos a hacer distinto.
