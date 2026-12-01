<?php
/**
 * Title: La Maison, Les Extérieurs, La Ferme
 * Slug: chezsophie/chapitres
 * Categories: chezsophie
 * Description: Trois chapitres épinglés : chaque panneau monte et recouvre le précédent au défilement (empilés sur mobile).
 * Viewport Width: 1512
 */
$chapters = [
	[
		'id' => 'la-maison', 'mod' => 'maison', 'n' => '01', 'title' => 'La <em>Maison</em>',
		'img' => 'maison.jpg', 'alt' => 'Portes-fenêtres en bois ouvertes sur la terrasse et les collines', 'flower' => true,
		'body' => [
			'Spacieuse et baignée de lumière, notre maison vous offre tout le confort nécessaire pour des vacances sereines. Elle dispose de <strong>4 chambres élégantes</strong>, chacune dotée de sa propre salle de bain pour préserver l\'intimité de chacun, dont une <strong>suite parentale avec terrasse</strong> privative.',
			'Côté vie, profitez d\'un vaste séjour chaleureux ouvert sur une cuisine entièrement équipée. À l\'extérieur, la vie s\'organise autour d\'un salon de jardin et d\'une <strong>grande terrasse offrant une vue imprenable</strong> sur le jardin et les collines environnantes.',
		],
	],
	[
		'id' => 'les-exterieurs', 'mod' => 'exterieurs', 'n' => '02', 'title' => 'Les <em>Extérieurs</em>',
		'img' => 'exterieurs.jpg', 'alt' => 'Le jardin du gîte, son coin détente et la terrasse', 'flower' => false,
		'body' => [
			'Parce que les vacances se vivent avant tout dehors, le jardin a été aménagé comme un véritable espace de détente et de partage.',
			'Profitez de la <strong>piscine</strong> et de ses <strong>transats</strong> pour vos après-midis farniente, avant de vous accorder une pause bien-être dans le <strong>jacuzzi</strong> face aux collines. Pour vos repas en plein air, la <strong>grande terrasse</strong> accueille un <strong>coin barbecue</strong> convivial où prolonger les soirées d\'été sous les étoiles.',
		],
	],
	[
		'id' => 'la-ferme', 'mod' => 'ferme', 'n' => '03', 'title' => 'La <em>Ferme</em>',
		'img' => 'ferme.jpg', 'alt' => 'Le troupeau de moutons de la ferme voisine dans le pré', 'flower' => false,
		'body' => [
			'Pour une immersion totale au cœur de la vie rurale, profitez de votre séjour pour <strong>visiter la ferme de moutons</strong> située juste à côté du gîte.',
			'Petits et grands auront le plaisir d\'approcher le troupeau, d\'en apprendre davantage sur le métier d\'éleveur et de partager un moment simple et authentique au grand air. Une activité conviviale et dépaysante qui ravira toute la famille !',
		],
	],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Chapitres","patternName":"chezsophie/chapitres"},"anchor":"maison","className":"cs-chapters","layout":{"type":"default"}} -->
<section id="maison" class="wp-block-group cs-chapters"><?php foreach ( $chapters as $c ) : ?><!-- wp:group {"tagName":"article","anchor":"<?php echo $c['id']; ?>","className":"cs-chapter cs-chapter--<?php echo $c['mod']; ?>","layout":{"type":"default"}} -->
<article id="<?php echo $c['id']; ?>" class="wp-block-group cs-chapter cs-chapter--<?php echo $c['mod']; ?>"><!-- wp:group {"className":"cs-chapter__panel","layout":{"type":"default"}} -->
<div class="wp-block-group cs-chapter__panel"><!-- wp:group {"className":"cs-chapter__text","layout":{"type":"default"}} -->
<div class="wp-block-group cs-chapter__text"><!-- wp:paragraph {"className":"cs-chapter__badge"} -->
<p class="cs-chapter__badge"><?php echo $c['n']; ?></p>
<!-- /wp:paragraph -->

<!-- wp:heading {"className":"cs-chapter__title"} -->
<h2 class="wp-block-heading cs-chapter__title"><?php echo $c['title']; ?></h2>
<!-- /wp:heading -->

<!-- wp:group {"className":"cs-chapter__body","layout":{"type":"default"}} -->
<div class="wp-block-group cs-chapter__body"><?php foreach ( $c['body'] as $p ) : ?><!-- wp:paragraph -->
<p><?php echo $p; ?></p>
<!-- /wp:paragraph --><?php endforeach; ?></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"cs-chapter__media","layout":{"type":"default"}} -->
<div class="wp-block-group cs-chapter__media"><?php echo chezsophie_image( $c['img'], $c['alt'], 'cs-chapter__img' ); ?><?php if ( $c['flower'] ) { echo "\n\n" . chezsophie_image( 'fleur-rose.svg', '', 'cs-chapter__flower' ); } ?></div>
<!-- /wp:group --></article>
<!-- /wp:group --><?php endforeach; ?></section>
<!-- /wp:group -->
