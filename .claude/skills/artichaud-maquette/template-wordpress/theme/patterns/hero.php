<?php
/**
 * Title: Hero
 * Slug: __SLUG__/hero
 * Categories: __SLUG__
 * Description: Exemple de section : photo plein écran, titre révélé ligne par ligne, bouton.
 * Viewport Width: 1440
 *
 * Règles (voir plateformes/wordpress.md du skill) : blocs core uniquement, classes maison « __P__-… », animations
 * par classes « anim-* » (les blocs core n'acceptent pas d'attributs data-*), metadata.patternName pour que le
 * client modifie textes et images sans toucher à la structure.
 */
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Hero","patternName":"__SLUG__/hero"},"className":"__P__-hero","layout":{"type":"default"}} -->
<section class="wp-block-group __P__-hero"><?php echo __SLUG___image( 'hero.jpg', 'Description de la photo', '__P__-hero__media' ); ?>

<!-- wp:group {"className":"__P__-hero__content","layout":{"type":"default"}} -->
<div class="wp-block-group __P__-hero__content"><!-- wp:heading {"level":1,"className":"__P__-hero__title anim-split"} -->
<h1 class="wp-block-heading __P__-hero__title anim-split">Titre principal du site</h1>
<!-- /wp:heading -->

<!-- wp:buttons {"className":"__P__-hero__cta anim-fade"} -->
<div class="wp-block-buttons __P__-hero__cta anim-fade"><!-- wp:button {"className":"is-style-principal"} -->
<div class="wp-block-button is-style-principal"><a class="wp-block-button__link wp-element-button" href="#contact">Nous contacter</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
