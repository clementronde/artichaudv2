<?php
/**
 * Title: En-tête
 * Slug: __SLUG__/header
 * Categories: __SLUG__
 * Block Types: core/template-part/header
 * Inserter: false
 */
?>
<!-- wp:group {"className":"__P__-header","layout":{"type":"default"}} -->
<div class="wp-block-group __P__-header"><!-- wp:group {"className":"__P__-nav","layout":{"type":"default"}} -->
<div class="wp-block-group __P__-nav"><!-- wp:paragraph {"className":"__P__-nav__logo is-intro"} -->
<p class="__P__-nav__logo is-intro"><a href="<?php echo esc_url( home_url( '/#' ) ); ?>"><?php echo esc_html( get_bloginfo( 'name' ) ); ?></a></p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"__P__-nav__links","layout":{"type":"default"}} -->
<div class="wp-block-group __P__-nav__links"><!-- wp:paragraph {"className":"__P__-nav__link is-intro"} -->
<p class="__P__-nav__link is-intro"><a href="<?php echo esc_url( home_url( '/#section' ) ); ?>">Section</a></p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"__P__-nav__cta is-intro"} -->
<div class="wp-block-buttons __P__-nav__cta is-intro"><!-- wp:button {"className":"is-style-principal"} -->
<div class="wp-block-button is-style-principal"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/#contact' ) ); ?>">Contact</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->
