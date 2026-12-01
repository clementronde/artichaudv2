<?php
defined( 'ABSPATH' ) || exit;

add_action( 'wp_enqueue_scripts', function () {
	$v   = wp_get_theme()->get( 'Version' );
	$uri = fn( $p ) => get_theme_file_uri( $p );
	$a   = [ 'strategy' => 'defer', 'in_footer' => true ];

	wp_enqueue_style( '__SLUG__', $uri( 'assets/css/site.css' ), [], $v );

	// GSAP (gratuit, usage commercial compris) et Lenis, servis depuis le thème : jamais chargés dans l'éditeur.
	wp_register_script( 'gsap', $uri( 'assets/vendor/gsap.min.js' ), [], '3.15.1', $a );
	wp_register_script( 'gsap-scrolltrigger', $uri( 'assets/vendor/ScrollTrigger.min.js' ), [ 'gsap' ], '3.15.1', $a );
	wp_register_script( 'gsap-splittext', $uri( 'assets/vendor/SplitText.min.js' ), [ 'gsap' ], '3.15.1', $a );
	wp_register_script( 'lenis', $uri( 'assets/vendor/lenis.min.js' ), [], '1.3.28', $a );
	wp_enqueue_script( '__SLUG__', $uri( 'assets/js/site.js' ), [ 'gsap', 'gsap-scrolltrigger', 'gsap-splittext', 'lenis' ], $v, $a );
} );

// Tout début du <head> : classe « js » (états masqués avant animation, seulement si JS) et préchargement des polices.
add_action( 'wp_head', function () {
	echo "<script>document.documentElement.classList.add('js')</script>\n";
	$fonts = []; // ex. [ 'Titre-Regular.woff2', 'Texte-Variable.woff2' ] : les 1 ou 2 fichiers visibles au premier écran
	foreach ( $fonts as $font ) {
		printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( get_theme_file_uri( 'assets/fonts/' . $font ) ) );
	}
}, 1 );
