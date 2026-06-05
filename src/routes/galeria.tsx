import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X } from "lucide-react";
import { PageHero } from "@/routes/servicos.index";
import { CTAButton } from "@/components/CTAButton";
import { FinalCTA } from "@/routes/index";
import corte1 from "@/assets/corte-masculino-brooklyn-01.jpg";
import corte2 from "@/assets/corte-masculino-brooklyn-02.jpg";
import degrade1 from "@/assets/degrade-brooklyn-01.jpg";
import degrade2 from "@/assets/degrade-brooklyn-02.jpg";
import barba from "@/assets/barba-brooklyn.jpg";
import infantil from "@/assets/corte-infantil-brooklyn.jpg";

type Cat = "Todos" | "Corte masculino" | "Degradê" | "Barba" | "Corte infantil" | "Acabamento";

const items: { src: string; cat: Exclude<Cat, "Todos">; label: string }[] = [
  { src: corte1, cat: "Corte masculino", label: "Corte masculino" },
  { src: degrade1, cat: "Degradê", label: "Degradê com transição limpa" },
  { src: barba, cat: "Barba", label: "Barba alinhada" },
  { src: corte2, cat: "Corte masculino", label: "Corte social" },
  { src: degrade2, cat: "Acabamento", label: "Acabamento detalhado" },
  { src: infantil, cat: "Corte infantil", label: "Corte infantil" },
];

const cats: Cat[] = ["Todos", "Corte masculino", "Degradê", "Barba", "Corte infantil", "Acabamento"];

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galeria de Cortes | Brooklyn Barbershop Foz do Iguaçu" },
      { name: "description", content: "Veja cortes masculinos, degradês, cortes infantis e acabamentos realizados na Brooklyn Barbershop em Foz do Iguaçu." },
      { property: "og:title", content: "Galeria de Cortes | Brooklyn Barbershop" },
      { property: "og:description", content: "Alguns trabalhos realizados na Brooklyn Barbershop." },
      { property: "og:url", content: "/galeria" },
    ],
    links: [{ rel: "canonical", href: "/galeria" }],
  }),
  component: Galeria,
});

function Galeria() {
  const [filter, setFilter] = useState<Cat>("Todos");
  const [open, setOpen] = useState<string | null>(null);

  const filtered = filter === "Todos" ? items : items.filter((i) => i.cat === filter);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Início", to: "/" }, { label: "Galeria" }]}
        title="Galeria de cortes"
        subtitle="Alguns trabalhos realizados na Brooklyn Barbershop."
      />

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <p className="text-muted-foreground max-w-2xl mb-8">
            Confira estilos, cortes e acabamentos feitos na barbearia. As fotos mostram diferentes propostas para quem busca inspiração antes de agendar.
          </p>

          <div className="flex flex-wrap gap-2 mb-10">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                  filter === c
                    ? "bg-[var(--gold)] text-[var(--ink)] border-[var(--gold)]"
                    : "border-white/[0.12] text-muted-foreground hover:border-[var(--gold)] hover:text-[var(--gold)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filtered.map((it, i) => (
              <button
                key={i}
                onClick={() => setOpen(it.src)}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-white/[0.06] block"
              >
                <img src={it.src} alt={`${it.label} realizado na Brooklyn Barbershop em Foz do Iguaçu`} loading="lazy" width={800} height={1000} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-sm font-semibold">{it.label}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="font-display text-2xl mb-4">Gostou de algum estilo?</p>
            <CTAButton label="Agende pelo WhatsApp" />
          </div>
        </div>
      </section>

      {open && (
        <div
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
        >
          <button onClick={() => setOpen(null)} className="absolute top-4 right-4 text-foreground p-2" aria-label="Fechar">
            <X size={28} />
          </button>
          <img src={open} alt="Foto ampliada" className="max-w-full max-h-full rounded-xl" />
        </div>
      )}

      <FinalCTA />
    </>
  );
}
