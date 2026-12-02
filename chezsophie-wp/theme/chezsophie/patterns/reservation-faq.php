<?php
/**
 * Title: Réservation — questions fréquentes
 * Slug: chezsophie/reservation-faq
 * Categories: chezsophie-pages
 * Description: Questions et réponses dépliables (bloc Détails).
 * Viewport Width: 1512
 */
$faq = [
	[ 'Le paiement en ligne est-il sécurisé ?', 'Oui. Le paiement se fait sur la page sécurisée de notre prestataire de paiement : vos coordonnées bancaires ne passent jamais par ce site. Carte bancaire, Apple Pay et Google Pay sont acceptés.' ],
	[ 'Quelles sont les conditions d\'annulation ?', 'Annulation sans frais jusqu\'à 30 jours avant l\'arrivée : l\'acompte vous est remboursé. Au-delà, l\'acompte reste acquis, sauf si la maison est relouée pour les mêmes dates.' ],
	[ 'Le linge et le ménage sont-ils compris ?', 'Oui : les lits sont faits à votre arrivée, le linge de toilette est fourni et le ménage de fin de séjour est compris dans le prix.' ],
	[ 'Les animaux sont-ils acceptés ?', 'Les chiens sont les bienvenus sur demande, dans la limite d\'un animal par séjour. Précisez-le dans votre message.' ],
	[ 'Peut-on arriver plus tôt ou partir plus tard ?', 'Selon le planning de la maison, une arrivée anticipée à 13 h est possible en option. Pour un départ tardif, demandez à Sophie.' ],
	[ 'Une caution est-elle demandée ?', 'Une caution de 500 € est demandée à l\'arrivée (chèque ou empreinte bancaire). Elle vous est rendue au départ après l\'état des lieux.' ],
];
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Questions fréquentes","patternName":"chezsophie/reservation-faq"},"className":"cs-faq cs-container","layout":{"type":"default"}} -->
<section class="wp-block-group cs-faq cs-container"><?php echo chezsophie_section_title( 'Questions fréquentes', 'Bon à <em>savoir</em>', 'cs-faq__head' ); ?>

<!-- wp:group {"className":"cs-faq__list anim-stagger","layout":{"type":"default"}} -->
<div class="wp-block-group cs-faq__list anim-stagger"><?php foreach ( $faq as [ $q, $a ] ) : ?><!-- wp:details {"className":"cs-faq__item"} -->
<details class="wp-block-details cs-faq__item"><summary><?php echo $q; ?></summary><!-- wp:paragraph -->
<p><?php echo $a; ?></p>
<!-- /wp:paragraph --></details>
<!-- /wp:details --><?php endforeach; ?></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
