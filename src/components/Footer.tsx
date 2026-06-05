import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock } from "lucide-react";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] border-t border-white/[0.06] pt-16 pb-24 md:pb-10">
      <div className="container-wide grid gap-10 md:grid-cols-4">
        <div>
          <div className="font-display text-2xl font-bold mb-3">
            BROOKLYN <span className="text-[var(--gold)] text-sm tracking-[0.25em]">BARBERSHOP</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Desde {SITE.founded} entregando estilo, cuidado e atitude para cada cliente.
          </p>
        </div>

        <div>
          <h4 className="font-display text-base font-bold mb-4 text-foreground">Navegação</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-[var(--gold)]">Início</Link></li>
            <li><Link to="/servicos" className="hover:text-[var(--gold)]">Serviços</Link></li>
            <li><Link to="/galeria" className="hover:text-[var(--gold)]">Galeria</Link></li>
            <li><Link to="/sobre" className="hover:text-[var(--gold)]">Sobre</Link></li>
            <li><Link to="/contato" className="hover:text-[var(--gold)]">Contato</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-bold mb-4 text-foreground">Serviços</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/servicos/corte-masculino" className="hover:text-[var(--gold)]">Corte Masculino</Link></li>
            <li><Link to="/servicos/degrade" className="hover:text-[var(--gold)]">Degradê</Link></li>
            <li><Link to="/servicos/barba" className="hover:text-[var(--gold)]">Barba</Link></li>
            <li><Link to="/servicos/corte-social" className="hover:text-[var(--gold)]">Corte Social</Link></li>
            <li><Link to="/servicos/corte-infantil" className="hover:text-[var(--gold)]">Corte Infantil</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-bold mb-4 text-foreground">Contato</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><Phone size={16} className="text-[var(--gold)] shrink-0 mt-0.5" />
              <a href={`tel:${SITE.phoneIntl}`} className="hover:text-foreground">{SITE.phone}</a>
            </li>
            <li className="flex gap-2"><MapPin size={16} className="text-[var(--gold)] shrink-0 mt-0.5" />
              <span>R. dos Golfinhos, 970 – Porto Meira, Foz do Iguaçu – PR</span>
            </li>
            <li className="flex gap-2"><Clock size={16} className="text-[var(--gold)] shrink-0 mt-0.5" />
              <span>{SITE.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-wide mt-12 pt-6 border-t border-white/[0.06] text-xs text-muted-foreground text-center">
        © {new Date().getFullYear()} Brooklyn Barbershop. Todos os direitos reservados.
      </div>
    </footer>
  );
}
