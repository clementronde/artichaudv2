<?php
/**
 * Title: Les Activités — trois univers
 * Slug: chezsophie/activites-liste
 * Categories: chezsophie-pages
 * Description: Pour chaque univers, une carte de couleur qui reste fixe et la liste des balades et adresses à côté.
 * Viewport Width: 1512
 */
$cats = [
	[
		'id' => 'nature', 'color' => 'framboise', 'icon' => 'icon-alps-rose.svg', 'title' => 'Randonnées &amp; Nature',
		'text' => 'Forêts domaniales, chemins creux et bocage : le Parc naturel régional du Perche se parcourt à pied, à vélo ou à cheval, au départ du gîte.',
		'spots' => [
			[ 'La forêt de Bellême', 'Chênes centenaires, sentiers balisés et étangs : la grande forêt du Perche, idéale pour une matinée de marche à l\'ombre.', [ 'À pied', 'En famille' ] ],
			[ 'Les chemins du Parc', 'Des boucles de 5 à 20 km entre collines, vergers et manoirs, balisées par le Parc naturel régional du Perche.', [ 'À pied', 'À vélo' ] ],
			[ 'Balade à cheval', 'Le Perche est le berceau du cheval percheron : plusieurs fermes équestres proposent des balades pour tous les niveaux.', [ 'En famille', 'Sur réservation' ] ],
			[ 'La Véloscénie', 'L\'itinéraire cyclable de Paris au Mont-Saint-Michel traverse le Perche : une étape facile sur ses voies vertes.', [ 'À vélo' ] ],
		],
	],
	[
		'id' => 'terroir', 'color' => 'sapin', 'icon' => 'icon-alps-jaune.svg', 'title' => 'Marchés &amp; Terroir',
		'text' => 'Cidre, pommeau, fromages fermiers et tables de campagne : le Perche se goûte autant qu\'il se visite.',
		'spots' => [
			[ 'Les marchés de village', 'Chaque semaine, les bourgs voisins accueillent producteurs et maraîchers. Sophie vous donne le calendrier à votre arrivée.', [ 'Toute l\'année', 'Le matin' ] ],
			[ 'Cidre et pommeau du Perche', 'Visites de cidreries et dégustations chez les producteurs, au milieu des vergers de pommiers haute tige.', [ 'Dégustation' ] ],
			[ 'Fromages et produits fermiers', 'Fromages de chèvre, volailles, miel : de nombreuses fermes vendent en direct, souvent à quelques minutes du gîte.', [ 'En famille' ] ],
			[ 'Les tables du Perche', 'Auberges de campagne et restaurants de chefs installés dans la région : notre sélection vous attend dans la maison.', [ 'Sur réservation' ] ],
		],
	],
	[
		'id' => 'patrimoine', 'color' => 'bleu', 'icon' => 'icon-alps-bleu.svg', 'title' => 'Patrimoine &amp; Culture',
		'text' => 'Manoirs, églises romanes et petites cités de caractère : un patrimoine de pierre blonde à découvrir au fil des routes.',
		'spots' => [
			[ 'Bellême', 'Son bourg perché, ses ruelles et ses hôtels particuliers : la promenade idéale avant un déjeuner en terrasse.', [ 'Toute l\'année' ] ],
			[ 'Les manoirs du Perche', 'Le manoir de Courboyer, maison du Parc naturel régional, et ses expositions sur l\'histoire et les paysages du Perche.', [ 'En famille', 'Visite' ] ],
			[ 'Mortagne-au-Perche', 'Ancienne capitale du Perche : la porte Saint-Denis, le musée Alain et les boutiques d\'antiquaires.', [ 'Visite' ] ],
			[ 'Nogent-le-Rotrou', 'Le château Saint-Jean domine la ville : une belle sortie pour une journée de pluie.', [ 'Visite', 'Par tous les temps' ] ],
		],
	],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Trois univers","patternName":"chezsophie/activites-liste"},"className":"cs-explore cs-container","layout":{"type":"default"}} -->
<section class="wp-block-group cs-explore cs-container"><?php foreach ( $cats as $c ) : ?><!-- wp:group {"anchor":"<?php echo $c['id']; ?>","className":"cs-explore__cat","layout":{"type":"default"}} -->
<div id="<?php echo $c['id']; ?>" class="wp-block-group cs-explore__cat"><!-- wp:group {"className":"cs-explore__aside","layout":{"type":"default"}} -->
<div class="wp-block-group cs-explore__aside"><!-- wp:group {"className":"cs-card cs-card--<?php echo $c['color']; ?> cs-explore__card anim-fade","layout":{"type":"default"}} -->
<div class="wp-block-group cs-card cs-card--<?php echo $c['color']; ?> cs-explore__card anim-fade"><?php echo chezsophie_image( $c['icon'], '', 'cs-card__icon' ); ?>

<!-- wp:heading {"className":"cs-card__title"} -->
<h2 class="wp-block-heading cs-card__title"><?php echo $c['title']; ?></h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"cs-card__text"} -->
<p class="cs-card__text"><?php echo $c['text']; ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"cs-explore__list anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-explore__list anim-stagger"><?php foreach ( $c['spots'] as [ $title, $text, $tags ] ) : ?><!-- wp:group {"className":"cs-spot","layout":{"type":"default"}} -->
<div class="wp-block-group cs-spot"><!-- wp:heading {"level":3,"className":"cs-spot__title"} -->
<h3 class="wp-block-heading cs-spot__title"><?php echo $title; ?></h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"cs-spot__text"} -->
<p class="cs-spot__text"><?php echo $text; ?></p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"cs-spot__tags","layout":{"type":"default"}} -->
<div class="wp-block-group cs-spot__tags"><?php foreach ( $tags as $tag ) : ?><!-- wp:paragraph {"className":"cs-spot__tag"} -->
<p class="cs-spot__tag"><?php echo $tag; ?></p>
<!-- /wp:paragraph --><?php endforeach; ?></div>
<!-- /wp:group --></div>
<!-- /wp:group --><?php endforeach; ?></div>
<!-- /wp:group --></div>
<!-- /wp:group --><?php endforeach; ?></section>
<!-- /wp:group -->
