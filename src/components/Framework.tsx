import { home } from '../content/home';
import { SmartLink } from './SmartLink';

const Num = ({ n }: { n: string }) => <span className="fw__num" aria-hidden="true">{n}</span>;

export function Framework() {
  const f = home.framework;
  return (
    <section className="fw" aria-labelledby="fw-h">
      <h2 id="fw-h" className="fw__heading">{f.heading}</h2>

      <div className="fw__band fw__band--beige">
        <div className="fw__row">
          <Num n={f.purpose.n} /><h3 className="fw__label">{f.purpose.label}</h3>
          <p className="fw__big fw__big--purpose"><span className="fw__line">{f.purpose.lead}</span> <span className="hl">{f.purpose.highlight}</span> {f.purpose.rest}</p>
        </div>
        <div className="fw__row">
          <Num n={f.ambition.n} /><h3 className="fw__label">{f.ambition.label}</h3>
          <div>
            <p className="fw__lead">{f.ambition.text}</p>
            <div className="fw__subs">
            {[f.pod, f.pop].map((g) => (
              <div className="fw__sub" key={g.n}>
                <span className="fw__num fw__num--small" aria-hidden="true">{g.n}</span>
                <div><h4>{g.label}</h4><p className="fw__hint">{g.sub}</p></div>
                <ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fw__band fw__band--yellow">
        <div className="fw__row">
          <Num n={f.values.n} /><h3 className="fw__label">{f.values.label}</h3>
          <ul className="fw__pairs">{f.values.items.map(([a, b]) => <li key={a}><strong>{a}</strong> {b}</li>)}</ul>
        </div>
        <div className="fw__row">
          <Num n={f.behaviours.n} /><h3 className="fw__label">{f.behaviours.label}</h3>
          <ul className="fw__pairs">{f.behaviours.items.map(([a, b]) => <li key={a}><strong>{a}</strong> {b}</li>)}</ul>
        </div>
      </div>

      <div className="fw__band fw__band--teal">
        {[f.evp, f.cvp].map((g) => (
          <div className="fw__row" key={g.n}>
            <Num n={g.n} /><h3 className="fw__label">{g.label}</h3>
            <p className="fw__big fw__big--vp"><span className="hl fw__line">{g.title[0]}</span> <span className="fw__line">{g.title[1]}</span></p>
            <div className="fw__list"><h4>{g.listLabel}</h4><ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        ))}
        <div className="fw__cta"><SmartLink href={f.cta.href} className="btn btn--accent">{f.cta.label} <span aria-hidden="true">→</span></SmartLink></div>
      </div>
    </section>
  );
}
