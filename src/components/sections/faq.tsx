import { Plus } from "lucide-react";
import type { Faq } from "@/types/content";

export function FAQAccordion({ items }: { items: Faq[] }) {
  return (
    <section className="section container">
      <div className="reading-column">
        <h2>Common questions</h2>
        <div className="faq-list">
          {items.map(({ question, answer }) => (
            <details key={question} data-faq-item data-motion-reveal>
              <summary>
                {question}
                <span className="faq-icon" aria-hidden="true"><Plus size={19} /></span>
              </summary>
              <div className="faq-answer"><p>{answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
