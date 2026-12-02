<?php
/**
 * Title: Galerie — mosaïque de photos
 * Slug: chezsophie/galerie-grille
 * Categories: chezsophie-pages
 * Description: Mosaïque de photos avec filtres (La maison, Le jardin, Les alentours) et agrandissement plein écran.
 * Classe « cs-cat-maison », « cs-cat-jardin » ou « cs-cat-alentours » sur chaque image pour son filtre.
 * Viewport Width: 1512
 */
$photos = [
	[ 'hero.jpg', 'La maison et ses pignons au coucher du soleil', 'maison' ],
	[ 'galerie-2.jpg', 'Les portes-fenêtres ouvertes sur les collines', 'maison' ],
	[ 'exterieurs.jpg', 'La piscine et ses transats', 'jardin' ],
	[ 'galerie-3.jpg', 'Une chambre et sa tête de lit cannée', 'maison' ],
	[ 'blog-3.jpg', 'La terrasse et la vue sur la vallée', 'jardin' ],
	[ 'blog-2.jpg', 'Un chemin de randonnée en lisière de forêt', 'alentours' ],
	[ 'blog-1.jpg', 'Literie haut de gamme et coussins en velours', 'maison' ],
	[ 'ferme.jpg', 'Les moutons de la ferme voisine', 'alentours' ],
	[ 'footer-bg.jpg', 'Les collines du Perche à l\'automne', 'alentours' ],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Mosaïque","patternName":"chezsophie/galerie-grille"},"className":"cs-mosaic cs-container","layout":{"type":"default"}} -->
<section class="wp-block-group cs-mosaic cs-container"><!-- wp:group {"className":"cs-mosaic__grid","layout":{"type":"default"}} -->
<div class="wp-block-group cs-mosaic__grid"><?php foreach ( $photos as [ $file, $caption, $cat ] ) { echo chezsophie_image( $file, $caption, 'cs-mosaic__item cs-cat-' . $cat, $caption ) . "\n\n"; } ?></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
