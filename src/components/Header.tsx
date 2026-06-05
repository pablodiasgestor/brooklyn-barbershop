import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

const navItems = [
  { to: "/", label: "Início" },
  { to: "/servicos", label: "Serviços" },
  { to: "/galeria", label: "Galeria" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/[0.06] backdrop-blur-xl bg-[rgba(5,5,5,0.85)]">
        <div className="container-wide flex items-center justify-between h-[72px]">
          <Link to="/" className="flex items-center gap-2 group" aria-label="Brooklyn Barbershop - Início">
            <span className="font-display text-xl md:text-2xl font-bold tracking-wide text-foreground">
              BROOKLYN
            </span>
            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.25em] text-[var(--gold)] mt-1">
              Barbershop
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative py-2"
                activeProps={{
                  className:
                    "text-sm font-medium text-foreground relative py-2 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[var(--gold)]",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-primary !py-2.5 !px-5 !text-sm"
          >
            <MessageCircle size={16} /> Agendar agora
          </a>

          <button
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            className="lg:hidden text-foreground p-2"
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-[var(--ink)] flex flex-col animate-in fade-in duration-200">
          <div className="flex items-center justify-between h-[72px] px-5 border-b border-white/[0.06]">
            <span className="font-display text-xl font-bold">BROOKLYN</span>
            <button onClick={() => setOpen(false)} aria-label="Fechar menu" className="p-2">
              <X size={26} />
            </button>
          </div>
          <nav className="flex flex-col gap-2 p-6">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="text-2xl font-display font-bold py-3 border-b border-white/[0.06]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-primary mt-6"
            >
              <MessageCircle size={18} /> Agendar pelo WhatsApp
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
