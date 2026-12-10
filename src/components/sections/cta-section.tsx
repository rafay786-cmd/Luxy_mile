import { StrategyButton } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="section container">
      <div className="cta-panel" data-motion-reveal="stagger">
        <div>
          <h2>Let’s find your next growth opportunity.</h2>
          <p className="muted">Tell us where you operate and what you want to improve. We’ll use that to guide the conversation.</p>
        </div>
        <StrategyButton />
      </div>
    </section>
  );
}
