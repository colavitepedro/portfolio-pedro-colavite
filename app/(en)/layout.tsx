import type { ReactNode } from "react";
import "../globals.css";
import "../case-study.css";
import "../projects-page.css";
import { createRootMetadata } from "../site-metadata";

export const metadata = createRootMetadata("en");

export default function EnglishRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
