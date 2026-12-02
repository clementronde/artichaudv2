<?php
/**
 * Contenu de démonstration du site Chez Sophie (à lancer une fois, en ligne de commande).
 *
 *   php setup-content.php /chemin/vers/wordpress [url-du-site] [playground]
 *
 * - active le thème « chezsophie » ;
 * - importe les photos du thème dans la médiathèque (srcset automatique, remplaçables par le client) ;
 * - crée six articles de blog, la page « Accueil » et les pages intérieures (La Maison, Les Activités, Galerie,
 *   Réservation, Contact, Blog, pages légales) à partir des compositions du thème ;
 * - règle la page d'accueil, les permaliens, le titre et le slogan du site.
 * Relançable : il ne duplique ni les médias ni les contenus.
 */
$wp_path = rtrim( $argv[1] ?? '', '/' );
$host = parse_url( $argv[2] ?? 'http://127.0.0.1:8080', PHP_URL_HOST ) . ( parse_url( $argv[2] ?? 'http://127.0.0.1:8080', PHP_URL_PORT ) ? ':' . parse_url( $argv[2] ?? 'http://127.0.0.1:8080', PHP_URL_PORT ) : '' );
// 3e argument « playground » : WordPress Playground (PHP dans le navigateur, lancé par une requête web et non en
// ligne de commande) : pas de STDERR, et pas de redimensionnement des photos, trop lent dans le navigateur.
$playground = 'playground' === ( $argv[3] ?? '' );
$warn       = fn( string $msg ) => defined( 'STDERR' ) ? fwrite( STDERR, $msg ) : print( $msg );
if ( ! $wp_path || ! file_exists( "$wp_path/wp-load.php" ) ) {
	$warn( "usage : php setup-content.php /chemin/vers/wordpress [url] [playground]\n" );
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

// 1. Médiathèque (dans Playground : photos gardées à leur taille d'origine, sans variantes)
if ( $playground ) {
	add_filter( 'intermediate_image_sizes_advanced', '__return_empty_array' );
	add_filter( 'big_image_size_threshold', '__return_false' );
	add_filter( 'wp_image_editors', '__return_empty_array' );
}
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
		$warn( "$file : " . $id->get_error_message() . "\n" );
		continue;
	}
	$media[ $file ] = $id;
	echo "média $file → $id\n";
}
update_option( 'chezsophie_media', $media, false );

// 2. Articles du blog
$cat_id = function ( string $name ): int {
	$cat = term_exists( $name, 'category' ) ?: wp_insert_term( $name, 'category' );
	return is_array( $cat ) ? (int) $cat['term_id'] : (int) $cat;
};
$p = fn( string $t ) => "<!-- wp:paragraph -->\n<p>$t</p>\n<!-- /wp:paragraph -->";
$h = fn( string $t ) => "<!-- wp:heading -->\n<h2 class=\"wp-block-heading\">$t</h2>\n<!-- /wp:heading -->";
$posts = [
	[
		'title' => 'Respirer le grand air', 'img' => 'blog-3.jpg', 'date' => '2026-10-07 09:00:00', 'cat' => 'Santé',
		'content' => [
			$p( 'Il suffit parfois d’ouvrir une porte-fenêtre pour changer de rythme. Au gîte, la journée commence sur la terrasse, face aux collines du Perche, avec le chant des oiseaux pour seul réveil.' ),
			$h( 'Marcher sans but précis' ),
			$p( 'Les chemins qui partent du gîte traversent prairies, vergers et sous-bois. Pas besoin de carte : on suit les haies, on s’arrête au bord d’un ruisseau, on rentre quand on a faim. Une heure de marche suffit à faire retomber la fatigue de la semaine.' ),
			$h( 'Ralentir, vraiment' ),
			$p( 'Le soir, le ciel se dégage et les étoiles apparaissent par centaines, loin des éclairages de la ville. C’est le moment de couper les écrans, de prolonger le dîner dehors et de laisser le silence faire son œuvre.' ),
		],
	],
	[
		'title' => 'Les bienfaits des vacances à la campagne en famille', 'img' => 'blog-2.jpg', 'date' => '2026-10-21 09:00:00', 'cat' => 'Santé',
		'content' => [
			$p( 'Loin des écrans et du bruit, les enfants retrouvent le goût du dehors : cabanes, chasse aux insectes, visite des moutons de la ferme voisine. Les parents, eux, profitent d’un rythme plus lent.' ),
			$h( 'Du temps ensemble' ),
			$p( 'Sans trajets ni agenda, on partage enfin des journées entières : un pique-nique au bord du chemin, une partie de cartes sur la terrasse, une baignade dans la piscine en fin d’après-midi.' ),
			$h( 'Apprendre sans s’en rendre compte' ),
			$p( 'Reconnaître un arbre, nourrir un agneau, cueillir des mûres : la campagne est un terrain de découverte permanent. Les enfants repartent avec des souvenirs et des questions plein la tête.' ),
		],
	],
	[
		'title' => 'La literie haut de gamme', 'img' => 'blog-1.jpg', 'date' => '2026-11-04 09:00:00', 'cat' => 'Santé',
		'content' => [
			$p( 'Un séjour réussi commence par une bonne nuit. Chaque chambre du gîte est équipée de matelas de grande qualité, d’oreillers moelleux et de linge de lit en coton lavé.' ),
			$h( 'Le choix des matières' ),
			$p( 'Coton, lin et velours : des matières naturelles qui respirent et restent agréables en toute saison. Les couettes sont adaptées à la température de chaque chambre.' ),
			$h( 'Des chambres pensées pour le repos' ),
			$p( 'Rideaux occultants, lampes de chevet douces et salle de bain privative : tout est prévu pour que chacun dorme à son rythme, même les grands lève-tard.' ),
		],
	],
	[
		'title' => 'Que faire dans le Perche le temps d\'un week-end ?', 'img' => 'footer-bg.jpg', 'date' => '2026-09-23 09:00:00', 'cat' => 'Découverte',
		'content' => [
			$p( 'Deux jours suffisent pour tomber sous le charme du Perche. Voici le programme que nous proposons à nos voyageurs pour un premier séjour, sans voiture à rallonge ni réveil matinal.' ),
			$h( 'Samedi : forêt et marché' ),
			$p( 'Commencez par une marche dans la forêt de Bellême, à la fraîche, puis filez au marché d\'un bourg voisin pour remplir le panier du déjeuner : fromages fermiers, pain de campagne, légumes du jour. L\'après-midi se passe au bord de la piscine.' ),
			$h( 'Dimanche : manoirs et cidre' ),
			$p( 'Le dimanche, prenez les petites routes entre les manoirs de pierre blonde, avec un arrêt chez un producteur de cidre et de pommeau. Retour au gîte pour un dernier barbecue face aux collines avant de reprendre la route.' ),
		],
	],
	[
		'title' => 'Une journée à la ferme avec les enfants', 'img' => 'ferme.jpg', 'date' => '2026-09-09 09:00:00', 'cat' => 'Famille',
		'content' => [
			$p( 'Juste à côté du gîte, la ferme de moutons ouvre ses portes aux familles. Une sortie qui ne demande ni voiture ni réservation compliquée, et dont les enfants parlent encore des semaines plus tard.' ),
			$h( 'Approcher le troupeau' ),
			$p( 'Au programme : nourrir les agneaux au biberon au printemps, aider à rentrer le troupeau le soir, découvrir la tonte et le travail de la laine. L\'éleveur répond à toutes les questions, même les plus inattendues.' ),
			$h( 'Nos conseils' ),
			$p( 'Prévoyez des bottes ou de vieilles baskets, un pull même en été et un goûter à partager. La visite se réserve auprès de Sophie, qui vous indique les meilleurs créneaux selon la saison.' ),
		],
	],
	[
		'title' => 'Préparer son séjour au gîte : notre check-list', 'img' => 'galerie-3.jpg', 'date' => '2026-08-26 09:00:00', 'cat' => 'Conseils',
		'content' => [
			$p( 'Linge, ménage, équipements de cuisine : la maison est prête à vous accueillir. Il ne reste que quelques détails à prévoir pour un séjour sans souci.' ),
			$h( 'Ce qui vous attend' ),
			$p( 'Les lits sont faits à votre arrivée, le linge de toilette est fourni et la cuisine est entièrement équipée. Le Wi-Fi fonctionne dans toute la maison et un lit bébé est disponible sur demande.' ),
			$h( 'Ce qu\'il faut emporter' ),
			$p( 'Maillots de bain de mai à septembre, chaussures de marche pour les chemins du Perche, et un sac pour les courses du marché. En hiver, une petite laine pour les soirées au coin du poêle.' ),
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
		'post_category' => [ $cat_id( $post['cat'] ) ],
	] );
	set_post_thumbnail( $id, $media[ $post['img'] ] ?? 0 );
	echo "article « {$post['title']} » → $id\n";
}

// 3. Page d'accueil construite à partir des compositions (incluses dans une fonction : leurs variables locales
//    — $p, $c, $photos… — ne doivent pas écraser celles de ce script)
$build = function ( array $slugs ) use ( $theme_dir ): string {
	$html = '';
	foreach ( $slugs as $slug ) {
		ob_start();
		include "$theme_dir/patterns/$slug.php";
		$html .= trim( ob_get_clean() ) . "\n\n";
	}
	return $html;
};
$content = $build( [ 'hero', 'intro', 'galerie', 'chapitres', 'activites', 'avis', 'blog' ] );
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

// 4. Pages intérieures, chacune composée des compositions du thème (gabarit « Page avec en-tête de couleur »)
$pages = [
	'la-maison' => [ 'La Maison', [ 'maison-entete', 'maison-apercu', 'maison-espaces', 'galerie', 'galerie-lien', 'maison-equipements', 'maison-infos' ] ],
	'activites' => [ 'Les Activités', [ 'activites-entete', 'activites-apercu', 'activites-liste', 'activites-ferme' ] ],
	'galerie'   => [ 'Galerie', [ 'galerie-entete', 'galerie-grille' ] ],
	'reserver'  => [ 'Réservation', [ 'reservation-entete', 'reservation-formulaire', 'reservation-etapes', 'reservation-faq' ] ],
	'contact'   => [ 'Contact', [ 'contact-entete', 'contact-formulaire', 'contact-acces' ] ],
	'paiement'  => [ 'Paiement', [ 'paiement-entete', 'paiement-formulaire' ] ],
];
$page_id = function ( string $slug, string $title, string $content, string $template = '', int $order = 0 ): int {
	$existing = get_page_by_path( $slug, OBJECT, 'page' );
	$id       = wp_insert_post( [
		'ID'            => $existing ? $existing->ID : 0,
		'post_type'     => 'page',
		'post_status'   => 'publish',
		'post_title'    => $title,
		'post_name'     => $slug,
		'post_content'  => wp_slash( $content ),
		'menu_order'    => $order,
		'page_template' => $template,
	] );
	echo "page $title → $id\n";
	return $id;
};
$order = 1;
foreach ( $pages as $slug => [ $title, $sections ] ) {
	$page_id( $slug, $title, $build( $sections ), 'page-immersive', $order++ );
}
$blog_id = $page_id( 'blog', 'Blog', '', '', $order++ );

// Pages légales : textes types à faire valider (les éléments entre crochets sont à compléter)
$legal = [
	'mentions-legales' => [ 'Mentions légales', [
		$h( 'Éditeur du site' ),
		$p( 'Chez Sophie, gîte de charme — [nom et statut de la propriétaire], 12 Chemin des Vignes, 61360 Belforêt-en-Perche. Téléphone : 06 43 20 44 17. E-mail : bonjour@chezsophie.fr. SIRET : [à compléter].' ),
		$p( 'Directrice de la publication : [nom de la propriétaire].' ),
		$h( 'Hébergement' ),
		$p( '[Nom, adresse et téléphone de l\'hébergeur du site].' ),
		$h( 'Conception' ),
		$p( 'Site conçu et réalisé par Artichaud Studio.' ),
		$h( 'Propriété intellectuelle' ),
		$p( 'Les textes, photographies et illustrations de ce site sont protégés par le droit d\'auteur. Toute reproduction sans autorisation écrite est interdite.' ),
		$h( 'Données personnelles' ),
		$p( 'Les informations envoyées par les formulaires de réservation et de contact servent uniquement à répondre à votre demande et à gérer votre séjour. Elles ne sont jamais transmises à des tiers et sont conservées trois ans au plus après le dernier échange. Vous pouvez demander à les consulter, les corriger ou les supprimer en écrivant à bonjour@chezsophie.fr.' ),
		$h( 'Cookies' ),
		$p( 'Ce site n\'utilise pas de cookies de mesure d\'audience ni de publicité.' ),
	] ],
	'cgv' => [ 'Conditions générales de vente', [
		$p( 'Conditions types de location saisonnière, à adapter avec la propriétaire avant la mise en ligne.' ),
		$h( 'Réservation' ),
		$p( 'La réservation se fait en ligne : le voyageur choisit ses dates, accepte les présentes conditions et règle un acompte de 30 % (ou la totalité) sur la page de paiement sécurisée. La réservation est ferme dès le paiement, et confirmée par e-mail.' ),
		$h( 'Prix et paiement' ),
		$p( 'Les prix sont indiqués toutes taxes comprises, linge et ménage de fin de séjour inclus. La taxe de séjour, selon le tarif de la commune, est ajoutée au montant du séjour. Le solde est réglé au plus tard 30 jours avant l\'arrivée ; pour une arrivée plus proche, le séjour est payé en totalité à la réservation. Paiement par carte bancaire, Apple Pay ou Google Pay via notre prestataire de paiement : les coordonnées bancaires ne sont jamais conservées par le site.' ),
		$h( 'Annulation' ),
		$p( 'En cas d\'annulation plus de 30 jours avant l\'arrivée, l\'acompte est remboursé. Au-delà, il reste acquis à la propriétaire, sauf si la maison est relouée pour la même période.' ),
		$h( 'Séjour' ),
		$p( 'Arrivée à partir de 16 h, départ avant 11 h. La maison accueille 8 voyageurs au plus, plus 2 bébés. Une caution de 500 € est demandée à l\'arrivée et rendue au départ après l\'état des lieux.' ),
		$h( 'Litiges' ),
		$p( 'En cas de litige, le voyageur peut recourir gratuitement au médiateur de la consommation : [nom et coordonnées du médiateur].' ),
	] ],
	'cgu' => [ 'Conditions générales d\'utilisation', [
		$h( 'Objet' ),
		$p( 'Les présentes conditions encadrent l\'utilisation du site Chez Sophie, qui présente le gîte et permet d\'envoyer une demande de réservation ou un message.' ),
		$h( 'Contenus' ),
		$p( 'Les informations du site (descriptions, tarifs, disponibilités) sont données à titre indicatif. Seuls la confirmation de réservation et le contrat de location engagent la propriétaire.' ),
		$h( 'Liens' ),
		$p( 'Les liens vers d\'autres sites (réseaux sociaux, cartes) sont fournis pour votre confort ; la propriétaire n\'est pas responsable de leur contenu.' ),
		$h( 'Données personnelles' ),
		$p( 'Voir la rubrique « Données personnelles » des mentions légales.' ),
	] ],
];
foreach ( $legal as $slug => [ $title, $blocks ] ) {
	$page_id( $slug, $title, implode( "\n\n", $blocks ), '', 20 );
}

// 5. Réglages (dont la langue : <html lang="fr-FR">, administration en français)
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
update_option( 'page_for_posts', $blog_id );
update_option( 'posts_per_page', 9 );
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
