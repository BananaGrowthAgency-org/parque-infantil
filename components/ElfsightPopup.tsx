"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

// Pop-up « fêtes de fin d'année », hébergée dans le repo liens-parcs (public/popups).
// Elle s'arrête toute seule le 31/12/2026 à 23 h 59. Pour la voir : ?popup=fetes
// Avant : widget Elfsight fde8d5e7-6f31-40aa-afe7-b556030072ff (pop-up de Noël).
export default function ElfsightPopup() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <Script
      src="https://liens-parcs.vercel.app/popups/ludykid.js"
      strategy="afterInteractive"
    />
  );
}
