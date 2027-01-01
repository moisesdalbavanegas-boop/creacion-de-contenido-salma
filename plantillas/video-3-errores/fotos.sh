#!/bin/bash
# fotos sueltas: bash fotos.sh 0,1.5,3 carpeta
cd "$(dirname "$0")/../.."; BASE=plantillas/video-3-errores PAGINA=index.html TIEMPOS=plantillas/video-3-errores/tiempos.json RAPIDO='[]' KIT_WORK=${KIT_WORK:-/tmp/mk} node plantillas/motion-kit/render.js --fotos "$1" "$2"
