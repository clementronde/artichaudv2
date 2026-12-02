<?php
/**
 * Title: Hero — photo plein écran
 * Slug: chezsophie/hero
 * Categories: chezsophie
 * Description: Grande photo, titre sur trois lignes, bouton de réservation et flèche.
 * Viewport Width: 1512
 */
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Hero","patternName":"chezsophie/hero"},"className":"cs-hero","layout":{"type":"default"}} -->
<section class="wp-block-group cs-hero"><?php echo chezsophie_image( 'hero.jpg', 'Le gîte Chez Sophie au coucher du soleil, entre les arbres', 'cs-hero__media' ); ?>

<!-- wp:group {"className":"cs-hero__content","layout":{"type":"default"}} -->
<div class="wp-block-group cs-hero__content"><!-- wp:heading {"level":1,"className":"cs-hero__title is-intro"} -->
<h1 class="wp-block-heading cs-hero__title is-intro">L'art de vivre au grand air,<br>entre confort absolu<br>et nature sauvage.</h1>
<!-- /wp:heading -->

<!-- wp:buttons {"className":"cs-hero__cta is-intro"} -->
<div class="wp-block-buttons cs-hero__cta is-intro"><!-- wp:button {"className":"is-style-dot-blanc"} -->
<div class="wp-block-button is-style-dot-blanc"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/reserver/' ) ); ?>">Je réserve</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group -->

<?php echo chezsophie_image( 'arrow-down.svg', '', 'cs-hero__arrow is-intro' ); ?></section>
<!-- /wp:group -->
