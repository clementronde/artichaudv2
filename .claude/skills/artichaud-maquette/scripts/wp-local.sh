#!/bin/bash
# WordPress local pour développer et vérifier un thème, sans base de données ni Docker (PHP + SQLite).
#
#   bash wp-local.sh <dossier-du-thème> <dossier-de-travail> [port]
#
# - télécharge WordPress (dernière version) et l'extension SQLite Database Integration ;
# - configure wp-config.php (débogage visible, URL http://127.0.0.1:<port>) et installe le site
#   (identifiant « admin », mot de passe « admin-local-only », local uniquement) ;
# - lie le thème (lien symbolique : les modifications sont visibles tout de suite) ;
# - lance le serveur PHP intégré en arrière-plan.
# Le contenu de démonstration se crée ensuite avec le script propre au projet (ex. chezsophie-wp/setup/setup-content.php).
#
# Prérequis : PHP ≥ 8.1 avec pdo_sqlite, et l'accès réseau à wordpress.org et downloads.wordpress.org
# (à autoriser dans les réglages réseau de l'environnement cloud si besoin).
set -euo pipefail
THEME_DIR=$(cd "$1" && pwd)
WORK=$2
PORT=${3:-8080}
THEME=$(basename "$THEME_DIR")
mkdir -p "$WORK" && WORK=$(cd "$WORK" && pwd)
W="$WORK/wordpress"

if [ ! -f "$W/wp-load.php" ]; then
  curl -sSL -o "$WORK/wp.zip" https://wordpress.org/latest.zip
  curl -sSL -o "$WORK/sqlite.zip" https://downloads.wordpress.org/plugin/sqlite-database-integration.latest-stable.zip
  (cd "$WORK" && unzip -q wp.zip && unzip -q sqlite.zip -d wordpress/wp-content/plugins/)
  P=wp-content/plugins/sqlite-database-integration
  sed -e "s#{SQLITE_IMPLEMENTATION_FOLDER_PATH}#$W/$P#" -e "s#{SQLITE_PLUGIN}#sqlite-database-integration/load.php#" "$W/$P/db.copy" > "$W/wp-content/db.php"
  mkdir -p "$W/wp-content/database"
  cp "$W/wp-config-sample.php" "$W/wp-config.php"
  python3 -I - "$W/wp-config.php" "$PORT" <<'PY'
import sys, secrets
p, port = sys.argv[1], sys.argv[2]
s = open(p).read()
s = s.replace("define( 'DB_NAME', 'database_name_here' );", "define( 'DB_NAME', 'wordpress' );\ndefine( 'DB_DIR', __DIR__ . '/wp-content/database/' );\ndefine( 'DB_FILE', '.ht.sqlite' );")
s = s.replace("define( 'WP_DEBUG', false );", f"define( 'WP_DEBUG', true );\ndefine( 'WP_DEBUG_DISPLAY', true );\ndefine( 'WP_DISABLE_FATAL_ERROR_HANDLER', true );\ndefine( 'WP_HOME', 'http://127.0.0.1:{port}' );\ndefine( 'WP_SITEURL', 'http://127.0.0.1:{port}' );\ndefine( 'DISABLE_WP_CRON', true );\ndefine( 'AUTOMATIC_UPDATER_DISABLED', true );\ndefine( 'WP_ENVIRONMENT_TYPE', 'local' );")
s = s.replace("put your unique phrase here", secrets.token_hex(24))
open(p, "w").write(s)
PY
fi

# Routeur du serveur intégré : fichiers statiques servis tels quels, le reste passe par WordPress
cat > "$WORK/router.php" <<'PHP'
<?php
$root = __DIR__ . '/wordpress';
$path = parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH );
if ( $path !== '/' && file_exists( $root . $path ) && ! is_dir( $root . $path ) ) return false;
if ( is_dir( $root . $path ) && file_exists( $root . rtrim( $path, '/' ) . '/index.php' ) ) { require $root . rtrim( $path, '/' ) . '/index.php'; return; }
$_SERVER['SCRIPT_NAME'] = '/index.php';
require $root . '/index.php';
PHP

# Installation (sans WP-CLI)
cat > "$WORK/install.php" <<'PHP'
<?php
$_SERVER['HTTP_HOST'] = '127.0.0.1:' . ( $argv[1] ?? '8080' ); $_SERVER['REQUEST_URI'] = '/'; $_SERVER['SERVER_PROTOCOL'] = 'HTTP/1.1';
define( 'WP_INSTALLING', true );
require __DIR__ . '/wordpress/wp-load.php';
require_once ABSPATH . 'wp-admin/includes/upgrade.php';
if ( ! is_blog_installed() ) { wp_install( 'Site local', 'admin', 'admin@example.com', false, '', 'admin-local-only' ); }
update_option( 'permalink_structure', '/%postname%/' );
echo 'WordPress ' . get_bloginfo( 'version' ) . " installé\n";
PHP
php "$WORK/install.php" "$PORT" 2>&1 | grep -v sendmail || true

ln -sfn "$THEME_DIR" "$W/wp-content/themes/$THEME"

# Langue française : WordPress refuse de télécharger depuis un hôte qu'il ne résout pas lui-même (cas des
# conteneurs où le DNS passe par un proxy) : on récupère le paquet avec curl.
VER=$(php -r "include '$W/wp-includes/version.php'; echo \$wp_version;")
if [ ! -f "$W/wp-content/languages/fr_FR.mo" ]; then
  mkdir -p "$W/wp-content/languages"
  curl -sSL -o "$WORK/fr_FR.zip" "https://downloads.wordpress.org/translation/core/$VER/fr_FR.zip" && unzip -oq "$WORK/fr_FR.zip" -d "$W/wp-content/languages" || echo "langue fr_FR non installée"
fi

fuser -k "$PORT/tcp" >/dev/null 2>&1 || true
sleep 1
# exec + redirections sur le sous-shell : le serveur ne garde pas la sortie du script ouverte (sinon un pipe reste bloqué)
(cd "$WORK" && PHP_CLI_SERVER_WORKERS=4 exec php -S "127.0.0.1:$PORT" -t wordpress router.php) > "$WORK/server.log" 2>&1 < /dev/null &
disown || true
sleep 2
echo "site : http://127.0.0.1:$PORT  (admin : /wp-admin, admin / admin-local-only)"
echo "thème lié : $THEME — activer et créer le contenu avec le script du projet"
