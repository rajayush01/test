import { useEffect } from 'react';

/**
 * Deters casual saving of site imagery: no right-click menu on images/video, no dragging them out,
 * and no Ctrl/Cmd+S. This is a deterrent only. Anything a browser displays can still be captured
 * (screenshots, dev tools, typing a file URL), so it does not replace watermarks, licensing or
 * server-side hotlink protection. The explicit "Download" buttons are normal links and keep working.
 */
const MEDIA = 'img, video, picture, canvas, svg image';

function isProtected(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target.closest(MEDIA)) return true;
  // CSS background images (heroes, banners): check the element and a few ancestors
  let el: Element | null = target;
  for (let i = 0; el && i < 4; i++, el = el.parentElement) {
    if (/url\(/.test(getComputedStyle(el).backgroundImage)) return true;
  }
  return false;
}

export function useAssetProtection() {
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      if (isProtected(e.target)) e.preventDefault();
    };
    const onDragStart = (e: DragEvent) => {
      if (isProtected(e.target)) e.preventDefault();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') e.preventDefault();
    };
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('dragstart', onDragStart);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);
}
