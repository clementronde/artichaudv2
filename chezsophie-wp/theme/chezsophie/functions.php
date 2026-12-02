<?php
/**
 * Thème Chez Sophie — Artichaud Studio.
 *
 * Organisation :
 *  - inc/setup.php     réglages du thème, nettoyage de l'éditeur, styles de blocs
 *  - inc/assets.php    feuilles de style, scripts (GSAP, Lenis) et éléments du <head>
 *  - inc/patterns.php  aides pour les compositions (images du thème ou de la médiathèque)
 *  - inc/seo.php       données structurées du gîte (JSON-LD)
 *  - inc/demandes.php  réservation et contact : formulaires, enregistrement des demandes, e-mail
 *  - inc/paiement.php  page de paiement, règlement sur Stripe, confirmation de la réservation
 *  - inc/demo.php      contenu de démonstration (Apparence → Contenu Chez Sophie, ou setup/setup-content.php)
 */

defined( 'ABSPATH' ) || exit;

require_once __DIR__ . '/inc/setup.php';
require_once __DIR__ . '/inc/assets.php';
require_once __DIR__ . '/inc/patterns.php';
require_once __DIR__ . '/inc/seo.php';
require_once __DIR__ . '/inc/demandes.php';
require_once __DIR__ . '/inc/paiement.php';
require_once __DIR__ . '/inc/demo.php';
