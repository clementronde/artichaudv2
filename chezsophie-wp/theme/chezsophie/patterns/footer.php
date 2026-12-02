<?php
/**
 * Title: Pied de page — réservation et contact
 * Slug: chezsophie/footer
 * Categories: chezsophie
 * Block Types: core/template-part/footer
 * Inserter: false
 */
$columns = [
	'Navigation' => [ [ 'La Maison', 'la-maison/' ], [ 'Les Activités', 'activites/' ], [ 'Galerie', 'galerie/' ], [ 'Blog', 'blog/' ], [ 'Réservation', 'reserver/' ], [ 'Contact', 'contact/' ] ],
	'Réseaux'    => [ [ 'Instagram', 'https://www.instagram.com/' ], [ 'Youtube', 'https://www.youtube.com/' ], [ 'Facebook', 'https://www.facebook.com/' ] ],
	'Légales'    => [ [ 'Mentions légales', 'mentions-legales/' ], [ 'CGV', 'cgv/' ], [ 'CGU', 'cgu/' ] ],
];
$link = fn( $label, $href ) => str_starts_with( $href, 'http' )
	? sprintf( '<a href="%s" target="_blank" rel="noreferrer noopener">%s</a>', esc_url( $href ), esc_html( $label ) )
	: sprintf( '<a href="%s">%s</a>', esc_url( '#' === $href ? '#' : home_url( '/' . $href ) ), esc_html( $label ) );
?>
<!-- wp:group {"metadata":{"name":"Réservation et contact"},"anchor":"reserver","className":"cs-footer","layout":{"type":"default"}} -->
<div id="reserver" class="wp-block-group cs-footer"><?php echo chezsophie_image( 'footer-bg.jpg', '', 'cs-footer__bg anim-parallax-12' ); ?>

<?php echo chezsophie_image( 'fleur-footer-ext.svg', '', 'cs-footer__flower cs-footer__flower--ext anim-sway-16' ); ?>

<!-- wp:group {"className":"cs-footer__cta","layout":{"type":"default"}} -->
<div class="wp-block-group cs-footer__cta"><!-- wp:heading {"className":"cs-footer__title anim-split"} -->
<h2 class="wp-block-heading cs-footer__title anim-split">Prêt à <em>réserver</em> votre prochain séjour ?</h2>
<!-- /wp:heading -->

<!-- wp:buttons {"className":"anim-fade"} -->
<div class="wp-block-buttons anim-fade"><!-- wp:button {"className":"is-style-sapin"} -->
<div class="wp-block-button is-style-sapin"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/reserver/' ) ); ?>">Je réserve</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"cs-footer__box","layout":{"type":"default"}} -->
<div class="wp-block-group cs-footer__box"><?php echo chezsophie_image( 'fleur-footer.svg', '', 'cs-footer__flower cs-footer__flower--in anim-grow-right anim-sway-16' ); ?>

<!-- wp:group {"className":"cs-footer__grid","layout":{"type":"default"}} -->
<div class="wp-block-group cs-footer__grid"><!-- wp:group {"className":"cs-footer__contact anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-footer__contact anim-stagger"><!-- wp:paragraph {"className":"cs-footer__heading"} -->
<p class="cs-footer__heading"><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Contact</a></p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"cs-footer__lines","layout":{"type":"default"}} -->
<div class="wp-block-group cs-footer__lines"><!-- wp:paragraph -->
<p><a href="mailto:bonjour@chezsophie.fr">bonjour@chezsophie.fr</a></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>12 Chemin des Vignes, 61360 Belforêt en Perche</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p><a href="tel:+33643204417">06 43 20 44 17</a></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"cs-footer__cols anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-footer__cols anim-stagger"><?php foreach ( $columns as $title => $links ) : ?><!-- wp:group {"tagName":"nav","className":"cs-footer__col","layout":{"type":"default"}} -->
<nav class="wp-block-group cs-footer__col"><!-- wp:paragraph {"className":"cs-footer__heading"} -->
<p class="cs-footer__heading"><?php echo esc_html( $title ); ?></p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"cs-footer__lines cs-footer__lines--links","layout":{"type":"default"}} -->
<div class="wp-block-group cs-footer__lines cs-footer__lines--links"><?php foreach ( $links as [ $label, $href ] ) : ?><!-- wp:paragraph -->
<p><?php echo $link( $label, $href ); ?></p>
<!-- /wp:paragraph --><?php endforeach; ?></div>
<!-- /wp:group --></nav>
<!-- /wp:group --><?php endforeach; ?></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<?php echo chezsophie_image( 'logo-footer.svg', 'Chez Sophie', 'cs-footer__logo anim-clip' ); ?>

<!-- wp:paragraph {"className":"cs-footer__credit"} -->
<p class="cs-footer__credit"><a href="https://artichaud-studio.fr" target="_blank" rel="noreferrer noopener">Site réalisé par Artichaud studio</a></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->
