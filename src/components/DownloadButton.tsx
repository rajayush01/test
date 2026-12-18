import type { Download } from '../content/types';
import { SmartLink } from './SmartLink';

const ICON = { file: '↓', open: '↗', request: '✉' } as const;

export function DownloadButton({ d }: { d: Download }) {
  return (
    <div className="download">
      <SmartLink href={d.href} external={d.external} download={d.kind === 'file'} className={`btn btn--${d.kind === 'request' ? 'ghost' : 'primary'} btn--small`}>
        {d.label} <span aria-hidden="true">{ICON[d.kind]}</span>
      </SmartLink>
      {d.meta && <span className="download__meta">{d.meta}</span>}
    </div>
  );
}
