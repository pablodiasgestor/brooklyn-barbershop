import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface FAQItem {
  q: string;
  a: string;
}

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-6 py-5 text-left group"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg md:text-xl font-semibold text-foreground group-hover:text-[var(--gold)] transition-colors">
                {item.q}
              </span>
              <span className="text-[var(--gold)] shrink-0">
                {isOpen ? <Minus size={20} /> : <Plus size={20} />}
              </span>
            </button>
            {isOpen && (
              <p className="pb-6 text-muted-foreground leading-relaxed">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
