<?php
/**
 * Title: La Maison — aperçu et chiffres clés
 * Slug: chezsophie/maison-apercu
 * Categories: chezsophie-pages
 * Description: Paragraphe qui se colore mot à mot, puis quatre chiffres clés.
 * Viewport Width: 1512
 */
$figures = [ [ '04', 'chambres' ], [ '04', 'salles de bain' ], [ '08', 'voyageurs' ], [ '01', 'piscine &amp; jacuzzi' ] ];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Aperçu","patternName":"chezsophie/maison-apercu"},"className":"cs-overview cs-container","layout":{"type":"default"}} -->
<section class="wp-block-group cs-overview cs-container"><!-- wp:paragraph {"className":"cs-overview__text anim-words"} -->
<p class="cs-overview__text anim-words">Spacieuse et baignée de lumière, la maison a été pensée pour se retrouver : un grand séjour ouvert sur la cuisine, des chambres qui préservent l'intimité de chacun et, tout autour, un jardin où le temps <em>ralentit</em>.</p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"cs-figures anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-figures anim-stagger"><?php foreach ( $figures as [ $value, $label ] ) : ?><!-- wp:group {"className":"cs-figure","layout":{"type":"default"}} -->
<div class="wp-block-group cs-figure"><!-- wp:paragraph {"className":"cs-figure__value"} -->
<p class="cs-figure__value"><?php echo $value; ?></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"cs-figure__label"} -->
<p class="cs-figure__label"><?php echo $label; ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --><?php endforeach; ?></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
