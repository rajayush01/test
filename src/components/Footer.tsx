import { Link } from 'react-router-dom';

const EXPLORE = [
  { to: '/', label: 'Home' },
  { to: '/good-energy-people', label: 'The Good Energy People' },
  { to: '/the-good-identity', label: 'The Good Identity' },
  { to: '/the-good-expression', label: 'The Good Expression' },
  { to: '/touchpoints', label: 'Good at Every Touchpoint' },
  { to: '/the-good-voice', label: 'Speak with Goodness' },
  { to: '/good-work-gallery', label: 'Good Work Gallery' },
];

const RESOURCES = [
  { to: '/the-good-identity#the-suzlon-logo', label: 'Suzlon Logo' },
  { to: '/the-good-identity#colours-of-good', label: 'Colours of Good' },
  { to: '/touchpoints#ready-to-use', label: 'Templates' },
  { to: '/the-good-voice#tone-of-voice', label: 'Tone of Voice' },
  { to: '/the-good-voice#brand-voice', label: 'Brand Voice' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo" aria-label="Suzlon Brand Centre home">
            <img src="/Homepage Images/Suzlon-logo/Suzlon-logo-PNG-white.png" alt="Suzlon" draggable={false} />
          </Link>
          <p>Everything you need to bring the Suzlon brand to life: guidelines, assets and templates in one place.</p>
          <a className="site-footer__mail" href="mailto:corpcom@suzlon.com">
            corpcom@suzlon.com
          </a>
        </div>

        <nav className="site-footer__col" aria-label="Quick links">
          <h2>Quick links</h2>
          <ul>
            {EXPLORE.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label="Resources">
          <h2>Resources</h2>
          <ul>
            {RESOURCES.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <a href="https://www.suzlon.com" target="_blank" rel="noreferrer">
                suzlon.com
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="site-footer__legal">
        <p className="site-footer__copy">© {year} Suzlon Energy Ltd. All rights reserved.</p>
        <p className="site-footer__disclaimer">
          The Suzlon name, logo, promise line, imagery, films, icons, typefaces, templates and all other content on this Brand Centre are
          the intellectual property of Suzlon Energy Ltd. or its licensors and are protected by copyright and trademark law. They are made
          available only for authorised use in line with the brand guidelines. Except through the download options provided on this site,
          no content may be copied, saved, reproduced, modified, distributed or published without prior written permission. For
          permissions or queries, write to corpcom@suzlon.com.
        </p>
      </div>
    </footer>
  );
}
