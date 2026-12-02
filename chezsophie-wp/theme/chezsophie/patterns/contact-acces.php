<?php
/**
 * Title: Contact — venir au gîte
 * Slug: chezsophie/contact-acces
 * Categories: chezsophie-pages
 * Description: Trois cartes : en voiture, en train, à vélo, et un lien vers la carte.
 * Viewport Width: 1512
 */
$cards = [
	[ 'framboise', 'icon-alps-rose.svg', 'En voiture', 'Environ deux heures depuis Paris. L\'itinéraire détaillé et le code du portail vous sont envoyés avec la confirmation de réservation.' ],
	[ 'sapin', 'icon-alps-jaune.svg', 'En train', 'Gare de Nogent-le-Rotrou, sur la ligne Paris-Montparnasse – Le Mans. Pensez à réserver un taxi pour la fin du trajet.' ],
	[ 'bleu', 'icon-alps-bleu.svg', 'À vélo', 'La Véloscénie, de Paris au Mont-Saint-Michel, traverse le Perche : le gîte est une étape idéale. Un abri à vélos vous attend.' ],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Venir au gîte","patternName":"chezsophie/contact-acces"},"className":"cs-infos cs-container","layout":{"type":"default"}} -->
<section class="wp-block-group cs-infos cs-container"><?php echo chezsophie_section_title( 'Accès', 'Venir au <em>gîte</em>' ); ?>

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
<div class="wp-block-button is-style-dot-framboise"><a class="wp-block-button__link wp-element-button" href="https://www.openstreetmap.org/search?query=Belfor%C3%AAt-en-Perche" target="_blank" rel="noreferrer noopener">Voir sur la carte</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></section>
<!-- /wp:group -->
