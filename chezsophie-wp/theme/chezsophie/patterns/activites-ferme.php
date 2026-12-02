<?php
/**
 * Title: Les Activités — la ferme voisine
 * Slug: chezsophie/activites-ferme
 * Categories: chezsophie-pages
 * Description: Grand panneau vert sapin et photo (même construction que les chapitres de l'accueil), bouton de réservation.
 * Viewport Width: 1512
 */
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"La ferme voisine","patternName":"chezsophie/activites-ferme"},"className":"cs-chapter cs-chapter--ferme cs-chapter--static","layout":{"type":"default"}} -->
<section class="wp-block-group cs-chapter cs-chapter--ferme cs-chapter--static"><!-- wp:group {"className":"cs-chapter__panel","layout":{"type":"default"}} -->
<div class="wp-block-group cs-chapter__panel"><!-- wp:group {"className":"cs-chapter__text anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-chapter__text anim-stagger"><!-- wp:paragraph {"className":"cs-chapter__badge cs-chapter__badge--wide"} -->
<p class="cs-chapter__badge cs-chapter__badge--wide">Au gîte</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"className":"cs-chapter__title"} -->
<h2 class="wp-block-heading cs-chapter__title">La <em>Ferme</em> voisine</h2>
<!-- /wp:heading -->

<!-- wp:group {"className":"cs-chapter__body","layout":{"type":"default"}} -->
<div class="wp-block-group cs-chapter__body"><!-- wp:paragraph -->
<p>Pour une immersion totale au cœur de la vie rurale, profitez de votre séjour pour <strong>visiter la ferme de moutons</strong> située juste à côté du gîte.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Petits et grands approchent le troupeau, apprennent le métier d'éleveur et partagent un moment simple et authentique au grand air. La visite se réserve auprès de Sophie, au moment de votre arrivée.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:buttons {"className":"cs-chapter__cta"} -->
<div class="wp-block-buttons cs-chapter__cta"><!-- wp:button {"className":"is-style-contour"} -->
<div class="wp-block-button is-style-contour"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/reserver/' ) ); ?>">Réserver un séjour</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"cs-chapter__media","layout":{"type":"default"}} -->
<div class="wp-block-group cs-chapter__media"><?php echo chezsophie_image( 'ferme.jpg', 'Le troupeau de moutons de la ferme voisine dans le pré', 'cs-chapter__img anim-clip' ); ?></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
