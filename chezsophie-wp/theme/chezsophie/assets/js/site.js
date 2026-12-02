/**
 * Chez Sophie — animations et comportements du site (GSAP + ScrollTrigger + SplitText + Lenis).
 *
 * Chargé en `defer` uniquement sur le site (jamais dans l'éditeur). Les blocs WordPress n'acceptent pas d'attributs
 * data-* : les animations se déclarent par classes, ajoutées dans les compositions du thème :
 *   anim-split         titre révélé ligne par ligne          anim-words        paragraphe qui se colore mot à mot
 *   anim-fade          fondu + montée                        anim-stagger      enfants directs en cascade
 *   anim-clip          dévoilement de bas en haut            anim-pop          icône qui surgit
 *   anim-parallax-18   parallaxe verticale (0,18)            anim-drift-m90    glissement horizontal (−90 px)
 *   anim-grow(-right)  décor qui « pousse » depuis un bord   anim-sway-22      balancement continu (2,2°)
 *   anim-sticky-fade   décor d'un titre fixe qui s'efface    is-intro          caché jusqu'à l'ouverture
 * Tout est désactivé si le visiteur a demandé à réduire les animations.
 */
(function () {
	'use strict';

	const { gsap, ScrollTrigger, SplitText, Lenis } = window;
	if (!gsap || !ScrollTrigger || !SplitText) return;
	gsap.registerPlugin(ScrollTrigger, SplitText);
	gsap.defaults({ ease: 'expo.out', duration: 1.2 });

	const MOTION_OK = '(prefers-reduced-motion: no-preference)';
	const SPLIT_OFFSET = 145;
	const $ = (s, r = document) => r.querySelector(s);
	const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
	// Valeur portée par une classe : « anim-parallax-18 » → 0,18 ; « anim-drift-m90 » → −90
	const classValue = (el, prefix, divisor, fallback) => {
		const c = Array.from(el.classList).find((k) => k.startsWith(prefix));
		if (!c) return fallback;
		let v = c.slice(prefix.length);
		const sign = v.startsWith('m') ? -1 : 1;
		if (sign < 0) v = v.slice(1);
		const n = Number(v);
		return Number.isFinite(n) ? (sign * n) / divisor : fallback;
	};
	// Les masques de lignes rognent jambages et accents : on agrandit la zone visible sans changer la mise en page.
	const unclip = (masks) => gsap.set(masks, { paddingTop: '0.15em', marginTop: '-0.15em', paddingBottom: '0.3em', marginBottom: '-0.3em' });
	const wrapImage = (figure, cls) => {
		const img = $('img', figure);
		if (!img || img.parentElement.classList.contains(cls)) return img && img.parentElement;
		const span = document.createElement('span');
		span.className = cls;
		img.before(span);
		span.append(img);
		return span;
	};

	/* ---------- Défilement fluide (Lenis synchronisé au ticker GSAP) ---------- */
	let lenis = null;
	if (Lenis && window.matchMedia(MOTION_OK).matches) {
		lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
		lenis.on('scroll', ScrollTrigger.update);
		gsap.ticker.add((time) => lenis.raf(time * 1000));
		gsap.ticker.lagSmoothing(0);
	}

	/* ---------- Chaque page s'ouvre en haut ---------- */
	// Le navigateur remet sinon la position de la visite précédente (retour arrière, rechargement, page gardée en
	// mémoire) : la page s'affichait au milieu, voire glissait vers le bas une fois chargée. ScrollTrigger remet lui-même
	// le réglage du navigateur sur « auto » après chaque recalcul : clearScrollMemory('manual') le fixe pour de bon et
	// efface les positions qu'il a retenues. Seul un lien vers une ancre (#…) descend dans la page.
	ScrollTrigger.clearScrollMemory('manual');
	const toTop = () => {
		if (window.location.hash.length > 1) return;
		ScrollTrigger.clearScrollMemory('manual');
		window.scrollTo(0, 0);
		if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
	};
	toTop();
	window.addEventListener('pageshow', (e) => e.persisted && toTop());
	// Une fois tout chargé, encore une fois, sauf si le visiteur a déjà commencé à faire défiler
	let touched = false;
	['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => window.addEventListener(ev, () => (touched = true), { once: true, passive: true }));
	window.addEventListener('load', () => touched || toTop(), { once: true });

	/* ---------- Boutons : texte doublé pour l'effet de défilement au survol ---------- */
	$$('.is-style-contour .wp-block-button__link, .is-style-sapin .wp-block-button__link').forEach((a) => {
		if ($('.cs-roll', a)) return;
		const label = a.textContent.trim();
		a.textContent = '';
		const roll = document.createElement('span');
		roll.className = 'cs-roll';
		const first = document.createElement('span');
		first.textContent = label;
		const second = document.createElement('span');
		second.textContent = label;
		second.setAttribute('aria-hidden', 'true');
		roll.append(first, second);
		a.append(roll);
	});

	/* ---------- Navigation ---------- */
	const header = $('.cs-header');
	const nav = $('.cs-nav');
	let menu = null;
	let burger = null;
	const setMenu = (open) => {
		if (!menu) return;
		menu.classList.toggle('is-open', open);
		burger.setAttribute('aria-expanded', String(open));
		burger.querySelector('.screen-reader-text').textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
		document.documentElement.style.overflow = open ? 'hidden' : '';
		if (lenis) open ? lenis.stop() : lenis.start();
	};
	if (nav) {
		// Menu mobile construit à partir des liens de l'en-tête
		const links = $$('.cs-nav__links a', nav);
		const contact = $('.cs-footer__heading a');
		if (contact) links.splice(links.length - 1, 0, contact);
		burger = document.createElement('button');
		burger.type = 'button';
		burger.className = 'cs-burger is-intro';
		burger.setAttribute('aria-expanded', 'false');
		burger.setAttribute('aria-controls', 'cs-menu');
		burger.innerHTML = '<span class="screen-reader-text">Ouvrir le menu</span><span></span><span></span>';
		menu = document.createElement('div');
		menu.id = 'cs-menu';
		menu.className = 'cs-menu';
		const ul = document.createElement('ul');
		links.forEach((a, i) => {
			const li = document.createElement('li');
			const link = document.createElement('a');
			link.href = a.href;
			// Boutons à texte doublé (effet de survol) : un seul libellé
			link.textContent = ($('.cs-roll > span', a) || a).textContent.trim();
			link.style.transitionDelay = `${120 + i * 60}ms`;
			li.append(link);
			ul.append(li);
		});
		menu.append(ul);
		nav.append(burger);
		header.append(menu);
		burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
		document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
	}
	if (header) {
		// Fond de l'en-tête : dès qu'il quitte la première section de couleur (hero, en-tête de page, bandeau), sinon son
		// texte blanc disparaîtrait sur le fond crème (bandeaux moins hauts que l'écran : Réservation, Paiement, Contact…)
		let solidAt = window.innerHeight * 0.75;
		const measure = () => {
			const first = $('main > :first-child');
			const limit = first ? first.getBoundingClientRect().bottom + window.scrollY - header.offsetHeight : Infinity;
			solidAt = Math.min(window.innerHeight * 0.75, limit);
		};
		measure();
		ScrollTrigger.addEventListener('refresh', measure);
		ScrollTrigger.create({
			start: 0,
			end: 'max',
			onUpdate: (self) => {
				const y = self.scroll();
				header.dataset.solid = String(y > solidAt);
				header.dataset.hidden = String(y > window.innerHeight && self.direction === 1 && !(menu && menu.classList.contains('is-open')));
			},
		});
	}

	/* ---------- Parcours de réservation : à chaque étape, la page descend là où il faut agir ---------- */
	const goTo = (el, delay = 0) => {
		if (!el) return;
		const run = () => {
			const offset = -((header ? header.offsetHeight : 0) + 24);
			if (lenis) lenis.scrollTo(el, { offset, duration: 1.1 });
			else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: window.matchMedia(MOTION_OK).matches ? 'smooth' : 'auto' });
		};
		if (delay) setTimeout(run, delay);
		else run();
	};
	// À l'arrivée sur une page du parcours (une fois chargée, après le retour en haut) : la zone d'action
	const onArrival = (el) => {
		if (!el || window.location.hash.length > 1) return;
		if (document.readyState === 'complete') goTo(el, 500);
		else window.addEventListener('load', () => goTo(el, 500), { once: true });
	};

	/* ---------- Liens d'ancre : défilement fluide ---------- */
	document.addEventListener('click', (e) => {
		const a = e.target.closest('a[href*="#"]');
		if (!a || e.defaultPrevented) return;
		const url = new URL(a.href, window.location.href);
		if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
		const target = url.hash.length > 1 ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
		if (url.hash.length > 1 && !target) return;
		e.preventDefault();
		setMenu(false);
		const offset = url.hash === '#reserver' ? 0 : -40;
		if (lenis) lenis.scrollTo(target || 0, { duration: 1.6, offset });
		else if (target) target.scrollIntoView({ behavior: 'smooth' });
		else window.scrollTo({ top: 0, behavior: 'smooth' });
		history.replaceState(null, '', url.hash || window.location.pathname);
	});

	const mm = gsap.matchMedia();

	/* ---------- Ouverture et hero ---------- */
	// Accueil : l'en-tête apparaît après le rideau d'ouverture ; pages intérieures : presque tout de suite.
	const INTRO = $('.cs-curtain') ? 1.55 : 0.15;
	mm.add(MOTION_OK, () => {
		gsap.fromTo('.cs-nav__logo', { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.3, delay: INTRO });
		gsap.fromTo('.cs-nav__link, .cs-nav__cta, .cs-burger', { y: -18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.07, delay: INTRO + 0.15 });

		const hero = $('.cs-hero');
		if (!hero) return;
		const media = $('.cs-hero__media', hero);
		const img = $('img', media);
		const shade = document.createElement('div');
		shade.className = 'cs-hero__shade';
		shade.setAttribute('aria-hidden', 'true');
		media.after(shade);
		const curtain = $('.cs-curtain');

		const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
		if (curtain) {
			tl.fromTo('.cs-curtain__logo', { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.9 }, 0.1)
				.to('.cs-curtain__logo', { yPercent: -60, autoAlpha: 0, duration: 0.7, ease: 'power3.in' }, 0.85)
				.to(curtain, { yPercent: -100, duration: 1.3, ease: 'expo.inOut' }, 0.95)
				.set(curtain, { display: 'none' });
		}
		tl.fromTo(img, { scale: 1.28 }, { scale: 1, duration: 3.2 }, 0.95)
			.fromTo(shade, { autoAlpha: 0.6 }, { autoAlpha: 0, duration: 2.4, ease: 'power2.out' }, 1.1);

		const titleEl = $('.cs-hero__title', hero);
		const title = SplitText.create(titleEl, { type: 'lines', mask: 'lines' });
		unclip(title.masks);
		tl.set(titleEl, { autoAlpha: 1 }, 1.45).from(title.lines, { yPercent: SPLIT_OFFSET, duration: 1.5, stagger: 0.12, onComplete: () => title.revert() }, 1.45);
		tl.fromTo('.cs-hero__cta', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2 }, 1.95).fromTo('.cs-hero__arrow', { y: -16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2 }, 2.15);
		gsap.to('.cs-hero__arrow img', { y: 8, duration: 1.4, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 3.2 });

		gsap.to(media, { yPercent: 22, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
		gsap.to('.cs-hero__content, .cs-hero__arrow', { yPercent: -40, autoAlpha: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 25%', scrub: true } });
		return () => title.revert();
	});

	/* ---------- Galerie en boucle ---------- */
	$$('.cs-gallery').forEach((section) => {
		const track = $('.cs-gallery__track', section);
		const originals = $$('.cs-gallery__item', track);
		if (!originals.length) return;
		originals.forEach((item) => {
			const clone = item.cloneNode(true);
			clone.setAttribute('aria-hidden', 'true');
			$$('img', clone).forEach((i) => (i.alt = ''));
			track.append(clone);
		});
		mm.add(MOTION_OK, () => {
			gsap.fromTo($$('.cs-gallery__item', track), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', stagger: 0.08, clearProps: 'clipPath', scrollTrigger: { trigger: section, start: 'top 85%', once: true } });
			gsap.from($$('.cs-gallery__item img', track), { scale: 1.35, duration: 2, stagger: 0.08, scrollTrigger: { trigger: section, start: 'top 85%', once: true } });
			const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
			const loop = () => originals.reduce((w, it) => w + it.offsetWidth + gap(), 0);
			let x = 0;
			let dir = 1;
			let boost = 0;
			const st = ScrollTrigger.create({
				trigger: section,
				start: 'top bottom',
				end: 'bottom top',
				onUpdate: (self) => {
					dir = self.direction;
					boost = Math.min(Math.abs(self.getVelocity()) / 120, 14);
				},
			});
			const tick = (_t, dt) => {
				if (!st.isActive) return;
				const w = loop();
				x -= (0.35 + boost) * dir * (dt / 16.67);
				boost *= 0.92;
				if (x <= -w) x += w;
				if (x > 0) x -= w;
				gsap.set(track, { x });
			};
			gsap.ticker.add(tick);
			return () => gsap.ticker.remove(tick);
		});
	});

	/* ---------- Chapitres : section épinglée, chaque panneau recouvre le précédent ---------- */
	$$('.cs-chapters').forEach((section) => {
		const chapters = $$('.cs-chapter', section);
		const texts = (ch) => $$('.cs-chapter__text > *', ch);
		mm.add(MOTION_OK, () => {
			gsap.fromTo('.cs-chapter__flower img', { rotate: -3 }, { rotate: 4, duration: 3.6, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 100%' });
		});
		mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
			const tl = gsap.timeline({
				defaults: { ease: 'none' },
				scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${(chapters.length - 1) * window.innerHeight * 1.6}`, pin: true, pinSpacing: true, scrub: 1, invalidateOnRefresh: true },
			});
			gsap.from(texts(chapters[0]), { y: 60, autoAlpha: 0, duration: 1.3, stagger: 0.1, scrollTrigger: { trigger: section, start: 'top 60%', once: true } });
			// Le premier chapitre reste lisible un moment une fois la section épinglée
			tl.to({}, { duration: 0.45 });
			chapters.slice(1).forEach((ch, i) => {
				const prev = chapters[i];
				const at = tl.duration();
				// Le texte précédent reste visible : il remonte doucement pendant que le panneau suivant le recouvre
				tl.to($('.cs-chapter__text', prev), { y: -80, duration: 1, ease: 'power1.in' }, at)
					.to($('.cs-chapter__img img', prev), { scale: 1.14, yPercent: -5, duration: 1 }, at)
					.fromTo($('.cs-chapter__media', ch), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'power3.inOut' }, at)
					.fromTo($('.cs-chapter__img img', ch), { scale: 1.35 }, { scale: 1, duration: 1.1, ease: 'power2.out' }, at)
					.fromTo($('.cs-chapter__panel', ch), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'power3.inOut' }, at + 0.14)
					.fromTo(texts(ch), { y: 90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.07, duration: 0.55, ease: 'power3.out' }, at + 0.5)
					.to({}, { duration: 0.45 });
			});
		});
		mm.add(`(max-width: 1023px) and ${MOTION_OK}`, () => {
			chapters.forEach((ch) => {
				gsap.from(texts(ch), { y: 40, autoAlpha: 0, stagger: 0.08, scrollTrigger: { trigger: ch, start: 'top 80%', once: true } });
				const m = $('.cs-chapter__img', ch);
				gsap.fromTo(m, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: m, start: 'top 88%', once: true } });
			});
		});
	});

	/* ---------- Activités : la pile de cartes ---------- */
	const stacks = $$('.cs-activities__list');
	mm.add('(min-width: 1024px)', () => {
		// Le titre fixe se libère en même temps que la pile : sa hauteur = hauteur visuelle de la pile
		const fit = () =>
			stacks.forEach((list) => {
				const items = $$(':scope > .cs-stack__item', list);
				const title = $('.cs-activities__sticky', list.closest('.cs-activities'));
				if (!title || items.length < 2) return;
				const first = parseFloat(getComputedStyle(items[0]).top);
				const last = items[items.length - 1];
				title.style.minHeight = `${parseFloat(getComputedStyle(last).top) - first + last.offsetHeight}px`;
			});
		fit();
		ScrollTrigger.addEventListener('refreshInit', fit);
		return () => {
			ScrollTrigger.removeEventListener('refreshInit', fit);
			$$('.cs-activities__sticky').forEach((t) => t.style.removeProperty('min-height'));
		};
	});
	mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
		stacks.forEach((list) => {
			const items = $$(':scope > .cs-stack__item', list);
			const n = items.length;
			// Positions naturelles calculées depuis les hauteurs : un élément collant fausse les mesures
			const offsets = () => {
				const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
				let acc = 0;
				return items.map((it) => {
					const o = acc;
					acc += it.offsetHeight + gap;
					return o;
				});
			};
			const top = (el) => parseFloat(getComputedStyle(el).top) || 0;
			items.slice(0, -1).forEach((item, i) => {
				const card = $('.cs-stack__card', item);
				gsap.fromTo(card, { scale: 1, filter: 'brightness(1)' }, {
					scale: 1 - 0.04 * (n - 1 - i),
					filter: 'brightness(0.8)',
					ease: 'none',
					scrollTrigger: {
						trigger: list,
						start: () => `top ${top(item) + item.offsetHeight - offsets()[i + 1]}px`,
						end: () => `top ${top(items[n - 1]) - offsets()[n - 1]}px`,
						scrub: true,
						invalidateOnRefresh: true,
					},
				});
			});
		});
		$$('.anim-sticky-fade').forEach((el) => {
			const section = el.closest('section');
			if (section) gsap.to(el, { autoAlpha: 0, y: -30, ease: 'power1.in', scrollTrigger: { trigger: section, start: 'top -160px', end: 'top -330px', scrub: true } });
		});
	});

	/* ---------- Animations génériques par classes ---------- */
	$$('[class*="anim-sway-"]').forEach((fig) => wrapImage(fig, 'cs-sway'));
	mm.add(MOTION_OK, () => {
		const start = 'top 85%';
		$$('.anim-split').forEach((el) => {
			SplitText.create(el, {
				type: 'lines',
				mask: 'lines',
				autoSplit: true,
				onSplit: (self) => {
					unclip(self.masks);
					return gsap.from(self.lines, { yPercent: SPLIT_OFFSET, duration: 1.4, stagger: 0.1, scrollTrigger: { trigger: el, start, once: true }, onComplete: () => self.revert() });
				},
			});
		});
		$$('.anim-words').forEach((el) => {
			const split = SplitText.create(el, { type: 'words' });
			gsap.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: 0.6 } });
		});
		// Entrée d'éléments qui ont parfois une transition CSS sur transform (cartes qui se soulèvent au survol) : la
		// transition est coupée pendant l'animation, puis les styles en ligne sont retirés. Sinon la carte reste décalée
		// (elle chevauchait le bouton placé dessous) et le survol ne fonctionne plus.
		const enter = (targets, vars) => {
			gsap.set(targets, { transition: 'none' });
			return gsap.from(targets, { ...vars, onComplete: () => gsap.set(targets, { clearProps: 'transform,transition' }) });
		};
		$$('.anim-fade').forEach((el) => enter(el, { y: 40, autoAlpha: 0, scrollTrigger: { trigger: el, start, once: true } }));
		$$('.anim-stagger').forEach((el) => enter(el.children, { y: 70, autoAlpha: 0, duration: 1.3, stagger: 0.12, scrollTrigger: { trigger: el, start: 'top 82%', once: true } }));
		$$('.anim-clip').forEach((el) => {
			const img = $('img', el);
			const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
			tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath' });
			if (img && el.offsetHeight > 200) tl.from(img, { scale: 1.3, duration: 1.8 }, '<0.15');
		});
		$$('[class*="anim-parallax-"]').forEach((el) => {
			const speed = classValue(el, 'anim-parallax-', 100, 0.15);
			gsap.fromTo(el, { yPercent: -speed * 50 }, { yPercent: speed * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } });
		});
		$$('.anim-grow, .anim-grow-right').forEach((el) => {
			const fromRight = el.classList.contains('anim-grow-right');
			gsap.fromTo(el, { clipPath: fromRight ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power1.out', scrollTrigger: { trigger: el.parentElement || el, start: 'top 85%', end: 'top 25%', scrub: 0.8 } });
		});
		$$('[class*="anim-sway-"]').forEach((fig) => {
			const amp = classValue(fig, 'anim-sway-', 10, 2);
			gsap.fromTo($('.cs-sway', fig), { rotate: -amp }, { rotate: amp, duration: 3.6 + amp * 0.4, ease: 'sine.inOut', repeat: -1, yoyo: true });
		});
		$$('.anim-pop').forEach((el) => gsap.from(el, { scale: 0, rotate: -25, duration: 1.1, ease: 'back.out(2.2)', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
	});
	mm.add(`(min-width: 768px) and ${MOTION_OK}`, () => {
		$$('[class*="anim-drift-"]').forEach((el) => {
			const amount = classValue(el, 'anim-drift-', 1, -80);
			gsap.fromTo(el, { x: -amount / 2 }, { x: amount / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } });
		});
	});

	/* ---------- Pages intérieures : en-têtes ---------- */
	const splitTitle = (el, tl, at) => {
		const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
		unclip(split.masks);
		tl.set(el, { autoAlpha: 1 }, at).from(split.lines, { yPercent: SPLIT_OFFSET, duration: 1.5, stagger: 0.12, onComplete: () => split.revert() }, at);
		return split;
	};
	mm.add(MOTION_OK, () => {
		const splits = [];
		$$('.cs-page-hero, .cs-page-head').forEach((head) => {
			const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 });
			const media = $('.cs-page-hero__media', head);
			if (media) {
				const img = $('img', media);
				tl.fromTo(media, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, 0).fromTo(img, { scale: 1.3 }, { scale: 1, duration: 2.6 }, 0.1);
				gsap.to(img, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: head, start: 'top top', end: 'bottom top', scrub: true } });
			}
			const title = $('.cs-page-hero__title, .cs-page-head__title', head);
			if (title) splits.push(splitTitle(title, tl, 0.35));
			const rest = $$('.cs-page-hero__kicker, .cs-page-hero__lead', head);
			tl.fromTo(rest, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.12 }, 0.55);
		});
		return () => splits.forEach((s) => s.revert());
	});

	/* ---------- Galerie : filtres et agrandissement plein écran ---------- */
	$$('.cs-mosaic').forEach((section) => {
		const grid = $('.cs-mosaic__grid', section);
		const items = $$('.cs-mosaic__item', grid);
		if (!items.length) return;
		const LABELS = { maison: 'La maison', jardin: 'Le jardin', alentours: 'Les alentours' };
		const catOf = (it) => (Array.from(it.classList).find((c) => c.startsWith('cs-cat-')) || '').slice(7);
		const cats = [...new Set(items.map(catOf).filter(Boolean))];
		const bar = document.createElement('div');
		bar.className = 'cs-mosaic__filters';
		bar.setAttribute('role', 'group');
		bar.setAttribute('aria-label', 'Filtrer les photos');
		[['', 'Toutes les photos'], ...cats.map((c) => [c, LABELS[c] || c])].forEach(([cat, label], i) => {
			const b = document.createElement('button');
			b.type = 'button';
			b.className = 'cs-chip';
			b.textContent = label;
			b.dataset.cat = cat;
			b.setAttribute('aria-pressed', String(i === 0));
			bar.append(b);
		});
		grid.before(bar);
		bar.addEventListener('click', (e) => {
			const b = e.target.closest('.cs-chip');
			if (!b) return;
			$$('.cs-chip', bar).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
			const shown = items.filter((it) => !b.dataset.cat || catOf(it) === b.dataset.cat);
			items.forEach((it) => it.classList.toggle('is-hidden', !shown.includes(it)));
			if (window.matchMedia(MOTION_OK).matches) gsap.fromTo(shown, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.05 });
			ScrollTrigger.refresh();
		});

		// Agrandissement : un bouton par photo, une seule visionneuse pour la page
		const box = document.createElement('div');
		box.className = 'cs-lightbox';
		box.setAttribute('role', 'dialog');
		box.setAttribute('aria-modal', 'true');
		box.setAttribute('aria-label', 'Photo agrandie');
		box.innerHTML = '<button type="button" class="cs-lightbox__btn cs-lightbox__close" aria-label="Fermer">×</button><button type="button" class="cs-lightbox__btn cs-lightbox__prev" aria-label="Photo précédente">←</button><img class="cs-lightbox__img" alt=""><button type="button" class="cs-lightbox__btn cs-lightbox__next" aria-label="Photo suivante">→</button><p class="cs-lightbox__caption"><span></span><span></span></p>';
		document.body.append(box);
		const big = $('.cs-lightbox__img', box);
		const [capText, capCount] = $$('.cs-lightbox__caption span', box);
		let current = 0;
		let opener = null;
		const visible = () => items.filter((it) => !it.classList.contains('is-hidden'));
		const show = (i) => {
			const list = visible();
			current = (i + list.length) % list.length;
			const img = $('img', list[current]);
			const src = (img.getAttribute('srcset') || '').split(',').map((x) => x.trim().split(' ')).sort((a, b) => parseInt(b[1], 10) - parseInt(a[1], 10))[0];
			big.src = src && src[0] ? src[0] : img.currentSrc || img.src;
			big.alt = img.alt;
			capText.textContent = img.alt;
			capCount.textContent = `${current + 1} / ${list.length}`;
		};
		const open = (item) => {
			opener = document.activeElement;
			show(visible().indexOf(item));
			box.classList.add('is-open');
			document.documentElement.style.overflow = 'hidden';
			if (lenis) lenis.stop();
			$('.cs-lightbox__close', box).focus();
		};
		const close = () => {
			box.classList.remove('is-open');
			document.documentElement.style.overflow = '';
			if (lenis) lenis.start();
			if (opener) opener.focus();
		};
		items.forEach((item) => {
			const b = document.createElement('button');
			b.type = 'button';
			b.className = 'cs-mosaic__open';
			b.setAttribute('aria-label', `Agrandir : ${$('img', item).alt}`);
			b.addEventListener('click', () => open(item));
			item.append(b);
		});
		$('.cs-lightbox__close', box).addEventListener('click', close);
		$('.cs-lightbox__prev', box).addEventListener('click', () => show(current - 1));
		$('.cs-lightbox__next', box).addEventListener('click', () => show(current + 1));
		box.addEventListener('click', (e) => e.target === box && close());
		document.addEventListener('keydown', (e) => {
			if (!box.classList.contains('is-open')) return;
			if (e.key === 'Escape') close();
			if (e.key === 'ArrowLeft') show(current - 1);
			if (e.key === 'ArrowRight') show(current + 1);
			if (e.key === 'Tab') {
				const f = $$('button', box);
				const i = f.indexOf(document.activeElement);
				e.preventDefault();
				f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
			}
		});
	});

	/* ---------- Réservation : calendrier, voyageurs, prix ---------- */
	const euro = (n) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
	const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
	const parse = (s) => {
		const [y, m, d] = String(s).split('-').map(Number);
		return y && m && d ? new Date(y, m - 1, d) : null;
	};
	const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
	const longDate = (d) => d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
	const plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;

	$$('.cs-booking[data-config]').forEach((root) => {
		const cfg = JSON.parse(root.dataset.config);
		const form = $('form', root);
		const today = parse(cfg.today);
		const taken = new Set();
		cfg.booked.forEach(([a, b]) => {
			for (let d = parse(a); d < parse(b); d = addDays(d, 1)) taken.add(ymd(d));
		});
		const inStart = $('[name="arrivee"]', form);
		const inEnd = $('[name="depart"]', form);
		const hint = $('[data-hint]', form);
		const hintDefault = hint.textContent;
		const state = { start: parse(inStart.value), end: parse(inEnd.value), view: new Date(today.getFullYear(), today.getMonth(), 1) };
		const nightsFree = (a, b) => {
			for (let d = a; d < b; d = addDays(d, 1)) if (taken.has(ymd(d))) return false;
			return true;
		};
		const say = (msg) => {
			hint.textContent = msg || hintDefault;
			hint.classList.toggle('is-warning', Boolean(msg));
		};

		// Arrivée sur la page Réservation (depuis « Réserver », « Je réserve »…) : directement au calendrier
		onArrival(root.closest('section') || root);

		// Calendrier (les champs date restent la source : sans JS, ils suffisent)
		const cal = $('.cs-cal', root);
		cal.hidden = false;
		cal.innerHTML = '<div class="cs-cal__head"><button type="button" class="cs-cal__nav" data-nav="-1" aria-label="Mois précédent">←</button><button type="button" class="cs-cal__nav" data-nav="1" aria-label="Mois suivant">→</button></div><div class="cs-cal__months"></div><p class="cs-cal__legend"><span class="is-free">Disponible</span><span class="is-taken">Déjà réservé</span><span class="is-chosen">Votre séjour</span></p>';
		const months = $('.cs-cal__months', cal);
		const DOW = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];
		const render = () => {
			months.innerHTML = '';
			for (let k = 0; k < 2; k++) {
				const first = new Date(state.view.getFullYear(), state.view.getMonth() + k, 1);
				const wrap = document.createElement('div');
				wrap.className = 'cs-cal__month';
				wrap.innerHTML = `<p class="cs-cal__title">${first.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</p>`;
				const grid = document.createElement('div');
				grid.className = 'cs-cal__grid';
				grid.setAttribute('role', 'grid');
				DOW.forEach((d) => grid.insertAdjacentHTML('beforeend', `<span class="cs-cal__dow" aria-hidden="true">${d}</span>`));
				for (let i = 0; i < (first.getDay() + 6) % 7; i++) grid.append(document.createElement('span'));
				for (let d = first; d.getMonth() === first.getMonth(); d = addDays(d, 1)) {
					const key = ymd(d);
					const b = document.createElement('button');
					b.type = 'button';
					b.className = 'cs-cal__day';
					b.textContent = d.getDate();
					b.dataset.date = key;
					const past = d < today;
					const booked = taken.has(key);
					// En choix du départ, le jour où commence un séjour déjà pris reste un départ possible
					const pickingEnd = state.start && !state.end && d > state.start;
					const disabled = past || (booked && !(pickingEnd && nightsFree(state.start, d)));
					b.disabled = disabled;
					if (booked) b.classList.add('is-booked');
					if (+d === +today) b.classList.add('is-today');
					const s = state.start && +d === +state.start;
					const e = state.end && +d === +state.end;
					if (s) b.classList.add('is-start');
					if (s && state.end) b.classList.add('has-end');
					if (e) b.classList.add('is-end');
					if (state.start && state.end && d > state.start && d < state.end) b.classList.add('is-range');
					b.setAttribute('aria-label', `${longDate(d)}${booked ? ', déjà réservé' : ''}${s ? ', arrivée' : ''}${e ? ', départ' : ''}`);
					b.setAttribute('aria-pressed', String(Boolean(s || e)));
					grid.append(b);
				}
				wrap.append(grid);
				months.append(wrap);
			}
			$('[data-nav="-1"]', cal).disabled = state.view <= new Date(today.getFullYear(), today.getMonth(), 1);
		};
		cal.addEventListener('click', (e) => {
			const nav = e.target.closest('[data-nav]');
			if (nav) {
				state.view = new Date(state.view.getFullYear(), state.view.getMonth() + Number(nav.dataset.nav), 1);
				render();
				return;
			}
			const day = e.target.closest('.cs-cal__day');
			if (!day || day.disabled) return;
			pick(parse(day.dataset.date));
		});
		const pick = (d) => {
			if (!state.start || state.end || d <= state.start) {
				if (taken.has(ymd(d))) return;
				state.start = d;
				state.end = null;
				say('Choisissez maintenant la date de départ.');
			} else if (!nightsFree(state.start, d)) {
				say('Ces dates comprennent des nuits déjà réservées.');
				return;
			} else if ((d - state.start) / 864e5 < cfg.minNights) {
				say(`Le séjour minimum est de ${cfg.minNights} nuits.`);
				return;
			} else {
				state.end = d;
				say('');
				// Dates choisies : étape suivante, les voyageurs
				goTo($$('.cs-form__step', form)[1], 350);
			}
			sync();
		};
		const sync = () => {
			inStart.value = state.start ? ymd(state.start) : '';
			inEnd.value = state.end ? ymd(state.end) : '';
			inEnd.min = state.start ? ymd(addDays(state.start, cfg.minNights)) : cfg.today;
			render();
			update();
		};
		[inStart, inEnd].forEach((input) =>
			input.addEventListener('change', () => {
				const a = parse(inStart.value);
				const b = parse(inEnd.value);
				state.start = a && a >= today && !taken.has(ymd(a)) ? a : null;
				state.end = state.start && b && b > state.start && nightsFree(state.start, b) && (b - state.start) / 864e5 >= cfg.minNights ? b : null;
				if (a && !state.start) say('Cette date d\'arrivée n\'est pas disponible.');
				else if (b && state.start && !state.end) say('Ces dates ne sont pas disponibles ou trop courtes.');
				else say('');
				if (state.start) state.view = new Date(state.start.getFullYear(), state.start.getMonth(), 1);
				sync();
			})
		);

		// Voyageurs
		const guests = { adultes: $('[name="adultes"]', form), enfants: $('[name="enfants"]', form), bebes: $('[name="bebes"]', form) };
		const clampGuests = () => {
			const a = Math.min(Math.max(1, parseInt(guests.adultes.value, 10) || 1), cfg.capacity);
			const c = Math.min(Math.max(0, parseInt(guests.enfants.value, 10) || 0), cfg.capacity - a);
			const b = Math.min(Math.max(0, parseInt(guests.bebes.value, 10) || 0), cfg.maxInfants);
			guests.adultes.value = a;
			guests.enfants.value = c;
			guests.bebes.value = b;
			$$('.cs-stepper', form).forEach((st) => {
				const input = $('input', st);
				const v = Number(input.value);
				const max = input === guests.bebes ? cfg.maxInfants : cfg.capacity - (a + c) + v;
				$('[data-step="-1"]', st).disabled = v <= Number(input.min);
				$('[data-step="1"]', st).disabled = v >= max;
			});
		};
		form.addEventListener('click', (e) => {
			const b = e.target.closest('[data-step]');
			if (!b) return;
			const input = $('input', b.parentElement);
			input.value = Number(input.value) + Number(b.dataset.step);
			clampGuests();
			update();
		});
		Object.values(guests).forEach((i) => i.addEventListener('change', () => (clampGuests(), update())));
		$$('[name="options[]"]', form).forEach((i) => i.addEventListener('change', update));

		// Récapitulatif
		const sum = (k) => $(`[data-sum="${k}"]`, root);
		function update() {
			const a = Number(guests.adultes.value);
			const c = Number(guests.enfants.value);
			const b = Number(guests.bebes.value);
			sum('arrivee').textContent = state.start ? longDate(state.start) : '—';
			sum('depart').textContent = state.end ? longDate(state.end) : '—';
			sum('voyageurs').textContent = [plural(a, 'adulte', 'adultes'), c && plural(c, 'enfant', 'enfants'), b && plural(b, 'bébé', 'bébés')].filter(Boolean).join(', ');
			const chosen = cfg.options.filter((o) => $(`[name="options[]"][value="${o.id}"]`, form).checked);
			const extras = chosen.reduce((t, o) => t + o.price, 0);
			$('[data-sum-row="options"]', root).hidden = !chosen.length;
			sum('options').textContent = euro(extras);
			const recap = sum('recap');
			if (!state.start || !state.end) {
				['hebergement', 'taxe', 'total'].forEach((k) => (sum(k).textContent = '—'));
				sum('nuits').textContent = 'Hébergement';
				recap.hidden = true;
				return;
			}
			let lodging = 0;
			let nights = 0;
			for (let d = state.start; d < state.end; d = addDays(d, 1)) {
				lodging += cfg.highMonths.includes(d.getMonth() + 1) ? cfg.nightlyHigh : cfg.nightly;
				nights++;
			}
			const tax = Math.round(a * nights * cfg.touristTax * 100) / 100;
			sum('nuits').textContent = `Hébergement, ${plural(nights, 'nuit', 'nuits')}`;
			sum('hebergement').textContent = euro(lodging);
			sum('taxe').textContent = euro(tax);
			sum('total').textContent = euro(lodging + extras + tax);
			recap.hidden = false;
			recap.innerHTML = `${plural(nights, 'nuit', 'nuits')} · ${plural(a + c, 'voyageur', 'voyageurs')}<strong>Total estimé : ${euro(lodging + extras + tax)}</strong>`;
		}
		form.csSummary = () => ({ nights: state.start && state.end ? (state.end - state.start) / 864e5 : 0, from: state.start, to: state.end });
		clampGuests();
		sync();
	});

	/* ---------- Envoi des formulaires (réservation et contact) ---------- */
	$$('form[data-form]').forEach((form) => {
		const error = $('.cs-form__error', form);
		const fail = (msg, field) => {
			error.textContent = msg;
			error.hidden = false;
			// La page descend jusqu'au champ à corriger (ou au message s'il n'y a pas de champ)
			if (field) {
				field.setAttribute('aria-invalid', 'true');
				field.focus({ preventScroll: true });
				goTo(field.closest('.cs-field, .cs-check, .cs-form__step') || field);
			} else {
				goTo(error);
			}
		};
		form.addEventListener('input', (e) => e.target.removeAttribute('aria-invalid'));
		form.addEventListener('submit', async (e) => {
			e.preventDefault();
			error.hidden = true;
			const type = form.dataset.form;
			const data = Object.fromEntries(new FormData(form));
			data.options = new FormData(form).getAll('options[]');
			delete data['options[]'];
			data.type = type;
			if (type === 'reservation' && (!data.arrivee || !data.depart)) return fail('Choisissez vos dates d\'arrivée et de départ dans le calendrier.', $('[name="arrivee"]', form));
			for (const name of ['prenom', 'nom', 'email', ...(type === 'contact' ? ['message'] : [])]) {
				const field = $(`[name="${name}"]`, form);
				if (!field.value.trim()) return fail('Merci de remplir les champs obligatoires.', field);
			}
			if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return fail('L\'adresse e-mail ne semble pas valide.', $('[name="email"]', form));
			if (!data.consentement) return fail('Merci d\'accepter l\'utilisation de vos informations pour traiter la demande.', $('[name="consentement"]', form));

			const button = $('[type="submit"]', form);
			button.disabled = true;

			// Réservation : la demande est enregistrée, puis direction la page de paiement
			if (type === 'reservation') {
				if (window.artichaudStaticPreview) {
					const q = new URLSearchParams({ arrivee: data.arrivee, depart: data.depart, adultes: data.adultes, enfants: data.enfants, bebes: data.bebes, options: data.options.join(','), prenom: data.prenom.trim() });
					window.location.href = new URL(`../paiement/index.html?${q}`, window.location.href).href;
					return;
				}
				try {
					const res = await fetch(window.chezsophieForms.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
					const json = await res.json();
					if (!res.ok || !json.ok || !json.payment_url) {
						button.disabled = false;
						return fail(json.message || 'La réservation n\'a pas pu être enregistrée. Réessayez ou écrivez à bonjour@chezsophie.fr.');
					}
					window.location.href = json.payment_url;
				} catch (err) {
					button.disabled = false;
					fail('Connexion impossible. Réessayez dans un instant ou écrivez à bonjour@chezsophie.fr.');
				}
				return;
			}
			let message = '';
			let demo = false;
			if (window.artichaudStaticPreview) {
				demo = true;
			} else {
				try {
					const res = await fetch(window.chezsophieForms.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
					const json = await res.json();
					if (!res.ok || !json.ok) {
						button.disabled = false;
						return fail(json.message || 'L\'envoi n\'a pas fonctionné. Réessayez ou écrivez à bonjour@chezsophie.fr.');
					}
					message = json.message;
				} catch (err) {
					button.disabled = false;
					return fail('Connexion impossible. Réessayez dans un instant ou écrivez à bonjour@chezsophie.fr.');
				}
			}
			const first = data.prenom.trim();
			if (!message) {
				const s = form.csSummary ? form.csSummary() : null;
				message = s && s.from
					? `Votre demande pour le séjour du ${s.from.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })} au ${s.to.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })} est bien partie. Sophie vous répond sous 24 heures par e-mail.`
					: 'Votre message est bien arrivé. Sophie vous répond sous 24 heures.';
			} else {
				message = message.replace(/^Merci [^!]*! /, '');
			}
			const done = document.createElement('div');
			done.className = 'cs-form__success';
			done.setAttribute('role', 'status');
			done.tabIndex = -1;
			done.innerHTML = '<h3></h3><p></p>';
			$('h3', done).innerHTML = `Merci, <em></em> !`;
			$('h3 em', done).textContent = first;
			$('p', done).textContent = message;
			if (demo) done.insertAdjacentHTML('beforeend', '<p class="cs-form__demo">Aperçu de démonstration : sur le site en ligne, la demande est enregistrée dans l\'administration et envoyée par e-mail.</p>');
			form.replaceWith(done);
			done.focus();
			if (lenis) lenis.scrollTo(done, { offset: -140 });
			else done.scrollIntoView({ behavior: 'smooth', block: 'center' });
		});
	});

	/* ---------- Paiement : récapitulatif, acompte ou totalité, confirmation ---------- */
	$$('.cs-pay[data-config]').forEach((root) => {
		const cfg = JSON.parse(root.dataset.config);
		const params = new URLSearchParams(window.location.search);
		let stay = root.dataset.stay ? JSON.parse(root.dataset.stay) : null;
		// Aperçu statique : le séjour arrive par l'adresse de la page (aucun serveur ne l'a enregistré)
		if (!stay && window.artichaudStaticPreview && params.get('arrivee')) {
			stay = { arrivee: params.get('arrivee'), depart: params.get('depart'), adultes: Number(params.get('adultes')) || 1, enfants: Number(params.get('enfants')) || 0, bebes: Number(params.get('bebes')) || 0, options: (params.get('options') || '').split(',').filter(Boolean), prenom: params.get('prenom') || '' };
		}
		const pay = (k) => $(`[data-pay="${k}"]`, root);
		const grid = $('.cs-pay__grid', root);
		const steps = $$('.cs-pay__steps li', root);
		const a = stay && parse(stay.arrivee);
		const b = stay && parse(stay.depart);
		if (!a || !b || b <= a || root.dataset.state === 'empty') {
			grid.hidden = true;
			$('.cs-pay__steps', root).hidden = true;
			$('.cs-pay__empty', root).hidden = false;
			return;
		}

		// Prix : même calcul que la page Réservation (le serveur le refait avant de créer le paiement)
		let lodging = 0;
		let nights = 0;
		for (let d = a; d < b; d = addDays(d, 1)) {
			lodging += cfg.highMonths.includes(d.getMonth() + 1) ? cfg.nightlyHigh : cfg.nightly;
			nights++;
		}
		const chosen = cfg.options.filter((o) => stay.options.includes(o.id));
		const extras = chosen.reduce((t, o) => t + o.price, 0);
		const tax = Math.round(stay.adultes * nights * cfg.touristTax * 100) / 100;
		const total = Math.round((lodging + extras + tax) * 100) / 100;
		const due = addDays(a, -cfg.balanceDays);
		const today = parse(cfg.today);
		const deposit = due > today ? Math.round(total * cfg.deposit * 100) / 100 : 0;
		const guests = [plural(stay.adultes, 'adulte', 'adultes'), stay.enfants && plural(stay.enfants, 'enfant', 'enfants'), stay.bebes && plural(stay.bebes, 'bébé', 'bébés')].filter(Boolean).join(', ');
		const dayMonth = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

		pay('arrivee').textContent = longDate(a);
		pay('depart').textContent = longDate(b);
		pay('voyageurs').textContent = guests;
		pay('nuits').textContent = `Hébergement, ${plural(nights, 'nuit', 'nuits')}`;
		pay('hebergement').textContent = euro(lodging);
		$('[data-pay-row="options"]', root).hidden = !chosen.length;
		pay('options-label').textContent = chosen.map((o) => o.label).join(', ');
		pay('options').textContent = euro(extras);
		pay('taxe').textContent = euro(tax);
		pay('sejour').textContent = euro(total);
		pay('total').textContent = euro(total);

		const form = $('.cs-pay__form', root);
		const radios = $$('[name="montant"]', form);
		if (deposit) {
			pay('acompte').textContent = euro(deposit);
			pay('acompte-aide').textContent = `Solde de ${euro(Math.round((total - deposit) * 100) / 100)} à régler avant le ${dayMonth(due)}.`;
		} else {
			$('[data-choice="acompte"]', root).classList.add('is-disabled');
			radios[0].disabled = true;
			radios[1].checked = true;
			pay('acompte').textContent = '—';
			pay('acompte-aide').textContent = `Arrivée dans moins de ${cfg.balanceDays} jours : le séjour se règle en une fois.`;
		}
		const amount = () => (deposit && radios[0].checked ? deposit : total);
		const label = () => (pay('bouton').textContent = `Payer ${euro(amount())}`);
		radios.forEach((r) => r.addEventListener('change', label));
		label();

		const showDone = (paid, demo, ref, arriving = false) => {
			grid.hidden = true;
			$('.cs-pay__notice', root).hidden = true;
			steps.forEach((li, i) => {
				li.classList.toggle('is-done', i < 2);
				li.classList.toggle('is-current', i === 2);
			});
			const done = $('.cs-pay__done', root);
			pay('prenom').textContent = stay.prenom || '';
			pay('done-texte').textContent = `Votre séjour du ${dayMonth(a)} au ${dayMonth(b)} est réservé. À très bientôt dans le Perche !`;
			pay('ref').textContent = ref;
			pay('done-sejour').textContent = `${plural(nights, 'nuit', 'nuits')}, du ${longDate(a)} au ${longDate(b)}`;
			pay('done-voyageurs').textContent = guests;
			pay('done-paye').textContent = euro(paid);
			const rest = Math.round((total - paid) * 100) / 100;
			pay('done-reste').textContent = rest > 0 ? `${euro(rest)}, avant le ${dayMonth(due)}` : 'Rien, le séjour est réglé';
			pay('demo').hidden = !demo;
			done.hidden = false;
			const head = $('.cs-page-head__title');
			if (head) head.innerHTML = 'Votre séjour est <em>réservé</em>';
			const kicker = $('.cs-page-head .cs-page-hero__kicker');
			if (kicker) kicker.textContent = 'Confirmation';
			const lead = $('.cs-page-head .cs-page-hero__lead');
			if (lead) lead.textContent = 'Merci pour votre confiance : tout est prêt pour votre arrivée.';
			done.focus({ preventScroll: true });
			// Confirmation : la page remonte juste au-dessus du récapitulatif (étapes cochées)
			if (arriving) onArrival($('.cs-pay__steps', root));
			else goTo($('.cs-pay__steps', root));
		};

		if (root.dataset.state === 'confirmed') {
			showDone(Number(root.dataset.paid) || 0, Boolean(root.dataset.demo), root.dataset.ref, true);
			return;
		}

		// Arrivée sur la page Paiement : le choix du montant (sur téléphone, le récapitulatif passe d'abord)
		const notice = $('.cs-pay__notice', root);
		onArrival(!notice.hidden ? notice : window.matchMedia('(max-width: 1099px)').matches ? $('.cs-section-title', form) : $('.cs-pay__steps', root));

		// Stripe obligatoire : sans clé (site pas encore configuré), on ne peut pas payer
		if (root.dataset.unavailable && !window.artichaudStaticPreview) {
			pay('indisponible').hidden = false;
			$('.cs-pay__btn', form).disabled = true;
		}

		const error = $('.cs-form__error', form);
		const card = $('.cs-pay__card', root);
		// Démonstration : aperçu statique, ou site sans clé Stripe. En ligne, « Payer » ouvre directement Stripe.
		const demo = Boolean(window.artichaudStaticPreview || root.dataset.demo);
		const start = async (button, errorEl, text) => {
			if (window.artichaudStaticPreview) {
				showDone(amount(), true, `CS-DEMO-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
				return;
			}
			try {
				const res = await fetch(window.chezsophieForms.payEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ref: root.dataset.ref, k: root.dataset.k, montant: deposit && radios[0].checked ? 'acompte' : 'total', cgv: 1 }) });
				const json = await res.json();
				if (!res.ok || !json.ok || !json.url) throw new Error(json.message || '');
				window.location.href = json.url; // page sécurisée du prestataire, ou retour direct en démonstration
			} catch (err) {
				button.disabled = false;
				button.textContent = text;
				errorEl.textContent = err.message || 'Le paiement n\'a pas pu démarrer. Réessayez dans un instant ou écrivez à bonjour@chezsophie.fr.';
				errorEl.hidden = false;
				goTo(errorEl);
			}
		};
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			error.hidden = true;
			const cgv = $('[name="cgv"]', form);
			if (!cgv.checked) {
				error.textContent = 'Merci d\'accepter les conditions générales de vente.';
				error.hidden = false;
				cgv.focus({ preventScroll: true });
				goTo(cgv.closest('.cs-check'));
				return;
			}
			if (demo) {
				// Étape « carte » de démonstration : montre au client ce que le voyageur verra chez Stripe
				form.hidden = true;
				card.hidden = false;
				pay('carte-montant').textContent = euro(amount());
				pay('carte-bouton').textContent = `Payer ${euro(amount())}`;
				pay('titulaire').value = stay.prenom || '';
				pay('carte-erreur').hidden = true;
				goTo(card);
				return;
			}
			const button = $('.cs-pay__btn', form);
			button.disabled = true;
			start(button, error, button.textContent);
		});
		pay('retour').addEventListener('click', () => {
			card.hidden = true;
			form.hidden = false;
			goTo(form);
		});
		pay('carte-bouton').addEventListener('click', async () => {
			const button = pay('carte-bouton');
			const text = button.textContent;
			button.disabled = true;
			button.textContent = 'Paiement en cours…';
			await new Promise((r) => setTimeout(r, 1400));
			start(button, pay('carte-erreur'), text);
		});
	});

	/* ---------- Titres d'articles sur deux lignes : interlignage de la maquette ---------- */
	const markMultiline = () => $$('.cs-post__title').forEach((t) => t.classList.toggle('is-multiline', t.getBoundingClientRect().height > parseFloat(getComputedStyle(t).fontSize) * 1.5));
	markMultiline();

	// Recalcule les positions une fois images et polices chargées.
	const refresh = () => {
		markMultiline();
		ScrollTrigger.refresh();
	};
	window.addEventListener('load', refresh);
	if (document.fonts) document.fonts.ready.then(refresh);
})();
