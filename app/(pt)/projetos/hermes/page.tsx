import type { Metadata } from "next";
import HermesCaseStudy from "../../../components/HermesCaseStudy";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "Workflow de desenvolvimento com Hermes Agent | Pedro Colavite";
const description = "Projeto técnico sobre organização de tarefas de software, contexto, ferramentas e verificação em um workflow pessoal com Hermes Agent.";

export const metadata: Metadata = {
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/projetos/hermes",
          languages: { "pt-BR": "/projetos/hermes", "en-US": "/en/projects/hermes" },
        },
      }
    : {}),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title,
    description,
    siteName: "Pedro Colavite Conilho",
    images: [{ url: "https://avatars.githubusercontent.com/u/168492176?v=4", width: 460, height: 460, alt: "Pedro Colavite Conilho" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://avatars.githubusercontent.com/u/168492176?v=4"],
  },
};

export default function HermesCaseStudyPage() {
  return <HermesCaseStudy locale="pt" />;
}
