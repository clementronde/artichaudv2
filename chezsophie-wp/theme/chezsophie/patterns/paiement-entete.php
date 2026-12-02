<?php
/**
 * Title: Paiement — en-tête
 * Slug: chezsophie/paiement-entete
 * Categories: chezsophie-pages
 * Description: Bandeau framboise de la page Paiement (le titre devient « Votre séjour est réservé » une fois réglé).
 * Viewport Width: 1512
 */
echo chezsophie_page_head( [
	'slug'   => 'chezsophie/paiement-entete',
	'name'   => 'En-tête Paiement',
	'color'  => 'framboise',
	'kicker' => 'Paiement',
	'title'  => 'Finalisez votre <em>réservation</em>',
	'lead'   => 'Vérifiez votre séjour, choisissez l\'acompte ou la totalité, puis réglez sur notre page de paiement sécurisée : la réservation est confirmée aussitôt.',
] );
