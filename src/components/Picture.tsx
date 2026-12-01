import { media } from '../lib/media';
import { prefersReducedMotion } from '../lib/hooks';
import type { MediaRef } from '../content/types';

/** Optimised image or muted looping video from the media manifest. */
export function Picture({ src, alt, eager, className }: { src: MediaRef; alt: string; eager?: boolean; className?: string }) {
  const m = media(src);
  if (m.kind === 'video') {
    return <video className={className} src={m.src} muted loop autoPlay={!prefersReducedMotion()} playsInline controls controlsList="nodownload noplaybackrate" disablePictureInPicture disableRemotePlayback onContextMenu={(e) => e.preventDefault()} aria-label={alt} preload="metadata" />;
  }
  return <img className={className} src={m.src} width={m.w} height={m.h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export const bg = (src: MediaRef) => ({ backgroundImage: `url("${media(src).src}")` });
