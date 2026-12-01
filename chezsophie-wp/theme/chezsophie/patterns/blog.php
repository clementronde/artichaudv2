<?php
/**
 * Title: Nos Actualités (trois derniers articles)
 * Slug: chezsophie/blog
 * Categories: chezsophie
 * Description: Les trois derniers articles du blog : image à la une, temps de lecture, catégorie et titre.
 * Viewport Width: 1512
 */
?>
<!-- wp:group {"tagName":"section","metadata":{"name":"Actualités","patternName":"chezsophie/blog"},"anchor":"blog","className":"cs-blog cs-container","layout":{"type":"default"}} -->
<section id="blog" class="wp-block-group cs-blog cs-container"><!-- wp:heading {"className":"cs-blog__title anim-split"} -->
<h2 class="wp-block-heading cs-blog__title anim-split">Nos <em>Actualités</em></h2>
<!-- /wp:heading -->

<!-- wp:query {"queryId":1,"query":{"perPage":3,"pages":0,"offset":0,"postType":"post","order":"desc","orderBy":"date","author":"","search":"","exclude":[],"sticky":"","inherit":false},"className":"cs-blog__query"} -->
<div class="wp-block-query cs-blog__query"><!-- wp:post-template {"className":"cs-blog__list anim-stagger","layout":{"type":"default"}} -->
<!-- wp:group {"className":"cs-post","layout":{"type":"default"}} -->
<div class="wp-block-group cs-post"><!-- wp:post-featured-image {"isLink":true,"className":"cs-post__media"} /-->

<!-- wp:group {"className":"cs-post__tags","layout":{"type":"default"}} -->
<div class="wp-block-group cs-post__tags"><!-- wp:post-time-to-read {"className":"cs-post__tag"} /-->

<!-- wp:post-terms {"term":"category","className":"cs-post__tag"} /--></div>
<!-- /wp:group -->

<!-- wp:post-title {"level":3,"isLink":true,"className":"cs-post__title"} /--></div>
<!-- /wp:group -->
<!-- /wp:post-template --></div>
<!-- /wp:query --></section>
<!-- /wp:group -->
