const SITE = 'https://reiarena.com';
const DESCRIPTION =
  'Real estate mentorship for the ones who dare. The REI Arena in Charlotte, NC is a mentorship community with three membership tiers — Contender, Challenger, and Champion.';

const PAGES = {
  '/': {
    title: 'The REI Arena | Real Estate Mentorship',
    description: DESCRIPTION,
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

const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'The REI Arena, LLC',
  url: SITE,
  logo: `${SITE}/favicon-512.png`,
  image: `${SITE}/og.jpg`,
  email: 'hello@reiarena.com',
  telephone: '+1-704-310-1280',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Charlotte',
    addressRegion: 'NC',
    addressCountry: 'US',
  },
};

function normalizePath(pathname) {
  if (!pathname) return '/';
  const path = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return path || '/';
}

function metaForPath(pathname) {
  const path = normalizePath(pathname);
  const page = PAGES[path];
  if (page) return { ...page, path, status: 200 };
  return {
    title: 'Page not found | The REI Arena',
    description: 'That page is not on reiarena.com.',
    robots: 'noindex, nofollow',
    path,
    status: 404,
  };
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function seoBlock(meta) {
  const url = meta.path === '/' ? `${SITE}/` : `${SITE}${meta.path}`;
  const json = JSON.stringify(ORGANIZATION).replace(/</g, '\\u003c');
  const canonical = meta.status === 404 ? '' : `<link rel="canonical" href="${escapeHtml(url)}" />`;
  return `<!--seo:start-->
    <title id="seo-title">${escapeHtml(meta.title)}</title>
    <meta id="seo-description" name="description" content="${escapeHtml(meta.description)}" />
    <meta name="robots" content="${escapeHtml(meta.robots)}" />
    ${canonical}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="The REI Arena" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:url" content="${escapeHtml(url)}" />
    <meta property="og:image" content="${SITE}/og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
    <meta name="twitter:image" content="${SITE}/og.jpg" />
    <script id="seo-jsonld" type="application/ld+json">${json}</script>
    <!--seo:end-->`;
}

const STATIC_FILE = /\.(?:js|css|mjs|map|png|jpe?g|gif|webp|svg|ico|txt|xml|json|webmanifest|woff2?|ttf|eot)$/i;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path !== '/' && (STATIC_FILE.test(path) || path.startsWith('/assets/'))) {
      return env.ASSETS.fetch(request);
    }

    const meta = metaForPath(path);
    const indexUrl = new URL('/index.html', url.origin);
    const indexRes = await env.ASSETS.fetch(new Request(indexUrl, { method: 'GET' }));
    if (!indexRes.ok) return indexRes;

    let html = await indexRes.text();
    const block = seoBlock(meta);
    if (html.includes('<!--seo:start-->') && html.includes('<!--seo:end-->')) {
      html = html.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, block);
    }

    const headers = new Headers(indexRes.headers);
    headers.set('content-type', 'text/html; charset=utf-8');
    headers.set('cache-control', 'no-store');
    headers.delete('content-length');
    headers.delete('content-encoding');

    return new Response(html, { status: meta.status, headers });
  },
};
