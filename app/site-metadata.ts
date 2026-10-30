import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const portrait = {
  url: "https://avatars.githubusercontent.com/u/168492176?v=4",
  width: 460,
  height: 460,
  alt: "Pedro Colavite Conilho",
};

export function createRootMetadata(locale: "pt" | "en"): Metadata {
  const isPortuguese = locale === "pt";
  const title = isPortuguese
    ? "Pedro Colavite Conilho | Desenvolvedor de Software"
    : "Pedro Colavite Conilho | Software Developer";
  const description = isPortuguese
    ? "Portfólio de Pedro Colavite Conilho, estudante de Sistemas de Informação no IFSP e estagiário na Compass UOL, com projetos em aplicações web, APIs e IA aplicada."
    : "Portfolio of Pedro Colavite Conilho, an Information Systems student at IFSP and Software Development Intern at Compass UOL, featuring web applications, APIs, and applied AI workflows.";

  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title,
    description,
    applicationName: isPortuguese
      ? "Portfólio de Pedro Colavite Conilho"
      : "Pedro Colavite Conilho Portfolio",
    authors: [{ name: "Pedro Colavite Conilho", url: "https://github.com/colavitepedro" }],
    keywords: isPortuguese
      ? ["Pedro Colavite Conilho", "desenvolvedor de software", "Sistemas de Informação", "IFSP", "React", "Next.js", "TypeScript", "IA aplicada", "agentes de IA"]
      : ["Pedro Colavite Conilho", "software developer", "Information Systems", "IFSP", "React", "Next.js", "TypeScript", "applied AI", "AI agents"],
    openGraph: {
      type: "website",
      locale: isPortuguese ? "pt_BR" : "en_US",
      title,
      description,
      siteName: "Pedro Colavite Conilho",
      images: [portrait],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: isPortuguese
        ? "Desenvolvimento de aplicações web, integração de APIs e estudo aplicado de fluxos com LLMs."
        : "Web applications, API integrations, and applied study of LLM-assisted workflows.",
      images: [portrait.url],
    },
    robots: { index: true, follow: true },
  };
}
