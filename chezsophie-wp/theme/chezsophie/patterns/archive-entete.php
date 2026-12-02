<?php
/**
 * Title: Catégorie — en-tête
 * Slug: chezsophie/archive-entete
 * Categories: chezsophie-pages
 * Inserter: false
 * Description: Bandeau violet des pages de catégorie : le titre affiche la catégorie en cours.
 */
?>
<!-- wp:group {"tagName":"section","className":"cs-page-head cs-page-head--violet","layout":{"type":"default"}} -->
<section class="wp-block-group cs-page-head cs-page-head--violet"><?php echo chezsophie_image( 'fleur-avis.svg', '', 'cs-page-head__flower anim-sway-25' ); ?>

<!-- wp:group {"className":"cs-page-head__inner","layout":{"type":"default"}} -->
<div class="wp-block-group cs-page-head__inner"><!-- wp:paragraph {"className":"cs-page-hero__kicker is-intro"} -->
<p class="cs-page-hero__kicker is-intro">Catégorie</p>
<!-- /wp:paragraph -->

<!-- wp:query-title {"type":"archive","className":"cs-page-head__title is-intro"} /-->

<!-- wp:paragraph {"className":"cs-page-hero__lead is-intro"} -->
<p class="cs-page-hero__lead is-intro">Tous nos articles sur ce thème.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
