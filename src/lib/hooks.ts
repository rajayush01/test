import { useEffect } from 'react';

export function useTitle(title: string) {
  useEffect(() => { document.title = title; }, [title]);
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
