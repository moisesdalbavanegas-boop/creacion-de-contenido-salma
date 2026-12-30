---
name: salma-historias
description: Usar para planear historias de Instagram y estados de WhatsApp diarios de Salma Perfum (encuestas, preguntas, cuenta regresiva, lo que se llevó la gente hoy).
---

# Historias y estados de WhatsApp

Las historias no gastan del límite de Metricool y son las que más conversaciones abren. Se suben a mano.

## Secuencia diaria (3 a 5 historias)

1. **Mañana:** foto real del local abriendo + "Ya abrimos, ¿pa' quién es el regalo hoy?" (sticker de pregunta).
2. **Mediodía:** encuesta ("¿Dulce o fresco?", "¿Vainilla o chocolate?") o prueba ("¿Cuál cuesta $6.000?").
3. **Tarde:** "Lo que se llevó la gente hoy" (foto real del mostrador o la bolsa).
4. **Cierre:** oferta del día + sticker de enlace a WhatsApp o "Escríbenos al 315 835 5822".
5. Fechas: sticker de cuenta regresiva (24 dic, 31 dic, Día de la Madre).

## Reglas

- Quien conteste la encuesta o la pregunta → responderle por mensaje (ahí empieza la venta).
- Salmita puede ser la que pregunta (plantilla `mascota/svg/historia.html`).
- El mismo contenido sirve para el estado de WhatsApp.
- **Mientras el local esté en arreglos no van fotos del local** (Moisés, 22-dic): diseños con Salmita, frascos o manos. Lo de "foto real del local" de arriba vuelve cuando él avise.
- Caras de Salmita: feliz, sorprendida, guiño, pensativa, celebrando, emocionada. Si se escribe otra, `salmita.js` ahora avisa con un error (antes salía sin cara).
- Si la historia lleva encuesta, sacar dos imágenes: la de Instagram con el espacio vacío y la de WhatsApp sin él. Ejemplo: `contenido/historias/2026-12-29/generar.js`.
