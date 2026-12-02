<?php
/**
 * Contenu de démonstration du site (à lancer une fois, en ligne de commande, après wp-local.sh ou sur le serveur).
 *
 *   php setup-content.php /chemin/vers/wordpress [url-du-site]
 *
 * - active le thème ;
 * - importe les photos du thème dans la médiathèque (srcset automatique, remplaçables par le client) ;
 * - crée la page « Accueil » à partir des compositions du thème, dans l'ordre de la maquette ;
 * - règle la page d'accueil, les permaliens, la langue, le titre et le slogan.
 * Relançable : il ne duplique ni les médias ni les contenus. Ajouter les articles de blog au besoin (voir
 * chezsophie-wp/setup/setup-content.php).
 */

// ---------- À adapter au projet ----------
// Un seul tableau au nom distinctif : WordPress écrase ou efface certaines variables globales en se chargeant
// ($wp, $theme, $post…), ce qui casse un script qui les utiliserait.
$artichaud = [
	'theme'    => '__SLUG__',
	'photos'   => [ 'hero.jpg' ],   // fichiers de assets/images/ à mettre dans la médiathèque
	'sections' => [ 'hero' ],       // compositions de patterns/ qui forment l'accueil, dans l'ordre
	'name'     => <<<'TXT'
__NOM__
TXT,
	'tagline'  => '',
];
// -----------------------------------------

$wp_path = rtrim( $argv[1] ?? '', '/' );
$url     = $argv[2] ?? 'http://127.0.0.1:8080';
if ( ! $wp_path || ! file_exists( "$wp_path/wp-load.php" ) ) {
	fwrite( STDERR, "usage : php setup-content.php /chemin/vers/wordpress [url]\n" );
	exit( 1 );
}
$_SERVER['HTTP_HOST']       = parse_url( $url, PHP_URL_HOST ) . ( parse_url( $url, PHP_URL_PORT ) ? ':' . parse_url( $url, PHP_URL_PORT ) : '' );
$_SERVER['REQUEST_URI']     = '/';
$_SERVER['SERVER_PROTOCOL'] = 'HTTP/1.1';
require "$wp_path/wp-load.php";
require_once ABSPATH . 'wp-admin/includes/media.php';
require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/image.php';
wp_set_current_user( 1 );

switch_theme( $artichaud['theme'] );
$theme_dir = get_stylesheet_directory();
// Le thème vient d'être activé dans cette même requête : ses fonctions ne sont pas encore chargées.
if ( ! function_exists( $artichaud['theme'] . '_image' ) ) {
	require_once "$theme_dir/functions.php";
}

// 1. Médiathèque
$media = get_option( $artichaud['theme'] . '_media', [] );
foreach ( $artichaud['photos'] as $file ) {
	if ( ! empty( $media[ $file ] ) && get_post( $media[ $file ] ) ) {
		continue;
	}
	if ( ! file_exists( "$theme_dir/assets/images/$file" ) ) {
		fwrite( STDERR, "$file : absent de assets/images/\n" );
		continue;
	}
	$tmp = wp_tempnam( $file );
	copy( "$theme_dir/assets/images/$file", $tmp );
	$id = media_handle_sideload( [ 'name' => $file, 'tmp_name' => $tmp ], 0 );
	if ( is_wp_error( $id ) ) {
		fwrite( STDERR, "$file : " . $id->get_error_message() . "\n" );
		continue;
	}
	$media[ $file ] = $id;
	echo "média $file → $id\n";
}
update_option( $artichaud['theme'] . '_media', $media, false );

// 2. Page d'accueil construite à partir des compositions (leurs images pointent alors vers la médiathèque)
// Compositions incluses dans une fonction : leurs variables ($photos, $cards…) n'écrasent pas celles du script.
$build = function ( array $slugs ) use ( $theme_dir ): string {
	$html = '';
	foreach ( $slugs as $slug ) {
		ob_start();
		include "$theme_dir/patterns/$slug.php";
		$html .= trim( ob_get_clean() ) . "\n\n";
	}
	return $html;
};
$content = $build( $artichaud['sections'] );
$home    = get_page_by_path( 'accueil', OBJECT, 'page' );
$home_id = wp_insert_post( [
	'ID'           => $home ? $home->ID : 0,
	'post_type'    => 'page',
	'post_status'  => 'publish',
	'post_title'   => 'Accueil',
	'post_name'    => 'accueil',
	'post_content' => wp_slash( $content ),
] );
echo "page Accueil → $home_id\n";

// 3. Réglages (langue : <html lang="fr-FR"> et administration en français)
require_once ABSPATH . 'wp-admin/includes/translation-install.php';
if ( ! in_array( 'fr_FR', get_available_languages(), true ) ) {
	// Échoue dans un conteneur dont le DNS passe par un proxy : wp-local.sh installe alors la langue avec curl.
	wp_download_language_pack( 'fr_FR' );
}
if ( in_array( 'fr_FR', get_available_languages(), true ) ) {
	update_option( 'WPLANG', 'fr_FR' );
}
update_option( 'timezone_string', 'Europe/Paris' );
update_option( 'date_format', 'j F Y' );
update_option( 'show_on_front', 'page' );
update_option( 'page_on_front', $home_id );
update_option( 'blogname', $artichaud['name'] );
update_option( 'blogdescription', $artichaud['tagline'] );
update_option( 'permalink_structure', '/%postname%/' );
flush_rewrite_rules();
foreach ( [ 'hello-world' => 'post', 'sample-page' => 'page' ] as $slug => $type ) {
	if ( $old = get_page_by_path( $slug, OBJECT, $type ) ) {
		wp_delete_post( $old->ID, true );
	}
}
echo "terminé\n";
