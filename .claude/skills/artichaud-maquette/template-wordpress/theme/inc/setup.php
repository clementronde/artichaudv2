<?php
defined( 'ABSPATH' ) || exit;

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'html5', [ 'style', 'script', 'navigation-widgets' ] );
	// L'éditeur reprend les styles du site ; editor.css retire ce qui gêne l'édition (éléments fixes, carrousels…).
	add_theme_support( 'editor-styles' );
	add_editor_style( 'assets/css/site.css' );
	add_editor_style( 'assets/css/editor.css' );
	// Éditeur épuré : pas de compositions WordPress génériques.
	remove_theme_support( 'core-block-patterns' );
} );

add_filter( 'should_load_remote_block_patterns', '__return_false' );

// Le client garde ses textes et ses images, pas la mise en page : pas de bibliothèque de polices.
add_filter( 'block_editor_settings_all', function ( $settings ) {
	$settings['fontLibraryEnabled'] = false;
	return $settings;
} );

add_action( 'init', function () {
	// Variantes de boutons de la maquette (une par style dessiné) : classes « is-style-<name> » dans site.css.
	register_block_style( 'core/button', [ 'name' => 'principal', 'label' => __( 'Principal', '__SLUG__' ) ] );
	register_block_pattern_category( '__SLUG__', [ 'label' => wp_get_theme()->get( 'Name' ) ] );
} );

// Pas d'emojis convertis en images.
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );

// Apostrophes et guillemets tels que saisis : WordPress remplace sinon ' par ’, ce qui décale les retours à la ligne
// par rapport à la maquette. Retirer ce filtre si la maquette utilise déjà l'apostrophe typographique.
add_filter( 'run_wptexturize', '__return_false' );
