import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchTrending, trackSearch, type TrendingTerm } from '../lib/searchApi';

interface SearchItem {
  title: string;
  to: string;
  description: string;
  keywords: string;
}

// The content index for the site
const searchIndex: SearchItem[] = [
  {
    title: 'The Good Expression',
    to: '/the-good-expression',
    description: 'Icons, photography style, motion principles, and layout grids.',
    keywords: 'icon, dual tone, photography, images, warmth, motion, layout, grid, system',
  },
  {
    title: 'Speak with Goodness (Tone of Voice)',
    to: '/the-good-voice',
    description: 'Verbal identity, grammar, and writing style guidelines.',
    keywords: 'voice, tone, writing, grammar, checklist, active voice, copy, messaging',
  },
  {
    title: 'The Good Energy People',
    to: '/good-energy-people',
    description: 'Culture, EVP, Values, Behaviours, and Recruitment assets.',
    keywords: 'people, culture, video, film, evp, employer brand, values, behaviours, recruitment, posters',
  },
  {
    title: 'Good at Every Touchpoint',
    to: '/touchpoints',
    description: 'Download PPT, Word, and digital UI templates.',
    keywords: 'templates, presentation template, ready to use, ppt, powerpoint, word, document, ui, physical, operations, signage',
  },
  {
    title: 'The Visual Identity',
    to: '/the-good-identity',
    description: 'Logos, colour palettes, typography, and core brand identity.',
    keywords: 'logo, colours, colour palette, fonts, typography, identity, brand, yellow, teal',
  },
];

// Always shown first. Edit freely -- these never depend on the backend.
const pinnedPopular: { label: string; to: string; external?: boolean }[] = [
  { label: 'presentation template', to: '/touchpoints' },
  { label: 'colour palette', to: '/visual-identity' },
  { label: 'approval', to: 'mailto:corpcom@suzlon.com', external: true },
];
const MAX_TRENDING = 3;

function matches(item: SearchItem, q: string) {
  return item.title.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
}

export default function BrandSearch() {
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [trending, setTrending] = useState<TrendingTerm[]>([]);
  const lastTracked = useRef('');

  const query = value.toLowerCase().trim();
  const results = query ? searchIndex.filter((item) => matches(item, query)) : [];

  // Load trending searches once; ignore failures (hardcoded links still render).
  useEffect(() => {
    const ctrl = new AbortController();
    fetchTrending(ctrl.signal).then(setTrending);
    return () => ctrl.abort();
  }, []);

  // Trending chips = server terms that aren't already pinned and still match something on this site.
  const pinnedLabels = pinnedPopular.map((p) => p.label.toLowerCase());
  const trendingChips = trending
    .filter((t) => !pinnedLabels.includes(t.term.toLowerCase()) && searchIndex.some((i) => matches(i, t.term.toLowerCase())))
    .slice(0, MAX_TRENDING);

  // Count a search only when the user commits to it (Enter / button / clicking a result), once per term per burst.
  const commit = (term: string) => {
    const t = term.trim().toLowerCase();
    if (t.length < 2 || t === lastTracked.current) return;
    lastTracked.current = t;
    trackSearch(t, searchIndex.filter((i) => matches(i, t)).length);
  };

  const runSearch = (term: string) => {
    setValue(term);
    setOpen(true);
    commit(term);
    inputRef.current?.focus();
  };

  // Close when clicking outside
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!inputRef.current?.contains(t) && !dropdownRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  return (
    <div className="search-container relative">
      <div className="search-box cut-top-right">
        <input
          ref={inputRef}
          type="text"
          id="brandSearchInput"
          placeholder="Search the Brand Center (e.g., logo, templates, tone of voice)..."
          autoComplete="off"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(e.target.value.trim().length > 0);
          }}
          onClick={() => {
            if (value.trim().length > 0) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              setOpen(query.length > 0);
              commit(value);
            }
          }}
        />
        <button
          ref={buttonRef}
          id="brandSearchBtn"
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setOpen(query.length > 0);
            commit(value);
          }}
        >
          Search
        </button>
      </div>

      <div id="brandSearchResults" ref={dropdownRef} className={`search-results-dropdown${open ? ' active' : ''}`}>
        {query.length > 0 &&
          (results.length > 0 ? (
            results.map((item) => (
              <Link key={item.to} to={item.to} className="search-result-item" onClick={() => commit(value)}>
                <span className="search-result-title">{item.title}</span>
                <span className="search-result-desc">{item.description}</span>
              </Link>
            ))
          ) : (
            <div className="no-results">No results found for "{query}"</div>
          ))}
      </div>

      <div className="search-hint">
        Popular:{' '}
        {pinnedPopular.map((p, i) => (
          <span key={p.label}>
            {p.external ? <a href={p.to}>{p.label}</a> : <Link to={p.to}>{p.label}</Link>}
            {i < pinnedPopular.length - 1 || trendingChips.length > 0 ? ',' : ''}
          </span>
        ))}
        {trendingChips.map((t, i) => (
          <span key={t.term}>
            <button type="button" className="search-hint-chip" onClick={() => runSearch(t.term)}>
              {t.term}
            </button>
            {i < trendingChips.length - 1 ? ',' : ''}
          </span>
        ))}
      </div>
    </div>
  );
}
