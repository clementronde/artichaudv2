<?php
/**
 * Title: La Maison — infos pratiques
 * Slug: chezsophie/maison-infos
 * Categories: chezsophie-pages
 * Description: Trois cartes de couleur (arrivée et départ, séjours, accès) et un bouton vers la réservation.
 * Viewport Width: 1512
 */
$cards = [
	[ 'framboise', 'icon-alps-rose.svg', 'Arrivée &amp; départ', 'Arrivée à partir de 16 h, départ avant 11 h. Sophie vous accueille, vous fait visiter la maison et vous donne ses meilleures adresses.' ],
	[ 'sapin', 'icon-alps-jaune.svg', 'Vos séjours', 'Deux nuits minimum toute l\'année. Ménage de fin de séjour, linge de lit et de toilette compris dans le prix.' ],
	[ 'bleu', 'icon-alps-bleu.svg', 'Accès', 'À environ deux heures de Paris, au cœur du Parc naturel régional du Perche. L\'itinéraire détaillé vous est envoyé à la réservation.' ],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Infos pratiques","patternName":"chezsophie/maison-infos"},"className":"cs-infos cs-container","layout":{"type":"default"}} -->
<section class="wp-block-group cs-infos cs-container"><?php echo chezsophie_section_title( 'Infos pratiques', 'Bon à <em>savoir</em>' ); ?>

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
<!-- /wp:group -->

<!-- wp:buttons {"className":"cs-infos__cta anim-fade"} -->
<div class="wp-block-buttons cs-infos__cta anim-fade"><!-- wp:button {"className":"is-style-dot-framboise"} -->
<div class="wp-block-button is-style-dot-framboise"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/reserver/' ) ); ?>">Voir les disponibilités</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></section>
<!-- /wp:group -->
