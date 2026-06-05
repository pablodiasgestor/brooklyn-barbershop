import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Scissors, Sparkles, User, Briefcase, Baby, Wand2 } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { SectionTitle } from "@/components/SectionTitle";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FinalCTA } from "@/routes/index";

export const Route = createFileRoute("/servicos/")({
  head: () => ({
    meta: [
      { title: "Serviços da Brooklyn Barbershop | Corte, Barba e Degradê em Foz do Iguaçu" },
      { name: "description", content: "Conheça os serviços da Brooklyn Barbershop no Porto Meira: corte masculino, degradê, barba, corte social, corte infantil e acabamento em Foz do Iguaçu." },
      { property: "og:title", content: "Serviços da Brooklyn Barbershop" },
      { property: "og:description", content: "Corte masculino, degradê, barba, corte social, corte infantil e acabamento em Foz do Iguaçu." },
      { property: "og:url", content: "/servicos" },
    ],
    links: [{ rel: "canonical", href: "/servicos" }],
  }),
  component: Servicos,
});

const services = [
  { slug: "/servicos/corte-masculino", title: "Corte Masculino", icon: Scissors, text: "Corte completo para manter o visual alinhado, seja para o dia a dia, trabalho ou ocasiões especiais." },
  { slug: "/servicos/degrade", title: "Degradê", icon: Sparkles, text: "Corte com transição moderna, acabamento limpo e visual marcante. Ideal para quem busca presença e estilo." },
  { slug: "/servicos/barba", title: "Barba", icon: User, text: "Alinhamento, contorno e acabamento para deixar a barba mais definida e bem cuidada." },
  { slug: "/servicos/corte-social", title: "Corte Social", icon: Briefcase, text: "Visual mais clássico, elegante e discreto, pensado para quem busca sofisticação sem exagero." },
  { slug: "/servicos/corte-infantil", title: "Corte Infantil", icon: Baby, text: "Corte para crianças com atendimento cuidadoso, tranquilo e paciente." },
  { slug: null, title: "Sobrancelha e acabamento", icon: Wand2, text: "Detalhes que complementam o visual e deixam o resultado mais limpo." },
];

function Servicos() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Início", to: "/" }, { label: "Serviços" }]}
        title="Serviços da Brooklyn Barbershop"
        subtitle="Corte, barba e acabamento para quem valoriza estilo, cuidado e praticidade."
      />

      <section className="py-16 md:py-24">
        <div className="container-wide max-w-3xl text-center mb-16">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Na Brooklyn Barbershop, cada atendimento é feito com atenção ao estilo do cliente, ao acabamento e à experiência dentro da barbearia.
          </p>
          <p className="mt-3 text-muted-foreground">
            Confira os principais serviços e escolha o que combina com o seu momento.
          </p>
        </div>

        <div className="container-wide grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group flex flex-col h-full rounded-xl bg-card border border-[var(--gold-soft)] p-7 hover:-translate-y-1 hover:border-[var(--gold)] transition-all duration-200">
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--graphite)] border border-[var(--gold-soft)] text-[var(--gold)]">
                <s.icon size={20} />
              </div>
              <h2 className="font-display text-2xl font-bold mb-2">{s.title}</h2>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">{s.text}</p>
              <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap gap-3">
                {s.slug && (
                  <Link to={s.slug} className="text-sm font-semibold hover:text-[var(--gold)] inline-flex items-center gap-1">
                    Ver detalhes <ArrowRight size={14} />
                  </Link>
                )}
                <CTAButton label="Agendar" variant="secondary" className="!py-2 !px-4 !text-sm ml-auto" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[var(--charcoal)] border-y border-white/[0.06]">
        <div className="container-wide text-center max-w-2xl">
          <SectionTitle eyebrow="Próximo passo" title="Quer consultar horários?" subtitle="Chame no WhatsApp e veja a disponibilidade para hoje." align="center" />
          <div className="mt-8 flex justify-center"><CTAButton label="Chamar no WhatsApp" /></div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

export function PageHero({ crumbs, title, subtitle }: { crumbs: { label: string; to?: string }[]; title: string; subtitle?: string }) {
  return (
    <section className="relative pt-16 pb-16 md:pt-24 md:pb-20 bg-[var(--charcoal)] border-b border-white/[0.06]">
      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(214,168,79,0.6), transparent 50%)" }} />
      <div className="container-wide relative">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-tight max-w-3xl">{title}</h1>
        {subtitle && <p className="mt-5 text-lg text-muted-foreground max-w-2xl">{subtitle}</p>}
        <div className="mt-8"><CTAButton label="Agendar pelo WhatsApp" /></div>
      </div>
    </section>
  );
}
