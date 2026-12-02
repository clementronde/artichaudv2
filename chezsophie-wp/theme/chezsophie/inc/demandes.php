<?php
/**
 * Demandes de réservation et messages de contact.
 *
 * - [chezsophie_reservation] : calendrier des disponibilités, voyageurs, options, coordonnées et récapitulatif du prix ;
 * - [chezsophie_contact]     : formulaire de contact ;
 * - POST /wp-json/chezsophie/v1/demande : vérifie la demande (dates, capacité, prix recalculé) et l'enregistre dans
 *   l'administration (menu « Demandes ») ; un message de contact part aussi par e-mail, une réservation passe à la
 *   page de paiement (inc/paiement.php), puis est confirmée par e-mail une fois réglée.
 *
 * Pas de synchronisation de calendrier (Airbnb, Gîtes de France…) : les nuits prises viennent de l'option
 * « chezsophie_booked » (saisie à la main ; sans elle, des périodes de démonstration) et des séjours payés sur le site.
 */

defined( 'ABSPATH' ) || exit;

/** Tarifs et règles (valeurs de démonstration, à remplacer par celles de la propriétaire). */
function chezsophie_booking_config(): array {
	$config = [
		'nightly'     => 290,        // prix de la nuit, hors juillet et août
		'nightlyHigh' => 360,        // prix de la nuit en juillet et août
		'highMonths'  => [ 7, 8 ],
		'touristTax'  => 1.10,       // taxe de séjour estimée, par adulte et par nuit
		'minNights'   => 2,
		'capacity'    => 8,          // adultes + enfants
		'maxInfants'  => 2,
		'deposit'     => 0.30,       // acompte payé en ligne à la réservation
		'balanceDays' => 30,         // le solde est dû 30 jours avant l'arrivée (en deçà, tout se règle d'un coup)
		'options'     => [
			[ 'id' => 'panier', 'label' => 'Panier gourmand du Perche à l\'arrivée', 'price' => 45 ],
			[ 'id' => 'arrivee', 'label' => 'Arrivée anticipée à 13 h', 'price' => 30 ],
			[ 'id' => 'chien', 'label' => 'Votre chien (forfait séjour)', 'price' => 20 ],
		],
		'booked'      => chezsophie_booking_booked(),
	];
	return apply_filters( 'chezsophie_booking_config', $config );
}

/** Nuits déjà prises : liste de [ arrivée, départ ] (AAAA-MM-JJ, départ exclu). */
function chezsophie_booking_booked(): array {
	// Séjours réglés sur le site (ajoutés au paiement), en plus des nuits saisies à la main
	$site  = array_map( fn( $b ) => [ $b[0], $b[1] ], (array) get_option( 'chezsophie_booked_site', [] ) );
	$saved = get_option( 'chezsophie_booked' );
	if ( is_array( $saved ) && $saved ) {
		return array_merge( array_values( $saved ), $site );
	}
	// Démonstration : quelques séjours répartis sur les trois prochains mois.
	$today = new DateTimeImmutable( 'today', wp_timezone() );
	$demo  = [ [ 4, 7 ], [ 12, 16 ], [ 25, 32 ], [ 41, 44 ], [ 55, 62 ], [ 76, 79 ] ];
	return array_merge(
		array_map(
			fn( $r ) => [ $today->modify( "+{$r[0]} days" )->format( 'Y-m-d' ), $today->modify( "+{$r[1]} days" )->format( 'Y-m-d' ) ],
			$demo
		),
		$site
	);
}

/** Devis d'un séjour, recalculé côté serveur (le prix affiché par le navigateur n'est jamais repris tel quel). */
function chezsophie_booking_quote( string $start, string $end, int $adults, int $children, int $infants, array $options ) {
	$c     = chezsophie_booking_config();
	$tz    = wp_timezone();
	$a     = DateTimeImmutable::createFromFormat( '!Y-m-d', $start, $tz );
	$b     = DateTimeImmutable::createFromFormat( '!Y-m-d', $end, $tz );
	$today = new DateTimeImmutable( 'today', $tz );

	if ( ! $a || ! $b || $b <= $a ) {
		return new WP_Error( 'dates', 'Choisissez une date d\'arrivée puis une date de départ.' );
	}
	if ( $a < $today ) {
		return new WP_Error( 'dates', 'La date d\'arrivée est déjà passée.' );
	}
	$nights = (int) $a->diff( $b )->days;
	if ( $nights < $c['minNights'] ) {
		return new WP_Error( 'dates', sprintf( 'Le séjour minimum est de %d nuits.', $c['minNights'] ) );
	}
	foreach ( $c['booked'] as [ $s, $e ] ) {
		if ( $s < $end && $e > $start ) {
			return new WP_Error( 'dates', 'Une partie de ces dates est déjà réservée.' );
		}
	}
	if ( $adults < 1 || $adults + $children > $c['capacity'] || $children < 0 || $infants < 0 || $infants > $c['maxInfants'] ) {
		return new WP_Error( 'guests', sprintf( 'La maison accueille %d voyageurs au maximum, plus %d bébés.', $c['capacity'], $c['maxInfants'] ) );
	}

	$lodging = 0;
	for ( $d = $a; $d < $b; $d = $d->modify( '+1 day' ) ) {
		$lodging += in_array( (int) $d->format( 'n' ), $c['highMonths'], true ) ? $c['nightlyHigh'] : $c['nightly'];
	}
	$chosen = array_values( array_filter( $c['options'], fn( $o ) => in_array( $o['id'], $options, true ) ) );
	$extras = array_sum( array_column( $chosen, 'price' ) );
	$tax    = round( $adults * $nights * $c['touristTax'], 2 );

	return [
		'nights'  => $nights,
		'lodging' => $lodging,
		'options' => $chosen,
		'extras'  => $extras,
		'tax'     => $tax,
		'total'   => $lodging + $extras + $tax,
	];
}

/** Montant au format français : « 1 450 € », « 13,20 € ». */
function chezsophie_money( float $amount ): string {
	$decimals = floor( $amount ) == $amount ? 0 : 2;
	return number_format( $amount, $decimals, ',', "\u{202F}" ) . "\u{00A0}€";
}

/* ---------- Administration : les demandes reçues ---------- */

add_action( 'init', function () {
	register_post_type( 'cs_demande', [
		'labels'          => [
			'name'          => 'Demandes',
			'singular_name' => 'Demande',
			'menu_name'     => 'Demandes',
			'all_items'     => 'Toutes les demandes',
			'edit_item'     => 'Demande',
			'search_items'  => 'Rechercher une demande',
			'not_found'     => 'Aucune demande pour le moment',
		],
		'public'          => false,
		'show_ui'         => true,
		'show_in_menu'    => true,
		'show_in_rest'    => false,
		'menu_position'   => 25,
		'menu_icon'       => 'dashicons-email-alt',
		'supports'        => [ 'title', 'editor' ],
		'capability_type' => 'post',
		'capabilities'    => [ 'create_posts' => 'do_not_allow' ],
		'map_meta_cap'    => true,
	] );
} );

/* ---------- Formulaires ---------- */

/** Champ texte avec libellé. */
function chezsophie_field( string $name, string $label, string $type = 'text', array $attrs = [] ): string {
	$id   = 'cs-' . $name . '-' . wp_unique_id();
	$html = '';
	foreach ( $attrs as $k => $v ) {
		$html .= true === $v ? ' ' . $k : sprintf( ' %s="%s"', $k, esc_attr( $v ) );
	}
	$input = 'textarea' === $type
		? sprintf( '<textarea id="%s" name="%s"%s></textarea>', $id, $name, $html )
		: sprintf( '<input id="%s" name="%s" type="%s"%s>', $id, $name, $type, $html );
	return sprintf( '<p class="cs-field"><label for="%s">%s</label>%s</p>', $id, $label, $input );
}

/** Champs communs : piège à robots (invisible) et consentement. */
function chezsophie_form_footer( string $submit ): string {
	$id = 'cs-consent-' . wp_unique_id();
	return '<p class="cs-hp" aria-hidden="true"><label>Laissez ce champ vide <input name="site_web" tabindex="-1" autocomplete="off"></label></p>'
		. sprintf( '<p class="cs-check"><input type="checkbox" id="%1$s" name="consentement" value="1" required><label for="%1$s">J\'accepte que ces informations servent à traiter ma demande. Elles ne sont jamais transmises à des tiers.</label></p>', $id )
		. '<p class="cs-form__error" role="alert" hidden></p>'
		. sprintf( '<button type="submit" class="cs-btn">%s</button>', esc_html( $submit ) );
}

add_shortcode( 'chezsophie_reservation', function () {
	$c     = chezsophie_booking_config();
	$today = ( new DateTimeImmutable( 'today', wp_timezone() ) )->format( 'Y-m-d' );
	$media = get_option( 'chezsophie_media', [] );
	$img   = ! empty( $media['hero.jpg'] ) ? wp_get_attachment_image_url( $media['hero.jpg'], 'medium_large' ) : get_theme_file_uri( 'assets/images/hero.jpg' );
	$js    = [
		'nightly'     => $c['nightly'],
		'nightlyHigh' => $c['nightlyHigh'],
		'highMonths'  => $c['highMonths'],
		'touristTax'  => $c['touristTax'],
		'minNights'   => $c['minNights'],
		'capacity'    => $c['capacity'],
		'maxInfants'  => $c['maxInfants'],
		'options'     => $c['options'],
		'booked'      => $c['booked'],
		'today'       => $today,
	];
	$guests = [
		[ 'adultes', 'Adultes', '13 ans et plus', 2, 1, $c['capacity'] ],
		[ 'enfants', 'Enfants', 'De 2 à 12 ans', 0, 0, $c['capacity'] - 1 ],
		[ 'bebes', 'Bébés', 'Moins de 2 ans', 0, 0, $c['maxInfants'] ],
	];

	ob_start();
	?>
<div class="cs-booking" data-config="<?php echo esc_attr( wp_json_encode( $js ) ); ?>">
	<form class="cs-form cs-booking__form" data-form="reservation" novalidate>
		<fieldset class="cs-form__step">
			<legend><span class="cs-step">1</span>Vos dates</legend>
			<div class="cs-cal" hidden></div>
			<div class="cs-field-row">
				<?php echo chezsophie_field( 'arrivee', 'Arrivée', 'date', [ 'required' => true, 'min' => $today ] ); ?>
				<?php echo chezsophie_field( 'depart', 'Départ', 'date', [ 'required' => true, 'min' => $today ] ); ?>
			</div>
			<p class="cs-form__hint" data-hint><?php printf( '%d nuits minimum. Arrivée à partir de 16 h, départ avant 11 h.', (int) $c['minNights'] ); ?></p>
		</fieldset>

		<fieldset class="cs-form__step">
			<legend><span class="cs-step">2</span>Voyageurs</legend>
			<div class="cs-guests">
				<?php foreach ( $guests as [ $name, $label, $help, $value, $min, $max ] ) : $id = 'cs-' . $name . '-' . wp_unique_id(); ?>
				<div class="cs-guest">
					<p class="cs-guest__label"><label for="<?php echo $id; ?>"><?php echo $label; ?></label><span><?php echo $help; ?></span></p>
					<p class="cs-stepper">
						<button type="button" data-step="-1" aria-label="Retirer : <?php echo esc_attr( strtolower( $label ) ); ?>">−</button>
						<input id="<?php echo $id; ?>" name="<?php echo $name; ?>" type="number" inputmode="numeric" value="<?php echo $value; ?>" min="<?php echo $min; ?>" max="<?php echo $max; ?>">
						<button type="button" data-step="1" aria-label="Ajouter : <?php echo esc_attr( strtolower( $label ) ); ?>">+</button>
					</p>
				</div>
				<?php endforeach; ?>
			</div>
			<p class="cs-form__hint"><?php printf( 'Jusqu\'à %d voyageurs, plus %d bébés.', (int) $c['capacity'], (int) $c['maxInfants'] ); ?></p>
		</fieldset>

		<fieldset class="cs-form__step">
			<legend><span class="cs-step">3</span>Options</legend>
			<div class="cs-options">
				<?php foreach ( $c['options'] as $o ) : $id = 'cs-opt-' . $o['id'] . '-' . wp_unique_id(); ?>
				<p class="cs-check cs-check--option"><input type="checkbox" id="<?php echo $id; ?>" name="options[]" value="<?php echo esc_attr( $o['id'] ); ?>"><label for="<?php echo $id; ?>"><?php echo esc_html( $o['label'] ); ?><span><?php echo chezsophie_money( $o['price'] ); ?></span></label></p>
				<?php endforeach; ?>
			</div>
		</fieldset>

		<fieldset class="cs-form__step">
			<legend><span class="cs-step">4</span>Vos coordonnées</legend>
			<div class="cs-field-row">
				<?php echo chezsophie_field( 'prenom', 'Prénom', 'text', [ 'required' => true, 'autocomplete' => 'given-name' ] ); ?>
				<?php echo chezsophie_field( 'nom', 'Nom', 'text', [ 'required' => true, 'autocomplete' => 'family-name' ] ); ?>
			</div>
			<div class="cs-field-row">
				<?php echo chezsophie_field( 'email', 'E-mail', 'email', [ 'required' => true, 'autocomplete' => 'email' ] ); ?>
				<?php echo chezsophie_field( 'telephone', 'Téléphone', 'tel', [ 'autocomplete' => 'tel' ] ); ?>
			</div>
			<?php echo chezsophie_field( 'message', 'Un mot pour Sophie <span>(facultatif)</span>', 'textarea', [ 'rows' => 4, 'placeholder' => 'Heure d\'arrivée prévue, occasion particulière, questions…' ] ); ?>
		</fieldset>

		<p class="cs-booking__recap" data-sum="recap" aria-live="polite" hidden></p>
		<?php echo chezsophie_form_footer( 'Continuer vers le paiement' ); ?>
	</form>

	<aside class="cs-summary" aria-label="Récapitulatif de votre séjour">
		<figure class="cs-summary__img"><img src="<?php echo esc_url( $img ); ?>" alt="" loading="lazy" width="768" height="512"></figure>
		<div class="cs-summary__body">
			<p class="cs-summary__title">Chez Sophie</p>
			<p class="cs-summary__sub">Gîte de charme · 4 chambres · <?php echo (int) $c['capacity']; ?> voyageurs</p>
			<dl class="cs-summary__rows">
				<div><dt>Arrivée</dt><dd data-sum="arrivee">—</dd></div>
				<div><dt>Départ</dt><dd data-sum="depart">—</dd></div>
				<div><dt>Voyageurs</dt><dd data-sum="voyageurs">2 adultes</dd></div>
			</dl>
			<dl class="cs-summary__rows">
				<div><dt data-sum="nuits">Hébergement</dt><dd data-sum="hebergement">—</dd></div>
				<div><dt>Ménage et linge</dt><dd>Inclus</dd></div>
				<div data-sum-row="options" hidden><dt>Options</dt><dd data-sum="options">—</dd></div>
				<div><dt>Taxe de séjour <small>(estimée)</small></dt><dd data-sum="taxe">—</dd></div>
			</dl>
			<p class="cs-summary__total"><span>Total</span><strong data-sum="total">—</strong></p>
			<p class="cs-summary__note"><?php printf( '%s la nuit, %s en juillet et août. À l\'étape suivante, vous réglez un acompte de %d %% (ou la totalité) sur une page de paiement sécurisée.', chezsophie_money( $c['nightly'] ), chezsophie_money( $c['nightlyHigh'] ), (int) round( $c['deposit'] * 100 ) ); ?></p>
		</div>
	</aside>
</div>
	<?php
	return ob_get_clean();
} );

add_shortcode( 'chezsophie_contact', function () {
	$subjects = [ 'Renseignement sur la maison', 'Réservation', 'Groupe ou événement', 'Autre' ];
	$id       = 'cs-sujet-' . wp_unique_id();
	ob_start();
	?>
<form class="cs-form cs-contact-form" data-form="contact" novalidate>
	<div class="cs-field-row">
		<?php echo chezsophie_field( 'prenom', 'Prénom', 'text', [ 'required' => true, 'autocomplete' => 'given-name' ] ); ?>
		<?php echo chezsophie_field( 'nom', 'Nom', 'text', [ 'required' => true, 'autocomplete' => 'family-name' ] ); ?>
	</div>
	<div class="cs-field-row">
		<?php echo chezsophie_field( 'email', 'E-mail', 'email', [ 'required' => true, 'autocomplete' => 'email' ] ); ?>
		<?php echo chezsophie_field( 'telephone', 'Téléphone', 'tel', [ 'autocomplete' => 'tel' ] ); ?>
	</div>
	<p class="cs-field"><label for="<?php echo $id; ?>">Sujet</label><select id="<?php echo $id; ?>" name="sujet"><?php foreach ( $subjects as $s ) { printf( '<option>%s</option>', esc_html( $s ) ); } ?></select></p>
	<?php echo chezsophie_field( 'message', 'Message', 'textarea', [ 'required' => true, 'rows' => 6 ] ); ?>
	<?php echo chezsophie_form_footer( 'Envoyer le message' ); ?>
</form>
	<?php
	return ob_get_clean();
} );

/* ---------- Réception des demandes ---------- */

add_action( 'rest_api_init', function () {
	register_rest_route( 'chezsophie/v1', '/demande', [
		'methods'             => 'POST',
		'callback'            => 'chezsophie_rest_demande',
		'permission_callback' => '__return_true',
	] );
} );

function chezsophie_rest_demande( WP_REST_Request $request ) {
	$p = $request->get_json_params() ?: $request->get_body_params();

	// Robot : on répond comme si tout allait bien, sans rien enregistrer.
	if ( ! empty( $p['site_web'] ) ) {
		return [ 'ok' => true ];
	}
	// Au plus 5 envois par adresse IP et par quart d'heure.
	$key   = 'cs_demande_' . md5( $_SERVER['REMOTE_ADDR'] ?? '' );
	$count = (int) get_transient( $key );
	if ( $count >= 5 ) {
		return new WP_REST_Response( [ 'ok' => false, 'message' => 'Trop de demandes envoyées. Réessayez dans quelques minutes ou écrivez à bonjour@chezsophie.fr.' ], 429 );
	}
	set_transient( $key, $count + 1, 15 * MINUTE_IN_SECONDS );

	$type = ( $p['type'] ?? '' ) === 'reservation' ? 'reservation' : 'contact';
	$f    = [
		'prenom'    => sanitize_text_field( $p['prenom'] ?? '' ),
		'nom'       => sanitize_text_field( $p['nom'] ?? '' ),
		'email'     => sanitize_email( $p['email'] ?? '' ),
		'telephone' => sanitize_text_field( $p['telephone'] ?? '' ),
		'sujet'     => sanitize_text_field( $p['sujet'] ?? '' ),
		'message'   => sanitize_textarea_field( $p['message'] ?? '' ),
	];
	$fail = fn( string $msg ) => new WP_REST_Response( [ 'ok' => false, 'message' => $msg ], 422 );

	if ( '' === $f['prenom'] || '' === $f['nom'] ) {
		return $fail( 'Indiquez votre prénom et votre nom.' );
	}
	if ( ! is_email( $f['email'] ) ) {
		return $fail( 'L\'adresse e-mail ne semble pas valide.' );
	}
	if ( empty( $p['consentement'] ) ) {
		return $fail( 'Merci d\'accepter l\'utilisation de vos informations pour traiter la demande.' );
	}

	$who   = $f['prenom'] . ' ' . $f['nom'];
	$lines = [ 'Nom' => $who, 'E-mail' => $f['email'], 'Téléphone' => $f['telephone'] ?: '—' ];

	if ( 'reservation' === $type ) {
		$options = array_map( 'sanitize_key', (array) ( $p['options'] ?? [] ) );
		$quote   = chezsophie_booking_quote(
			sanitize_text_field( $p['arrivee'] ?? '' ),
			sanitize_text_field( $p['depart'] ?? '' ),
			(int) ( $p['adultes'] ?? 0 ),
			(int) ( $p['enfants'] ?? 0 ),
			(int) ( $p['bebes'] ?? 0 ),
			$options
		);
		if ( is_wp_error( $quote ) ) {
			return $fail( $quote->get_error_message() );
		}
		$day   = fn( string $ymd ) => wp_date( 'j F Y', ( new DateTimeImmutable( $ymd, wp_timezone() ) )->getTimestamp() );
		$from  = $day( sanitize_text_field( $p['arrivee'] ) );
		$to    = $day( sanitize_text_field( $p['depart'] ) );
		$title = sprintf( 'Réservation — %s — du %s au %s', $who, $from, $to );
		$lines += [
			'Séjour'          => sprintf( 'du %s au %s (%d nuits)', $from, $to, $quote['nights'] ),
			'Voyageurs'       => sprintf( '%d adulte(s), %d enfant(s), %d bébé(s)', (int) $p['adultes'], (int) ( $p['enfants'] ?? 0 ), (int) ( $p['bebes'] ?? 0 ) ),
			'Options'         => $quote['options'] ? implode( ', ', array_column( $quote['options'], 'label' ) ) : 'aucune',
			'Hébergement'     => chezsophie_money( $quote['lodging'] ),
			'Taxe de séjour'  => chezsophie_money( $quote['tax'] ) . ' (estimée)',
			'Total indicatif' => chezsophie_money( $quote['total'] ),
		];
		$title = sprintf( 'Réservation en attente de paiement — %s — du %s au %s', $who, $from, $to );
		$stay  = [
			'arrivee' => sanitize_text_field( $p['arrivee'] ),
			'depart'  => sanitize_text_field( $p['depart'] ),
			'adultes' => (int) $p['adultes'],
			'enfants' => (int) ( $p['enfants'] ?? 0 ),
			'bebes'   => (int) ( $p['bebes'] ?? 0 ),
			'options' => array_column( $quote['options'], 'id' ),
		];
	} else {
		if ( '' === $f['message'] ) {
			return $fail( 'Écrivez votre message.' );
		}
		$title           = sprintf( 'Message — %s — %s', $who, $f['sujet'] ?: 'Contact' );
		$lines['Sujet']  = $f['sujet'] ?: '—';
		$reply           = sprintf( 'Merci %s ! Votre message est bien arrivé. Sophie vous répond sous 24 heures.', $f['prenom'] );
	}
	if ( '' !== $f['message'] ) {
		$lines['Message'] = $f['message'];
	}

	$html = '<table>';
	foreach ( $lines as $k => $v ) {
		$html .= sprintf( '<tr><th style="text-align:left;padding-right:16px">%s</th><td>%s</td></tr>', esc_html( $k ), nl2br( esc_html( $v ) ) );
	}
	$html .= '</table>';

	$meta = [ '_cs_type' => $type, '_cs_email' => $f['email'], '_cs_prenom' => $f['prenom'], '_cs_nom' => $f['nom'] ];
	if ( 'reservation' === $type ) {
		// Référence lisible et clé secrète : la page de paiement n'affiche la réservation qu'avec les deux.
		$ref   = 'CS-' . wp_date( 'ymd' ) . '-' . strtoupper( wp_generate_password( 4, false, false ) );
		$k     = wp_generate_password( 24, false, false );
		$meta += [ '_cs_ref' => $ref, '_cs_key' => $k, '_cs_stay' => $stay, '_cs_statut' => 'attente' ];
	}
	wp_insert_post( [
		'post_type'    => 'cs_demande',
		'post_status'  => 'private',
		'post_title'   => $title,
		'post_content' => $html,
		'meta_input'   => $meta,
	] );

	// Une réservation n'est envoyée par e-mail qu'une fois payée (inc/paiement.php) : on passe à la page de paiement.
	if ( 'reservation' === $type ) {
		return [ 'ok' => true, 'ref' => $ref, 'payment_url' => add_query_arg( [ 'ref' => $ref, 'k' => $k ], home_url( '/paiement/' ) ) ];
	}

	$text = '';
	foreach ( $lines as $k => $v ) {
		$text .= $k . ' : ' . $v . "\n";
	}
	wp_mail(
		apply_filters( 'chezsophie_demande_email', get_option( 'admin_email' ) ),
		'[Chez Sophie] ' . $title,
		$text . "\nDemande enregistrée dans l'administration du site, menu « Demandes ».",
		[ sprintf( 'Reply-To: %s <%s>', $who, $f['email'] ) ]
	);

	return [ 'ok' => true, 'message' => $reply ];
}

/* ---------- Données pour les scripts du site ---------- */

add_action( 'wp_enqueue_scripts', function () {
	wp_add_inline_script(
		'chezsophie',
		'window.chezsophieForms = ' . wp_json_encode( [ 'endpoint' => esc_url_raw( rest_url( 'chezsophie/v1/demande' ) ), 'payEndpoint' => esc_url_raw( rest_url( 'chezsophie/v1/paiement' ) ) ] ) . ';',
		'before'
	);
}, 20 );
