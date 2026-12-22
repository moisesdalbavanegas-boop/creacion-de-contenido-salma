# Reglas de animación de Moisés (22-dic-2026) · se aplican a TODO video animado nuevo

Moisés las mandó numeradas desde el punto 2 (el punto 1 no llegó; preguntarle si hay).

## 2. Animación
- **Easing con un pequeño rebote** al final de cada entrada (spring suave, sin pasarse).
- **Entradas escalonadas**: fondo, personajes, objetos y texto, uno tras otro, no todo junto.
- **Parallax**: fondo, medio y frente se mueven a velocidades distintas.
- **Micro movimiento constante**: nada queda congelado (respiración, flote, parpadeo, brillo).
- **La cámara sigue lo importante**: quien habla, el objeto clave y la reacción.

## Texto
- Aparece con **máscara**, barriendo detrás de un borde. **Nada de pop ni fade.**
- **Máximo 2 líneas por pantalla**, sincronizadas con la voz.
- **Zona segura**: nada importante abajo, donde los botones de la app lo tapan. **El texto va por encima de y≈1180** (en 1080×1920).

## Cómo aplicarlo
- Revisar el video con `herramientas/revisar_cuadros.py` y con el agente `salma-revisor-video`; pedirle que mida también el texto bajo y=1180 y los pop/fade.
- Anotar en `aprendizajes/variedad.md` cómo se resolvió cada punto.
