import { createFileRoute, Link } from "@tanstack/react-router";
import { Scissors, Sparkles, User, Briefcase, Baby, Wand2, Star, MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import heroImage from "@/assets/interior-brooklyn-barbershop.jpg";
import corte1 from "@/assets/corte-masculino-brooklyn-01.jpg";
import corte2 from "@/assets/corte-masculino-brooklyn-02.jpg";
import degrade1 from "@/assets/degrade-brooklyn-01.jpg";
import degrade2 from "@/assets/degrade-brooklyn-02.jpg";
import barba from "@/assets/barba-brooklyn.jpg";
import infantil from "@/assets/corte-infantil-brooklyn.jpg";
import { CTAButton } from "@/components/CTAButton";
import { SectionTitle } from "@/components/SectionTitle";
import { ServiceCard } from "@/components/ServiceCard";
import { FAQAccordion } from "@/components/FAQAccordion";
import { SITE } from "@/lib/site";
import { faqSchema } from "@/lib/schema";

const faqs = [
  { q: "Preciso agendar horário?", a: "Recomendamos chamar no WhatsApp para verificar disponibilidade e garantir seu horário." },
  { q: "A barbearia fica onde?", a: "A Brooklyn Barbershop fica na R. dos Golfinhos, 970, no bairro Porto Meira, em Foz do Iguaçu - PR." },
  { q: "Vocês fazem degradê?", a: "Sim. A Brooklyn realiza cortes masculinos, degradê, corte social, barba, corte infantil e acabamento." },
  { q: "Atende criança?", a: "Sim. Também realizamos corte infantil com cuidado e atenção." },
  { q: "Como faço para agendar?", a: "Clique no botão Agendar pelo WhatsApp e envie uma mensagem para consultar os horários disponíveis." },
  { q: "Tem acessibilidade?", a: "O perfil da barbearia informa entrada com acessibilidade para pessoas em cadeira de rodas." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brooklyn Barbershop | Barbearia no Porto Meira, Foz do Iguaçu" },
      { name: "description", content: "Barbearia em Foz do Iguaçu, no Porto Meira. Corte masculino, degradê, barba, corte social e infantil. Agende pelo WhatsApp." },
      { property: "og:title", content: "Brooklyn Barbershop | Barbearia no Porto Meira, Foz do Iguaçu" },
      { property: "og:description", content: "Corte, barba e acabamento com atenção aos detalhes. Agende seu horário pelo WhatsApp." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema(faqs)) }],
  }),
  component: Home,
});

const services = [
  { title: "Corte Masculino", description: "Corte alinhado ao seu estilo, com técnica, acabamento e cuidado em cada detalhe.", cta: "Agendar corte", icon: Scissors },
  { title: "Degradê", description: "Transições limpas, acabamento preciso e visual moderno para quem gosta de estilo.", cta: "Agendar degradê", icon: Sparkles },
  { title: "Barba", description: "Contorno, alinhamento e acabamento para deixar a barba mais limpa e definida.", cta: "Agendar barba", icon: User },
  { title: "Corte Social", description: "Visual elegante, discreto e bem acabado para trabalho, eventos e rotina.", cta: "Agendar corte social", icon: Briefcase },
  { title: "Corte Infantil", description: "Atendimento cuidadoso para crianças, com paciência, atenção e bom acabamento.", cta: "Agendar corte infantil", icon: Baby },
  { title: "Sobrancelha e acabamento", description: "Detalhes finais para deixar o visual mais limpo, alinhado e completo.", cta: "Consultar disponibilidade", icon: Wand2 },
];

const galleryItems = [
  { src: corte1, label: "Corte masculino" },
  { src: degrade1, label: "Degradê" },
  { src: barba, label: "Barba" },
  { src: corte2, label: "Corte social" },
  { src: degrade2, label: "Acabamento" },
  { src: infantil, label: "Corte infantil" },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[700px] md:min-h-[720px] flex items-center overflow-hidden">
        <img
          src={heroImage}
          alt="Interior da Brooklyn Barbershop em Foz do Iguaçu"
          fetchPriority="high"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--ink)] via-[var(--ink)]/75 to-[var(--ink)]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-transparent to-transparent" />


        <div className="container-wide relative z-10 py-28 md:py-32">
          <div className="max-w-[640px]">
            <div className="reveal flex items-center gap-3 mb-6">
              <span className="gold-line" />
              <span className="text-[var(--gold)] uppercase tracking-[0.25em] text-xs font-semibold">
                Porto Meira · Foz do Iguaçu
              </span>
            </div>
            <h1 className="reveal reveal-delay-1 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Seu corte com <span className="text-[var(--gold)]">estilo</span>, precisão e presença.
            </h1>
            <p className="reveal reveal-delay-2 mt-6 text-lg text-[var(--muted-foreground)] leading-relaxed max-w-[560px]">
              Mais que um corte: uma experiência de cuidado, confiança e atenção aos detalhes em Foz do Iguaçu.
            </p>
            <p className="reveal reveal-delay-2 mt-3 text-base text-muted-foreground/80 max-w-[560px]">
              Agende seu horário na Brooklyn Barbershop e saia com o visual alinhado para o seu dia.
            </p>

            <div className="reveal reveal-delay-3 mt-8 flex flex-wrap gap-3">
              <CTAButton label="Agendar pelo WhatsApp" />
              <Link to="/servicos" className="btn-secondary">
                Ver serviços <ArrowRight size={16} />
              </Link>
            </div>

            <div className="reveal reveal-delay-3 mt-10 grid grid-cols-3 gap-4 max-w-[560px]">
              <Badge top="5,0 ★" bottom="8 avaliações no Google" />
              <Badge top="Desde 2021" bottom="Atendimento com experiência" />
              <Badge top="Porto Meira" bottom="Foz do Iguaçu - PR" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="py-20 md:py-28">
        <div className="container-wide">
          <SectionTitle
            eyebrow="Serviços"
            title="Serviços da Brooklyn"
            subtitle="Corte, barba e acabamento com atenção aos detalhes."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section className="py-20 md:py-28 bg-[var(--charcoal)] border-y border-white/[0.06]">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Trabalhos recentes"
              title="Cortes feitos na Brooklyn"
              subtitle="Cortes masculinos, degradês, sociais, infantis e acabamentos feitos com cuidado e precisão."
            />
            <Link to="/galeria" className="btn-secondary">
              Ver galeria completa <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {galleryItems.map((g, i) => (
              <div key={i} className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-white/[0.06]">
                <img
                  src={g.src}
                  alt={`${g.label} realizado na Brooklyn Barbershop em Foz do Iguaçu`}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-sm font-semibold text-foreground">{g.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE RESUMIDO */}
      <section className="py-20 md:py-28">
        <div className="container-wide grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionTitle
              eyebrow="Sobre"
              title="Sobre a Brooklyn Barbershop"
            />
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>Desde 2021, a Brooklyn Barbershop atende clientes em Foz do Iguaçu com foco em corte masculino, barba, degradê e acabamento.</p>
              <p>A proposta é simples: entregar um atendimento direto, cuidadoso e bem feito, em um ambiente organizado, acessível e preparado para receber cada cliente com atenção.</p>
              <p>Aqui, o corte não é tratado como detalhe. É parte da sua imagem, da sua confiança e da forma como você se apresenta.</p>
            </div>
            <Link to="/sobre" className="btn-secondary mt-8">
              Conheça a barbearia <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <FeatureBlock top="Desde 2021" bottom="Experiência no atendimento" />
            <FeatureBlock top="Atendimento próximo" bottom="Cuidado com cada cliente" />
            <FeatureBlock top="Ambiente acessível" bottom="Entrada com acessibilidade" />
            <FeatureBlock top="Localização prática" bottom="Porto Meira, Foz do Iguaçu" />
          </div>
        </div>
      </section>

      {/* AVALIAÇÕES */}
      <section className="py-20 md:py-28 bg-[var(--charcoal)] border-y border-white/[0.06]">
        <div className="container-wide">
          <SectionTitle
            eyebrow="Reputação"
            title="Clientes satisfeitos no Google"
          />
          <div className="mt-12 grid lg:grid-cols-[1fr_2fr] gap-10 items-center">
            <div className="text-center lg:text-left p-10 rounded-2xl bg-[var(--ink)] border border-[var(--gold-soft)]">
              <div className="font-display text-7xl md:text-8xl font-bold text-[var(--gold)] leading-none">
                5,0
              </div>
              <div className="mt-3 flex justify-center lg:justify-start gap-1 text-[var(--gold)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={22} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-3 text-muted-foreground">8 avaliações no Google</p>
              <a
                href={SITE.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary mt-6 inline-flex"
              >
                Ver avaliações no Google
              </a>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <ReviewCard
                quote="Corte rápido e muito bem feito."
                meta="Avaliação no Google"
              />
              <ReviewCard
                title="Atendimento elogiado"
                quote="A Brooklyn mantém uma avaliação 5,0 no Google, reforçando a confiança de quem já passou pela barbearia."
              />
              <ReviewCard
                title="Experiência bem resolvida"
                quote="Fácil de encontrar, fácil de chamar e com atendimento focado no que o cliente precisa."
                className="sm:col-span-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* LOCALIZAÇÃO */}
      <section className="py-20 md:py-28">
        <div className="container-wide grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <SectionTitle
              eyebrow="Localização"
              title="Onde estamos"
              subtitle="Fácil de chegar, simples de agendar."
            />
            <div className="mt-8 space-y-4 text-foreground">
              <InfoLine icon={MapPin} title="Brooklyn Barbershop" text={SITE.address.full} />
              <InfoLine icon={Phone} title="WhatsApp" text={SITE.phone} />
              <InfoLine icon={Clock} title="Horário" text="Abre às 09:00" />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MapPin size={18} /> Como chegar
              </a>
              <CTAButton label="Chamar no WhatsApp" variant="secondary" />
            </div>
          </div>
          <a
            href={SITE.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="relative aspect-[5/4] rounded-2xl overflow-hidden border border-[var(--gold-soft)] bg-[var(--graphite)] group"
            aria-label="Abrir localização no Google Maps"
          >
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(214,168,79,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(214,168,79,0.08) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/60" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <div className="w-14 h-14 rounded-full bg-[var(--gold)] text-[var(--ink)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MapPin size={28} />
              </div>
              <div className="font-display font-bold text-xl">Brooklyn Barbershop</div>
              <div className="text-sm text-muted-foreground mt-1 max-w-[280px]">
                R. dos Golfinhos, 970<br />Porto Meira, Foz do Iguaçu - PR
              </div>
              <span className="mt-5 text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
                Abrir no Google Maps
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-[var(--charcoal)] border-y border-white/[0.06]">
        <div className="container-wide max-w-3xl">
          <SectionTitle
            eyebrow="FAQ"
            title="Dúvidas frequentes"
            align="center"
          />
          <div className="mt-12">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <FinalCTA />
    </>
  );
}

function Badge({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div className="rounded-lg border border-white/[0.08] bg-black/40 backdrop-blur p-3">
      <div className="font-display font-bold text-[var(--gold)] text-sm md:text-base">{top}</div>
      <div className="text-[11px] md:text-xs text-muted-foreground leading-tight mt-1">{bottom}</div>
    </div>
  );
}

function FeatureBlock({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div className="p-6 rounded-xl bg-card border border-white/[0.06]">
      <div className="font-display font-bold text-[var(--gold)] text-lg">{top}</div>
      <div className="text-sm text-muted-foreground mt-1">{bottom}</div>
    </div>
  );
}

function ReviewCard({
  quote,
  title,
  meta,
  className = "",
}: {
  quote: string;
  title?: string;
  meta?: string;
  className?: string;
}) {
  return (
    <div className={`p-6 rounded-xl bg-[var(--graphite)] border border-[var(--gold-soft)] ${className}`}>
      <div className="text-[var(--gold)] text-3xl font-display leading-none mb-3">"</div>
      {title && <div className="font-display font-bold text-lg mb-2">{title}</div>}
      <p className="text-muted-foreground leading-relaxed">{quote}</p>
      {meta && <div className="mt-4 text-xs uppercase tracking-wider text-[var(--gold)]">{meta}</div>}
    </div>
  );
}

function InfoLine({ icon: Icon, title, text }: { icon: typeof MapPin; title: string; text: string }) {
  return (
    <div className="flex gap-3">
      <Icon size={20} className="text-[var(--gold)] shrink-0 mt-0.5" />
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-muted-foreground">{text}</div>
      </div>
    </div>
  );
}

export function FinalCTA() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--ink)] via-[var(--charcoal)] to-[var(--ink)]" />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(214,168,79,0.5), transparent 40%), radial-gradient(circle at 80% 80%, rgba(214,168,79,0.3), transparent 50%)",
        }}
      />
      <div className="container-wide relative z-10 text-center max-w-2xl">
        <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
          Pronto para sair com o <span className="text-[var(--gold)]">visual alinhado</span>?
        </h2>
        <p className="mt-5 text-muted-foreground text-lg">
          Agende seu horário na Brooklyn Barbershop e venha cuidar do seu corte com quem entende de estilo, acabamento e presença.
        </p>
        <div className="mt-8 flex justify-center">
          <CTAButton label="Agendar pelo WhatsApp" />
        </div>
      </div>
    </section>
  );
}
