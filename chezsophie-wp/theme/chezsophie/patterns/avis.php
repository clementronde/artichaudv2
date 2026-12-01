<?php
/**
 * Title: Avis des voyageurs
 * Slug: chezsophie/avis
 * Categories: chezsophie
 * Description: Bande de trois avis qui glisse au défilement, fleur en parallaxe.
 * Viewport Width: 1512
 */
$quote = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercice ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Avis","patternName":"chezsophie/avis"},"anchor":"avis","className":"cs-reviews","layout":{"type":"default"}} -->
<section id="avis" class="wp-block-group cs-reviews"><!-- wp:group {"className":"cs-reviews__head","layout":{"type":"default"}} -->
<div class="wp-block-group cs-reviews__head"><?php echo chezsophie_image( 'fleur-avis.svg', '', 'cs-reviews__flower anim-parallax-18 anim-sway-25' ); ?>

<!-- wp:heading {"className":"cs-reviews__title anim-split"} -->
<h2 class="wp-block-heading cs-reviews__title anim-split">Ce que nos <em>voyageurs</em><br>en pensent</h2>
<!-- /wp:heading --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"cs-reviews__strip","layout":{"type":"default"}} -->
<div class="wp-block-group cs-reviews__strip"><!-- wp:group {"className":"cs-reviews__row anim-drift-m90","layout":{"type":"default"}} -->
<div class="wp-block-group cs-reviews__row anim-drift-m90"><?php for ( $i = 0; $i < 3; $i++ ) : ?><!-- wp:group {"className":"cs-review","layout":{"type":"default"}} -->
<div class="wp-block-group cs-review"><?php echo chezsophie_image( 'icon-quote.svg', '', 'cs-review__quote anim-pop' ); ?>

<?php echo chezsophie_image( 'stars.svg', 'Note : 5 sur 5', 'cs-review__stars' ); ?>

<!-- wp:group {"className":"cs-review__body","layout":{"type":"default"}} -->
<div class="wp-block-group cs-review__body"><!-- wp:paragraph {"className":"cs-review__text"} -->
<p class="cs-review__text"><?php echo $quote; ?></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"cs-review__name"} -->
<p class="cs-review__name">Julie Blanchet</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --><?php endfor; ?></div>
<!-- /wp:group --></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
