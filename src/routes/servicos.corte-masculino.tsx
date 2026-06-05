import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/routes/servicos.index";
import { FinalCTA } from "@/routes/index";
import { faqSchema } from "@/lib/schema";
import corte from "@/assets/corte-masculino-brooklyn-01.jpg";

const faqs = [
  { q: "Preciso marcar horário para corte masculino?", a: "O ideal é chamar no WhatsApp para consultar disponibilidade e garantir seu horário." },
  { q: "Onde fica a Brooklyn Barbershop?", a: "A barbearia fica na R. dos Golfinhos, 970, Porto Meira, Foz do Iguaçu - PR." },
];

export const Route = createFileRoute("/servicos/corte-masculino")({
  head: () => ({
    meta: [
      { title: "Corte Masculino em Foz do Iguaçu | Brooklyn Barbershop" },
      { name: "description", content: "Agende seu corte masculino na Brooklyn Barbershop, no Porto Meira em Foz do Iguaçu. Atendimento com estilo, precisão e acabamento." },
      { property: "og:title", content: "Corte Masculino em Foz do Iguaçu | Brooklyn Barbershop" },
      { property: "og:description", content: "Corte masculino com estilo, precisão e acabamento no Porto Meira." },
      { property: "og:url", content: "/servicos/corte-masculino" },
    ],
    links: [{ rel: "canonical", href: "/servicos/corte-masculino" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(faqs)) }],
  }),
  component: () => (
    <ServiceDetail
      crumbLabel="Corte Masculino"
      title="Corte masculino em Foz do Iguaçu"
      subtitle="Um corte bem feito muda a forma como você se apresenta."
      intro="O corte masculino da Brooklyn Barbershop é pensado para quem busca praticidade, estilo e acabamento limpo. Seja para manter o visual em dia, renovar o corte ou ajustar os detalhes, o atendimento é feito com atenção ao seu perfil e ao resultado que você deseja."
      blocks={[
        { title: "Ideal para", items: ["Manter o visual alinhado", "Renovar o estilo", "Ajustar volume e acabamento", "Preparar o visual para trabalho, eventos ou rotina"] },
        { title: "O que você encontra", items: ["Atendimento direto", "Ambiente organizado", "Corte com atenção aos detalhes", "Facilidade para agendar pelo WhatsApp"] },
      ]}
      cta="Agendar corte masculino"
      image={corte}
      faqs={faqs}
    />
  ),
});

interface DetailProps {
  crumbLabel: string;
  title: string;
  subtitle: string;
  intro: string;
  blocks: { title: string; items: string[] }[];
  cta: string;
  image: string;
  faqs: { q: string; a: string }[];
}

export function ServiceDetail({ crumbLabel, title, subtitle, intro, blocks, cta, image, faqs }: DetailProps) {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Início", to: "/" }, { label: "Serviços", to: "/servicos" }, { label: crumbLabel }]}
        title={title}
        subtitle={subtitle}
      />

      <section className="py-16 md:py-24">
        <div className="container-wide grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed">{intro}</p>

            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {blocks.map((b) => (
                <div key={b.title} className="p-6 rounded-xl bg-card border border-[var(--gold-soft)]">
                  <h3 className="font-display text-xl font-bold mb-4">{b.title}</h3>
                  <ul className="space-y-2.5">
                    {b.items.map((it) => (
                      <li key={it} className="flex gap-2 text-sm text-muted-foreground">
                        <Check size={16} className="text-[var(--gold)] shrink-0 mt-1" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10"><CTAButton label={cta} /></div>
          </div>

          <div className="aspect-[4/5] rounded-xl overflow-hidden border border-white/[0.06] sticky top-24">
            <img src={image} alt={`${title} realizado na Brooklyn Barbershop`} loading="lazy" width={800} height={1000} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[var(--charcoal)] border-y border-white/[0.06]">
        <div className="container-wide max-w-3xl">
          <h2 className="font-display text-3xl font-bold mb-8 text-center">Perguntas frequentes</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
