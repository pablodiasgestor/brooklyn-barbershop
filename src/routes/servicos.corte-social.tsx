import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/routes/servicos.corte-masculino";
import { faqSchema } from "@/lib/schema";
import img from "@/assets/corte-masculino-brooklyn-02.jpg";

const faqs = [
  { q: "O corte social funciona para o dia a dia?", a: "Sim. Ele é discreto, prático e combina tanto com o trabalho quanto com situações mais formais." },
  { q: "Posso agendar para o mesmo dia?", a: "Depende da disponibilidade. Chame no WhatsApp para confirmar." },
];

export const Route = createFileRoute("/servicos/corte-social")({
  head: () => ({
    meta: [
      { title: "Corte Social em Foz do Iguaçu | Brooklyn Barbershop" },
      { name: "description", content: "Agende seu corte social na Brooklyn Barbershop, no Porto Meira em Foz do Iguaçu. Visual alinhado, discreto e profissional." },
      { property: "og:title", content: "Corte Social em Foz do Iguaçu | Brooklyn Barbershop" },
      { property: "og:description", content: "Elegância, discrição e acabamento para uma imagem mais alinhada." },
      { property: "og:url", content: "/servicos/corte-social" },
    ],
    links: [{ rel: "canonical", href: "/servicos/corte-social" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(faqs)) }],
  }),
  component: () => (
    <ServiceDetail
      crumbLabel="Corte Social"
      title="Corte social em Foz do Iguaçu"
      subtitle="Elegância, discrição e acabamento para uma imagem mais alinhada."
      intro="O corte social é ideal para quem busca um visual mais clássico, limpo e profissional. Na Brooklyn Barbershop, o corte é feito com atenção à simetria, caimento e acabamento final."
      blocks={[
        { title: "Indicado para", items: ["Trabalho", "Eventos", "Rotina profissional", "Quem prefere visual mais discreto", "Quem busca elegância sem exagero"] },
        { title: "Diferenciais", items: ["Simetria e caimento", "Acabamento clássico", "Visual discreto", "Praticidade no dia a dia"] },
      ]}
      cta="Agendar corte social"
      image={img}
      faqs={faqs}
    />
  ),
});
