import { site } from '../src/content/site';
import { search, type SearchEntry } from '../src/lib/search';
import { track, trackSearch, trackDownloads } from '../src/lib/track';

trackDownloads();

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Router-style path (/page?x#y) to the exported file name. */
function toHref(to: string) {
  if (to.startsWith('mailto:')) return to;
  const m = to.match(/^([^?#]*)(.*)$/)!;
  const file = m[1] === '/' ? 'index.html' : `${m[1].slice(1)}.html`;
  return file + m[2];
}

/** Update one query parameter without reloading or losing the others (or the hash). */
function setParam(key: string, value: string | null) {
  const p = new URLSearchParams(location.search);
  if (value) p.set(key, value); else p.delete(key);
  const q = p.toString();
  history.replaceState(null, '', `${location.pathname}${q ? `?${q}` : ''}${location.hash}`);
}

/* Header menu */
const toggle = document.querySelector<HTMLButtonElement>('.site-nav__toggle');
const panel = document.getElementById('site-nav-panel');
if (toggle && panel) {
  const set = (open: boolean) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? site.menuCloseLabel : site.menuLabel);
    toggle.querySelector('.burger')?.classList.toggle('burger--open', open);
    if (open) panel.querySelector('a')?.focus();
  };
  toggle.addEventListener('click', () => set(panel.hidden));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { set(false); toggle.focus(); } });
}

/* Generic slider: items are .sl-item, controls are [data-prev] [data-next] [data-dot] */
type Slider = HTMLElement & { _go?: (k: number) => void };
$<Slider>('[data-slider]').forEach((root) => {
  const items = $('.sl-item', root);
  const dots = $('[data-dot]', root);
  const count = root.querySelector('.showcase__count');
  const n = items.length;
  let i = 0;
  const go = (k: number) => {
    i = ((k % n) + n) % n;
    items.forEach((el, j) => {
      el.hidden = j !== i;
      if (j !== i) el.querySelectorAll('video').forEach((v) => v.pause());
    });
    dots.forEach((d, j) => { d.classList.toggle('is-active', j === i); d.setAttribute('aria-current', String(j === i)); });
    if (count) count.textContent = `${i + 1} / ${n}`;
  };
  root._go = go;
  root.querySelector('[data-prev]')?.addEventListener('click', () => go(i - 1));
  root.querySelector('[data-next]')?.addEventListener('click', () => go(i + 1));
  dots.forEach((d, j) => d.addEventListener('click', () => go(j)));
  if (root.hasAttribute('data-swipe') && n > 1) {
    let x: number | null = null;
    root.addEventListener('pointerdown', (e) => { x = e.clientX; });
    root.addEventListener('pointerup', (e) => {
      if (x === null) return;
      const dx = e.clientX - x; x = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    });
  }
});

/* Guideline tabs */
const hubs = $('[data-showcase]').map((sec) => {
  const tabs = $<HTMLButtonElement>('[data-tab]', sec);
  const panels = $('[data-panel]', sec);
  const extras = $('[data-extra]', sec);
  const select = (i: number, focus = false, record = true) => {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      t.parentElement?.classList.toggle('is-active', on);
    });
    panels.forEach((p) => {
      const on = Number(p.dataset.panel) === i;
      p.hidden = !on;
      if (on) (p as Slider)._go?.(0);
      else p.querySelectorAll('video').forEach((v) => v.pause());
    });
    extras.forEach((x) => { x.hidden = Number(x.dataset.extra) !== i; });
    if (record) history.replaceState(null, '', `#${tabs[i].parentElement!.id}`);
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const last = tabs.length - 1;
      const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
        : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
        : e.key === 'Home' ? 0 : e.key === 'End' ? last : -1;
      if (next >= 0) { e.preventDefault(); select(next, true); }
    });
  });
  return { sec, tabs, select };
});
function applyHash() {
  const target = decodeURIComponent(location.hash.slice(1));
  if (!target) return;
  for (const h of hubs) {
    const idx = h.tabs.findIndex((t) => t.parentElement!.id === target);
    if (idx >= 0) { h.select(idx, false, false); requestAnimationFrame(() => h.sec.scrollIntoView({ block: 'start' })); return; }
  }
  requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ block: 'start' }));
}
applyHash();
addEventListener('hashchange', applyHash);

/* Tints */
$('[data-tints]').forEach((root) => {
  $<HTMLButtonElement>('.tints__step', root).forEach((b) => b.addEventListener('click', () => {
    $('.tints__step', root).forEach((o) => { o.classList.toggle('is-active', o === b); o.setAttribute('aria-pressed', String(o === b)); });
    $('.tints__detail', root).forEach((d) => { d.hidden = !(d.dataset.detailFam === b.dataset.fam && d.dataset.detailStep === b.dataset.step); });
  }));
});

/* Copy buttons */
$<HTMLButtonElement>('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  const label = b.querySelector('span')!;
  try { await navigator.clipboard.writeText(b.dataset.copy!); label.textContent = 'Copied'; setTimeout(() => { label.textContent = 'Copy'; }, 1500); } catch { /* value stays selectable */ }
}));

/* Manifesto */
const man = document.querySelector('.manifesto');
if (man) {
  const slides = $('.manifesto__slide', man);
  const dots = $('.dot', man);
  const btn = man.querySelector<HTMLButtonElement>('.icon-btn');
  let i = 0; let playing = !reduced; let timer = 0;
  const show = (k: number) => { i = k; slides.forEach((s, j) => { s.classList.toggle('is-active', j === i); s.setAttribute('aria-hidden', String(j !== i)); }); dots.forEach((d, j) => { d.classList.toggle('is-active', j === i); d.setAttribute('aria-current', String(j === i)); }); };
  const sync = () => {
    clearInterval(timer);
    if (playing) timer = window.setInterval(() => show((i + 1) % slides.length), 7000);
    if (btn) { btn.textContent = playing ? '❚❚' : '▶'; btn.setAttribute('aria-label', playing ? site.common.pause : site.common.play); }
  };
  btn?.addEventListener('click', () => { playing = !playing; sync(); });
  dots.forEach((d, j) => d.addEventListener('click', () => { show(j); playing = false; sync(); }));
  sync();
}

/* Gallery */
const filters = $<HTMLButtonElement>('[data-filter]');
if (filters.length) {
  const countEl = document.querySelector<HTMLElement>('[data-counts]')!;
  const counts = JSON.parse(countEl.dataset.counts!) as Record<string, string>;
  const cards = $('.gcard[data-type]');
  const apply = (type: string, record = true) => {
    if (!counts[type]) type = 'all';
    filters.forEach((f) => { const on = f.dataset.filter === type; f.classList.toggle('is-active', on); f.setAttribute('aria-pressed', String(on)); });
    cards.forEach((c) => { c.hidden = type !== 'all' && c.dataset.type !== type; });
    countEl.textContent = counts[type];
    if (record) setParam('type', type === 'all' ? null : type);
  };
  filters.forEach((f) => f.addEventListener('click', () => apply(f.dataset.filter!)));
  apply(new URLSearchParams(location.search).get('type') ?? 'all', false);
  /* Photo library filter (?photos=people) */
  const pf = $<HTMLButtonElement>('[data-photo-filter]');
  const pCountEl = document.querySelector<HTMLElement>('[data-photo-counts]');
  if (pf.length && pCountEl) {
    const pCounts = JSON.parse(pCountEl.dataset.photoCounts!) as Record<string, string>;
    const photos = $('.gcard[data-category]');
    const applyP = (cat: string, record = true) => {
      if (!pCounts[cat]) cat = 'all';
      pf.forEach((f) => { const on = f.dataset.photoFilter === cat; f.classList.toggle('is-active', on); f.setAttribute('aria-pressed', String(on)); });
      photos.forEach((c) => { c.hidden = cat !== 'all' && c.dataset.category !== cat; });
      pCountEl.textContent = pCounts[cat];
      if (record) setParam('photos', cat === 'all' ? null : cat);
    };
    pf.forEach((f) => f.addEventListener('click', () => applyP(f.dataset.photoFilter!)));
    applyP(new URLSearchParams(location.search).get('photos') ?? 'all', false);
  }
  $<HTMLButtonElement>('[data-open]').forEach((b) => b.addEventListener('click', () => {
    const d = document.getElementById(b.dataset.open!) as HTMLDialogElement;
    d.showModal();
    d.addEventListener('close', () => { d.querySelectorAll('video').forEach((v) => v.pause()); b.focus(); }, { once: true });
  }));
  $<HTMLDialogElement>('dialog.viewer').forEach((d) => {
    d.querySelector('[data-close]')?.addEventListener('click', () => d.close());
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  });
}

/* Muted looping videos autoplay unless reduced motion is on */
if (!reduced) $<HTMLVideoElement>('video[loop]').forEach((v) => { v.muted = true; v.play().catch(() => {}); });

/* Search */
$('.search').forEach((wrap, n) => {
  const form = wrap.querySelector('form')!;
  const input = wrap.querySelector<HTMLInputElement>('input')!;
  const s = site.search;
  let results: SearchEntry[] = [];
  let active = -1;
  const panelEl = document.createElement('div');
  panelEl.className = 'search__panel';
  panelEl.hidden = true;
  wrap.appendChild(panelEl);
  const close = () => { panelEl.hidden = true; input.setAttribute('aria-expanded', 'false'); };
  const go = (e: SearchEntry) => { location.href = toHref(e.to); };
  const allHref = () => `search.html?q=${encodeURIComponent(input.value.trim())}`;
  /* Rotating example searches while empty and not focused (static under reduced motion). */
  const ph = [s.placeholder, ...s.examples.map(s.example)];
  let phI = 0;
  if (!reduced) setInterval(() => { if (document.activeElement !== input && !input.value) { phI = (phI + 1) % ph.length; input.placeholder = ph[phI]; } }, 3500);
  const render = () => {
    const q = input.value.trim();
    const all = search(input.value, 200);
    results = all.slice(0, 8);
    if (q.length < 2) { close(); return; }
    trackSearch(q, all.length);
    panelEl.hidden = false;
    panelEl.replaceChildren();
    if (!results.length) {
      const d = document.createElement('div');
      d.className = 'search__empty'; d.setAttribute('role', 'status');
      const p = document.createElement('p'); p.textContent = s.noResults(q);
      const a = document.createElement('a'); a.href = site.footer.request.href; a.textContent = s.request;
      d.append(p, a); panelEl.appendChild(d); input.setAttribute('aria-expanded', 'false'); return;
    }
    const ul = document.createElement('ul');
    ul.id = `search-list-${n}`; ul.setAttribute('role', 'listbox'); ul.setAttribute('aria-label', s.resultsLabel);
    results.forEach((r, i) => {
      const li = document.createElement('li');
      li.id = `search-opt-${n}-${i}`; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', String(i === active));
      if (i === active) li.className = 'is-active';
      li.innerHTML = '<span class="search__title"></span><span class="search__context"></span>';
      li.children[0].textContent = r.title; li.children[1].textContent = r.context;
      li.addEventListener('mousedown', (e) => { e.preventDefault(); go(r); });
      ul.appendChild(li);
    });
    panelEl.appendChild(ul);
    const more = document.createElement('a');
    more.className = 'search__all'; more.href = allHref();
    more.innerHTML = `${s.seeAll(all.length)} <span aria-hidden="true">→</span>`;
    panelEl.appendChild(more);
    input.setAttribute('aria-expanded', 'true'); input.setAttribute('aria-controls', ul.id);
    if (active >= 0) input.setAttribute('aria-activedescendant', `search-opt-${n}-${active}`); else input.removeAttribute('aria-activedescendant');
  };
  input.addEventListener('input', () => { active = -1; render(); });
  input.addEventListener('focus', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, results.length - 1); render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, -1); render(); }
    else if (e.key === 'Escape') close();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (results[active]) go(results[active]);
    else if (input.value.trim().length > 1) location.href = allHref();
    else render();
  });
  wrap.addEventListener('focusout', (e) => { if (!wrap.contains((e as FocusEvent).relatedTarget as Node)) close(); });
});

/* Full search results page (search.html?q=) */
const sp = document.querySelector('[data-search-page]');
if (sp) {
  const q = (new URLSearchParams(location.search).get('q') ?? '').trim();
  const input = sp.querySelector<HTMLInputElement>('.search input');
  if (input) input.value = q;
  if (q.length > 1) {
    const s = site.search;
    const all = search(q, 200);
    trackSearch(q, all.length);
    sp.querySelector('[data-search-count]')!.textContent = all.length ? s.page.count(all.length, q) : s.noResults(q);
    const list = sp.querySelector<HTMLOListElement>('[data-search-list]')!;
    for (const r of all) {
      const li = document.createElement('li');
      const a = document.createElement('a'); a.href = toHref(r.to); a.textContent = r.title;
      const c = document.createElement('span'); c.className = 'search-page__context'; c.textContent = r.context;
      li.append(a, c); list.appendChild(li);
    }
    list.hidden = !all.length;
    sp.querySelector<HTMLElement>('[data-search-request]')!.hidden = all.length > 0;
  }
}

/* Logo chooser: show the result matching the checked background and use */
$('[data-chooser]').forEach((root) => {
  const sync = () => {
    const bg = root.querySelector<HTMLInputElement>('input[data-choose="bg"]:checked')?.value ?? 'light';
    const use = root.querySelector<HTMLInputElement>('input[data-choose="use"]:checked')?.value ?? 'screen';
    $('[data-result]', root).forEach((r) => { r.hidden = r.dataset.result !== `${bg}-${use}`; });
  };
  $('input[data-choose]', root).forEach((i) => i.addEventListener('change', sync));
  sync();
});

/* Was this page helpful? */
$('.feedback').forEach((box) => {
  const f = site.feedback;
  $<HTMLButtonElement>('[data-feedback]', box).forEach((b) => b.addEventListener('click', () => {
    const v = b.dataset.feedback as 'yes' | 'no';
    track('feedback', { v });
    const p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = f.thanks;
    if (v === 'no') { const a = document.createElement('a'); a.href = f.tellUsHref; a.textContent = f.tellUs; p.append(' ', a); }
    box.querySelector('.feedback__inner')!.replaceChildren(p);
  }));
});

/* People posters: tap to flip (hover and keyboard focus flip in CSS) */
$('[data-flip]').forEach((card) => card.addEventListener('click', () => card.classList.toggle('is-flipped')));
