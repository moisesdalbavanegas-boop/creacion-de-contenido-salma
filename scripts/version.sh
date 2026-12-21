#!/usr/bin/env bash
# Versiones del super agente de Salma Perfum.
#   bash scripts/version.sh actual              -> qué versión está corriendo
#   bash scripts/version.sh lista               -> todas las versiones guardadas y qué traía cada una
#   bash scripts/version.sh nueva "qué cambió"  -> guarda la versión siguiente (v1.1 -> v1.2)
#   bash scripts/version.sh volver v1.0         -> vuelve el "cerebro" a esa versión
#
# Cada versión es una copia comprimida del "cerebro" en versiones/vX.Y.tar.gz (unos 50 KB):
# reglas, habilidades, herramientas, conocimiento, rutinas y plantillas (sin fotos ni videos).
# "Volver" NO borra lo que ya se hizo (borradores, videos, métricas, tendencias, bitácora).
# Nada se pierde: volver crea un commit nuevo, así que se puede regresar hacia adelante.
# (Se usan copias y no "tags" de git porque desde aquí GitHub no deja subir tags.)
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
# ESTADO.md NO va en el cerebro: es el estado de hoy; al volver a una versión vieja no debe regresar a pendientes viejos.
CEREBRO=(.claude CLAUDE.md herramientas conocimiento rutinas plantillas scripts)
SIN=(--exclude='*.png' --exclude='*.jpg' --exclude='*.mp4' --exclude='*.mp3' --exclude='__pycache__')

subir() {
  [ -n "${SIN_SUBIR:-}" ] && return 0
  git push -u origin HEAD || echo "Ojo: no se pudo subir a GitHub; quedó guardado aquí."
}
anotar() {  # pone una entrada arriba del todo en CHANGELOG.md
  { echo "## $1"; echo "- $2"; echo; } > /tmp/_cl
  awk 'NR==FNR{n=n $0 "\n"; next} /^## / && !h {printf "%s", n; h=1} {print}' /tmp/_cl CHANGELOG.md > /tmp/_cl2
  mv /tmp/_cl2 CHANGELOG.md
}
ultima() { ls versiones/v*.tar.gz 2>/dev/null | sed 's|versiones/||; s|.tar.gz||' | sort -V | tail -1; }

case "${1:-actual}" in
  actual) echo "Versión actual: $(cat VERSION)" ;;
  lista)  ls versiones/v*.tar.gz | sed 's|versiones/||; s|.tar.gz||' | sort -rV
          echo "Qué traía cada una: CHANGELOG.md" ;;
  nueva)
    msg="${2:?Escribe qué cambió: version.sh nueva \"...\"}"
    base=$(ultima); base=${base#v}; may=${base%%.*}; men=${base#*.}
    v="v${may}.$((men + 1))"
    echo "$v" > VERSION
    anotar "$v · $(date +%F)" "$msg"
    tar czf "versiones/$v.tar.gz" "${SIN[@]}" "${CEREBRO[@]}" VERSION CHANGELOG.md
    git add -A && git commit -qm "Versión $v: $msg"
    echo "Guardada $v"; subir ;;
  volver)
    v="${2:?¿A cuál? Mira: version.sh lista}"
    [ -f "versiones/$v.tar.gz" ] || { echo "No existe $v. Hay: $(ls versiones | tr '\n' ' ')"; exit 1; }
    cp scripts/version.sh /tmp/_version.sh   # esta herramienta siempre se queda, para poder regresar
    for p in "${CEREBRO[@]}"; do   # borra solo los archivos de texto; fotos y videos se quedan
      [ -e "$p" ] && find "$p" -type f ! -name '*.png' ! -name '*.jpg' ! -name '*.mp4' ! -name '*.mp3' ! -path '.claude/settings.json' -delete
    done
    tar xzf "versiones/$v.tar.gz" "${CEREBRO[@]}" 2>/dev/null || tar xzf "versiones/$v.tar.gz" --exclude=ESTADO.md --exclude=CHANGELOG.md --exclude=VERSION
    git checkout -- CHANGELOG.md 2>/dev/null || true
    cp /tmp/_version.sh scripts/version.sh
    echo "$v (restaurada el $(date +%F))" > VERSION
    anotar "Vuelta a $v · $(date +%F)" "Se regresó el cerebro del agente a $v. Lo hecho (borradores, métricas, bitácora) se conserva."
    git add -A && git commit -qm "Volver a $v" && echo "Listo: el agente volvió a $v"; subir ;;
  *) sed -n 2,6p "$0" ;;
esac
