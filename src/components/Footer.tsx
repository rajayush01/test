import { site } from '../content/site';
import { SmartLink } from './SmartLink';
import { Text } from './Text';

/** Site footer. All copy lives in site.footer; quick links mirror the header nav. */
export function Footer() {
  const f = site.footer;
  const quick = [{ label: f.homeLabel, href: '/' }, ...site.nav.map((n) => ({ label: n.label, href: n.to }))];
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__cols">
          <div className="site-footer__brand">
            <img className="site-footer__logo" src={f.logo} alt="Suzlon" width={162} height={22} />
            <p className="site-footer__desc">{f.description}</p>
            <p className="site-footer__email">{f.emailLabel}: <a href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <nav className="site-footer__col" aria-labelledby="footer-quick">
            <h2 id="footer-quick" className="site-footer__heading">{f.quickLinksHeading}</h2>
            <ul>{quick.map((l) => <li key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></li>)}</ul>
          </nav>
          <nav className="site-footer__col" aria-labelledby="footer-resources">
            <h2 id="footer-resources" className="site-footer__heading">{f.resourcesHeading}</h2>
            <ul>{f.resources.map((l) => <li key={l.href}><SmartLink href={l.href} external={l.external}>{l.label}</SmartLink></li>)}</ul>
          </nav>
        </div>
        <div className="site-footer__bottom">
          <p className="site-footer__copy">{f.copyright}</p>
          <p className="site-footer__legal">{f.legal}</p>
          <p className="site-footer__meta">
            <span>{f.owner}</span><span aria-hidden="true"> · </span><span><Text>{f.updated}</Text></span>
            <span aria-hidden="true"> · </span><SmartLink href={f.request.href}>{f.request.label}</SmartLink>
            <span aria-hidden="true"> · </span><SmartLink href={f.report.href}>{f.report.label}</SmartLink>
          </p>
        </div>
      </div>
    </footer>
  );
}
