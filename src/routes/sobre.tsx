import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/routes/servicos.index";
import { CTAButton } from "@/components/CTAButton";
import { FinalCTA } from "@/routes/index";
import interior from "@/assets/interior-brooklyn-barbershop.jpg";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre a Brooklyn Barbershop | Barbearia no Porto Meira" },
      { name: "description", content: "Conheça a Brooklyn Barbershop, barbearia no Porto Meira em Foz do Iguaçu, especializada em corte masculino, barba, degradê e acabamento." },
      { property: "og:title", content: "Sobre a Brooklyn Barbershop" },
      { property: "og:description", content: "Estilo, cuidado e presença desde 2021." },
      { property: "og:url", content: "/sobre" },
    ],
    links: [{ rel: "canonical", href: "/sobre" }],
  }),
  component: Sobre,
});

function Sobre() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Início", to: "/" }, { label: "Sobre" }]}
        title="Brooklyn Barbershop: estilo, cuidado e presença desde 2021"
      />

      <section className="py-16 md:py-24">
        <div className="container-wide grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
          <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
            <p>A Brooklyn Barbershop nasceu com uma proposta simples: entregar cortes bem feitos, atendimento próximo e uma experiência prática para quem busca cuidar do visual em Foz do Iguaçu.</p>
            <p>Localizada no Porto Meira, a barbearia atende clientes que procuram corte masculino, degradê, barba, corte social, corte infantil e acabamento com atenção aos detalhes.</p>
            <p>Mais do que cortar cabelo, a Brooklyn trabalha para que cada cliente saia com mais confiança, estilo e sensação de cuidado.</p>
          </div>
          <div className="aspect-[4/5] rounded-xl overflow-hidden border border-[var(--gold-soft)]">
            <img src={interior} alt="Interior da Brooklyn Barbershop no Porto Meira, Foz do Iguaçu" loading="lazy" width={1920} height={1080} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--charcoal)] border-y border-white/[0.06]">
        <div className="container-wide grid md:grid-cols-3 gap-6">
          {[
            { t: "Nossa proposta", d: "Unir técnica, atendimento e praticidade para entregar uma experiência simples, direta e bem feita." },
            { t: "Atendimento", d: "Acolhedor, objetivo e com atenção ao que cada cliente procura." },
            { t: "Localização", d: "Estamos na R. dos Golfinhos, 970, no Porto Meira, em Foz do Iguaçu - PR." },
          ].map((b) => (
            <div key={b.t} className="p-7 rounded-xl bg-card border border-[var(--gold-soft)]">
              <div className="font-display text-xl font-bold text-[var(--gold)] mb-3">{b.t}</div>
              <p className="text-muted-foreground leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <CTAButton label="Agendar pelo WhatsApp" />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
