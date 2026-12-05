export type Position = 'start' | 'middle' | 'end';

export interface Banner {
  html: string;
  width: number;
  height: number;
}

const mobileBanner: Banner = {
  width: 320,
  height: 50,
  html: `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0}</style></head><body>
<script>var atOptions = {key:'0e8e15be292f45cae99c049259a6a540',format:'iframe',height:50,width:320,params:{}};</script>
<script data-cfasync="false" src="https://bicea.org/22/0e8e15be292f45cae99c049259a6a540"></script>
</body></html>`,
};

export const banners: Partial<Record<Position, Banner>> = {
  start: mobileBanner, middle: mobileBanner, end: mobileBanner,
};

export function findPlacements(main: HTMLElement, units = banners) {
  const placements = new Map<Position, Element>();
  const bounds = main.getBoundingClientRect();
  if (!bounds.height) return placements;
  const gap = Math.max(850, window.innerHeight);
  let previous = 0;
  const blocks = main.querySelectorAll('section, article, p, .grid > *');
  for (const position of ['start', 'middle'] as const) {
    const unit = units[position];
    if (!unit) continue;
    const target = position === 'start' ? Math.min(gap, bounds.height * 0.22) : bounds.height / 2;
    let best: Element | undefined;
    let bestDistance = Infinity;
    for (const block of blocks) {
      const parent = block.parentElement;
      if (!parent || !block.nextElementSibling || block.closest('a, button, form, nav, header, aside, footer, [hidden]')) continue;
      let next: Element | null = block.nextElementSibling;
      while (next?.matches('aside[data-site-ad]')) next = next.nextElementSibling;
      if (!next || block.matches('aside[data-site-ad]')) continue;
      const style = getComputedStyle(parent);
      if (style.display !== 'block' && style.display !== 'grid' && !(style.display === 'flex' && style.flexDirection === 'column')) continue;
      const rect = block.getBoundingClientRect();
      const offset = rect.bottom - bounds.top;
      if (!rect.height || parent.clientWidth < unit.width || offset < (previous ? previous + gap : gap / 2) || bounds.height - offset < gap) continue;
      if (style.display === 'grid' && next.getBoundingClientRect().top < rect.bottom - 1) continue;
      const distance = Math.abs(target - offset);
      if (distance < bestDistance && distance <= gap * 0.7) {
        best = block;
        bestDistance = distance;
      }
    }
    if (best) {
      placements.set(position, best);
      previous = best.getBoundingClientRect().bottom - bounds.top;
    }
  }
  if (units.end && bounds.width >= units.end.width) placements.set('end', main);
  return placements;
}
