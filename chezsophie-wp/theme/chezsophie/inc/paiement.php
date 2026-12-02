<?php
/**
 * Paiement d'une réservation : page /paiement/ (shortcode [chezsophie_paiement]), règlement sur Stripe Checkout.
 *
 * Parcours : page Réservation → la demande est enregistrée (inc/demandes.php) → page Paiement (récapitulatif, acompte
 * ou totalité, conditions de vente) → page de paiement sécurisée de Stripe → retour sur /paiement/ : le paiement est
 * vérifié auprès de Stripe, la réservation passe « payée », les dates sont bloquées, les e-mails partent.
 *
 * Les coordonnées bancaires ne passent jamais par le site : elles sont saisies chez Stripe.
 *
 * Stripe est obligatoire : sans clé, la page de paiement indique que le paiement en ligne n'est pas encore activé et
 * aucune réservation ne peut être confirmée. Mise en service dans Réglages → Paiement (Stripe) : clé secrète
 * (sk_test_… pour essayer avec les cartes de test, puis sk_live_…) et secret du webhook « checkout.session.completed »
 * (le webhook confirme la réservation même si le voyageur ferme la page avant de revenir sur le site).
 * Les constantes CHEZSOPHIE_STRIPE_SECRET et CHEZSOPHIE_STRIPE_WEBHOOK de wp-config.php, si elles existent, passent
 * avant les réglages. CHEZSOPHIE_PAYMENT_DEMO (true) simule le paiement : réservé au développement en local.
 */

defined( 'ABSPATH' ) || exit;

function chezsophie_stripe_secret(): string {
	return defined( 'CHEZSOPHIE_STRIPE_SECRET' ) ? (string) CHEZSOPHIE_STRIPE_SECRET : (string) get_option( 'chezsophie_stripe_secret', '' );
}

function chezsophie_stripe_webhook_secret(): string {
	return defined( 'CHEZSOPHIE_STRIPE_WEBHOOK' ) ? (string) CHEZSOPHIE_STRIPE_WEBHOOK : (string) get_option( 'chezsophie_stripe_webhook', '' );
}

/** Paiement simulé : seulement en développement local, jamais sur le site en ligne. */
function chezsophie_payment_demo(): bool {
	return ! chezsophie_stripe_secret() && defined( 'CHEZSOPHIE_PAYMENT_DEMO' ) && CHEZSOPHIE_PAYMENT_DEMO;
}

/** Appel à l'API Stripe (formulaire encodé, réponse JSON). */
function chezsophie_stripe( string $method, string $path, array $body = [], string $key = '' ) {
	$args = [
		'method'  => $method,
		'timeout' => 20,
		'headers' => [ 'Authorization' => 'Bearer ' . ( $key ?: chezsophie_stripe_secret() ) ],
	];
	if ( $body ) {
		$args['body'] = $body;
	}
	$res = wp_remote_request( 'https://api.stripe.com/v1/' . $path, $args );
	if ( is_wp_error( $res ) ) {
		return $res;
	}
	$json = json_decode( wp_remote_retrieve_body( $res ), true );
	if ( wp_remote_retrieve_response_code( $res ) >= 400 || ! is_array( $json ) ) {
		return new WP_Error( 'stripe', $json['error']['message'] ?? 'Réponse inattendue du prestataire de paiement.' );
	}
	return $json;
}

/** Réservation retrouvée par sa référence et sa clé secrète (sinon null). */
function chezsophie_find_reservation( string $ref, string $key ): ?WP_Post {
	if ( '' === $ref || '' === $key ) {
		return null;
	}
	$found = get_posts( [ 'post_type' => 'cs_demande', 'post_status' => 'private', 'numberposts' => 1, 'meta_key' => '_cs_ref', 'meta_value' => $ref ] );
	if ( ! $found || ! hash_equals( (string) get_post_meta( $found[0]->ID, '_cs_key', true ), $key ) ) {
		return null;
	}
	return $found[0];
}

/** Acompte, solde et échéance du solde. Arrivée trop proche : tout se règle maintenant (acompte à 0). */
function chezsophie_payment_plan( float $total, string $arrivee ): array {
	$c     = chezsophie_booking_config();
	$tz    = wp_timezone();
	$due   = ( new DateTimeImmutable( $arrivee, $tz ) )->modify( '-' . (int) $c['balanceDays'] . ' days' );
	$today = new DateTimeImmutable( 'today', $tz );
	if ( $due <= $today ) {
		return [ 'deposit' => 0, 'balance' => 0, 'due' => null ];
	}
	$deposit = round( $total * $c['deposit'], 2 );
	return [ 'deposit' => $deposit, 'balance' => round( $total - $deposit, 2 ), 'due' => $due->format( 'Y-m-d' ) ];
}

function chezsophie_stay_quote( array $stay ) {
	return chezsophie_booking_quote( $stay['arrivee'], $stay['depart'], (int) $stay['adultes'], (int) $stay['enfants'], (int) $stay['bebes'], (array) $stay['options'] );
}

function chezsophie_long_date( string $ymd ): string {
	return wp_date( 'j F Y', ( new DateTimeImmutable( $ymd, wp_timezone() ) )->getTimestamp() );
}

/**
 * Réservation réglée : statut, montant, dates bloquées, e-mails à la propriétaire et au voyageur. Sans effet si elle
 * l'est déjà (un rechargement de la page de retour ne double rien).
 *
 * @param string $status « payee » (Stripe) ou « demo » (aucun paiement réel).
 */
function chezsophie_mark_paid( WP_Post $d, float $amount, string $status ): void {
	if ( 'attente' !== get_post_meta( $d->ID, '_cs_statut', true ) ) {
		return;
	}
	$stay   = (array) get_post_meta( $d->ID, '_cs_stay', true );
	$total  = (float) get_post_meta( $d->ID, '_cs_total', true );
	$ref    = get_post_meta( $d->ID, '_cs_ref', true );
	$email  = get_post_meta( $d->ID, '_cs_email', true );
	$prenom = get_post_meta( $d->ID, '_cs_prenom', true );
	$who    = trim( $prenom . ' ' . get_post_meta( $d->ID, '_cs_nom', true ) );
	$from   = chezsophie_long_date( $stay['arrivee'] );
	$to     = chezsophie_long_date( $stay['depart'] );
	$rest   = max( 0, round( $total - $amount, 2 ) );
	$due    = get_post_meta( $d->ID, '_cs_due', true );

	update_post_meta( $d->ID, '_cs_statut', $status );
	update_post_meta( $d->ID, '_cs_paye', $amount );
	update_post_meta( $d->ID, '_cs_paye_le', current_time( 'mysql' ) );
	$label = 'payee' === $status ? 'Réservation confirmée' : 'Réservation de démonstration (aucun paiement)';
	wp_update_post( [
		'ID'           => $d->ID,
		'post_title'   => sprintf( '%s — %s — du %s au %s', $label, $who, $from, $to ),
		'post_content' => $d->post_content . sprintf( '<p><strong>%s</strong> · référence %s · payé : %s · reste à régler : %s%s</p>', esc_html( $label ), esc_html( $ref ), esc_html( chezsophie_money( $amount ) ), esc_html( chezsophie_money( $rest ) ), $rest && $due ? esc_html( ' avant le ' . chezsophie_long_date( $due ) ) : '' ),
	] );

	// Les dates ne sont bloquées que pour un vrai paiement.
	if ( 'payee' === $status ) {
		$booked   = (array) get_option( 'chezsophie_booked_site', [] );
		$booked[] = [ $stay['arrivee'], $stay['depart'], $ref ];
		update_option( 'chezsophie_booked_site', $booked, false );
	}

	$balance_line = $rest ? sprintf( "Reste à régler : %s, avant le %s.\n", chezsophie_money( $rest ), chezsophie_long_date( $due ) ) : "Le séjour est entièrement réglé.\n";
	wp_mail(
		apply_filters( 'chezsophie_demande_email', get_option( 'admin_email' ) ),
		sprintf( '[Chez Sophie] %s — %s — du %s au %s', $label, $who, $from, $to ),
		sprintf( "Référence : %s\nVoyageur : %s <%s>\nSéjour : du %s au %s\nPayé : %s\n%s\nDétail dans l'administration du site, menu « Demandes ».", $ref, $who, $email, $from, $to, chezsophie_money( $amount ), $balance_line ),
		[ sprintf( 'Reply-To: %s <%s>', $who, $email ) ]
	);
	if ( 'payee' === $status ) {
		wp_mail(
			$email,
			sprintf( 'Votre séjour Chez Sophie est réservé (%s)', $ref ),
			sprintf( "Bonjour %s,\n\nMerci pour votre réservation ! Votre séjour du %s au %s est confirmé.\n\nRéférence : %s\nPayé aujourd'hui : %s\n%s\nArrivée à partir de 16 h, départ avant 11 h. Sophie vous contactera quelques jours avant votre arrivée pour vous donner l'itinéraire et le code du portail.\n\nÀ très bientôt,\nSophie — Chez Sophie, 12 Chemin des Vignes, 61360 Belforêt-en-Perche · 06 43 20 44 17", $prenom, $from, $to, $ref, chezsophie_money( $amount ), $balance_line )
		);
	}
}

/* ---------- Création du paiement ---------- */

add_action( 'rest_api_init', function () {
	register_rest_route( 'chezsophie/v1', '/paiement', [
		'methods'             => 'POST',
		'callback'            => 'chezsophie_rest_paiement',
		'permission_callback' => '__return_true',
	] );
} );

function chezsophie_rest_paiement( WP_REST_Request $request ) {
	$p    = $request->get_json_params() ?: $request->get_body_params();
	$ref  = sanitize_text_field( $p['ref'] ?? '' );
	$k    = sanitize_text_field( $p['k'] ?? '' );
	$d    = chezsophie_find_reservation( $ref, $k );
	$fail = fn( string $msg, int $code = 422 ) => new WP_REST_Response( [ 'ok' => false, 'message' => $msg ], $code );

	if ( ! $d ) {
		return $fail( 'Réservation introuvable. Recommencez depuis la page Réservation.', 404 );
	}
	if ( 'attente' !== get_post_meta( $d->ID, '_cs_statut', true ) ) {
		return $fail( 'Cette réservation est déjà réglée.', 409 );
	}
	if ( empty( $p['cgv'] ) ) {
		return $fail( 'Merci d\'accepter les conditions générales de vente.' );
	}
	$stay  = (array) get_post_meta( $d->ID, '_cs_stay', true );
	$quote = chezsophie_stay_quote( $stay ); // les dates sont revérifiées : elles ont pu être prises entre-temps
	if ( is_wp_error( $quote ) ) {
		return $fail( $quote->get_error_message() . ' Choisissez d\'autres dates.' );
	}
	$plan   = chezsophie_payment_plan( $quote['total'], $stay['arrivee'] );
	$mode   = ( 'acompte' === ( $p['montant'] ?? '' ) && $plan['deposit'] ) ? 'acompte' : 'total';
	$amount = 'acompte' === $mode ? $plan['deposit'] : $quote['total'];
	update_post_meta( $d->ID, '_cs_total', $quote['total'] );
	update_post_meta( $d->ID, '_cs_mode', $mode );
	update_post_meta( $d->ID, '_cs_due', 'acompte' === $mode ? $plan['due'] : '' );

	$back = fn( string $statut ) => add_query_arg( [ 'ref' => $ref, 'k' => $k, 'statut' => $statut ], home_url( '/paiement/' ) );

	if ( chezsophie_payment_demo() ) {
		chezsophie_mark_paid( $d, $amount, 'demo' );
		return [ 'ok' => true, 'demo' => true, 'url' => $back( 'confirme' ) ];
	}
	if ( ! chezsophie_stripe_secret() ) {
		return $fail( 'Le paiement en ligne n\'est pas encore activé. Pour réserver, appelez Sophie au 06 43 20 44 17 ou écrivez à bonjour@chezsophie.fr.', 503 );
	}

	$from    = chezsophie_long_date( $stay['arrivee'] );
	$to      = chezsophie_long_date( $stay['depart'] );
	$session = chezsophie_stripe( 'POST', 'checkout/sessions', [
		'mode'                => 'payment',
		'locale'              => 'fr',
		'customer_email'      => get_post_meta( $d->ID, '_cs_email', true ),
		'client_reference_id' => $ref,
		'metadata'            => [ 'ref' => $ref ],
		'line_items'          => [ [
			'quantity'   => 1,
			'price_data' => [
				'currency'     => 'eur',
				'unit_amount'  => (int) round( $amount * 100 ),
				'product_data' => [
					'name'        => 'acompte' === $mode
						? sprintf( 'Acompte de %d %% — séjour du %s au %s', (int) round( chezsophie_booking_config()['deposit'] * 100 ), $from, $to )
						: sprintf( 'Séjour du %s au %s', $from, $to ),
					'description' => sprintf( 'Chez Sophie, gîte de charme · %d nuits · référence %s', $quote['nights'], $ref ),
				],
			],
		] ],
		// {CHECKOUT_SESSION_ID} est remplacé par Stripe : ajouté après add_query_arg() pour ne pas être encodé
		'success_url'         => $back( 'confirme' ) . '&session_id={CHECKOUT_SESSION_ID}',
		'cancel_url'          => $back( 'annule' ),
	] );
	if ( is_wp_error( $session ) || empty( $session['url'] ) ) {
		return $fail( 'Le paiement en ligne est momentanément indisponible. Réessayez dans un instant ou écrivez à bonjour@chezsophie.fr.', 502 );
	}
	update_post_meta( $d->ID, '_cs_session', $session['id'] );
	return [ 'ok' => true, 'url' => $session['url'] ];
}

/** Retour de Stripe : le paiement est vérifié auprès de Stripe, pas déduit de l'adresse de retour. */
function chezsophie_stripe_confirm( WP_Post $d, string $session_id ): void {
	if ( ! chezsophie_stripe_secret() || $session_id !== get_post_meta( $d->ID, '_cs_session', true ) ) {
		return;
	}
	$s = chezsophie_stripe( 'GET', 'checkout/sessions/' . rawurlencode( $session_id ) );
	if ( is_wp_error( $s ) || 'paid' !== ( $s['payment_status'] ?? '' ) || ( $s['metadata']['ref'] ?? '' ) !== get_post_meta( $d->ID, '_cs_ref', true ) ) {
		return;
	}
	chezsophie_mark_paid( $d, ( $s['amount_total'] ?? 0 ) / 100, 'payee' );
}

/* ---------- Page de paiement ---------- */

add_shortcode( 'chezsophie_paiement', function () {
	$c      = chezsophie_booking_config();
	$ref    = sanitize_text_field( wp_unslash( $_GET['ref'] ?? '' ) );
	$k      = sanitize_text_field( wp_unslash( $_GET['k'] ?? '' ) );
	$statut = sanitize_key( $_GET['statut'] ?? '' );
	$d      = chezsophie_find_reservation( $ref, $k );
	$state  = 'pay';
	$stay   = null;
	$paid   = 0;
	$notice = '';

	if ( $d ) {
		if ( 'confirme' === $statut && ! empty( $_GET['session_id'] ) && 'attente' === get_post_meta( $d->ID, '_cs_statut', true ) ) {
			chezsophie_stripe_confirm( $d, sanitize_text_field( wp_unslash( $_GET['session_id'] ) ) );
		}
		$stay           = (array) get_post_meta( $d->ID, '_cs_stay', true );
		$stay['prenom'] = get_post_meta( $d->ID, '_cs_prenom', true );
		$status         = get_post_meta( $d->ID, '_cs_statut', true );
		if ( in_array( $status, [ 'payee', 'demo' ], true ) ) {
			$state = 'confirmed';
			$paid  = (float) get_post_meta( $d->ID, '_cs_paye', true );
		} elseif ( 'annule' === $statut ) {
			$notice = 'Paiement annulé : aucun montant n\'a été débité. Vous pouvez réessayer.';
		} elseif ( 'confirme' === $statut ) {
			$notice = 'Le paiement n\'a pas pu être confirmé. Si un montant a été débité, écrivez-nous à bonjour@chezsophie.fr.';
		}
	} elseif ( $ref ) {
		$state = 'empty';
	}
	$media = get_option( 'chezsophie_media', [] );
	$img   = ! empty( $media['hero.jpg'] ) ? wp_get_attachment_image_url( $media['hero.jpg'], 'medium_large' ) : get_theme_file_uri( 'assets/images/hero.jpg' );
	$js    = [
		'nightly'     => $c['nightly'],
		'nightlyHigh' => $c['nightlyHigh'],
		'highMonths'  => $c['highMonths'],
		'touristTax'  => $c['touristTax'],
		'options'     => $c['options'],
		'deposit'     => $c['deposit'],
		'balanceDays' => $c['balanceDays'],
		'today'       => ( new DateTimeImmutable( 'today', wp_timezone() ) )->format( 'Y-m-d' ),
	];
	$pct = (int) round( $c['deposit'] * 100 );

	ob_start();
	?>
<div class="cs-pay" data-config="<?php echo esc_attr( wp_json_encode( $js ) ); ?>" data-stay="<?php echo $stay ? esc_attr( wp_json_encode( $stay ) ) : ''; ?>" data-state="<?php echo esc_attr( $state ); ?>" data-ref="<?php echo esc_attr( $d ? $ref : '' ); ?>" data-k="<?php echo esc_attr( $d ? $k : '' ); ?>" data-paid="<?php echo esc_attr( $paid ); ?>" data-demo="<?php echo chezsophie_payment_demo() ? '1' : ''; ?>" data-unavailable="<?php echo chezsophie_stripe_secret() || chezsophie_payment_demo() ? '' : '1'; ?>">
	<ol class="cs-pay__steps">
		<li class="is-done">Votre séjour</li>
		<li class="is-current">Paiement</li>
		<li>Confirmation</li>
	</ol>
	<p class="cs-pay__notice" role="status"<?php echo $notice ? '' : ' hidden'; ?>><?php echo esc_html( $notice ); ?></p>

	<div class="cs-pay__empty" hidden>
		<p>Aucune réservation en cours sur cet appareil. Choisissez d'abord vos dates.</p>
		<p><a class="cs-btn" href="<?php echo esc_url( home_url( '/reserver/' ) ); ?>">Choisir mes dates</a></p>
	</div>

	<div class="cs-pay__grid">
		<form class="cs-form cs-pay__form" novalidate>
			<h2 class="cs-section-title">Montant à <em>régler</em></h2>
			<div class="cs-pay__choices">
				<label class="cs-choice" data-choice="acompte">
					<input type="radio" name="montant" value="acompte" checked>
					<span class="cs-choice__text"><strong>Acompte de <?php echo $pct; ?> %</strong><span data-pay="acompte-aide">Le solde se règle un mois avant l'arrivée.</span></span>
					<span class="cs-choice__amount" data-pay="acompte">—</span>
				</label>
				<label class="cs-choice" data-choice="total">
					<input type="radio" name="montant" value="total">
					<span class="cs-choice__text"><strong>Totalité du séjour</strong><span>Plus rien à régler ensuite.</span></span>
					<span class="cs-choice__amount" data-pay="total">—</span>
				</label>
			</div>
			<p class="cs-check"><input type="checkbox" id="cs-cgv" name="cgv" value="1" required><label for="cs-cgv">J'ai lu et j'accepte les <a href="<?php echo esc_url( home_url( '/cgv/' ) ); ?>" target="_blank">conditions générales de vente</a>, dont les conditions d'annulation.</label></p>
			<p class="cs-form__error" role="alert" hidden></p>
			<button type="submit" class="cs-btn cs-pay__btn" data-pay="bouton">Payer</button>
			<p class="cs-pay__secure"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 7V5a4 4 0 1 1 8 0v2h1v8H3V7h1Zm1.5 0h5V5a2.5 2.5 0 0 0-5 0v2Z" fill="currentColor"/></svg><span>Paiement sécurisé par Stripe : carte bancaire, Apple Pay ou Google Pay. Vos coordonnées bancaires sont saisies sur la page de Stripe et ne transitent jamais par ce site.</span></p>
			<p class="cs-pay__notice" data-pay="indisponible" hidden>Le paiement en ligne n'est pas encore activé. Pour réserver ces dates, appelez Sophie au <a href="tel:+33643204417">06 43 20 44 17</a> ou écrivez à <a href="mailto:bonjour@chezsophie.fr">bonjour@chezsophie.fr</a>.</p>
		</form>

		<?php // Démonstration (sans clé Stripe, ou aperçu statique) : à quoi ressemble l'étape de paiement par carte. Champs
		// préremplis avec la carte de test publique de Stripe, désactivés et sans nom : rien n'est saisi ni envoyé. ?>
		<div class="cs-pay__card" hidden>
			<div class="cs-pay__card-head">
				<p class="cs-pay__card-title"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 7V5a4 4 0 1 1 8 0v2h1v8H3V7h1Zm1.5 0h5V5a2.5 2.5 0 0 0-5 0v2Z" fill="currentColor"/></svg>Paiement sécurisé</p>
				<p class="cs-pay__card-amount" data-pay="carte-montant">—</p>
			</div>
			<p class="cs-pay__card-demo">Démonstration : sur le site en ligne, cette étape s'ouvre sur la page sécurisée de Stripe. Ici, rien n'est saisi ni débité : la carte de test de Stripe est préremplie.</p>
			<p class="cs-pay__methods"><span class="is-on">Carte bancaire</span><span>Apple Pay</span><span>Google Pay</span></p>
			<div class="cs-pay__fields">
				<p class="cs-field"><label for="cs-demo-carte">Numéro de carte</label><input id="cs-demo-carte" value="4242 4242 4242 4242" disabled></p>
				<div class="cs-field-row">
					<p class="cs-field"><label for="cs-demo-exp">Expiration</label><input id="cs-demo-exp" value="12 / 34" disabled></p>
					<p class="cs-field"><label for="cs-demo-cvc">Code de sécurité</label><input id="cs-demo-cvc" value="123" disabled></p>
				</div>
				<p class="cs-field"><label for="cs-demo-nom">Titulaire de la carte</label><input id="cs-demo-nom" data-pay="titulaire" value="" disabled></p>
			</div>
			<p class="cs-form__error" data-pay="carte-erreur" role="alert" hidden></p>
			<button type="button" class="cs-btn cs-pay__btn" data-pay="carte-bouton">Payer</button>
			<p class="cs-pay__back"><button type="button" class="cs-pay__link" data-pay="retour">Modifier le montant</button></p>
		</div>

		<aside class="cs-summary cs-pay__recap" aria-label="Votre séjour">
			<figure class="cs-summary__img"><img src="<?php echo esc_url( $img ); ?>" alt="" width="768" height="512"></figure>
			<div class="cs-summary__body">
				<p class="cs-summary__title">Chez Sophie</p>
				<p class="cs-summary__sub">Gîte de charme · 4 chambres · <?php echo (int) $c['capacity']; ?> voyageurs</p>
				<dl class="cs-summary__rows">
					<div><dt>Arrivée</dt><dd data-pay="arrivee">—</dd></div>
					<div><dt>Départ</dt><dd data-pay="depart">—</dd></div>
					<div><dt>Voyageurs</dt><dd data-pay="voyageurs">—</dd></div>
				</dl>
				<dl class="cs-summary__rows">
					<div><dt data-pay="nuits">Hébergement</dt><dd data-pay="hebergement">—</dd></div>
					<div><dt>Ménage et linge</dt><dd>Inclus</dd></div>
					<div data-pay-row="options" hidden><dt data-pay="options-label">Options</dt><dd data-pay="options">—</dd></div>
					<div><dt>Taxe de séjour</dt><dd data-pay="taxe">—</dd></div>
				</dl>
				<p class="cs-summary__total"><span>Total du séjour</span><strong data-pay="sejour">—</strong></p>
				<p class="cs-summary__note"><a href="<?php echo esc_url( home_url( '/reserver/' ) ); ?>">Modifier mon séjour</a></p>
			</div>
		</aside>
	</div>

	<div class="cs-pay__done" tabindex="-1" hidden>
		<p class="cs-badge">Réservation confirmée</p>
		<h2 class="cs-pay__done-title">Merci, <em data-pay="prenom"></em> !</h2>
		<p class="cs-pay__done-lead" data-pay="done-texte"></p>
		<dl class="cs-pay__done-rows">
			<div><dt>Référence</dt><dd data-pay="ref">—</dd></div>
			<div><dt>Séjour</dt><dd data-pay="done-sejour">—</dd></div>
			<div><dt>Voyageurs</dt><dd data-pay="done-voyageurs">—</dd></div>
			<div><dt>Payé aujourd'hui</dt><dd data-pay="done-paye">—</dd></div>
			<div><dt>Reste à régler</dt><dd data-pay="done-reste">—</dd></div>
		</dl>
		<p class="cs-pay__next">Un e-mail de confirmation vous a été envoyé. Sophie vous contactera quelques jours avant votre arrivée pour vous donner l'itinéraire et le code du portail. Arrivée à partir de 16 h, départ avant 11 h.</p>
		<p class="cs-form__demo" data-pay="demo" hidden>Démonstration : aucun paiement n'a été effectué. Sur le site en ligne, le bouton « Payer » ouvre la page de paiement sécurisée de Stripe, puis revient ici.</p>
		<p class="cs-pay__done-actions"><a class="cs-btn" href="<?php echo esc_url( home_url( '/' ) ); ?>">Retour à l'accueil</a><a class="cs-pay__link" href="<?php echo esc_url( home_url( '/activites/' ) ); ?>">Préparer mon séjour : les activités</a></p>
	</div>
	<noscript><p>Le paiement demande JavaScript. Vous pouvez aussi réserver par téléphone au 06 43 20 44 17.</p></noscript>
</div>
	<?php
	return ob_get_clean();
} );

/* ---------- Webhook Stripe : confirmation même si le voyageur ne revient pas sur le site ---------- */

add_action( 'rest_api_init', function () {
	register_rest_route( 'chezsophie/v1', '/stripe', [
		'methods'             => 'POST',
		'callback'            => 'chezsophie_rest_stripe_webhook',
		'permission_callback' => '__return_true', // l'authenticité est vérifiée par la signature Stripe
	] );
} );

/** En-tête Stripe-Signature (t=…,v1=…) : HMAC SHA-256 de « t.corps » avec le secret du webhook, 5 minutes de tolérance. */
function chezsophie_stripe_signature_ok( string $payload, string $header, string $secret ): bool {
	if ( '' === $secret || '' === $header ) {
		return false;
	}
	$t    = 0;
	$sigs = [];
	foreach ( explode( ',', $header ) as $part ) {
		[ $k, $v ] = array_pad( explode( '=', trim( $part ), 2 ), 2, '' );
		if ( 't' === $k ) {
			$t = (int) $v;
		} elseif ( 'v1' === $k ) {
			$sigs[] = $v;
		}
	}
	if ( ! $t || ! $sigs || abs( time() - $t ) > 300 ) {
		return false;
	}
	$expected = hash_hmac( 'sha256', $t . '.' . $payload, $secret );
	foreach ( $sigs as $sig ) {
		if ( hash_equals( $expected, $sig ) ) {
			return true;
		}
	}
	return false;
}

function chezsophie_rest_stripe_webhook( WP_REST_Request $request ) {
	$payload = $request->get_body();
	if ( ! chezsophie_stripe_signature_ok( $payload, (string) $request->get_header( 'stripe_signature' ), chezsophie_stripe_webhook_secret() ) ) {
		return new WP_REST_Response( [ 'received' => false ], 400 );
	}
	$event = json_decode( $payload, true );
	$s     = $event['data']['object'] ?? [];
	if ( in_array( $event['type'] ?? '', [ 'checkout.session.completed', 'checkout.session.async_payment_succeeded' ], true ) && 'paid' === ( $s['payment_status'] ?? '' ) ) {
		$ref   = (string) ( $s['metadata']['ref'] ?? '' );
		$found = $ref ? get_posts( [ 'post_type' => 'cs_demande', 'post_status' => 'private', 'numberposts' => 1, 'meta_key' => '_cs_ref', 'meta_value' => $ref ] ) : [];
		if ( $found && ( $s['id'] ?? '' ) === get_post_meta( $found[0]->ID, '_cs_session', true ) ) {
			chezsophie_mark_paid( $found[0], ( $s['amount_total'] ?? 0 ) / 100, 'payee' );
		}
	}
	return [ 'received' => true ];
}

/* ---------- Réglages → Paiement (Stripe) ---------- */

/** Clé secrète : vide = garder l'actuelle ; sinon elle doit ressembler à une clé Stripe et être acceptée par Stripe. */
function chezsophie_sanitize_stripe_key( $value ) {
	$value = trim( (string) $value );
	$old   = (string) get_option( 'chezsophie_stripe_secret', '' );
	if ( '' === $value ) {
		return $old;
	}
	if ( ! preg_match( '/^(sk|rk)_(test|live)_[A-Za-z0-9]+$/', $value ) ) {
		add_settings_error( 'chezsophie_stripe_secret', 'format', 'Clé refusée : une clé secrète Stripe commence par sk_test_ ou sk_live_.' );
		return $old;
	}
	$check = chezsophie_stripe( 'GET', 'balance', [], $value );
	if ( is_wp_error( $check ) ) {
		add_settings_error( 'chezsophie_stripe_secret', 'stripe', 'Stripe a refusé cette clé : ' . $check->get_error_message() );
		return $old;
	}
	add_settings_error( 'chezsophie_stripe_secret', 'ok', 'Clé acceptée par Stripe (mode ' . ( str_contains( $value, '_live_' ) ? 'réel' : 'test' ) . ').', 'success' );
	return $value;
}

function chezsophie_sanitize_webhook_secret( $value ) {
	$value = trim( (string) $value );
	$old   = (string) get_option( 'chezsophie_stripe_webhook', '' );
	if ( '' === $value ) {
		return $old;
	}
	if ( ! str_starts_with( $value, 'whsec_' ) ) {
		add_settings_error( 'chezsophie_stripe_webhook', 'format', 'Secret refusé : le secret de signature d\'un webhook Stripe commence par whsec_.' );
		return $old;
	}
	return $value;
}

add_action( 'admin_init', function () {
	register_setting( 'chezsophie_paiement', 'chezsophie_stripe_secret', [ 'type' => 'string', 'sanitize_callback' => 'chezsophie_sanitize_stripe_key', 'show_in_rest' => false ] );
	register_setting( 'chezsophie_paiement', 'chezsophie_stripe_webhook', [ 'type' => 'string', 'sanitize_callback' => 'chezsophie_sanitize_webhook_secret', 'show_in_rest' => false ] );
} );

add_action( 'admin_menu', function () {
	add_options_page( 'Paiement en ligne (Stripe)', 'Paiement (Stripe)', 'manage_options', 'chezsophie-paiement', 'chezsophie_settings_page' );
} );

function chezsophie_settings_page(): void {
	$secret  = chezsophie_stripe_secret();
	$webhook = chezsophie_stripe_webhook_secret();
	$mask    = fn( string $s ) => $s ? substr( $s, 0, 8 ) . '…' . substr( $s, -4 ) : '';
	$ok      = '<span class="dashicons dashicons-yes-alt" style="color:#00a32a"></span> ';
	$ko      = '<span class="dashicons dashicons-warning" style="color:#d63638"></span> ';
	?>
<div class="wrap">
	<h1>Paiement en ligne (Stripe)</h1>
	<p>Les réservations du site se règlent sur Stripe (carte bancaire, Apple Pay, Google Pay). Sans clé Stripe, aucune réservation ne peut être payée ni confirmée.</p>
	<table class="widefat striped" style="max-width:820px;margin:16px 0 24px">
		<tbody>
			<tr><th style="width:240px">Paiement</th><td><?php echo $secret ? $ok . 'Activé — mode ' . ( str_contains( $secret, '_live_' ) ? '<strong>réel</strong> : les paiements sont encaissés' : '<strong>test</strong> : cartes de test uniquement (4242 4242 4242 4242)' ) : $ko . 'Non activé : les voyageurs ne peuvent pas payer.'; ?></td></tr>
			<tr><th>Confirmation automatique</th><td><?php echo $webhook ? $ok . 'Webhook configuré.' : $ko . 'Webhook non configuré : une réservation payée reste « en attente » si le voyageur ferme la page avant de revenir sur le site.'; ?></td></tr>
			<tr><th>Adresse du webhook</th><td><code><?php echo esc_html( rest_url( 'chezsophie/v1/stripe' ) ); ?></code><br>événements : <code>checkout.session.completed</code>, <code>checkout.session.async_payment_succeeded</code></td></tr>
		</tbody>
	</table>
	<form method="post" action="options.php">
		<?php settings_fields( 'chezsophie_paiement' ); ?>
		<table class="form-table" role="presentation">
			<tr>
				<th scope="row"><label for="cs-stripe-secret">Clé secrète</label></th>
				<td>
					<input id="cs-stripe-secret" type="password" name="chezsophie_stripe_secret" class="regular-text" autocomplete="off" placeholder="<?php echo esc_attr( $mask( $secret ) ?: 'sk_test_…' ); ?>"<?php disabled( defined( 'CHEZSOPHIE_STRIPE_SECRET' ) ); ?>>
					<p class="description"><?php echo defined( 'CHEZSOPHIE_STRIPE_SECRET' ) ? 'Définie dans wp-config.php.' : 'Stripe → Développeurs → Clés API → Clé secrète. Laisser vide pour garder la clé actuelle. La clé est vérifiée auprès de Stripe à l\'enregistrement.'; ?></p>
				</td>
			</tr>
			<tr>
				<th scope="row"><label for="cs-stripe-webhook">Secret du webhook</label></th>
				<td>
					<input id="cs-stripe-webhook" type="password" name="chezsophie_stripe_webhook" class="regular-text" autocomplete="off" placeholder="<?php echo esc_attr( $mask( $webhook ) ?: 'whsec_…' ); ?>"<?php disabled( defined( 'CHEZSOPHIE_STRIPE_WEBHOOK' ) ); ?>>
					<p class="description"><?php echo defined( 'CHEZSOPHIE_STRIPE_WEBHOOK' ) ? 'Défini dans wp-config.php.' : 'Stripe → Développeurs → Webhooks → Ajouter une destination : l\'adresse ci-dessus et les deux événements, puis copier le « secret de signature ».'; ?></p>
				</td>
			</tr>
		</table>
		<?php submit_button( 'Enregistrer' ); ?>
	</form>
	<h2>Mise en service</h2>
	<ol>
		<li>Créer le compte Stripe de la propriétaire sur stripe.com (identité, IBAN du compte qui recevra les paiements).</li>
		<li>En mode test : coller la clé <code>sk_test_…</code> et le secret du webhook de test, puis faire une réservation avec la carte 4242 4242 4242 4242 (date future, n'importe quel code).</li>
		<li>Vérifier : la réservation apparaît « confirmée » dans Demandes, les dates sont bloquées, les deux e-mails sont arrivés.</li>
		<li>Passer en réel : remplacer par la clé <code>sk_live_…</code> et le secret du webhook réel.</li>
	</ol>
</div>
	<?php
}

add_action( 'admin_notices', function () {
	if ( chezsophie_stripe_secret() || chezsophie_payment_demo() || ! current_user_can( 'manage_options' ) ) {
		return;
	}
	printf(
		'<div class="notice notice-warning"><p><strong>Chez Sophie :</strong> le paiement en ligne n\'est pas activé, les voyageurs ne peuvent pas payer leur réservation. <a href="%s">Activer Stripe</a></p></div>',
		esc_url( admin_url( 'options-general.php?page=chezsophie-paiement' ) )
	);
} );

/* ---------- Page /paiement/ : jamais en cache, jamais indexée ---------- */

add_action( 'template_redirect', function () {
	if ( is_page( 'paiement' ) ) {
		nocache_headers();
	}
} );
add_filter( 'wp_robots', function ( $robots ) {
	if ( is_page( 'paiement' ) ) {
		$robots['noindex']  = true;
		$robots['nofollow'] = true;
	}
	return $robots;
} );
