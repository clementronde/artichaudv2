<?php
/**
 * Title: La Maison — équipements
 * Slug: chezsophie/maison-equipements
 * Categories: chezsophie-pages
 * Description: Fond sable, trois colonnes d'équipements (intérieur, extérieur, en famille).
 * Viewport Width: 1512
 */
$groups = [
	'Intérieur'  => [ 'Cuisine entièrement équipée', 'Lave-linge et sèche-linge', 'Wi-Fi dans toute la maison', 'Linge de lit et de toilette fourni', 'Poêle à bois dans le séjour' ],
	'Extérieur'  => [ 'Piscine, de mai à septembre', 'Jacuzzi', 'Terrasse et salon de jardin', 'Barbecue', 'Parking privé' ],
	'En famille' => [ 'Lit et chaise bébé sur demande', 'Jeux de société et livres', 'Jardin clos', 'Ferme de moutons voisine', 'Animaux bienvenus sur demande' ],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Équipements","patternName":"chezsophie/maison-equipements"},"className":"cs-amenities","layout":{"type":"default"}} -->
<section class="wp-block-group cs-amenities"><!-- wp:group {"className":"cs-amenities__inner cs-container","layout":{"type":"default"}} -->
<div class="wp-block-group cs-amenities__inner cs-container"><?php echo chezsophie_section_title( 'Équipements', 'Tout le <em>confort</em>, rien à prévoir' ); ?>

<!-- wp:group {"className":"cs-amenities__groups anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-amenities__groups anim-stagger"><?php foreach ( $groups as $title => $items ) : ?><!-- wp:group {"className":"cs-amenities__group","layout":{"type":"default"}} -->
<div class="wp-block-group cs-amenities__group"><!-- wp:heading {"level":3,"className":"cs-amenities__title"} -->
<h3 class="wp-block-heading cs-amenities__title"><?php echo $title; ?></h3>
<!-- /wp:heading -->

<!-- wp:list {"className":"cs-dots"} -->
<ul class="wp-block-list cs-dots"><?php foreach ( $items as $li ) : ?><!-- wp:list-item -->
<li><?php echo $li; ?></li>
<!-- /wp:list-item --><?php endforeach; ?></ul>
<!-- /wp:list --></div>
<!-- /wp:group --><?php endforeach; ?></div>
<!-- /wp:group --></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
