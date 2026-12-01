import { TBF_PATTERN } from '../lib/tbf';

/** Renders a string, highlighting any [TO BE FILLED BY USER: …] markers. */
export function Text({ children }: { children: string }) {
  const parts = children.split(TBF_PATTERN);
  return <>{parts.map((p, i) => (TBF_PATTERN.test(p) ? <mark key={i} className="tbf">{p}</mark> : p))}</>;
}
