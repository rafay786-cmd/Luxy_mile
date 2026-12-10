import { gsap } from "gsap";

export function addFaqMotion(root: HTMLElement, signal: AbortSignal) {
  const active = new Map<HTMLDetailsElement, { opening: boolean; finish: () => void; timeline: gsap.core.Timeline }>();

  root.addEventListener("click", (event) => {
    const summary = event.target instanceof Element ? event.target.closest("summary") : null;
    const item = summary?.parentElement;
    if (event.defaultPrevented || !(item instanceof HTMLDetailsElement) || !item.hasAttribute("data-faq-item")) return;

    const answer = item.querySelector<HTMLElement>(".faq-answer");
    const icon = item.querySelector<HTMLElement>(".faq-icon");
    if (!answer || !icon) return;
    event.preventDefault();

    const previous = active.get(item);
    const opening = !(previous?.opening ?? item.open);
    const height = item.open ? answer.getBoundingClientRect().height : 0;
    const rotation = gsap.getProperty(icon, "rotation");
    previous?.timeline.kill();

    gsap.set(answer, { height });
    gsap.set(icon, { rotation });
    item.open = true;

    const finish = () => {
      item.open = opening;
      gsap.set(answer, { clearProps: "height" });
      gsap.set(icon, { clearProps: "transform" });
      active.delete(item);
    };

    const timeline = gsap.timeline({ defaults: { duration: opening ? 0.32 : 0.24, ease: "power2.inOut" }, onComplete: finish });
    timeline
      .to(answer, { height: opening ? "auto" : 0 }, 0)
      .to(icon, { rotation: opening ? 45 : 0 }, 0);
    active.set(item, { opening, finish, timeline });
  }, { signal });

  return () => {
    for (const { timeline, finish } of active.values()) {
      timeline.kill();
      finish();
    }
  };
}
