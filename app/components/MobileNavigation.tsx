"use client";

import Link from "next/link";
import { useRef } from "react";

type MobileNavigationProps = {
  menu: string;
  openMenu: string;
  navLabel: string;
  about: string;
  experience: string;
  projects: string;
  ai: string;
  aiHref: string;
  contact: string;
};

export default function MobileNavigation({
  menu,
  openMenu,
  navLabel,
  about,
  experience,
  projects,
  ai,
  aiHref,
  contact,
}: MobileNavigationProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  return (
    <details className="mobile-menu" ref={detailsRef}>
      <summary aria-label={openMenu}>{menu}</summary>
      <nav aria-label={navLabel}>
        <a href="#sobre" onClick={closeMenu}>{about}</a>
        <a href="#experiencia" onClick={closeMenu}>{experience}</a>
        <a href="#projetos" onClick={closeMenu}>{projects}</a>
        <Link href={aiHref} onClick={closeMenu}>{ai}</Link>
        <a href="#contato" onClick={closeMenu}>{contact}</a>
      </nav>
    </details>
  );
}
