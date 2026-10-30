import type { Metadata } from "next";
import HermesCaseStudy from "../../../../components/HermesCaseStudy";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "Development workflow with Hermes Agent | Pedro Colavite";
const description = "A technical project about organizing software tasks, context, tools, and verification in a personal Hermes Agent workflow.";

export const metadata: Metadata = {
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/en/projects/hermes",
          languages: { "pt-BR": "/projetos/hermes", "en-US": "/en/projects/hermes" },
        },
      }
    : {}),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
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

export default function EnglishHermesCaseStudyPage() {
  return <HermesCaseStudy locale="en" />;
}
