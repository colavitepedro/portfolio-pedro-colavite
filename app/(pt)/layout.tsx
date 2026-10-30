import type { ReactNode } from "react";
import "../globals.css";
import "../case-study.css";
import "../projects-page.css";
import { createRootMetadata } from "../site-metadata";

export const metadata = createRootMetadata("pt");

export default function PortugueseRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
