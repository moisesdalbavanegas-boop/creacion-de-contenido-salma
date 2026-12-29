# Video "3 errores con tu perfume" (28-dic-2026)
29,3 s, 60 cuadros por segundo, voz El Faraón. Un aro dorado une las 9 escenas sin cortes. Usa el motor de `plantillas/motion-kit/`.

| Archivo | Qué es |
|---|---|
| `index.html` | Las escenas. Los tiempos salen de `tiempos.json` (`v` = cuándo empieza cada frase, `b` = cambios de escena) |
| `voz.py` / `sonidos.py` | Graba las frases en ElevenLabs / hace los sonidos por código |
| `fotos.sh` / `hacer.sh` | Cuadros sueltos pa' revisar / arma el video completo (unos 4 min) |

```bash
mkdir -p /tmp/mk && (cd /tmp/mk && npm init -y && npm i three @fontsource/poppins); pip install scipy
python3 plantillas/video-3-errores/voz.py /tmp/mk/v
bash plantillas/video-3-errores/fotos.sh 0,3.4,14 /tmp/mk/f    # mirar primero
bash plantillas/video-3-errores/hacer.sh                        # queda en /tmp/mk/final.mp4
```
- **Tildes en títulos con máscara:** el renglón necesita espacio arriba en píxeles (`padding:26px 0 4px`), o la tilde de una mayúscula sale mocha.
- Pa' otra lista de "N errores": cambiar frases, títulos y dibujos. No repetir el aro tal cual.
