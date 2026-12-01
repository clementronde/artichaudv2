<?php
/**
 * Title: En-tête
 * Slug: chezsophie/header
 * Categories: chezsophie
 * Block Types: core/template-part/header
 * Inserter: false
 */
?>
<!-- wp:group {"className":"cs-header","layout":{"type":"default"}} -->
<div class="wp-block-group cs-header"><!-- wp:group {"className":"cs-nav","layout":{"type":"default"}} -->
<div class="wp-block-group cs-nav"><!-- wp:image {"linkDestination":"custom","className":"cs-nav__logo is-intro"} -->
<figure class="wp-block-image cs-nav__logo is-intro"><a href="<?php echo esc_url( home_url( '/#' ) ); ?>"><img src="<?php echo chezsophie_asset( 'logo.svg' ); ?>" alt="Chez Sophie — retour en haut"/></a></figure>
<!-- /wp:image -->

<!-- wp:group {"className":"cs-nav__links","layout":{"type":"default"}} -->
<div class="wp-block-group cs-nav__links"><!-- wp:paragraph {"className":"cs-nav__link is-intro"} -->
<p class="cs-nav__link is-intro"><a href="<?php echo esc_url( home_url( '/#maison' ) ); ?>">La Maison</a></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"cs-nav__link is-intro"} -->
<p class="cs-nav__link is-intro"><a href="<?php echo esc_url( home_url( '/#activites' ) ); ?>">Les activités</a></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"cs-nav__link is-intro"} -->
<p class="cs-nav__link is-intro"><a href="<?php echo esc_url( home_url( '/#galerie' ) ); ?>">Galerie</a></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"cs-nav__link is-intro"} -->
<p class="cs-nav__link is-intro"><a href="<?php echo esc_url( home_url( '/#blog' ) ); ?>">Blog</a></p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"cs-nav__cta is-intro"} -->
<div class="wp-block-buttons cs-nav__cta is-intro"><!-- wp:button {"className":"is-style-contour"} -->
<div class="wp-block-button is-style-contour"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/#reserver' ) ); ?>">Réserver</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->
