/**
 * Bandes horizontales (.scroll-strip) : au doigt et au pavé tactile, le défilement natif suffit ; à la souris, on les fait glisser
 * en cliquant-tirant (utile sur un ordinateur en fenêtre étroite). Au relâcher, la bande se cale sur la carte la plus proche
 * dans le sens du geste. Un clic qui suit un glissé est annulé, pour ne pas ouvrir de lien par erreur.
 */
export function enableDragScroll() {
  let strip: HTMLElement | null = null;
  let startX = 0;
  let startLeft = 0;
  let moved = false;

  const scrollable = (el: HTMLElement) => el.scrollWidth > el.clientWidth + 1;

  const over = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || strip) return;
    const el = (e.target as Element | null)?.closest<HTMLElement>(".scroll-strip");
    if (el) el.style.cursor = scrollable(el) ? "grab" : "";
  };

  const down = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = (e.target as Element | null)?.closest<HTMLElement>(".scroll-strip");
    if (!el || !scrollable(el)) return;
    strip = el;
    startX = e.clientX;
    startLeft = el.scrollLeft;
    moved = false;
  };

  const move = (e: PointerEvent) => {
    if (!strip) return;
    const dx = e.clientX - startX;
    if (!moved) {
      if (Math.abs(dx) < 6) return;
      moved = true;
      strip.style.scrollSnapType = "none";
      strip.style.scrollBehavior = "auto";
      strip.style.cursor = "grabbing";
      document.documentElement.style.userSelect = "none";
    }
    strip.scrollLeft = startLeft - dx;
  };

  const up = () => {
    const el = strip;
    strip = null;
    if (!el || !moved) return;
    document.documentElement.style.userSelect = "";
    el.style.cursor = "grab";

    // Calage sur la carte la plus proche, en privilégiant le sens du geste
    const dir = Math.sign(el.scrollLeft - startLeft);
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const origin = el.getBoundingClientRect().left + pad;
    let best = 0;
    let bestScore = Infinity;
    for (const child of Array.from(el.children) as HTMLElement[]) {
      const delta = child.getBoundingClientRect().left - origin;
      const score = Math.abs(delta) - (Math.sign(delta) === dir ? child.offsetWidth * 0.35 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = delta;
      }
    }
    el.scrollBy({ left: best, behavior: "smooth" });
    window.setTimeout(() => {
      el.style.scrollSnapType = "";
      el.style.scrollBehavior = "";
    }, 650);

    const stop = (ev: MouseEvent) => {
      ev.preventDefault();
      ev.stopPropagation();
    };
    el.addEventListener("click", stop, { capture: true, once: true });
    window.setTimeout(() => el.removeEventListener("click", stop, { capture: true }), 0);
  };

  // Pas de « fantôme » d'image ou de lien quand on tire une carte
  const drag = (e: DragEvent) => {
    if ((e.target as Element | null)?.closest?.(".scroll-strip")) e.preventDefault();
  };

  document.addEventListener("pointerover", over);
  document.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  document.addEventListener("dragstart", drag);
  return () => {
    document.removeEventListener("pointerover", over);
    document.removeEventListener("pointerdown", down);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    document.removeEventListener("dragstart", drag);
  };
}
