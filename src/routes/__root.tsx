import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { localBusinessSchema } from "@/lib/schema";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 pt-24">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-[var(--gold)]">404</h1>
        <h2 className="mt-4 font-display text-2xl font-semibold">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          O endereço que você tentou acessar não existe ou foi alterado.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">Voltar para o início</Link>
          <a
            href="https://wa.me/5545998147060"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Agendar pelo WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold">Algo deu errado</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Tente recarregar a página ou voltar ao início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-primary"
          >
            Tentar novamente
          </button>
          <a href="/" className="btn-secondary">Início</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Brooklyn Barbershop | Barbearia no Porto Meira, Foz do Iguaçu" },
      {
        name: "description",
        content:
          "Barbearia em Foz do Iguaçu, no Porto Meira. Corte masculino, degradê, barba, corte social e infantil. Agende pelo WhatsApp.",
      },
      { name: "author", content: "Brooklyn Barbershop" },
      { property: "og:site_name", content: "Brooklyn Barbershop" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "theme-color", content: "#050505" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Brooklyn Barbershop | Barbearia no Porto Meira, Foz do Iguaçu" },
      { name: "twitter:title", content: "Brooklyn Barbershop | Barbearia no Porto Meira, Foz do Iguaçu" },
{
  name: "description",
  content:
    "Brooklyn Barbershop | Barbearia no Porto Meira, Foz do Iguaçu. A melhor opção para renovar sua autoestima com preços acessíveis.",
},
{
  property: "og:description",
  content:
    "Brooklyn Barbershop | Barbearia no Porto Meira, Foz do Iguaçu. A melhor opção para renovar sua autoestima com preços acessíveis.",
},
{
  name: "twitter:description",
  content:
    "Brooklyn Barbershop | Barbearia no Porto Meira, Foz do Iguaçu. A melhor opção para renovar sua autoestima com preços acessíveis.",
},      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/e2e6e040-4b48-4794-a16b-4c9599c4ed3d" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/e2e6e040-4b48-4794-a16b-4c9599c4ed3d" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <main className="pt-[72px] min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <MobileStickyCTA />
    </QueryClientProvider>
  );
}
