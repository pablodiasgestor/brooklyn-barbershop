import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/routes/servicos.index";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FinalCTA } from "@/routes/index";
import { SITE } from "@/lib/site";
import { faqSchema } from "@/lib/schema";

const faqs = [
  { q: "Como faço para agendar?", a: "Clique no botão de WhatsApp e envie uma mensagem solicitando horário." },
  { q: "A barbearia fica no Porto Meira?", a: "Sim. A Brooklyn Barbershop fica na R. dos Golfinhos, 970, no Porto Meira, em Foz do Iguaçu." },
  { q: "Posso ligar?", a: "Sim. O número de contato é (45) 99814-7060." },
];

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato e Localização | Brooklyn Barbershop Foz do Iguaçu" },
      { name: "description", content: "Entre em contato com a Brooklyn Barbershop. Barbearia no Porto Meira, Foz do Iguaçu. Agende pelo WhatsApp ou veja como chegar." },
      { property: "og:title", content: "Contato | Brooklyn Barbershop" },
      { property: "og:description", content: "Agende seu horário ou veja como chegar até a Brooklyn Barbershop." },
      { property: "og:url", content: "/contato" },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(faqs)) }],
  }),
  component: Contato,
});

function Contato() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Início", to: "/" }, { label: "Contato" }]}
        title="Contato e localização"
        subtitle="Agende seu horário ou veja como chegar até a Brooklyn Barbershop."
      />

      <section className="py-16 md:py-24">
        <div className="container-wide grid md:grid-cols-3 gap-5">
          <InfoCard
            icon={MessageCircle}
            label="WhatsApp"
            value={SITE.phone}
            cta="Chamar no WhatsApp"
            href={SITE.whatsapp}
          />
          <InfoCard
            icon={MapPin}
            label="Endereço"
            value={SITE.address.full}
            cta="Abrir no Google Maps"
            href={SITE.maps}
          />
          <InfoCard
            icon={Clock}
            label="Horário"
            value="Abre às 09:00"
            hint="Para confirmar disponibilidade, chame no WhatsApp antes de ir."
            cta="Chamar no WhatsApp"
            href={SITE.whatsapp}
          />
        </div>

        <div className="container-wide mt-16 max-w-3xl">
          <h2 className="font-display text-3xl font-bold mb-3">Informações rápidas</h2>
          <div className="rounded-xl border border-[var(--gold-soft)] bg-card p-6 grid sm:grid-cols-2 gap-y-3 gap-x-6 text-sm">
            <Row k="Nome" v="Brooklyn Barbershop" />
            <Row k="Tipo" v="Barbearia" />
            <Row k="Cidade" v="Foz do Iguaçu - PR" />
            <Row k="Bairro" v="Porto Meira" />
            <Row k="Endereço" v="R. dos Golfinhos, 970" />
            <Row k="Contato" v="(45) 99814-7060" />
            <Row k="Serviços" v="Corte masculino, degradê, barba, corte social, corte infantil e acabamento" />
            <Row k="Agendamento" v="Pelo WhatsApp" />
          </div>
        </div>

        <div className="container-wide mt-16 max-w-3xl">
          <h2 className="font-display text-3xl font-bold mb-6">Perguntas frequentes</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

function InfoCard({ icon: Icon, label, value, hint, cta, href }: { icon: typeof Phone; label: string; value: string; hint?: string; cta: string; href: string }) {
  return (
    <div className="p-7 rounded-xl bg-card border border-[var(--gold-soft)] flex flex-col">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--graphite)] border border-[var(--gold-soft)] text-[var(--gold)] mb-4">
        <Icon size={20} />
      </div>
      <div className="text-xs uppercase tracking-[0.2em] text-[var(--gold)] mb-2">{label}</div>
      <div className="font-display text-lg font-semibold leading-snug flex-1">{value}</div>
      {hint && <p className="text-sm text-muted-foreground mt-3">{hint}</p>}
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-5 !py-2.5 !text-sm">{cta}</a>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-col sm:contents">
      <span className="text-muted-foreground sm:col-span-1">{k}</span>
      <span className="font-medium sm:col-span-1">{v}</span>
    </div>
  );
}
