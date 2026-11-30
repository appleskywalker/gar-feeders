/**
 * Host → feeder slug rewrite. Each of the 11 GAR feeder hostnames
 * rewrites to /feeders/<slug> internally. The URL bar stays clean.
 */
import { NextRequest, NextResponse } from 'next/server';
import { feederForHost } from '@/lib/feeders';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';
  const path = request.nextUrl.pathname;

  // Static assets, sitemap, robots, API: pass through untouched.
  if (
    path.startsWith('/_next') ||
    path.startsWith('/api') ||
    path.startsWith('/feeders/') ||
    path === '/sitemap.xml' ||
    path === '/robots.txt' ||
    path === '/favicon.ico' ||
    /\.[a-z0-9]+$/i.test(path)
  ) {
    const req = new Headers(request.headers);
    req.set('x-feeder-host', host);
    return NextResponse.next({ request: { headers: req } });
  }

  const feeder = feederForHost(host);
  if (!feeder) {
    // Unknown host (preview, localhost, etc.) — pass through.
    return NextResponse.next();
  }

  // Rewrite / to /feeders/<slug>; anything else on this host goes to
  // notFound() — these are single-page landings.
  const url = request.nextUrl.clone();
  url.pathname = path === '/' ? `/feeders/${feeder.slug}` : `/feeders/${feeder.slug}${path}`;
  const req = new Headers(request.headers);
  req.set('x-feeder-host', host);
  req.set('x-feeder-slug', feeder.slug);
  return NextResponse.rewrite(url, { request: { headers: req } });
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
