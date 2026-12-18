import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { site } from '../content/site';

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector('a')?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__logo" aria-label={site.logoAlt}>
          <img src={site.logo} alt="" width={191} height={26} />
        </Link>
        <nav className="site-nav" aria-label="Main">
          <ul className="site-nav__inline">
            {site.nav.map((n) => (
              <li key={n.to}><NavLink to={n.to}><span className="site-nav__label">{n.label}</span><span className="site-nav__detail">{n.detail}</span></NavLink></li>
            ))}
          </ul>
          <button
            ref={toggle}
            type="button"
            className="site-nav__toggle"
            aria-expanded={open}
            aria-controls="site-nav-panel"
            aria-label={open ? site.menuCloseLabel : site.menuLabel}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true" className={`burger${open ? ' burger--open' : ''}`}><span /><span /><span /></span>
          </button>
        </nav>
      </div>
      <div id="site-nav-panel" className="site-nav__panel" hidden={!open} ref={panel}>
        <ul>
          {site.nav.map((n) => (
            <li key={n.to}><NavLink to={n.to}><span className="site-nav__label">{n.label}</span><span className="site-nav__detail">{n.detail}</span></NavLink></li>
          ))}
        </ul>
      </div>
    </header>
  );
}
