import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { entryTarget, searchSite, type SearchEntry } from '../content/searchIndex';

// Shown under the search box. Each one jumps straight to a section (and tab). Edit freely.
const pinnedPopular: { label: string; to: ReturnType<typeof entryTarget>['to']; state?: { tab: string } }[] = [
  { label: 'presentation template', to: { pathname: '/touchpoints', search: '', hash: '#ready-to-use' }, state: { tab: 'Presentation Templates' } },
  { label: 'colour palette', to: { pathname: '/the-good-identity', search: '', hash: '#colours-of-good' }, state: { tab: 'Primary Palette' } },
];
const APPROVAL_MAILTO = 'mailto:corpcom@suzlon.com';

export default function BrandSearch() {
  const navigate = useNavigate();
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const query = value.trim();
  const results = useMemo(() => searchSite(query), [query]);

  // Close when clicking outside
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const go = (entry: SearchEntry) => {
    const { to, state } = entryTarget(entry);
    setOpen(false);
    setValue('');
    navigate(to, { state });
  };

  const submit = () => {
    if (!query) return;
    setOpen(true);
    if (results[active]) go(results[active]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className="search-container relative" ref={containerRef}>
      <div className="search-box cut-top-right">
        <input
          type="text"
          id="brandSearchInput"
          placeholder="Search the Brand Center (e.g., logo, templates, tone of voice)..."
          autoComplete="off"
          aria-label="Search the Brand Center"
          aria-expanded={open && query.length > 0}
          aria-controls="brandSearchResults"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setActive(0);
            setOpen(e.target.value.trim().length > 0);
          }}
          onFocus={() => query && setOpen(true)}
          onKeyDown={onKeyDown}
        />
        <button id="brandSearchBtn" type="button" onClick={submit}>
          Search
        </button>
      </div>

      <div id="brandSearchResults" role="listbox" className={`search-results-dropdown${open && query ? ' active' : ''}`}>
        {query.length > 0 &&
          (results.length > 0 ? (
            results.map((item, i) => {
              const { to, state } = entryTarget(item);
              return (
                <Link
                  key={`${item.pathname}${item.search ?? ''}${item.hash ?? ''}${item.tab ?? ''}`}
                  to={to}
                  state={state}
                  role="option"
                  aria-selected={i === active}
                  className={`search-result-item${i === active ? ' is-active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => {
                    setOpen(false);
                    setValue('');
                  }}
                >
                  <span className="search-result-title">{item.title}</span>
                  {item.crumb && <span className="search-result-crumb">{item.crumb}</span>}
                  <span className="search-result-desc">{item.description}</span>
                </Link>
              );
            })
          ) : (
            <div className="no-results">No results found for "{query}"</div>
          ))}
      </div>

      <div className="search-hint">
        Popular:{' '}
        {pinnedPopular.map((p) => (
          <span key={p.label}>
            <Link to={p.to} state={p.state}>
              {p.label}
            </Link>
            ,{' '}
          </span>
        ))}
        <a href={APPROVAL_MAILTO}>approval</a>
      </div>
    </div>
  );
}
