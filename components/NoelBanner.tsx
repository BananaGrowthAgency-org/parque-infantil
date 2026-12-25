"use client";

import { usePathname } from "next/navigation";

// Même offre, même lien et mêmes couleurs que la pop-up des fêtes (ElfsightPopup.tsx).
const OFFRE_URL = "https://ludykid.qweekle.com/shop/ludykid/ticketing?type=ticket&lang=fr";

// Bandeau « carte 10 entrées », fixe en haut du site (hors /admin).
// Hauteur h-9 (36 px) : la Navbar est décalée d'autant (top-9 / top-12).
// Pour le retirer après les fêtes : l'enlever de app/layout.tsx et remettre
// top-0 / top-3 dans components/Navbar.tsx.
export default function NoelBanner() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <a
      href={OFFRE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed top-0 left-0 right-0 z-[60] h-9 flex items-center justify-center gap-2 sm:gap-3 px-3 bg-[#7b35a0] hover:bg-[#672b87] text-white font-fredoka font-semibold text-sm sm:text-base whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
    >
      <span aria-hidden>🎉</span>
      <span>
        <span className="sm:hidden">10 entrées à 90 €</span>
        <span className="hidden sm:inline">La carte 10 entrées à 90 €, soit 9 € l&apos;entrée</span>
      </span>
      <span className="rounded-full bg-lk-yellow px-3 py-0.5 text-xs sm:text-sm font-bold text-[#4a1f61] transition-transform group-hover:scale-105">
        J&apos;en profite <span aria-hidden>→</span>
      </span>
    </a>
  );
}
