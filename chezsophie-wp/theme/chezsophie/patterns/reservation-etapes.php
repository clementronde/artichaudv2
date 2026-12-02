<?php
/**
 * Title: Réservation — comment ça marche
 * Slug: chezsophie/reservation-etapes
 * Categories: chezsophie-pages
 * Description: Trois cartes de couleur : la demande, la confirmation, l'acompte.
 * Viewport Width: 1512
 */
$cards = [
	[ 'framboise', 'icon-alps-rose.svg', '1. Votre demande', 'Choisissez vos dates et le nombre de voyageurs, puis envoyez votre demande. Rien n\'est encore à payer.' ],
	[ 'sapin', 'icon-alps-jaune.svg', '2. La confirmation', 'Sophie vérifie la disponibilité et vous répond sous 24 heures par e-mail, avec le contrat de location.' ],
	[ 'bleu', 'icon-alps-bleu.svg', '3. L\'acompte', 'Un acompte de 30 % valide la réservation. Le solde est réglé un mois avant votre arrivée.' ],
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
