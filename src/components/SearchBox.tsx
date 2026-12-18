import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { site } from '../content/site';
import { search, type SearchEntry } from '../lib/search';
import { prefersReducedMotion } from '../lib/hooks';
import { trackSearch } from '../lib/track';
import { SmartLink } from './SmartLink';

/** Placeholder that cycles through example searches while the box is empty and not focused. */
function useRotatingPlaceholder(paused: boolean) {
  const s = site.search;
  const options = useMemo(() => [s.placeholder, ...s.examples.map(s.example)], [s]);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % options.length), 3500);
    return () => window.clearInterval(t);
  }, [paused, options.length]);
  return options[i];
}

export function SearchBox({ initial = '' }: { initial?: string }) {
  const s = site.search;
  const id = useId();
  const navigate = useNavigate();
  const [q, setQ] = useState(initial);
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const wrap = useRef<HTMLDivElement>(null);
  const all = useMemo(() => search(q, 200), [q]);
  const results = all.slice(0, 8);
  const showPanel = open && q.trim().length > 1;
  const placeholder = useRotatingPlaceholder(focused || q.length > 0);

  useEffect(() => { setQ(initial); }, [initial]);
  useEffect(() => { if (q.trim().length > 1) trackSearch(q, all.length); }, [q, all.length]);

  const go = (e: SearchEntry) => {
    setOpen(false);
    if (e.to.startsWith('mailto:')) window.location.href = e.to;
    else navigate(e.to);
  };
  const allHref = `${s.page.path}?q=${encodeURIComponent(q.trim())}`;

  return (
    <div className="search" ref={wrap} onBlur={(e) => { if (!wrap.current?.contains(e.relatedTarget as Node)) { setOpen(false); setFocused(false); } }}>
      <form
        role="search"
        className="search__form"
        onSubmit={(e) => {
          e.preventDefault();
          // A highlighted suggestion opens directly; otherwise show the full results page.
          if (results[active]) go(results[active]);
          else if (q.trim().length > 1) { setOpen(false); navigate(allHref); }
          else setOpen(true);
        }}
      >
        <label htmlFor={`${id}-q`} className="visually-hidden">{s.label}</label>
        <input
          id={`${id}-q`}
          type="search"
          autoComplete="off"
          placeholder={placeholder}
          value={q}
          role="combobox"
          aria-expanded={showPanel && results.length > 0}
          aria-controls={showPanel && results.length > 0 ? `${id}-list` : undefined}
          aria-activedescendant={active >= 0 ? `${id}-opt-${active}` : undefined}
          onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(-1); }}
          onFocus={() => { setFocused(true); setOpen(true); }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, -1)); }
            else if (e.key === 'Escape') setOpen(false);
          }}
        />
        <button type="submit" className="search__button">
          <span className="search__button-text">{s.button}</span>
          <svg aria-hidden="true" className="search__icon" viewBox="0 0 24 24" width="22" height="22"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
        </button>
      </form>
      {showPanel && (
        <div className="search__panel">
          {results.length > 0 ? (
            <>
              <ul id={`${id}-list`} role="listbox" aria-label={s.resultsLabel}>
                {results.map((r, i) => (
                  <li
                    key={r.to + r.title}
                    id={`${id}-opt-${i}`}
                    role="option"
                    aria-selected={i === active}
                    className={i === active ? 'is-active' : undefined}
                    onMouseDown={(e) => { e.preventDefault(); go(r); }}
                  >
                    <span className="search__title">{r.title}</span>
                    <span className="search__context">{r.context}</span>
                  </li>
                ))}
              </ul>
              <Link className="search__all" to={allHref} onClick={() => setOpen(false)}>{s.seeAll(all.length)} <span aria-hidden="true">→</span></Link>
            </>
          ) : (
            <div className="search__empty" role="status">
              <p>{s.noResults(q.trim())}</p>
              <SmartLink href={site.footer.request.href}>{s.request}</SmartLink>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
