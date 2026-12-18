import type { ShowcasePage } from '../content/types';
import { useTitle } from '../lib/hooks';
import { PageHero } from '../components/PageHero';
import { Showcase } from '../components/Showcase';
import { SupportBand } from '../components/SupportBand';

export function ShowcasePageView({ page }: { page: ShowcasePage }) {
  useTitle(page.metaTitle);
  return (
    <>
      <PageHero hero={page.hero} />
      <div className="hubs">{page.hubs.map((h, i) => <Showcase key={h.title} hub={h} eager={i === 0} />)}</div>
      <SupportBand band={page.support} />
    </>
  );
}
