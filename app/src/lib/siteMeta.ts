export const SITE_ORIGIN = 'https://reiarena.com';
export const OG_IMAGE = `${SITE_ORIGIN}/og.jpg`;

export const ORGANIZATION_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'The REI Arena, LLC',
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/favicon-512.png`,
  image: OG_IMAGE,
  email: 'hello@reiarena.com',
  telephone: '+1-704-310-1280',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Charlotte',
    addressRegion: 'NC',
    addressCountry: 'US',
  },
};

export interface RouteMeta {
  title: string;
  description: string;
  robots: string;
  path: string;
}

const PAGES: Record<string, Omit<RouteMeta, 'path'>> = {
  '/': {
    title: 'The REI Arena | Real Estate Mentorship',
    description:
      'Real estate mentorship for the ones who dare. The REI Arena in Charlotte, NC is a mentorship community with three membership tiers — Contender, Challenger, and Champion.',
    robots: 'index,follow',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | The REI Arena',
    description:
      'How The REI Arena, LLC collects, uses, and protects your information when you visit reiarena.com or join the mentorship community.',
    robots: 'index,follow',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | The REI Arena',
    description:
      'The terms that govern use of reiarena.com and The REI Arena mentorship programs, including membership, payments, and limitations.',
    robots: 'index,follow',
  },
};

export function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  const path = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return path || '/';
}

export function metaForPath(pathname: string): RouteMeta {
  const path = normalizePath(pathname);
  const page = PAGES[path];
  if (page) return { ...page, path };
  return {
    title: 'Page not found | The REI Arena',
    description: 'That page is not on reiarena.com.',
    robots: 'noindex, nofollow',
    path,
  };
}

export function canonicalUrl(path: string): string {
  return path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}
