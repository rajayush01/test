import { useId, useState } from 'react';
import type { LogoBg, LogoChooser as Chooser, LogoUse } from '../content/types';
import { DownloadButton } from './DownloadButton';

/** Shared markup for the React app and the static export (which passes data-* hooks and renders every result). */
export function ChooserOptions({ name, legend, options, value, onChange }: {
  name: string; legend: string; options: Record<string, string>; value: string; onChange?: (v: string) => void;
}) {
  return (
    <fieldset className="chooser__group">
      <legend>{legend}</legend>
      <div className="chooser__options">
        {Object.entries(options).map(([k, label]) => (
          <label key={k} className="chooser__option">
            <input type="radio" name={name} value={k} defaultChecked={onChange ? undefined : k === value} checked={onChange ? k === value : undefined} onChange={onChange ? () => onChange(k) : undefined} data-choose={onChange ? undefined : name.split('-').pop()} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ChooserResult({ c, bg, use, hidden }: { c: Chooser; bg: LogoBg; use: LogoUse; hidden?: boolean }) {
  const r = c.results[`${bg}-${use}`];
  return (
    <div className="chooser__result" hidden={hidden} data-result={`${bg}-${use}`}>
      <div className={`chooser__preview chooser__preview--${bg}`}><img src={c.preview[bg]} alt={c.previewAlt[bg]} width={160} height={22} /></div>
      <p className="chooser__note">{r.note}</p>
      <div className="chooser__files">{r.downloads.map((d) => <DownloadButton key={d.href} d={d} />)}</div>
    </div>
  );
}

export function LogoChooser({ c }: { c: Chooser }) {
  const id = useId();
  const [bg, setBg] = useState<LogoBg>('light');
  const [use, setUse] = useState<LogoUse>('screen');
  return (
    <div className="chooser">
      <p className="chooser__heading">{c.heading}</p>
      <ChooserOptions name={`${id}-bg`} legend={c.backgroundLabel} options={c.backgrounds} value={bg} onChange={(v) => setBg(v as LogoBg)} />
      <ChooserOptions name={`${id}-use`} legend={c.useLabel} options={c.uses} value={use} onChange={(v) => setUse(v as LogoUse)} />
      <div aria-live="polite"><ChooserResult c={c} bg={bg} use={use} /></div>
      <div className="chooser__pack"><DownloadButton d={c.pack} /></div>
    </div>
  );
}
