<?php
/**
 * Title: Activités — titre fixe et cartes empilées
 * Slug: chezsophie/activites
 * Categories: chezsophie
 * Description: Titre qui reste fixe pendant que les cartes s'empilent, branche fleurie qui pousse puis s'efface.
 * Viewport Width: 1512
 */
$cards = [
	[ 'framboise', 'icon-alps-rose.svg', 'Randonnées &amp; Nature' ],
	[ 'sapin', 'icon-alps-jaune.svg', 'Marchés &amp; Terroir' ],
	[ 'bleu', 'icon-alps-bleu.svg', 'Patrimoine &amp; Culture' ],
];
$text = 'Spacieuse et baignée de lumière, notre maison vous offre tout le confort nécessaire pour des vacances sereines. Elle dispose de 4 chambres élégantes';
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Activités","patternName":"chezsophie/activites"},"anchor":"activites","className":"cs-activities","layout":{"type":"default"}} -->
<section id="activites" class="wp-block-group cs-activities"><!-- wp:group {"className":"cs-activities__inner cs-container","layout":{"type":"default"}} -->
<div class="wp-block-group cs-activities__inner cs-container"><!-- wp:group {"className":"cs-activities__aside","layout":{"type":"default"}} -->
<div class="wp-block-group cs-activities__aside"><!-- wp:group {"className":"cs-activities__sticky","layout":{"type":"default"}} -->
<div class="wp-block-group cs-activities__sticky"><?php echo chezsophie_image( 'fleur-activites.svg', '', 'cs-activities__branch anim-grow anim-sway-22 anim-sticky-fade' ); ?>

<!-- wp:heading {"className":"cs-activities__title anim-split"} -->
<h2 class="wp-block-heading cs-activities__title anim-split">Entre patrimoine, gastronomie<br><em>&amp;</em> grand air</h2>
<!-- /wp:heading --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"cs-activities__list anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-activities__list anim-stagger"><?php foreach ( $cards as [ $color, $icon, $title ] ) : ?><!-- wp:group {"className":"cs-stack__item","layout":{"type":"default"}} -->
<div class="wp-block-group cs-stack__item"><!-- wp:group {"className":"cs-stack__card","layout":{"type":"default"}} -->
<div class="wp-block-group cs-stack__card"><!-- wp:group {"className":"cs-card cs-card--<?php echo $color; ?>","layout":{"type":"default"}} -->
<div class="wp-block-group cs-card cs-card--<?php echo $color; ?>"><?php echo chezsophie_image( $icon, '', 'cs-card__icon' ); ?>

<!-- wp:heading {"level":3,"className":"cs-card__title"} -->
<h3 class="wp-block-heading cs-card__title"><?php echo $title; ?></h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"cs-card__text"} -->
<p class="cs-card__text"><?php echo $text; ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group --><?php endforeach; ?></div>
<!-- /wp:group --></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
