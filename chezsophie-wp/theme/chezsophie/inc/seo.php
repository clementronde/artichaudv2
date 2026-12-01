<?php
defined( 'ABSPATH' ) || exit;

/**
 * Données structurées du gîte (SEO local). Une extension SEO (SEOPress conseillée) gère titres, descriptions et
 * plan du site ; désactiver son propre balisage LocalBusiness pour éviter les doublons.
 */
add_action( 'wp_head', function () {
	if ( ! is_front_page() ) {
		return;
	}
	$data = [
		'@context'  => 'https://schema.org',
		'@type'     => 'LodgingBusiness',
		'name'      => 'Chez Sophie',
		'url'       => home_url( '/' ),
		'email'     => 'bonjour@chezsophie.fr',
		'telephone' => '+33643204417',
		'image'     => get_theme_file_uri( 'assets/images/hero.jpg' ),
		'address'   => [
			'@type'           => 'PostalAddress',
			'streetAddress'   => '12 Chemin des Vignes',
			'postalCode'      => '61360',
			'addressLocality' => 'Belforêt-en-Perche',
			'addressCountry'  => 'FR',
		],
		'amenityFeature' => array_map(
			fn( $n ) => [ '@type' => 'LocationFeatureSpecification', 'name' => $n, 'value' => true ],
			[ 'Piscine', 'Jacuzzi', 'Terrasse', 'Barbecue', '4 chambres avec salle de bain' ]
		),
	];
	echo '<script type="application/ld+json">' . wp_json_encode( $data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "</script>\n";
} );
