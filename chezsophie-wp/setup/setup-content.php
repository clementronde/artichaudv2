<?php
/**
 * Contenu de démonstration du site Chez Sophie (à lancer une fois, en ligne de commande).
 *
 *   php setup-content.php /chemin/vers/wordpress [url-du-site]
 *
 * - active le thème « chezsophie » ;
 * - importe les photos du thème dans la médiathèque (srcset automatique, remplaçables par le client) ;
 * - crée trois articles de blog et la page « Accueil » à partir des compositions du thème ;
 * - règle la page d'accueil, les permaliens, le titre et le slogan du site.
 * Relançable : il ne duplique ni les médias ni les contenus.
 */
$wp_path = rtrim( $argv[1] ?? '', '/' );
$host = parse_url( $argv[2] ?? 'http://127.0.0.1:8080', PHP_URL_HOST ) . ( parse_url( $argv[2] ?? 'http://127.0.0.1:8080', PHP_URL_PORT ) ? ':' . parse_url( $argv[2] ?? 'http://127.0.0.1:8080', PHP_URL_PORT ) : '' );
if ( ! $wp_path || ! file_exists( "$wp_path/wp-load.php" ) ) {
	fwrite( STDERR, "usage : php setup-content.php /chemin/vers/wordpress [url]\n" );
	exit( 1 );
}
$_SERVER['HTTP_HOST'] = $host;
$_SERVER['REQUEST_URI'] = '/';
$_SERVER['SERVER_PROTOCOL'] = 'HTTP/1.1';
require "$wp_path/wp-load.php";
require_once ABSPATH . 'wp-admin/includes/media.php';
require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/image.php';
wp_set_current_user( 1 );

switch_theme( 'chezsophie' );
$theme_dir = get_stylesheet_directory();
// Le thème vient d'être activé dans cette même requête : ses fonctions ne sont pas encore chargées.
if ( ! function_exists( 'chezsophie_image' ) ) {
	require_once "$theme_dir/functions.php";
}

// 1. Médiathèque
$media = get_option( 'chezsophie_media', [] );
$photos = [ 'hero.jpg', 'galerie-1.jpg', 'galerie-2.jpg', 'galerie-3.jpg', 'maison.jpg', 'exterieurs.jpg', 'ferme.jpg', 'blog-1.jpg', 'blog-2.jpg', 'blog-3.jpg', 'footer-bg.jpg' ];
foreach ( $photos as $file ) {
	if ( ! empty( $media[ $file ] ) && get_post( $media[ $file ] ) ) {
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
update_option( 'chezsophie_media', $media, false );

// 2. Articles du blog
$cat = term_exists( 'Santé', 'category' ) ?: wp_insert_term( 'Santé', 'category' );
$cat_id = is_array( $cat ) ? (int) $cat['term_id'] : (int) $cat;
$p = fn( string $t ) => "<!-- wp:paragraph -->\n<p>$t</p>\n<!-- /wp:paragraph -->";
$h = fn( string $t ) => "<!-- wp:heading -->\n<h2 class=\"wp-block-heading\">$t</h2>\n<!-- /wp:heading -->";
$posts = [
	[
		'title' => 'Respirer le grand air', 'img' => 'blog-3.jpg', 'date' => '2026-10-07 09:00:00',
		'content' => [
			$p( 'Il suffit parfois d’ouvrir une porte-fenêtre pour changer de rythme. Au gîte, la journée commence sur la terrasse, face aux collines du Perche, avec le chant des oiseaux pour seul réveil.' ),
			$h( 'Marcher sans but précis' ),
			$p( 'Les chemins qui partent du gîte traversent prairies, vergers et sous-bois. Pas besoin de carte : on suit les haies, on s’arrête au bord d’un ruisseau, on rentre quand on a faim. Une heure de marche suffit à faire retomber la fatigue de la semaine.' ),
			$h( 'Ralentir, vraiment' ),
			$p( 'Le soir, le ciel se dégage et les étoiles apparaissent par centaines, loin des éclairages de la ville. C’est le moment de couper les écrans, de prolonger le dîner dehors et de laisser le silence faire son œuvre.' ),
		],
	],
	[
		'title' => 'Les bienfaits des vacances à la campagne en famille', 'img' => 'blog-2.jpg', 'date' => '2026-10-21 09:00:00',
		'content' => [
			$p( 'Loin des écrans et du bruit, les enfants retrouvent le goût du dehors : cabanes, chasse aux insectes, visite des moutons de la ferme voisine. Les parents, eux, profitent d’un rythme plus lent.' ),
			$h( 'Du temps ensemble' ),
			$p( 'Sans trajets ni agenda, on partage enfin des journées entières : un pique-nique au bord du chemin, une partie de cartes sur la terrasse, une baignade dans la piscine en fin d’après-midi.' ),
			$h( 'Apprendre sans s’en rendre compte' ),
			$p( 'Reconnaître un arbre, nourrir un agneau, cueillir des mûres : la campagne est un terrain de découverte permanent. Les enfants repartent avec des souvenirs et des questions plein la tête.' ),
		],
	],
	[
		'title' => 'La literie haut de gamme', 'img' => 'blog-1.jpg', 'date' => '2026-11-04 09:00:00',
		'content' => [
			$p( 'Un séjour réussi commence par une bonne nuit. Chaque chambre du gîte est équipée de matelas de grande qualité, d’oreillers moelleux et de linge de lit en coton lavé.' ),
			$h( 'Le choix des matières' ),
			$p( 'Coton, lin et velours : des matières naturelles qui respirent et restent agréables en toute saison. Les couettes sont adaptées à la température de chaque chambre.' ),
			$h( 'Des chambres pensées pour le repos' ),
			$p( 'Rideaux occultants, lampes de chevet douces et salle de bain privative : tout est prévu pour que chacun dorme à son rythme, même les grands lève-tard.' ),
		],
	],
];
foreach ( $posts as $post ) {
	$existing = get_page_by_path( sanitize_title( $post['title'] ), OBJECT, 'post' );
	$id = wp_insert_post( [
		'ID'            => $existing ? $existing->ID : 0,
		'post_type'     => 'post',
		'post_status'   => 'publish',
		'post_title'    => $post['title'],
		'post_name'     => sanitize_title( $post['title'] ),
		'post_date'     => $post['date'],
		'post_content'  => implode( "\n\n", $post['content'] ),
		'post_category' => [ $cat_id ],
	] );
	set_post_thumbnail( $id, $media[ $post['img'] ] ?? 0 );
	echo "article « {$post['title']} » → $id\n";
}

// 3. Page d'accueil construite à partir des compositions
$sections = [ 'hero', 'intro', 'galerie', 'chapitres', 'activites', 'avis', 'blog' ];
$content = '';
foreach ( $sections as $slug ) {
	ob_start();
	include "$theme_dir/patterns/$slug.php";
	$content .= trim( ob_get_clean() ) . "\n\n";
}
$home = get_page_by_path( 'accueil', OBJECT, 'page' );
$home_id = wp_insert_post( [
	'ID'           => $home ? $home->ID : 0,
	'post_type'    => 'page',
	'post_status'  => 'publish',
	'post_title'   => 'Accueil',
	'post_name'    => 'accueil',
	'post_content' => wp_slash( $content ),
] );
echo "page Accueil → $home_id\n";

// 4. Réglages (dont la langue : <html lang="fr-FR">, administration en français)
require_once ABSPATH . 'wp-admin/includes/translation-install.php';
if ( ! in_array( 'fr_FR', get_available_languages(), true ) ) {
	$installed = wp_download_language_pack( 'fr_FR' );
	echo $installed ? "langue fr_FR installée\n" : "langue fr_FR : téléchargement impossible (réseau)\n";
}
if ( in_array( 'fr_FR', get_available_languages(), true ) ) {
	update_option( 'WPLANG', 'fr_FR' );
}
update_option( 'timezone_string', 'Europe/Paris' );
update_option( 'date_format', 'j F Y' );
update_option( 'show_on_front', 'page' );
update_option( 'page_on_front', $home_id );
update_option( 'blogname', 'Chez Sophie' );
update_option( 'blogdescription', 'Gîte de charme au cœur du Perche' );
update_option( 'permalink_structure', '/%postname%/' );
flush_rewrite_rules();
foreach ( [ 'hello-world' => 'post', 'sample-page' => 'page' ] as $slug => $type ) {
	if ( $old = get_page_by_path( $slug, OBJECT, $type ) ) {
		wp_delete_post( $old->ID, true );
	}
}
echo "terminé\n";
