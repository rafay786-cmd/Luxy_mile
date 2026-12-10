import { gsap } from "gsap";
import { addFaqMotion } from "./faq-motion";

const revealSelector = "[data-motion-reveal]";
const cardSelector = "[data-motion-card]";

function observeReveals(root: HTMLElement, reveal: (element: HTMLElement) => void) {
  if (!("IntersectionObserver" in window)) return;

  const observed = new WeakSet<HTMLElement>();
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting || !(target instanceof HTMLElement)) continue;
      observer.unobserve(target);
      if (root.contains(target)) reveal(target);
    }
  }, { rootMargin: "0px 0px -32px 0px" });

  function observe(element: HTMLElement) {
    if (observed.has(element)) return;
    observed.add(element);
    observer.observe(element);
  }

  root.querySelectorAll<HTMLElement>(revealSelector).forEach(observe);

  const changes = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (!(node instanceof HTMLElement)) continue;
        if (node.matches(revealSelector)) observe(node);
        node.querySelectorAll<HTMLElement>(revealSelector).forEach(observe);
      }
      for (const node of record.removedNodes) {
        if (!(node instanceof HTMLElement) || root.contains(node)) continue;
        observer.unobserve(node);
        node.querySelectorAll(revealSelector).forEach((element) => observer.unobserve(element));
      }
    }
  });

  const main = root.querySelector("main");
  if (main) changes.observe(main, { childList: true, subtree: true });

  return () => {
    changes.disconnect();
    observer.disconnect();
  };
}

function addCardHover(root: HTMLElement, signal: AbortSignal) {
  const zooms = new Map<HTMLImageElement, gsap.core.Tween>();

  function zoomCard(event: PointerEvent) {
    const card = event.target instanceof Element ? event.target.closest(cardSelector) : null;
    if (!card || event.pointerType !== "mouse" || (event.relatedTarget instanceof Node && card.contains(event.relatedTarget))) return;
    const image = card.querySelector<HTMLImageElement>(".photo img");
    if (!image) return;

    const entering = event.type === "pointerover";
    zooms.get(image)?.kill();
    zooms.set(image, gsap.to(image, {
      scale: entering ? 1.045 : 1,
      duration: entering ? 0.32 : 0.24,
      ease: "power2.out",
      clearProps: entering ? undefined : "transform",
      onComplete: entering ? undefined : () => { zooms.delete(image); },
    }));
  }

  root.addEventListener("pointerover", zoomCard, { signal });
  root.addEventListener("pointerout", zoomCard, { signal });

  return () => {
    for (const [image, tween] of zooms) {
      tween.kill();
      gsap.set(image, { clearProps: "transform" });
    }
  };
}

export function startSiteMotion(root: HTMLElement) {
  const media = gsap.matchMedia();

  media.add("(prefers-reduced-motion: no-preference)", (context) => {
    const listeners = new AbortController();
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const distance = desktop ? 18 : 10;

    for (const hero of root.querySelectorAll<HTMLElement>("[data-motion-hero]")) {
      gsap.fromTo(hero.children, { y: distance, opacity: 0.78 }, {
        y: 0, opacity: 1, duration: 0.55, stagger: 0.065, ease: "power3.out", clearProps: "transform,opacity",
      });
    }
    const heroImages = root.querySelectorAll("[data-motion-hero-image] img");
    if (desktop && heroImages.length) {
      gsap.fromTo(heroImages, { scale: 1.035 }, {
        scale: 1, duration: 0.8, ease: "power2.out", clearProps: "transform",
      });
    }

    const stopReveals = observeReveals(root, (element) => {
      context.add(() => {
        const stagger = element.dataset.motionReveal === "stagger";
        gsap.fromTo(stagger ? element.children : element, { y: distance, opacity: 0.82 }, {
          y: 0, opacity: 1, duration: 0.48,
          stagger: stagger ? { amount: Math.min((element.children.length - 1) * 0.055, 0.25) } : 0,
          ease: "power2.out", clearProps: "transform,opacity",
        });
      });
    });

    root.addEventListener("toggle", (event) => {
      const disclosure = event.target;
      if (!(disclosure instanceof HTMLDetailsElement || disclosure instanceof HTMLDialogElement) || !disclosure.open) return;
      const panel = disclosure.querySelector<HTMLElement>("[data-motion-panel]");
      if (!panel) return;

      context.add(() => {
        const sheet = disclosure instanceof HTMLDialogElement;
        gsap.fromTo(panel, { x: sheet ? 20 : 0, y: sheet ? 0 : -5, opacity: 0.78 }, {
          x: 0, y: 0, opacity: 1, duration: sheet ? 0.28 : 0.2, ease: "power2.out",
          overwrite: "auto", clearProps: "transform,opacity",
        });
      });
    }, { capture: true, signal: listeners.signal });

    const stopCardHover = addCardHover(root, listeners.signal);
    const stopFaqMotion = addFaqMotion(root, listeners.signal);
    return () => {
      listeners.abort();
      stopReveals?.();
      stopCardHover();
      stopFaqMotion();
    };
  });

  return () => media.revert();
}
