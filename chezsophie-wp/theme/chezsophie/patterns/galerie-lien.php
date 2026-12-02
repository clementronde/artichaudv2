<?php
/**
 * Title: Lien vers la galerie
 * Slug: chezsophie/galerie-lien
 * Categories: chezsophie-pages
 * Description: Bouton centré « Voir toute la galerie », à placer sous la bande de photos.
 * Viewport Width: 1512
 */
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Lien vers la galerie","patternName":"chezsophie/galerie-lien"},"className":"cs-gallery-link","layout":{"type":"default"}} -->
<section class="wp-block-group cs-gallery-link"><!-- wp:buttons {"className":"anim-fade"} -->
<div class="wp-block-buttons anim-fade"><!-- wp:button {"className":"is-style-dot-framboise"} -->
<div class="wp-block-button is-style-dot-framboise"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/galerie/' ) ); ?>">Voir toute la galerie</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></section>
<!-- /wp:group -->
