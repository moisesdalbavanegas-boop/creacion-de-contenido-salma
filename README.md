# Salma Perfum · Super agente de contenido 🧴✨

El "cerebro" que crea contenido para Instagram (**@perfum.salma**) y TikTok (**@salmaperfum2**) de **Salma Perfum**, la perfumería de la **Galería Popular de Valledupar** (locales G135-G136 · WhatsApp 315 835 5822).

Su meta: **que más gente conozca la perfumería y venga al local.**

## ¿Qué es esto, en palabras sencillas?

- Es una carpeta en GitHub con **todo lo que el agente sabe y cómo trabaja**: las reglas de la marca, los trucos para que un video pegue, sus "habilidades" (manuales para cada tarea) y unas herramientas que revisan el trabajo antes de mostrártelo.
- El agente es **Claude**. Cuando Claude abre esta carpeta, lee `CLAUDE.md` y se vuelve el super agente de Salma.
- **Aprende solo**: cada semana revisa en Metricool cómo le fue a lo publicado, busca qué está de moda y lo anota aquí. Así cada semana sabe un poquito más.
- **Nada se publica sin tu sí.** Él prepara, tú apruebas.

## ¿Qué sabe hacer?

| Le dices… | Él hace… |
|---|---|
| "¿Qué publico esta semana?" | Plan con ideas, ganchos calificados y qué tienes que grabar. |
| "Hazme el guion del reel de X" | Guion con tiempos, tomas, texto en pantalla y audio recomendado. |
| "Escríbeme el texto del post" | Texto con hashtags, revisado. |
| "Hazme un carrusel / una historia / un diseño" | Lo diseña en Canva, Adobe o HTML con los colores de la marca. |
| "Hazme un video animado con Salmita" | Video vertical con Remotion o HyperFrames. |
| "¿Cómo nos fue?" | Revisa Metricool y te dice en 3 frases qué pegó y qué cambiar. |
| "¿Qué está de moda?" | Busca perfumes virales, audios y fechas. |

## Lo que corre solo (tareas programadas)

- **Todos los días, 6:47 a. m.**: prepara el borrador del contenido del día + historias y estado de WhatsApp.
- **Cada lunes, 7:43 a. m.**: revisa resultados, busca tendencias, actualiza lo que sabe y arma el plan de la semana.

Las instrucciones exactas están en `rutinas/`.

## Herramientas de revisión (para el agente)

```bash
python3 herramientas/gancho.py "gancho 1" "gancho 2"        # califica la primera frase del video (0 a 100)
python3 herramientas/tiempos.py guion.txt --meta 30          # mide cuánto dura cada frase del reel
python3 herramientas/texto_post.py texto.txt                 # revisa el texto del post
bash scripts/instalar-skills-externas.sh                     # baja las skills de GitHub recomendadas
```

## Carpetas

- `CLAUDE.md` – reglas que nunca se rompen.
- `.claude/agents/` – el super agente.
- `.claude/skills/` – sus 9 habilidades.
- `conocimiento/` – negocio, marca, Salmita, ganchos, formatos, algoritmo 2026, fechas.
- `herramientas/` – revisores de ganchos, tiempos y textos.
- `catalogo/` – los repos de GitHub que se revisaron y cuáles usamos.
- `mascota/` – Salmita (SVG, piezas para imprimir, fuente del video).
- `plantillas/` – plantillas de video probadas.
- `aprendizajes/` – bitácora de qué funcionó y qué no.
- `tendencias/` – lo que se encuentra cada semana.
- `contenido/borradores/` – piezas esperando tu aprobación.
- `rutinas/` – lo que hacen las tareas programadas.

## Créditos

Ideas de ganchos y herramientas adaptadas de [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT) y [aaaronmiller/create-viral-content](https://github.com/aaaronmiller/create-viral-content) (MIT). Lista completa en `catalogo/repos-github.md`.

## Novedades v1.1: analista de métricas y versiones

- **"¿Cómo nos fue?"** → el agente `salma-analista` revisa Metricool, te dice qué pegó, qué no y qué hacer. Usa un modelo más barato y datos fijos, así gasta menos.
- **`ESTADO.md`**: una página con todo lo importante de hoy. El agente la lee primero.
- **Versiones**: cada mejora tiene número (mira `VERSION` y `CHANGELOG.md`). Si algo sale mal, dile "vuelve a la versión anterior" y él corre `bash scripts/version.sh volver v1.0`. Eso regresa sus reglas y habilidades, pero no borra lo que ya se hizo.

```bash
python3 herramientas/metricas.py metricas/datos/*.json --guardar   # resumen de métricas
python3 herramientas/metricas.py --historial                       # comparar con semanas pasadas
bash scripts/version.sh lista                                      # ver versiones
```
