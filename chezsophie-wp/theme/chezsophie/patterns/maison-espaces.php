<?php
/**
 * Title: La Maison — les espaces
 * Slug: chezsophie/maison-espaces
 * Categories: chezsophie-pages
 * Description: Quatre rangées photo + texte en alternance : séjour, chambres, extérieurs, ferme voisine.
 * Viewport Width: 1512
 */
$rows = [
	[
		'n' => '01', 'title' => 'Le séjour &amp; la <em>cuisine</em>', 'img' => 'blog-3.jpg', 'shape' => ' cs-feature__img--wide',
		'alt' => 'Le séjour ouvert sur la terrasse et la vallée par de grandes portes-fenêtres',
		'body' => 'Le cœur de la maison : un vaste séjour chaleureux, baigné de lumière par ses portes-fenêtres, ouvert sur une cuisine entièrement équipée. On y prépare de grandes tablées, on y lit au calme, on y refait le monde le soir venu.',
		'list' => [ '<strong>Séjour</strong> lumineux, ouvert sur la terrasse', '<strong>Cuisine</strong> four, plaques, lave-vaisselle, cafetière', '<strong>Salle à manger</strong> grande table pour huit convives' ],
	],
	[
		'n' => '02', 'title' => 'Les <em>chambres</em>', 'img' => 'galerie-3.jpg', 'shape' => '', 'inset' => [ 'blog-1.jpg', 'Literie haut de gamme et coussins en velours' ],
		'alt' => 'Chambre au lit cosy et à la tête de lit cannée',
		'body' => 'Quatre chambres élégantes, chacune avec sa propre salle de bain pour préserver l\'intimité de chacun. Literie haut de gamme, linge de lit en coton lavé et rideaux occultants : tout est prévu pour de vraies nuits de repos.',
		'list' => [ '<strong>Suite parentale</strong> lit 180, terrasse privative', '<strong>Chambre Verger</strong> lit 160, douche à l\'italienne', '<strong>Chambre Prairie</strong> deux lits 90 modulables', '<strong>Chambre Colline</strong> lit 160, vue sur les collines' ],
	],
	[
		'n' => '03', 'title' => 'Les <em>extérieurs</em>', 'img' => 'exterieurs.jpg', 'shape' => '',
		'alt' => 'La piscine du gîte et ses transats au soleil',
		'body' => 'Parce que les vacances se vivent avant tout dehors, le jardin a été aménagé comme un véritable espace de détente et de partage. Après-midis farniente au bord de la piscine, pause bien-être dans le jacuzzi face aux collines, soirées d\'été autour du barbecue.',
		'list' => [ '<strong>Piscine</strong> et transats au soleil', '<strong>Jacuzzi</strong> face aux collines', '<strong>Terrasse</strong> et salon de jardin', '<strong>Barbecue</strong> pour les soirées d\'été' ],
	],
	[
		'n' => '04', 'title' => 'La <em>ferme</em> voisine', 'img' => 'ferme.jpg', 'shape' => ' cs-feature__img--wide',
		'alt' => 'Le troupeau de moutons de la ferme voisine dans le pré',
		'body' => 'Juste à côté du gîte, la ferme de moutons ouvre ses portes aux voyageurs. Petits et grands approchent le troupeau, découvrent le métier d\'éleveur et partagent un moment simple et authentique au grand air.',
		'cta'  => [ 'Découvrir les activités', home_url( '/activites/' ) ],
	],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Les espaces","patternName":"chezsophie/maison-espaces"},"className":"cs-features cs-container","layout":{"type":"default"}} -->
<section class="wp-block-group cs-features cs-container"><?php foreach ( $rows as $i => $r ) : $mod = $i % 2 ? ' cs-feature--reverse' : ''; ?><!-- wp:group {"className":"cs-feature<?php echo $mod; ?>","layout":{"type":"default"}} -->
<div class="wp-block-group cs-feature<?php echo $mod; ?>"><!-- wp:group {"className":"cs-feature__media","layout":{"type":"default"}} -->
<div class="wp-block-group cs-feature__media"><?php
	echo chezsophie_image( $r['img'], $r['alt'], 'cs-feature__img anim-clip' . $r['shape'] );
	if ( ! empty( $r['inset'] ) ) {
		echo "\n\n" . chezsophie_image( $r['inset'][0], $r['inset'][1], 'cs-feature__inset anim-parallax-m14' );
	}
?></div>
<!-- /wp:group -->

<!-- wp:group {"className":"cs-feature__text anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-feature__text anim-stagger"><!-- wp:paragraph {"className":"cs-badge"} -->
<p class="cs-badge"><?php echo $r['n']; ?></p>
<!-- /wp:paragraph -->

<!-- wp:heading {"className":"cs-feature__title"} -->
<h2 class="wp-block-heading cs-feature__title"><?php echo $r['title']; ?></h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"cs-feature__body"} -->
<p class="cs-feature__body"><?php echo $r['body']; ?></p>
<!-- /wp:paragraph --><?php if ( ! empty( $r['list'] ) ) : ?>

<!-- wp:list {"className":"cs-feature__list"} -->
<ul class="wp-block-list cs-feature__list"><?php foreach ( $r['list'] as $li ) : ?><!-- wp:list-item -->
<li><?php echo $li; ?></li>
<!-- /wp:list-item --><?php endforeach; ?></ul>
<!-- /wp:list --><?php endif; if ( ! empty( $r['cta'] ) ) : ?>

<!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button {"className":"is-style-dot-framboise"} -->
<div class="wp-block-button is-style-dot-framboise"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( $r['cta'][1] ); ?>"><?php echo $r['cta'][0]; ?></a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --><?php endif; ?></div>
<!-- /wp:group --></div>
<!-- /wp:group --><?php endforeach; ?></section>
<!-- /wp:group -->
