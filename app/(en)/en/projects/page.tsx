import type { Metadata } from "next";
import ProjectsContent from "../../../components/ProjectsContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "Projects and repositories | Pedro Colavite";
const description = "Browse Pedro Colavite's public software repositories across web, mobile, e-commerce, and coursework.";

export const metadata: Metadata = {
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/en/projects",
          languages: { "pt-BR": "/projetos", "en-US": "/en/projects" },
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

export default function EnglishProjectsPage() {
  return <ProjectsContent locale="en" />;
}
