# Rutina: actualización semanal del super agente

La corre una tarea programada cada **lunes a las 7:43 a. m. (hora de Colombia)**. También se puede pedir a mano: "corre la rutina semanal".

1. Clonar/actualizar el repo `moisesdalbavanegas-boop/creacion-de-contenido-salma` y leer `CLAUDE.md`, `.claude/agents/salma-super-agente.md` y `aprendizajes/bitacora.md`.
2. **Aprender** (agente `salma-analista` o habilidad `salma-aprender`, con los IDs de `metricas/metricool.md`): métricas de la semana pasada en Metricool (Instagram perfum.salma y TikTok salmaperfum2), mejor hora, anotar en la bitácora y en la pestaña "Aprendizajes" del Sheet.
3. **Tendencias** (habilidad `salma-tendencias`): perfumes virales, audios, formatos, fechas de las próximas 4 semanas, cambios del algoritmo y skills nuevas en GitHub. Guardar en `tendencias/AAAA-MM-DD.md`. Actualizar `conocimiento/` y `catalogo/` si hay algo nuevo.
4. **Ideas** (habilidad `salma-ideas-virales`): plan de la semana con ganchos revisados por `herramientas/gancho.py`. Guardarlo en `contenido/borradores/AAAA-MM-DD-plan-semana.md`.
5. Actualizar `ESTADO.md`. Si cambió una regla de cómo crear, subir versión (`bash scripts/version.sh nueva "..."`).
6. Commit y push a `main` con mensaje en español ("Rutina semanal AAAA-MM-DD: ...").
7. **No publicar ni programar nada.** Dejar todo como borrador y un resumen de 5 líneas, sencillo, para Moisés: qué pegó, qué no, qué hay de nuevo y qué tiene que grabar esta semana.
