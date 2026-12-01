import type { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';

/** Internal paths use the router; mailto, downloads and external URLs use a plain anchor. */
export function SmartLink({ href, external, className, children, download }: { href: string; external?: boolean; className?: string; children: ReactNode; download?: boolean }) {
  const isInternal = href.startsWith('/') && !href.startsWith('/downloads/') && !download;
  if (isInternal) return <RouterLink to={href} className={className}>{children}</RouterLink>;
  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...(download ? { download: '' } : {})}>
      {children}
    </a>
  );
}
