import { useEffect, useState } from 'react';
import type { ShowcaseItem } from '../../content/types';
import { mobileHubs } from './content';

/**
 * The hub CSS already treats 768px and below as "mobile" (see styles/pages/*.css). The mobile panels switch on at the
 * same width, so tablets and desktops keep the image slider. Raise this (e.g. to 1023) to include tablets.
 */
export const MOBILE_MAX_WIDTH = 768;
const QUERY = `(max-width: ${MOBILE_MAX_WIDTH}px)`;

/** Hubs that use the live-text panels at every screen size, not only on phones. */
const ALL_SCREENS = new Set(['colours of good']);

/** True while the viewport is at mobile width. Updates live on resize / rotation. */
export function useIsMobileViewport(): boolean {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return matches;
}

const norm = (s: string) =>
  s.toLowerCase().replace(/&/g, ' and ').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/**
 * The right-hand tab list keeps its own wording. Where a tab's label differs from the newer build's label for the same
 * content, it is mapped here (keys and values are normalised: lower case, no punctuation).
 *  - "Hierarchy & Scale" is the type hierarchy + size-ratio panel; "Digital Use" is the usage table.
 *  - The newer build spells "Behaviour" the UK way.
 */
const ALIASES: Record<string, Record<string, string>> = {
  'type with clarity': { 'hierarchy and scale': 'hierarchy', 'digital use': 'usage' },
  'motion with purpose': { 'pace and behavior': 'pace and behaviour' },
};

const index = new Map<string, Map<string, ShowcaseItem>>(
  mobileHubs.map((h) => [norm(h.title), new Map(h.items.map((it) => [norm(it.label), it]))]),
);

/** The mobile content for a hub tab, or undefined when this hub/tab is not one of the eight ported sections. */
export function findMobileItem(hubTitle: string, tabLabel: string): ShowcaseItem | undefined {
  const hub = norm(hubTitle);
  const items = index.get(hub);
  if (!items) return undefined;
  const label = norm(tabLabel);
  return items.get(ALIASES[hub]?.[label] ?? label);
}

/** True for hubs whose panels replace the image slider on desktop and tablet too. */
export const showsPanelsOnAllScreens = (hubTitle: string) => ALL_SCREENS.has(norm(hubTitle));
