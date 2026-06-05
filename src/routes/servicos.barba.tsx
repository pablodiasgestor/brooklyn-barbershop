import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/routes/servicos.corte-masculino";
import { faqSchema } from "@/lib/schema";
import img from "@/assets/barba-brooklyn.jpg";

const faqs = [
  { q: "Posso fazer corte e barba no mesmo atendimento?", a: "Sim. Chame no WhatsApp para consultar disponibilidade e combinar o melhor horário." },
  { q: "Vocês fazem desenho de contorno?", a: "Sim, o alinhamento e contorno fazem parte do serviço de barba." },
];

export const Route = createFileRoute("/servicos/barba")({
  head: () => ({
    meta: [
      { title: "Barba em Foz do Iguaçu | Brooklyn Barbershop" },
      { name: "description", content: "Cuide da sua barba na Brooklyn Barbershop em Foz do Iguaçu. Contorno, alinhamento e acabamento para um visual mais limpo." },
      { property: "og:title", content: "Barba em Foz do Iguaçu | Brooklyn Barbershop" },
      { property: "og:description", content: "Contorno, alinhamento e acabamento para a sua barba." },
      { property: "og:url", content: "/servicos/barba" },
    ],
    links: [{ rel: "canonical", href: "/servicos/barba" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(faqs)) }],
  }),
  component: () => (
    <ServiceDetail
      crumbLabel="Barba"
      title="Barba em Foz do Iguaçu"
      subtitle="Contorno, alinhamento e acabamento para valorizar seu visual."
      intro="A barba bem feita melhora a aparência, reforça o estilo e deixa o visual mais cuidado. Na Brooklyn Barbershop, o serviço de barba é feito com atenção ao contorno, simetria e acabamento."
      blocks={[
        { title: "O serviço pode incluir", items: ["Alinhamento da barba", "Contorno", "Acabamento", "Ajuste do volume", "Orientação conforme o estilo do cliente"] },
        { title: "Por que escolher", items: ["Atenção aos detalhes", "Resultado simétrico", "Ambiente confortável", "Agendamento fácil pelo WhatsApp"] },
      ]}
      cta="Agendar barba pelo WhatsApp"
      image={img}
      faqs={faqs}
    />
  ),
});
