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
 * @param string $class Classes CSS du bloc (mise en page et animations).
 */
function chezsophie_image( string $file, string $alt = '', string $class = '' ): string {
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
