import manifest from '../generated/media.json';
import type { MediaRef } from '../content/types';

export interface MediaFile {
  src: string;
  w?: number;
  h?: number;
  kind: 'image' | 'video';
}

const files = manifest as Record<string, MediaFile>;

/** Resolves an images-source/ path to its optimised file. Unknown paths fail the build (scripts/check-content.mjs). */
export function media(ref: MediaRef): MediaFile {
  const f = files[ref];
  if (!f) {
    if (import.meta.env.DEV) console.warn(`Missing media: ${ref}`);
    return { src: '', kind: 'image' };
  }
  return f;
}

export const slug = (s: string) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
