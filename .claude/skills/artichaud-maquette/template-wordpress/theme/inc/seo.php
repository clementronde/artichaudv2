<?php
defined( 'ABSPATH' ) || exit;

/**
 * Données structurées de l'accueil (SEO local). L'extension SEO (SEOPress conseillée) gère titres, descriptions et
 * plan du site ; désactiver son propre balisage LocalBusiness pour éviter les doublons.
 * Type le plus précis possible : LodgingBusiness / BedAndBreakfast (gîte), Restaurant, Plumber, Electrician…
 */
add_action( 'wp_head', function () {
	if ( ! is_front_page() ) {
		return;
	}
	$data = [
		'@context'  => 'https://schema.org',
		'@type'     => 'LocalBusiness',
		'name'      => get_bloginfo( 'name' ),
		'url'       => home_url( '/' ),
		'telephone' => '', // format international : +33…
		'email'     => '',
		'address'   => [
			'@type'           => 'PostalAddress',
			'streetAddress'   => '',
			'postalCode'      => '',
			'addressLocality' => '',
			'addressCountry'  => 'FR',
		],
	];
	$data = array_filter( $data, fn( $v ) => '' !== $v );
	echo '<script type="application/ld+json">' . wp_json_encode( $data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "</script>\n";
} );
