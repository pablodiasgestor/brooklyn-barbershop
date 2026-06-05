import { Link } from "@tanstack/react-router";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { SITE } from "@/lib/site";

interface Props {
  title: string;
  description: string;
  cta: string;
  href?: string;
  icon?: LucideIcon;
  whatsapp?: boolean;
}

export function ServiceCard({ title, description, cta, href, icon: Icon, whatsapp = true }: Props) {
  const linkProps = whatsapp
    ? { href: SITE.whatsapp, target: "_blank", rel: "noopener noreferrer" }
    : null;

  return (
    <article className="group relative flex flex-col h-full rounded-xl bg-card border border-[var(--gold-soft)] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--gold)] hover:shadow-[0_20px_60px_-20px_rgba(214,168,79,0.25)]">
      {Icon && (
        <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--graphite)] border border-[var(--gold-soft)] text-[var(--gold)]">
          <Icon size={20} />
        </div>
      )}
      <h3 className="font-display text-2xl font-bold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed flex-1">{description}</p>
      <div className="mt-6 pt-5 border-t border-[var(--border)]">
        {linkProps ? (
          <a
            {...linkProps}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-[var(--gold)] transition-colors"
          >
            {cta} <ArrowUpRight size={16} />
          </a>
        ) : href ? (
          <Link
            to={href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-[var(--gold)] transition-colors"
          >
            {cta} <ArrowUpRight size={16} />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
