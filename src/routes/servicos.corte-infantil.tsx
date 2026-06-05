import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/routes/servicos.corte-masculino";
import { faqSchema } from "@/lib/schema";
import img from "@/assets/corte-infantil-brooklyn.jpg";

const faqs = [
  { q: "Qual a idade mínima para corte infantil?", a: "Atendemos crianças de diferentes idades. Chame no WhatsApp para conversarmos sobre o atendimento." },
  { q: "Posso ficar junto da criança durante o corte?", a: "Sim, especialmente nos primeiros atendimentos para deixar a criança mais confortável." },
];

export const Route = createFileRoute("/servicos/corte-infantil")({
  head: () => ({
    meta: [
      { title: "Corte Infantil em Foz do Iguaçu | Brooklyn Barbershop" },
      { name: "description", content: "Corte infantil na Brooklyn Barbershop em Foz do Iguaçu. Atendimento cuidadoso para crianças, com paciência e atenção." },
      { property: "og:title", content: "Corte Infantil em Foz do Iguaçu | Brooklyn Barbershop" },
      { property: "og:description", content: "Atendimento cuidadoso para os pequenos também." },
      { property: "og:url", content: "/servicos/corte-infantil" },
    ],
    links: [{ rel: "canonical", href: "/servicos/corte-infantil" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(faqs)) }],
  }),
  component: () => (
    <ServiceDetail
      crumbLabel="Corte Infantil"
      title="Corte infantil em Foz do Iguaçu"
      subtitle="Atendimento cuidadoso para os pequenos também."
      intro="O corte infantil exige paciência, cuidado e atenção. Na Brooklyn Barbershop, o atendimento é feito de forma tranquila para que a criança tenha uma experiência mais confortável."
      blocks={[
        { title: "Por que escolher a Brooklyn", items: ["Atendimento com calma", "Ambiente organizado", "Corte adaptado ao estilo da criança", "Facilidade para agendar pelo WhatsApp"] },
        { title: "O que oferecemos", items: ["Paciência durante o atendimento", "Acabamento cuidadoso", "Visual moderno e prático", "Conforto para a criança e os pais"] },
      ]}
      cta="Agendar corte infantil"
      image={img}
      faqs={faqs}
    />
  ),
});
