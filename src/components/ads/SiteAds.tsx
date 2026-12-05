'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { banners, findPlacements, type Position } from './placements';

const socialBar = 'https://bicea.org/14/2284ec8da1e9885b7496430b3a821b16';
const popunder = 'https://afders.org/1/dc441b669e7dea58a238dc853f0f6952';

function loadOverlay() {
  if (document.getElementById('site-ad-overlay')) return;
  let source = socialBar;
  try {
    const lastPopunder = Number(localStorage.getItem('adsterra-popunder-at') || 0);
    if (Date.now() - lastPopunder >= 86400000 && Math.random() < 0.25) {
      localStorage.setItem('adsterra-popunder-at', String(Date.now()));
      source = popunder;
    }
  } catch {
    // The social bar also works when browser storage is unavailable.
  }
  const script = document.createElement('script');
  script.id = 'site-ad-overlay';
  script.dataset.cfasync = 'false';
  script.src = source;
  script.async = true;
  document.body.appendChild(script);
}

export default function SiteAds() {
  const path = usePathname();
  const search = useSearchParams().toString();

  useEffect(() => {
    if (!Object.keys(banners).length || !path || !/^\/(pt|en|cupom)(\/|$)/.test(path)) return;
    const main = document.querySelector<HTMLElement>('main');
    if (!main) return;
    loadOverlay();
    const label = path.startsWith('/en') ? 'Advertisement' : 'Publicidade';
    const mounted = new Map<Position, HTMLElement>();
    let timer = 0;
    function render() {
      if (!main) return;
      for (const el of mounted.values()) el.style.display = 'none';
      const placements = findPlacements(main);
      for (const [position, el] of mounted) {
        if (!placements.has(position)) {
          el.remove();
          mounted.delete(position);
        }
      }
      for (const [position, anchor] of placements) {
        const existing = mounted.get(position);
        if (existing && anchor.nextElementSibling === existing) {
          existing.style.display = '';
          continue;
        }
        existing?.remove();
        const unit = banners[position]!;
        const slot = document.createElement('aside');
        slot.dataset.siteAd = position;
        slot.setAttribute('aria-label', label);
        slot.style.cssText = 'grid-column:1/-1;text-align:center;margin:32px auto;max-width:100%;overflow:hidden;position:relative;z-index:1';
        const caption = document.createElement('div');
        caption.style.cssText = 'font-size:11px;line-height:20px;color:#aaa';
        caption.textContent = label;
        const frame = document.createElement('iframe');
        frame.title = label;
        frame.loading = 'lazy';
        frame.width = String(unit.width);
        frame.height = String(unit.height);
        frame.style.cssText = 'border:0;display:block;margin:auto;max-width:100%';
        frame.sandbox.add('allow-scripts', 'allow-popups', 'allow-popups-to-escape-sandbox');
        frame.srcdoc = unit.html;
        slot.append(caption, frame);
        anchor.after(slot);
        mounted.set(position, slot);
      }
    }
    function schedule() {
      window.clearTimeout(timer);
      timer = window.setTimeout(render, 250);
    }
    // Allow streamed results and galleries to settle before choosing positions.
    const observer = new MutationObserver((records) => {
      if (records.some(record => Array.from(record.addedNodes).some(node => node instanceof Element && node.tagName !== 'ASIDE'))) schedule();
    });
    observer.observe(main, { childList: true, subtree: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      window.clearTimeout(timer);
      mounted.forEach(el => el.remove());
    };
  }, [path, search]);
  return null;
}
