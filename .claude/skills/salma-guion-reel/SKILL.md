---
name: salma-guion-reel
description: Usar para escribir el guion de un reel de Instagram o un TikTok de Salma Perfum, con gancho, texto en pantalla, tomas a grabar, tiempos y audio recomendado.
---

> Si el reel es animado o explicativo con voz, sigue `conocimiento/formula-video-animado.md` (40-60 s, voz desde el segundo 0, lista o historia, resumen en 1 línea, "mándaselo a…").

# Guion de reel / TikTok

## Estructura (15 a 35 segundos casi siempre)

1. **Gancho (0–2 s):** frase hablada + texto en pantalla (máx. 6 palabras, distinto al hablado). Algo moviéndose en el primer cuadro.
2. **Promesa cumplida (hasta la mitad):** lo que prometiste, rápido.
3. **Cuerpo:** cambio de toma o de texto cada 2–4 segundos. Ninguna toma quieta más de 4 s.
4. **Prueba real:** el producto, el local, una persona real, el precio.
5. **Cierre / llamada a la acción:** "Ven a la Galería Popular, locales G135 y G136" o "Escríbenos al 315 835 5822".
6. **Bucle:** la última frase conecta con la primera.

## Formato de entrega

Guárdalo en `contenido/borradores/AAAA-MM-DD-nombre.md` con:

```
GANCHO HABLADO: ...
GANCHO EN PANTALLA: ...
| Tiempo | Toma (qué se ve) | Voz (qué se dice) | Texto en pantalla |
AUDIO RECOMENDADO: (nombre del audio en tendencia o "voz + música suave"; se pone desde la app)
QUÉ TIENE QUE GRABAR MOISÉS: (lista corta, con consejos: celular vertical, luz de frente, 10 s por toma)
TEXTO DEL POST: (usar salma-texto-post)
```

Guarda solo las líneas de voz en un `.txt` (una por línea, la primera es el gancho) y revisa:

```bash
python3 herramientas/tiempos.py contenido/borradores/<guion>.txt --meta 30
```

## Consejos de grabación para Moisés (decirlos sencillo)

- Celular vertical, limpia el lente, luz de frente (no a contraluz de la puerta).
- Graba cada toma 2–3 segundos más larga de lo necesario.
- Sonido real del atomizador, del frasco, de la Galería: suma.
- Para gente real: pedir permiso antes de publicar su cara.
