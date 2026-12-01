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
			link.textContent = a.textContent.trim();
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
		ScrollTrigger.create({
			start: 0,
			end: 'max',
			onUpdate: (self) => {
				const y = self.scroll();
				header.dataset.solid = String(y > window.innerHeight * 0.75);
				header.dataset.hidden = String(y > window.innerHeight && self.direction === 1 && !(menu && menu.classList.contains('is-open')));
			},
		});
	}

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
	mm.add(MOTION_OK, () => {
		gsap.fromTo('.cs-nav__logo', { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.3, delay: 1.55 });
		gsap.fromTo('.cs-nav__link, .cs-nav__cta, .cs-burger', { y: -18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.07, delay: 1.7 });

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
		$$('.anim-fade').forEach((el) => gsap.from(el, { y: 40, autoAlpha: 0, scrollTrigger: { trigger: el, start, once: true } }));
		$$('.anim-stagger').forEach((el) => gsap.from(el.children, { y: 70, autoAlpha: 0, duration: 1.3, stagger: 0.12, scrollTrigger: { trigger: el, start: 'top 82%', once: true } }));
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
