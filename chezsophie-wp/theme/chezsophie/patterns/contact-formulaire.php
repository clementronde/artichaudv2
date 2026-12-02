<?php
/**
 * Title: Contact — coordonnées et formulaire
 * Slug: chezsophie/contact-formulaire
 * Categories: chezsophie-pages
 * Description: Coordonnées à gauche, formulaire de contact à droite.
 * Viewport Width: 1512
 */
$lines = [
	[ 'E-mail', '<a href="mailto:bonjour@chezsophie.fr">bonjour@chezsophie.fr</a>' ],
	[ 'Téléphone', '<a href="tel:+33643204417">06 43 20 44 17</a>' ],
	[ 'Adresse', '12 Chemin des Vignes<br>61360 Belforêt-en-Perche' ],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Coordonnées et formulaire","patternName":"chezsophie/contact-formulaire"},"className":"cs-contact cs-container","layout":{"type":"default"}} -->
<section class="wp-block-group cs-contact cs-container"><!-- wp:group {"className":"cs-contact__info anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-contact__info anim-stagger"><!-- wp:heading {"className":"cs-section-title"} -->
<h2 class="wp-block-heading cs-section-title">Écrivez-nous, <em>appelez-nous</em></h2>
<!-- /wp:heading -->

<?php foreach ( $lines as [ $label, $value ] ) : ?><!-- wp:group {"className":"cs-contact__line","layout":{"type":"default"}} -->
<div class="wp-block-group cs-contact__line"><!-- wp:paragraph {"className":"cs-badge"} -->
<p class="cs-badge"><?php echo $label; ?></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"cs-contact__value"} -->
<p class="cs-contact__value"><?php echo $value; ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<?php endforeach; ?><!-- wp:paragraph {"className":"cs-contact__note"} -->
<p class="cs-contact__note">Réponse sous 24 heures, du lundi au samedi. Pour une demande de séjour, le plus simple est de passer par la <a href="<?php echo esc_url( home_url( '/reserver/' ) ); ?>">page de réservation</a>.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"cs-contact__form","layout":{"type":"default"}} -->
<div class="wp-block-group cs-contact__form"><!-- wp:shortcode -->
[chezsophie_contact]
<!-- /wp:shortcode --></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
