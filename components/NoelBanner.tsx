"use client";

import { usePathname } from "next/navigation";

const GIFTCARD_URL = "https://ludykid.qweekle.com/shop/ludykid/giftcards?type=giftcard&lang=fr";

// Bandeau « bons cadeaux de Noël », fixe en haut du site (hors /admin).
// Hauteur h-9 (36 px) : la Navbar est décalée d'autant (top-9 / top-12).
// Pour le retirer après les fêtes : l'enlever de app/layout.tsx et remettre
// top-0 / top-3 dans components/Navbar.tsx.
export default function NoelBanner() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <a
      href={GIFTCARD_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed top-0 left-0 right-0 z-[60] h-9 flex items-center justify-center gap-2 sm:gap-3 px-3 bg-[#C8102E] hover:bg-[#A90D26] text-white font-fredoka font-semibold text-sm sm:text-base whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
    >
      <span aria-hidden>🎁</span>
      <span>
        <span className="sm:hidden">Noël : offrez un bon cadeau !</span>
        <span className="hidden sm:inline">À Noël, offrez un bon cadeau Ludykid !</span>
      </span>
      <span className="rounded-full bg-lk-yellow px-3 py-0.5 text-xs sm:text-sm font-bold text-[#7A1420] transition-transform group-hover:scale-105">
        J&apos;offre <span aria-hidden>→</span>
      </span>
    </a>
  );
}
