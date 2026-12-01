/**
 * __NOM__ — animations et comportements du site (GSAP + ScrollTrigger + SplitText + Lenis).
 *
 * Chargé en `defer` sur le site uniquement (jamais dans l'éditeur). Les blocs core de WordPress n'acceptent pas
 * d'attributs data-* : les animations se déclarent par classes dans les compositions :
 *   anim-split         titre révélé ligne par ligne          anim-words        paragraphe qui se colore mot à mot
 *   anim-fade          fondu + montée                        anim-stagger      enfants directs en cascade
 *   anim-clip          image dévoilée de bas en haut         anim-pop          icône qui surgit
 *   anim-parallax-18   parallaxe verticale (0,18)            anim-drift-m90    glissement horizontal (−90 px)
 *   anim-grow(-right)  décor qui « pousse » depuis un bord   anim-sway-22      balancement continu (2,2°)
 *   is-intro           caché jusqu'à l'ouverture (logo, liens de l'en-tête)
 * Sections plus élaborées (épinglées, cartes empilées, galerie en boucle) : timelines dédiées plus bas, sur le
 * modèle de chezsophie-wp/theme/chezsophie/assets/js/site.js.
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

	/* ---------- Navigation : fond après le premier écran, masquée en descendant, menu mobile ---------- */
	const header = $('.__P__-header');
	const nav = $('.__P__-nav');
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
		const links = $$('.__P__-nav__links a', nav);
		burger = document.createElement('button');
		burger.type = 'button';
		burger.className = '__P__-burger is-intro';
		burger.setAttribute('aria-expanded', 'false');
		burger.setAttribute('aria-controls', '__P__-menu');
		burger.innerHTML = '<span class="screen-reader-text">Ouvrir le menu</span><span></span><span></span>';
		menu = document.createElement('div');
		menu.id = '__P__-menu';
		menu.className = '__P__-menu';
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
		if (lenis) lenis.scrollTo(target || 0, { duration: 1.6, offset: -40 });
		else if (target) target.scrollIntoView({ behavior: 'smooth' });
		else window.scrollTo({ top: 0, behavior: 'smooth' });
		history.replaceState(null, '', url.hash || window.location.pathname);
	});

	const mm = gsap.matchMedia();

	/* ---------- Ouverture : en-tête ---------- */
	mm.add(MOTION_OK, () => {
		gsap.fromTo('.__P__-header .is-intro', { y: -20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.07, delay: 0.3 });
	});

	/* ---------- Animations génériques par classes ---------- */
	$$('[class*="anim-sway-"]').forEach((fig) => wrapImage(fig, '__P__-sway'));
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
			gsap.fromTo($('.__P__-sway', fig), { rotate: -amp }, { rotate: amp, duration: 3.6 + amp * 0.4, ease: 'sine.inOut', repeat: -1, yoyo: true });
		});
		$$('.anim-pop').forEach((el) => gsap.from(el, { scale: 0, rotate: -25, duration: 1.1, ease: 'back.out(2.2)', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
	});
	mm.add(`(min-width: 768px) and ${MOTION_OK}`, () => {
		$$('[class*="anim-drift-"]').forEach((el) => {
			const amount = classValue(el, 'anim-drift-', 1, -80);
			gsap.fromTo(el, { x: -amount / 2 }, { x: amount / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } });
		});
	});

	/* ---------- Sections propres au projet : ajouter ici (hero, section épinglée, cartes empilées…) ---------- */

	// Recalcule les positions une fois images et polices chargées.
	const refresh = () => ScrollTrigger.refresh();
	window.addEventListener('load', refresh);
	if (document.fonts) document.fonts.ready.then(refresh);
})();
