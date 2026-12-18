import type { SupportBand as Band } from '../content/types';
import { SmartLink } from './SmartLink';

export function SupportBand({ band }: { band: Band }) {
  return (
    <section className="support">
      <h2>{band.heading}</h2>
      <p>{band.body}</p>
      <SmartLink href={band.cta.href} className="btn btn--primary">{band.cta.label} <span aria-hidden="true">→</span></SmartLink>
    </section>
  );
}
