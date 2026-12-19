#!/usr/bin/env bash
# Descarga las skills externas recomendadas (ver catalogo/repos-github.md)
# dentro de .claude/skills-externas/ (no se suben al repo, ver .gitignore).
#
# Uso:  bash scripts/instalar-skills-externas.sh          (todo)
#       bash scripts/instalar-skills-externas.sh texto    (solo Instagram/TikTok)
#       bash scripts/instalar-skills-externas.sh video    (solo video/motion)
set -euo pipefail
cd "$(dirname "$0")/.."
DEST=".claude/skills-externas"
mkdir -p "$DEST"
TEXTO=(Jakeschincariol/instagram-agent-skill aaaronmiller/create-viral-content sergebulaev/instagram-skills)
VIDEO=(remotion-dev/skills heygen-com/hyperframes charlie947/motion-graphics-skills Barty-Bart/motion-graphics)
case "${1:-todo}" in
  texto) REPOS=("${TEXTO[@]}") ;;
  video) REPOS=("${VIDEO[@]}") ;;
  *)     REPOS=("${TEXTO[@]}" "${VIDEO[@]}") ;;
esac
for r in "${REPOS[@]}"; do
  dir="$DEST/$(echo "$r" | tr '/' '__')"
  if [ -d "$dir/.git" ]; then
    echo "Actualizando $r"; git -C "$dir" pull --ff-only -q || echo "  (no se pudo actualizar $r)"
  else
    echo "Descargando $r"; git clone --depth 1 -q "https://github.com/$r" "$dir" || echo "  (no se pudo descargar $r)"
  fi
done
# Copia las carpetas que tengan SKILL.md a .claude/skills/externa-<nombre> para que Claude las vea.
find "$DEST" -name SKILL.md -not -path '*/node_modules/*' | while read -r f; do
  d=$(dirname "$f"); n=$(basename "$d")
  [ "$n" = "." ] && continue
  mkdir -p ".claude/skills/externa-$n" && cp -r "$d/." ".claude/skills/externa-$n/"
done
echo "Listo. Las skills externas quedaron en .claude/skills/externa-* (en inglés; el agente las adapta)."
