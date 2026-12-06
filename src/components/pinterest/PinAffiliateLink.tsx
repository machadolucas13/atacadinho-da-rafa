"use client";

import { trackAffiliateClick } from "@/lib/pinterest-events";

function parsePrice(value: string) {
  const parsed = parseFloat(value.replace(/[^\d,]/g, "").replace(",", "."));
  return Number.isFinite(parsed) ? parsed : undefined;
}

function marketplaceFromUrl(url: string) {
  const normalized = url.toLowerCase();
  if (normalized.includes("meli.la") || normalized.includes("mercadolivre")) return "Mercado Livre";
  if (normalized.includes("shopee")) return "Shopee";
  return "Loja";
}

export default function PinAffiliateLink({
  nome,
  preco,
  url,
  className,
  children,
}: {
  nome: string;
  preco: string;
  url: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackAffiliateClick(nome, marketplaceFromUrl(url), parsePrice(preco))}
      className={className}
    >
      {children}
    </a>
  );
}
