import type { Metadata } from "next";
import HomeContent from "../../components/HomeContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "Pedro Colavite Conilho | Software Developer";
const description = "Software development portfolio by Pedro Colavite Conilho, Information Systems student at IFSP and Software Development Intern at Compass UOL.";

export const metadata: Metadata = {
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/en",
          languages: { "pt-BR": "/", "en-US": "/en" },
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

export default function EnglishHome() {
  return <HomeContent locale="en" />;
}
