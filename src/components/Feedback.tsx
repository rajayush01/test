import { useState } from 'react';
import { site } from '../content/site';
import { track } from '../lib/track';

/** "Was this page helpful?" Yes / No. Counted anonymously (see lib/track.ts); "No" offers an email to the Brand team. */
export function Feedback() {
  const f = site.feedback;
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);
  const send = (v: 'yes' | 'no') => { setAnswer(v); track('feedback', { v }); };
  return (
    <aside className="feedback" aria-label={f.question}>
      <div className="feedback__inner">
        {answer ? (
          <p role="status">
            {f.thanks}
            {answer === 'no' && <> <a href={f.tellUsHref}>{f.tellUs}</a></>}
          </p>
        ) : (
          <>
            <p className="feedback__q">{f.question}</p>
            <button type="button" className="btn btn--ghost btn--small" onClick={() => send('yes')} data-feedback="yes">{f.yes}</button>
            <button type="button" className="btn btn--ghost btn--small" onClick={() => send('no')} data-feedback="no">{f.no}</button>
          </>
        )}
      </div>
    </aside>
  );
}
