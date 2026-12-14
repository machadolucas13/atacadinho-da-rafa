"use client";

import { useState } from "react";
import PinAffiliateLink from "./PinAffiliateLink";

export default function MercadoLivreCodes({ links }: { links: { url: string; dica?: string }[] }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toUpperCase();
  const matches = links.filter(link => link.dica?.includes(search) || link.url.toUpperCase().includes(search));

  return (
    <div>
      <p className="mb-3 text-sm text-gray-300">Estes links abrem os anúncios da seleção. Confira o modelo e o preço no Mercado Livre.</p>
      <label className="block text-sm text-white">
        Buscar por código ou link
        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
          className="mt-1 block w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 text-white" />
      </label>
      <p aria-live="polite" className="my-3 text-sm text-gray-300">{matches.length} de {links.length} links</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {matches.map(link => (
          <PinAffiliateLink key={link.url} nome={link.dica || link.url} preco="" url={link.url}
            className="rounded-xl border border-white/15 p-3 text-sm text-white hover:border-pink-300">
            <span className="block font-semibold">Abrir anúncio ↗</span>
            <span className="text-xs text-gray-300">{link.dica}</span>
          </PinAffiliateLink>
        ))}
      </div>
    </div>
  );
}
