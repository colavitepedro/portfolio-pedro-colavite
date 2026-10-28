import type { Metadata } from "next";
import "./globals.css";
import "./case-study.css";
import "./projects-page.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "Pedro Colavite Conilho | Desenvolvedor de Software",
  description:
    "Portfólio de Pedro Colavite Conilho, estudante de Sistemas de Informação no IFSP e estagiário de desenvolvimento de software na Compass UOL.",
  applicationName: "Portfólio de Pedro Colavite Conilho",
  authors: [{ name: "Pedro Colavite Conilho", url: "https://github.com/colavitepedro" }],
  keywords: [
    "Pedro Colavite Conilho",
    "desenvolvedor de software",
    "Sistemas de Informação",
    "IFSP",
    "React",
    "Next.js",
    "TypeScript",
    "IA aplicada",
    "agentes de IA",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Pedro Colavite Conilho | Desenvolvedor de Software",
    description:
      "Projetos de desenvolvimento web, cloud e IA aplicada por um estudante de Sistemas de Informação no IFSP.",
    siteName: "Pedro Colavite Conilho",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/168492176?v=4",
        width: 460,
        height: 460,
        alt: "Pedro Colavite Conilho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pedro Colavite Conilho | Desenvolvedor de Software",
    description: "Desenvolvimento de software, cloud e IA aplicada.",
    images: ["https://avatars.githubusercontent.com/u/168492176?v=4"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
