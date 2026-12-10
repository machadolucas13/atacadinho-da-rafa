"use client";

import { useEffect, useState } from "react";

export function useViewCount(slug: string, tipo: string, locale: string, record: boolean) {
  const [views, setViews] = useState<number | null>(null);
  useEffect(() => {
    let cancelled = false;
    setViews(null);
    const url = "/api/views/increment?" + new URLSearchParams({ slug, tipo, locale });
    async function load() {
      if (record) {
        const saved = await fetch(url, { method: "POST", keepalive: true });
        if (!saved.ok) return;
      }
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      if (!cancelled) setViews(data.views);
    }
    const timer = setTimeout(() => { void load().catch(() => {}); }, 0);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [slug, tipo, locale, record]);
  return views;
}
