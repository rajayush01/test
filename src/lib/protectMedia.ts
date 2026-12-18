/**
 * Deters casual saving/copying of images and video:
 * right-click menu, drag-out, long-press save (touch), copy of selected images,
 * Ctrl/Cmd+S / Ctrl/Cmd+U shortcuts.
 * Note: this cannot stop screenshots, dev tools or network inspection — it only raises the effort.
 */
const MEDIA_SELECTOR = 'img, picture, video, canvas, svg image';

function hasBackgroundImage(el: Element | null): boolean {
  // Walk up a few levels: background images are usually on a wrapper div.
  for (let i = 0; el && i < 6; i += 1, el = el.parentElement) {
    if (getComputedStyle(el).backgroundImage.includes('url(')) return true;
  }
  return false;
}

function isMedia(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return !!target.closest(MEDIA_SELECTOR) || hasBackgroundImage(target);
}

export function protectMedia(): () => void {
  const block = (e: Event) => { if (isMedia(e.target)) e.preventDefault(); };

  const onKey = (e: KeyboardEvent) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const k = e.key.toLowerCase();
    if (k === 's' || k === 'u') e.preventDefault(); // save page / view source
  };

  const onCopy = (e: ClipboardEvent) => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const frag = sel.getRangeAt(0).cloneContents();
    if (frag.querySelector(MEDIA_SELECTOR)) e.preventDefault();
  };

  document.addEventListener('contextmenu', block);
  document.addEventListener('dragstart', block);
  document.addEventListener('keydown', onKey);
  document.addEventListener('copy', onCopy);
  document.addEventListener('cut', onCopy);

  return () => {
    document.removeEventListener('contextmenu', block);
    document.removeEventListener('dragstart', block);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('copy', onCopy);
    document.removeEventListener('cut', onCopy);
  };
}
