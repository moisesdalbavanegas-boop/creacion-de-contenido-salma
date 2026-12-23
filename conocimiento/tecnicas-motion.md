# Técnicas de motion (23-dic-2026) · leer antes de animar

Sacadas del video de @itskeo5 que mandó Moisés ("quiero que vayas aprendiendo a hacer cosas así"). Ficha: `referencias/2026-12-23-itskeo5-motion.md`. Código listo: `plantillas/motion-kit/`.

**La idea grande: no hay cortes. Cada escena nace de un objeto de la escena anterior.** Antes de animar, escribir la cadena: "el punto del ? es una gota → la gota se abre y es un color → del frasco cae otra gota → corre por el barrio → se vuelve pin → el pin arma el local".

| Técnica | Qué se ve | Pieza del kit |
|---|---|---|
| Objeto hilo | Un solo objeto lleva la historia de principio a fin | `dropPath`, `dropGeo`, `toPx` |
| Iris | La escena nueva crece en círculo desde lo que se tocó | `iris` |
| Molde que se arma | Cartón plano que se dobla en 3D y queda hecho caja | `foldBox` |
| Cámara que persigue | Va detrás del objeto y gira suave en las esquinas | `path`, `chase` |
| Ruta que se pinta | El camino queda marcado detrás | `ribbon` |
| Clavado | La cámara se mete en la caja y ahí empieza lo siguiente | cámara + `iris` |
| Letras que viajan | Unas letras de la frase vuelan y forman la marca | `flyLetter` (idea) y escena 4 de la muestra |
| Texto con máscara | Sube desde un borde, renglón por renglón | `title` |
| Rebote corto | Todo llega, se pasa un poquito y se acomoda | `spr` |

## Reglas de ritmo (medidas)
- 60 cuadros por segundo y desenfoque solo en lo rápido: eso es lo que da la fluidez.
- Los cambios de escena duran 0,3 a 0,6 s; luego 0,7 a 1,5 s quieto para leer.
- Máximo 4 palabras por pantalla, letra gigante, 2 colores (uno neutro y uno de marca).
- Fondo limpio, alternando oscuro y claro entre escenas.
- Un sonido por cada cosa que se mueve; el más fuerte va en el cierre.
