import type { Metadata } from "next";
import HomeContent from "../components/HomeContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/",
          languages: { "pt-BR": "/", "en-US": "/en" },
        },
      }
    : {}),
};

export default function Home() {
  return <HomeContent locale="pt" />;
}
