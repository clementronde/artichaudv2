<?php
defined( 'ABSPATH' ) || exit;

add_action( 'wp_enqueue_scripts', function () {
	$v   = wp_get_theme()->get( 'Version' );
	$uri = fn( $p ) => get_theme_file_uri( $p );
	$a   = [ 'strategy' => 'defer', 'in_footer' => true ];

	wp_enqueue_style( 'chezsophie', $uri( 'assets/css/site.css' ), [], $v );

	// GSAP (licence gratuite, usage commercial compris) et Lenis, servis depuis le thème.
	wp_register_script( 'gsap', $uri( 'assets/vendor/gsap.min.js' ), [], '3.15.1', $a );
	wp_register_script( 'gsap-scrolltrigger', $uri( 'assets/vendor/ScrollTrigger.min.js' ), [ 'gsap' ], '3.15.1', $a );
	wp_register_script( 'gsap-splittext', $uri( 'assets/vendor/SplitText.min.js' ), [ 'gsap' ], '3.15.1', $a );
	wp_register_script( 'lenis', $uri( 'assets/vendor/lenis.min.js' ), [], '1.3.28', $a );
	wp_enqueue_script( 'chezsophie', $uri( 'assets/js/site.js' ), [ 'gsap', 'gsap-scrolltrigger', 'gsap-splittext', 'lenis' ], $v, $a );
} );

// Tout début du <head> : classe « js » (masquage avant animation, uniquement si JS) et préchargement des polices.
add_action( 'wp_head', function () {
	echo "<script>document.documentElement.classList.add('js')</script>\n";
	foreach ( [ 'PPEditorialOld-Ultralight.woff2', 'GoogleSansFlex.woff2' ] as $font ) {
		printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( get_theme_file_uri( 'assets/fonts/' . $font ) ) );
	}
}, 1 );

// Rideau d'ouverture de la page d'accueil (le logo, puis le rideau se lève sur la maison).
add_action( 'wp_body_open', function () {
	if ( ! is_front_page() ) {
		return;
	}
	printf(
		'<div class="cs-curtain" aria-hidden="true"><img class="cs-curtain__logo" src="%s" alt="" width="119" height="67"></div>',
		esc_url( get_theme_file_uri( 'assets/images/logo.svg' ) )
	);
} );
