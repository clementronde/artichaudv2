<?php
/**
 * Thème Chez Sophie — Artichaud Studio.
 *
 * Organisation :
 *  - inc/setup.php     réglages du thème, nettoyage de l'éditeur, styles de blocs
 *  - inc/assets.php    feuilles de style, scripts (GSAP, Lenis) et éléments du <head>
 *  - inc/patterns.php  aides pour les compositions (images du thème ou de la médiathèque)
 *  - inc/seo.php       données structurées du gîte (JSON-LD)
 */

defined( 'ABSPATH' ) || exit;

require_once __DIR__ . '/inc/setup.php';
require_once __DIR__ . '/inc/assets.php';
require_once __DIR__ . '/inc/patterns.php';
require_once __DIR__ . '/inc/seo.php';
