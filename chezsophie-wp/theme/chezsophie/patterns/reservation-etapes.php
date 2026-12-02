<?php
/**
 * Title: Réservation — comment ça marche
 * Slug: chezsophie/reservation-etapes
 * Categories: chezsophie-pages
 * Description: Trois cartes de couleur : la demande, la confirmation, l'acompte.
 * Viewport Width: 1512
 */
$cards = [
	[ 'framboise', 'icon-alps-rose.svg', '1. Vos dates', 'Choisissez vos dates parmi les nuits disponibles, le nombre de voyageurs et vos options. Le prix s\'affiche en direct.' ],
	[ 'sapin', 'icon-alps-jaune.svg', '2. Le paiement', 'Réglez un acompte de 30 % ou la totalité, par carte, Apple Pay ou Google Pay, sur une page de paiement sécurisée.' ],
	[ 'bleu', 'icon-alps-bleu.svg', '3. La confirmation', 'Votre séjour est réservé aussitôt et confirmé par e-mail. Le solde éventuel se règle un mois avant l\'arrivée.' ],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Comment ça marche","patternName":"chezsophie/reservation-etapes"},"className":"cs-infos cs-container","layout":{"type":"default"}} -->
<section class="wp-block-group cs-infos cs-container"><?php echo chezsophie_section_title( 'Comment ça marche', 'Trois étapes, <em>sans surprise</em>' ); ?>

<!-- wp:group {"className":"cs-cards anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-cards anim-stagger"><?php foreach ( $cards as [ $color, $icon, $title, $text ] ) : ?><!-- wp:group {"className":"cs-card cs-card--<?php echo $color; ?>","layout":{"type":"default"}} -->
<div class="wp-block-group cs-card cs-card--<?php echo $color; ?>"><?php echo chezsophie_image( $icon, '', 'cs-card__icon' ); ?>

<!-- wp:heading {"level":3,"className":"cs-card__title"} -->
<h3 class="wp-block-heading cs-card__title"><?php echo $title; ?></h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"cs-card__text"} -->
<p class="cs-card__text"><?php echo $text; ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --><?php endforeach; ?></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
