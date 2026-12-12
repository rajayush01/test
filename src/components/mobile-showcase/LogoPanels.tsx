import type { LogoVersionsPanel } from '../../content/types';
import { Picture } from '../Picture';

/** The two logo versions as cards. `logo` is a media key (the artwork the desktop tab shows). */
export function LogoVersions({ panel }: { panel: LogoVersionsPanel }) {
  return (
    <div className="msm-logo-versions">
      <p className="msm-logo-versions__intro">{panel.intro}</p>
      <div className="msm-logo-versions__grid">
        {panel.versions.map((v) => (
          <figure key={v.name} className={`msm-logo-versions__card msm-logo-versions__card--${v.background}`}>
            <div className="msm-logo-versions__art">
              <Picture src={v.logo} alt={`Suzlon logo, ${v.name.toLowerCase()}`} />
            </div>
            <figcaption>
              <strong>{v.name}</strong>
              <span>{v.usage}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
