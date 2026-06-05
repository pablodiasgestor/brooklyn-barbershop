import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/routes/servicos.corte-masculino";
import { faqSchema } from "@/lib/schema";
import img from "@/assets/degrade-brooklyn-01.jpg";

const faqs = [
  { q: "Quanto tempo demora um degradê?", a: "O tempo pode variar conforme o tipo de corte e acabamento. Chame no WhatsApp para consultar." },
  { q: "O degradê combina com qualquer tipo de cabelo?", a: "O degradê é versátil e pode ser ajustado ao formato do rosto e ao estilo do cliente. Tire dúvidas pelo WhatsApp." },
];

export const Route = createFileRoute("/servicos/degrade")({
  head: () => ({
    meta: [
      { title: "Corte Degradê em Foz do Iguaçu | Brooklyn Barbershop" },
      { name: "description", content: "Faça seu corte degradê na Brooklyn Barbershop, no Porto Meira em Foz do Iguaçu. Visual moderno, transição limpa e acabamento preciso." },
      { property: "og:title", content: "Corte Degradê em Foz do Iguaçu | Brooklyn Barbershop" },
      { property: "og:description", content: "Transição limpa, acabamento preciso e presença no visual." },
      { property: "og:url", content: "/servicos/degrade" },
    ],
    links: [{ rel: "canonical", href: "/servicos/degrade" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(faqs)) }],
  }),
  component: () => (
    <ServiceDetail
      crumbLabel="Degradê"
      title="Corte degradê em Foz do Iguaçu"
      subtitle="Transição limpa, acabamento preciso e presença no visual."
      intro="O degradê é uma das escolhas mais procuradas por quem quer um corte moderno, versátil e bem alinhado. Na Brooklyn Barbershop, o foco é entregar um resultado limpo, com transição bem trabalhada e acabamento compatível com o seu estilo."
      blocks={[
        { title: "Para quem é indicado", items: ["Quem gosta de visual moderno", "Quem quer laterais mais limpas", "Quem busca um corte mais marcante", "Quem deseja um acabamento mais detalhado"] },
        { title: "Diferenciais", items: ["Atenção na transição", "Acabamento na linha do cabelo", "Ajuste ao formato do rosto", "Resultado visual mais limpo"] },
      ]}
      cta="Agendar degradê"
      image={img}
      faqs={faqs}
    />
  ),
});
