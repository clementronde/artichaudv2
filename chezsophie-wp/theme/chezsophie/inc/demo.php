<?php
/**
 * Contenu de démonstration : pages, articles, photos et réglages du site Chez Sophie.
 *
 * - Apparence → Contenu Chez Sophie : un bouton crée tout en un clic (chez n'importe quel hébergeur, sans SSH) ;
 * - en ligne de commande ou dans WordPress Playground : setup/setup-content.php appelle la même fonction.
 *
 * Crée : les photos du thème dans la médiathèque (remplaçables par la cliente), six articles, la page d'accueil et
 * les pages intérieures construites à partir des compositions du thème, les pages légales ; règle la page
 * d'accueil, la page des articles, les permaliens, la langue, le titre et le slogan.
 * Relançable : ne duplique ni les médias ni les contenus (une page existante est remise à l'état de démonstration).
 */

defined( 'ABSPATH' ) || exit;

/**
 * @param bool $light Photos importées sans variantes redimensionnées (Playground : trop lent dans le navigateur).
 * @return string[] Compte rendu, une ligne par élément créé.
 */
function chezsophie_install_demo( bool $light = false ): array {
	require_once ABSPATH . 'wp-admin/includes/media.php';
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/image.php';
	if ( function_exists( 'set_time_limit' ) ) {
		@set_time_limit( 300 ); // import des photos : quelques dizaines de secondes chez certains hébergeurs
	}
	$log       = [];
	$theme_dir = get_stylesheet_directory();

	// 1. Médiathèque
	if ( $light ) {
		add_filter( 'intermediate_image_sizes_advanced', '__return_empty_array' );
		add_filter( 'big_image_size_threshold', '__return_false' );
		add_filter( 'wp_image_editors', '__return_empty_array' );
	}
	$media  = get_option( 'chezsophie_media', [] );
	$photos = [ 'hero.jpg', 'galerie-1.jpg', 'galerie-2.jpg', 'galerie-3.jpg', 'maison.jpg', 'exterieurs.jpg', 'ferme.jpg', 'blog-1.jpg', 'blog-2.jpg', 'blog-3.jpg', 'footer-bg.jpg' ];
	foreach ( $photos as $file ) {
		if ( ! empty( $media[ $file ] ) && get_post( $media[ $file ] ) ) {
			continue;
		}
		$tmp = wp_tempnam( $file );
		copy( "$theme_dir/assets/images/$file", $tmp );
		$id = media_handle_sideload( [ 'name' => $file, 'tmp_name' => $tmp ], 0 );
		if ( is_wp_error( $id ) ) {
			$log[] = "⚠ photo $file : " . $id->get_error_message();
			continue;
		}
		$media[ $file ] = $id;
		$log[]          = "photo $file";
	}
	update_option( 'chezsophie_media', $media, false );

	// 2. Articles du blog
	$cat_id = function ( string $name ): int {
		$cat = term_exists( $name, 'category' ) ?: wp_insert_term( $name, 'category' );
		return is_array( $cat ) ? (int) $cat['term_id'] : (int) $cat;
	};
	$p     = fn( string $t ) => "<!-- wp:paragraph -->\n<p>$t</p>\n<!-- /wp:paragraph -->";
	$h     = fn( string $t ) => "<!-- wp:heading -->\n<h2 class=\"wp-block-heading\">$t</h2>\n<!-- /wp:heading -->";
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
		$id       = wp_insert_post( [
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
		$log[] = "article « {$post['title']} »";
	}

	// 3. Pages construites à partir des compositions (incluses dans une fonction : leurs variables locales — $p, $c,
	//    $photos… — ne doivent pas écraser celles d'ici)
	$build   = function ( array $slugs ) use ( $theme_dir ): string {
		$html = '';
		foreach ( $slugs as $slug ) {
			ob_start();
			include "$theme_dir/patterns/$slug.php";
			$html .= trim( ob_get_clean() ) . "\n\n";
		}
		return $html;
	};
	$page_id = function ( string $slug, string $title, string $content, string $template = '', int $order = 0 ) use ( &$log ): int {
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
		$log[] = "page « $title »";
		return $id;
	};
	$home_id = $page_id( 'accueil', 'Accueil', $build( [ 'hero', 'intro', 'galerie', 'chapitres', 'activites', 'avis', 'blog' ] ) );
	$pages   = [
		'la-maison' => [ 'La Maison', [ 'maison-entete', 'maison-apercu', 'maison-espaces', 'galerie', 'galerie-lien', 'maison-equipements', 'maison-infos' ] ],
		'activites' => [ 'Les Activités', [ 'activites-entete', 'activites-apercu', 'activites-liste', 'activites-ferme' ] ],
		'galerie'   => [ 'Galerie', [ 'galerie-entete', 'galerie-grille' ] ],
		'reserver'  => [ 'Réservation', [ 'reservation-entete', 'reservation-formulaire', 'reservation-etapes', 'reservation-faq' ] ],
		'contact'   => [ 'Contact', [ 'contact-entete', 'contact-formulaire', 'contact-acces' ] ],
		'paiement'  => [ 'Paiement', [ 'paiement-entete', 'paiement-formulaire' ] ],
	];
	$order   = 1;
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
			$p( 'Les prix sont indiqués toutes taxes comprises, linge et ménage de fin de séjour inclus. La taxe de séjour, selon le tarif de la commune, est ajoutée au montant du séjour. Le solde est réglé au plus tard 30 jours avant l\'arrivée ; pour une arrivée plus proche, le séjour est payé en totalité à la réservation. Paiement par carte bancaire, Apple Pay ou Google Pay via Stripe : les coordonnées bancaires ne sont jamais conservées par le site.' ),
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

	// 4. Réglages (dont la langue : <html lang="fr-FR">, administration en français)
	require_once ABSPATH . 'wp-admin/includes/translation-install.php';
	if ( ! in_array( 'fr_FR', get_available_languages(), true ) ) {
		$log[] = wp_download_language_pack( 'fr_FR' ) ? 'langue française installée' : '⚠ langue française : téléchargement impossible (à installer dans Réglages → Général)';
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
	foreach ( [ 'hello-world' => 'post', 'sample-page' => 'page', 'page-d-exemple' => 'page', 'bonjour-tout-le-monde' => 'post' ] as $slug => $type ) {
		if ( $old = get_page_by_path( $slug, OBJECT, $type ) ) {
			wp_delete_post( $old->ID, true );
		}
	}
	update_option( 'chezsophie_demo_installed', time(), false );
	$log[] = 'réglages : page d\'accueil, articles, permaliens, langue, titre et slogan';
	return $log;
}

/* ---------- Apparence → Contenu Chez Sophie ---------- */

add_action( 'admin_menu', function () {
	add_theme_page( 'Contenu de démonstration', 'Contenu Chez Sophie', 'manage_options', 'chezsophie-demo', 'chezsophie_demo_page' );
} );

add_action( 'admin_post_chezsophie_demo', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Accès refusé.' );
	}
	check_admin_referer( 'chezsophie_demo' );
	$log = chezsophie_install_demo( ! empty( $_POST['rapide'] ) );
	set_transient( 'chezsophie_demo_log_' . get_current_user_id(), $log, HOUR_IN_SECONDS );
	wp_safe_redirect( admin_url( 'themes.php?page=chezsophie-demo&fait=1' ) );
	exit;
} );

function chezsophie_demo_page(): void {
	$log  = isset( $_GET['fait'] ) ? (array) get_transient( 'chezsophie_demo_log_' . get_current_user_id() ) : [];
	$done = (bool) get_option( 'chezsophie_demo_installed' );
	?>
<div class="wrap">
	<h1>Contenu de démonstration Chez Sophie</h1>
	<?php if ( $log ) : ?>
		<div class="notice notice-success"><p><strong>Le site est prêt.</strong> <a href="<?php echo esc_url( home_url( '/' ) ); ?>" target="_blank">Voir le site</a> · <a href="<?php echo esc_url( admin_url( 'options-general.php?page=chezsophie-paiement' ) ); ?>">Activer le paiement Stripe</a></p></div>
		<details style="margin:12px 0 24px"><summary>Détail (<?php echo count( $log ); ?> éléments)</summary><ul style="list-style:disc;margin-left:20px"><?php foreach ( $log as $line ) { printf( '<li>%s</li>', esc_html( $line ) ); } ?></ul></details>
	<?php endif; ?>
	<p style="max-width:720px">Crée en un clic les pages du site (accueil, La Maison, activités, galerie, blog, réservation, paiement, contact, pages légales), six articles et les photos de la maison dans la médiathèque, puis règle la page d'accueil, les permaliens et la langue.</p>
	<p style="max-width:720px"><?php echo $done ? 'Le contenu a déjà été installé. Relancer remet ces pages dans leur état de démonstration (les modifications faites dessus seront perdues) ; les autres pages et les photos ne sont pas touchées.' : 'À faire une fois, juste après avoir activé le thème. Compter entre quelques secondes et une minute selon l\'hébergement.'; ?></p>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<input type="hidden" name="action" value="chezsophie_demo">
		<?php wp_nonce_field( 'chezsophie_demo' ); ?>
		<p><label><input type="checkbox" name="rapide" value="1"> Import rapide des photos (sans les tailles adaptées aux téléphones) : seulement si l'hébergement est très lent</label></p>
		<?php submit_button( $done ? 'Réinstaller le contenu de démonstration' : 'Créer le contenu du site', 'primary', 'submit', false ); ?>
	</form>
</div>
	<?php
}

// Juste après l'activation du thème : rappel pour créer le contenu
add_action( 'admin_notices', function () {
	if ( get_option( 'chezsophie_demo_installed' ) || ! current_user_can( 'manage_options' ) || 'appearance_page_chezsophie-demo' === ( get_current_screen()->id ?? '' ) ) {
		return;
	}
	printf(
		'<div class="notice notice-info"><p><strong>Thème Chez Sophie activé.</strong> Il reste à créer les pages, les articles et les photos du site, en un clic. <a class="button button-primary" href="%s" style="margin-left:8px">Créer le contenu du site</a></p></div>',
		esc_url( admin_url( 'themes.php?page=chezsophie-demo' ) )
	);
} );
