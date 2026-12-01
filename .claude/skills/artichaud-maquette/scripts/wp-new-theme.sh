#!/bin/bash
# Crée le thème WordPress d'un projet à partir du socle template-wordpress/ du skill.
#
#   bash wp-new-theme.sh <slug> <préfixe-css> "<Nom du site>" <dossier-projet>
#   ex. bash wp-new-theme.sh chezsophie cs "Chez Sophie" chezsophie-wp
#
# Produit <dossier-projet>/theme/<slug>/ (le thème) et <dossier-projet>/setup/setup-content.php (contenu de démo).
# slug : minuscules et chiffres (sert de nom de dossier, de préfixe PHP et de domaine de traduction).
# préfixe-css : 2 ou 3 lettres, préfixe de toutes les classes maison (cs-hero, cs-nav…).
set -euo pipefail
SLUG=$1; P=$2; NOM=$3; DEST=$4
[[ "$SLUG" =~ ^[a-z][a-z0-9]*$ ]] || { echo "slug invalide : minuscules et chiffres, sans tiret"; exit 1; }
[[ "$P" =~ ^[a-z]{2,3}$ ]] || { echo "préfixe invalide : 2 ou 3 lettres minuscules"; exit 1; }
SRC=$(cd "$(dirname "$0")/../template-wordpress" && pwd)
[ -e "$DEST/theme/$SLUG" ] && { echo "$DEST/theme/$SLUG existe déjà"; exit 1; }
mkdir -p "$DEST/theme" "$DEST/setup"
cp -r "$SRC/theme" "$DEST/theme/$SLUG"
cp "$SRC/setup/setup-content.php" "$DEST/setup/"
NOM_SED=$(printf '%s' "$NOM" | sed 's/[&#\\]/\\&/g')
grep -rlZ -e '__SLUG__' -e '__P__' -e '__NOM__' "$DEST/theme/$SLUG" "$DEST/setup" | xargs -0 sed -i -e "s#__SLUG__#$SLUG#g" -e "s#__P__#$P#g" -e "s#__NOM__#$NOM_SED#g"
echo "thème créé : $DEST/theme/$SLUG"
echo "à faire : couleurs et polices dans theme.json, polices woff2 dans assets/fonts/, photos dans assets/images/,"
echo "          une composition par section dans patterns/, tableau \$artichaud de setup/setup-content.php"
