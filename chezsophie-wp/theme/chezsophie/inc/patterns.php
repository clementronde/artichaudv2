<?php
defined( 'ABSPATH' ) || exit;

/**
 * Bloc Image pour les compositions.
 *
 * Si l'image a été importée dans la médiathèque (option « chezsophie_media » remplie par le script d'installation),
 * le bloc pointe vers la pièce jointe : WordPress ajoute alors srcset et sizes, et le client peut la remplacer.
 * Sinon, il pointe vers le fichier du thème.
 *
 * @param string $file  Nom du fichier dans assets/images/.
 * @param string $alt   Texte alternatif ('' pour une image décorative).
 * @param string $class   Classes CSS du bloc (mise en page et animations).
 * @param string $caption Légende (texte simple), affichée sous l'image ou au survol selon la section.
 */
function chezsophie_image( string $file, string $alt = '', string $class = '', string $caption = '' ): string {
	$media = get_option( 'chezsophie_media', [] );
	$attrs = [ 'linkDestination' => 'none' ];
	$img   = '';

	if ( ! empty( $media[ $file ] ) && wp_attachment_is_image( $media[ $file ] ) ) {
		$id                = (int) $media[ $file ];
		$attrs['id']       = $id;
		$attrs['sizeSlug'] = 'full';
		$src               = wp_get_attachment_image_url( $id, 'full' );
		$img               = sprintf( '<img src="%s" alt="%s" class="wp-image-%d"/>', esc_url( $src ), esc_attr( $alt ), $id );
	} else {
		$img = sprintf( '<img src="%s" alt="%s"/>', esc_url( get_theme_file_uri( 'assets/images/' . $file ) ), esc_attr( $alt ) );
	}

	if ( $class ) {
		$attrs['className'] = $class;
	}

	$classes = trim( 'wp-block-image' . ( isset( $attrs['sizeSlug'] ) ? ' size-full' : '' ) . ( $class ? ' ' . $class : '' ) );

	if ( '' !== $caption ) {
		$img .= '<figcaption class="wp-element-caption">' . esc_html( $caption ) . '</figcaption>';
	}

	return sprintf(
		"<!-- wp:image %s -->\n<figure class=\"%s\">%s</figure>\n<!-- /wp:image -->",
		wp_json_encode( $attrs, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ),
		esc_attr( $classes ),
		$img
	);
}

/** URL d'un fichier image du thème (décors, logos). */
function chezsophie_asset( string $file ): string {
	return esc_url( get_theme_file_uri( 'assets/images/' . $file ) );
}

/**
 * En-tête de page « panneau + photo » (La Maison, Les Activités, Galerie) : même construction que les chapitres de
 * l'accueil, panneau de couleur à gauche, photo verticale à droite (empilés sur mobile).
 *
 * @param array $a slug, name, color (framboise|sapin|marron), kicker, title (HTML autorisé : <em>), lead, img, alt, pos.
 */
function chezsophie_page_hero( array $a ): string {
	$color = $a['color'];
	ob_start();
	?>
<!-- wp:group {"tagName":"section","metadata":{"name":"<?php echo esc_attr( $a['name'] ); ?>","patternName":"<?php echo esc_attr( $a['slug'] ); ?>"},"className":"cs-page-hero cs-page-hero--<?php echo $color; ?>","layout":{"type":"default"}} -->
<section class="wp-block-group cs-page-hero cs-page-hero--<?php echo $color; ?>"><!-- wp:group {"className":"cs-page-hero__panel","layout":{"type":"default"}} -->
<div class="wp-block-group cs-page-hero__panel"><!-- wp:group {"className":"cs-page-hero__text","layout":{"type":"default"}} -->
<div class="wp-block-group cs-page-hero__text"><!-- wp:paragraph {"className":"cs-page-hero__kicker is-intro"} -->
<p class="cs-page-hero__kicker is-intro"><?php echo $a['kicker']; ?></p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":1,"className":"cs-page-hero__title is-intro"} -->
<h1 class="wp-block-heading cs-page-hero__title is-intro"><?php echo $a['title']; ?></h1>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"cs-page-hero__lead is-intro"} -->
<p class="cs-page-hero__lead is-intro"><?php echo $a['lead']; ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"cs-page-hero__media","layout":{"type":"default"}} -->
<div class="wp-block-group cs-page-hero__media"><?php echo chezsophie_image( $a['img'], $a['alt'], 'cs-page-hero__img' . ( isset( $a['pos'] ) ? ' ' . $a['pos'] : '' ) ); ?></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
	<?php
	return trim( ob_get_clean() );
}

/**
 * En-tête de page en bandeau de couleur (Réservation, Contact, Actualités) : titre, chapeau et fleur qui se balance.
 *
 * @param array $a slug, name, color (framboise|sapin|violet), kicker, title (HTML autorisé : <em>), lead.
 */
function chezsophie_page_head( array $a ): string {
	$color = $a['color'];
	ob_start();
	?>
<!-- wp:group {"tagName":"section","metadata":{"name":"<?php echo esc_attr( $a['name'] ); ?>","patternName":"<?php echo esc_attr( $a['slug'] ); ?>"},"className":"cs-page-head cs-page-head--<?php echo $color; ?>","layout":{"type":"default"}} -->
<section class="wp-block-group cs-page-head cs-page-head--<?php echo $color; ?>"><?php echo chezsophie_image( 'fleur-avis.svg', '', 'cs-page-head__flower anim-sway-25' ); ?>

<!-- wp:group {"className":"cs-page-head__inner","layout":{"type":"default"}} -->
<div class="wp-block-group cs-page-head__inner"><!-- wp:paragraph {"className":"cs-page-hero__kicker is-intro"} -->
<p class="cs-page-hero__kicker is-intro"><?php echo $a['kicker']; ?></p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":1,"className":"cs-page-head__title is-intro"} -->
<h1 class="wp-block-heading cs-page-head__title is-intro"><?php echo $a['title']; ?></h1>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"cs-page-hero__lead is-intro"} -->
<p class="cs-page-hero__lead is-intro"><?php echo $a['lead']; ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
	<?php
	return trim( ob_get_clean() );
}

/** Titre de section (sur-titre en pastille, titre serif) réutilisé par les pages intérieures. */
function chezsophie_section_title( string $kicker, string $title, string $class = '' ): string {
	$class = trim( 'cs-section-head ' . $class );
	return '<!-- wp:group {"className":"' . $class . '","layout":{"type":"default"}} -->' . "\n"
		. '<div class="wp-block-group ' . $class . '"><!-- wp:paragraph {"className":"cs-badge"} -->' . "\n"
		. '<p class="cs-badge">' . $kicker . '</p>' . "\n"
		. '<!-- /wp:paragraph -->' . "\n\n"
		. '<!-- wp:heading {"className":"cs-section-title anim-split"} -->' . "\n"
		. '<h2 class="wp-block-heading cs-section-title anim-split">' . $title . '</h2>' . "\n"
		. '<!-- /wp:heading --></div>' . "\n"
		. '<!-- /wp:group -->';
}
