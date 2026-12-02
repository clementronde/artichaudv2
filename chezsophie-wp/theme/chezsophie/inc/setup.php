<?php
defined( 'ABSPATH' ) || exit;

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'html5', [ 'style', 'script', 'navigation-widgets' ] );
	// L'éditeur reprend les styles du site, sans les états masqués des animations.
	add_theme_support( 'editor-styles' );
	add_editor_style( 'assets/css/site.css' );
	add_editor_style( 'assets/css/editor.css' );
	// Éditeur épuré : pas de compositions WordPress génériques.
	remove_theme_support( 'core-block-patterns' );
} );

add_filter( 'should_load_remote_block_patterns', '__return_false' );

// Le client garde ses textes et ses images, pas la mise en page : bibliothèque de polices et styles responsive fermés.
add_filter( 'block_editor_settings_all', function ( $settings ) {
	$settings['fontLibraryEnabled'] = false;
	return $settings;
} );

// Variantes de boutons de la maquette.
add_action( 'init', function () {
	register_block_style( 'core/button', [ 'name' => 'dot-blanc', 'label' => __( 'Pastille, fond blanc', 'chezsophie' ) ] );
	register_block_style( 'core/button', [ 'name' => 'dot-framboise', 'label' => __( 'Pastille, fond framboise', 'chezsophie' ) ] );
	register_block_style( 'core/button', [ 'name' => 'contour', 'label' => __( 'Contour clair', 'chezsophie' ) ] );
	register_block_style( 'core/button', [ 'name' => 'sapin', 'label' => __( 'Vert sapin', 'chezsophie' ) ] );

	register_block_pattern_category( 'chezsophie', [ 'label' => __( 'Chez Sophie', 'chezsophie' ) ] );
	register_block_pattern_category( 'chezsophie-pages', [ 'label' => __( 'Chez Sophie — pages intérieures', 'chezsophie' ) ] );
} );

// Temps de lecture au format de la maquette : « 10min ».
add_filter( 'render_block_core/post-time-to-read', function ( $html ) {
	return preg_replace_callback( '/>([^<]*?)(\d+)\s*(minutes?|min)\b[^<]*</u', fn( $m ) => '>' . $m[2] . 'min<', $html );
} );

// Pas d'emojis convertis en images.
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );

// Apostrophes et guillemets tels que saisis (la maquette utilise l'apostrophe droite) : pas de conversion automatique.
add_filter( 'run_wptexturize', '__return_false' );

// Liens écrits « /blog/ » dans les gabarits HTML (qui ne peuvent pas appeler home_url()) : adresse complète du site,
// pour fonctionner aussi dans un sous-dossier ou dans l'aperçu statique.
add_filter( 'render_block', function ( $html ) {
	if ( false === strpos( $html, 'href="/' ) ) {
		return $html;
	}
	return preg_replace( '#href="/(?!/)#', 'href="' . esc_url( home_url( '/' ) ), $html );
} );

// Pages de catégorie : « Santé » plutôt que « Catégorie : Santé » (le bandeau affiche déjà « Catégorie »).
add_filter( 'get_the_archive_title_prefix', '__return_empty_string' );

// Sur un article, la liste « À lire aussi » ne reprend pas l'article affiché.
add_filter( 'query_loop_block_query_vars', function ( $query ) {
	if ( is_singular( 'post' ) ) {
		$query['post__not_in'] = array_merge( $query['post__not_in'] ?? [], [ get_queried_object_id() ] );
	}
	return $query;
} );

// Extraits des cartes d'articles : sans « […] ».
add_filter( 'excerpt_more', fn() => '…' );

// Classe « cs-page-<slug> » sur les pages : styles propres à une page (ex. pas d'appel à réserver sur la page Paiement).
add_filter( 'body_class', function ( $classes ) {
	if ( is_page() ) {
		$classes[] = 'cs-page-' . sanitize_html_class( get_post_field( 'post_name', get_queried_object_id() ) );
	}
	return $classes;
} );
