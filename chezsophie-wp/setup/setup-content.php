<?php
/**
 * Contenu de démonstration du site Chez Sophie, en ligne de commande ou dans WordPress Playground.
 *
 *   php setup-content.php /chemin/vers/wordpress [url-du-site] [playground]
 *
 * Active le thème « chezsophie », puis lance chezsophie_install_demo() (theme/chezsophie/inc/demo.php) : photos,
 * articles, pages, pages légales et réglages. Chez un hébergeur, le même résultat s'obtient sans ligne de commande :
 * Apparence → Contenu Chez Sophie → « Créer le contenu du site ».
 *
 * 3e argument « playground » : WordPress Playground (PHP dans le navigateur, lancé par une requête web et non en
 * ligne de commande) : pas de STDERR, et photos sans variantes redimensionnées, trop lentes dans le navigateur.
 * Relançable : ne duplique ni les médias ni les contenus.
 */
$wp_path    = rtrim( $argv[1] ?? '', '/' );
$url        = ( $argv[2] ?? '' ) ?: 'http://127.0.0.1:8080';
$playground = 'playground' === ( $argv[3] ?? '' );
if ( ! $wp_path || ! file_exists( "$wp_path/wp-load.php" ) ) {
	$msg = "usage : php setup-content.php /chemin/vers/wordpress [url] [playground]\n";
	defined( 'STDERR' ) ? fwrite( STDERR, $msg ) : print( $msg );
	exit( 1 );
}
$_SERVER['HTTP_HOST']       = parse_url( $url, PHP_URL_HOST ) . ( parse_url( $url, PHP_URL_PORT ) ? ':' . parse_url( $url, PHP_URL_PORT ) : '' );
$_SERVER['REQUEST_URI']     = '/';
$_SERVER['SERVER_PROTOCOL'] = 'HTTP/1.1';
require "$wp_path/wp-load.php";
wp_set_current_user( 1 );

switch_theme( 'chezsophie' );
// Le thème vient d'être activé dans cette même requête : ses fonctions ne sont pas encore chargées.
if ( ! function_exists( 'chezsophie_install_demo' ) ) {
	require_once get_stylesheet_directory() . '/functions.php';
}
foreach ( chezsophie_install_demo( $playground ) as $line ) {
	echo $line, "\n";
}
echo "terminé\n";
