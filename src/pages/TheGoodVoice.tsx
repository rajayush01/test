import PageStyle from '../components/PageStyle';
import { useTitle } from '../hooks/useTitle';
import { useReveal } from '../hooks/useReveal';
import navPagesCss from '../styles/nav-pages.css?inline';
import pageCss from '../styles/pages/the-good-voice.css?inline';

export default function TheGoodVoice() {
  useTitle('Speak with Goodness | Suzlon Brand Centre');
  useReveal({ threshold: 0.1, rootMargin: '0px 0px -20px 0px' });
  return (
    <>
      <PageStyle css={[navPagesCss, pageCss]} />
      <main className="editorial-main mt-0 pt-0 bg-transparent">
        <section className="page-hero voice-hero">
          <div className="page-hero-content reveal">
            <h1>Speak with Goodness</h1>
            <p>Establishing our verbal identity, tone of voice, and the core principles for writing the Suzlon way.</p>
          </div>
        </section>

        <div className="voice-grid">
          <article id="tone-of-voice" className="voice-card reveal">
            <div className="voice-card__inner">
              <div className="voice-card__body">
                <h3>Tone of Voice</h3>
                <p>
                  Our voice is progressive, authoritative yet approachable, and deeply purposeful. We speak with the confidence of an
                  industry leader driving a sustainable future.
                </p>
                <a className="contact-btn" href="/Homepage Images/Suzlon Tone of Voice.pdf" target="_blank" rel="noreferrer">
                  Tone of Voice Guide (.PDF) <span className="arrow">→</span>
                </a>
              </div>
              <div className="voice-card__media">
                <img src="/Homepage Images/Main Banner - Copy.jpg" alt="Tone of Voice preview" loading="lazy" draggable={false} />
              </div>
            </div>
          </article>

          <article id="brand-voice" className="voice-card voice-card--alt reveal">
            <div className="voice-card__inner">
              <div className="voice-card__media">
                <img src="/Homepage Images/WorkWithTheBest - Copy.jpg" alt="Brand Voice preview" loading="lazy" draggable={false} />
              </div>
              <div className="voice-card__body">
                <h3>Brand Voice</h3>
                <p>
                  Clear, concise, and structured. Guidelines on active voice, plain English standards, and formatting terminology to ensure
                  consistent communication across all channels.
                </p>
                <a className="contact-btn" href="/Homepage Images/Suzlon Brand Voice.pdf" target="_blank" rel="noreferrer">
                  Brand Voice Guide (.PDF) <span className="arrow">→</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </main>
      <footer className="support-section reveal">
        <div className="support-content">
          <h2>Need help with messaging or copy review?</h2>
          <p>Reach out to the corporate communications team for editorial guidance on major announcements or campaigns.</p>
          <div>
            <a className="contact-btn" href="mailto:corpcom@suzlon.com">
              Contact Corporate Communications <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
