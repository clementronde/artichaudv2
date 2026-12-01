<?php
/**
 * Title: Galerie en boucle
 * Slug: chezsophie/galerie
 * Categories: chezsophie
 * Description: Bande de photos qui défile en boucle et accélère avec le défilement. Classe « cs-gallery__item--wide » pour une photo large.
 * Viewport Width: 1512
 */
$photos = [
	[ 'galerie-1.jpg', 'Le gîte et ses pignons au coucher du soleil', '' ],
	[ 'galerie-2.jpg', 'Portes-fenêtres ouvertes sur les collines et les vignes', ' cs-gallery__item--wide cs-pos-82' ],
	[ 'galerie-3.jpg', 'Chambre au lit cosy et tête de lit cannée', '' ],
	[ 'ferme.jpg', 'Les moutons de la ferme voisine dans le pré', '' ],
	[ 'exterieurs.jpg', 'Le jardin et les extérieurs du gîte', ' cs-gallery__item--wide' ],
	[ 'blog-2.jpg', 'Forêt et collines aux couleurs d’automne', '' ],
	[ 'blog-1.jpg', 'Literie haut de gamme et coussins en velours', ' cs-pos-66' ],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Galerie","patternName":"chezsophie/galerie"},"anchor":"galerie","className":"cs-gallery","layout":{"type":"default"}} -->
<section id="galerie" class="wp-block-group cs-gallery"><!-- wp:group {"className":"cs-gallery__track","layout":{"type":"default"}} -->
<div class="wp-block-group cs-gallery__track"><?php foreach ( $photos as [ $file, $alt, $extra ] ) { echo chezsophie_image( $file, $alt, 'cs-gallery__item' . $extra ) . "\n\n"; } ?></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
