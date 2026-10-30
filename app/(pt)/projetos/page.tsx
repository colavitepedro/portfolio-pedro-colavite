import type { Metadata } from "next";
import ProjectsContent from "../../components/ProjectsContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "Projetos e repositórios | Pedro Colavite";
const description = "Arquivo pesquisável dos repositórios públicos de Pedro Colavite, com projetos web, mobile, commerce e atividades acadêmicas.";

export const metadata: Metadata = {
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/projetos",
          languages: { "pt-BR": "/projetos", "en-US": "/en/projects" },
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

export default function ProjectsPage() {
  return <ProjectsContent locale="pt" />;
}
