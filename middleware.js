import { NextResponse } from 'next/server';

export function middleware(request) {
  const host = request.headers.get('host') || '';
  if (host === 'garudatoursandtravels.com') {
    const url = request.nextUrl.clone();
    url.host = 'www.garudatoursandtravels.com';
    url.protocol = 'https';
    return NextResponse.redirect(url, 301);
  }

  // Return 410 Gone for legacy WordPress search template/spam query URLs (e.g. /?s={search_term_string})
  if (
    request.nextUrl.searchParams.has('s') ||
    request.nextUrl.search.includes('search_term_string')
  ) {
    return new NextResponse('Gone', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  }

  const response = NextResponse.next();

  // Prevent standalone indexing of legacy .jfif image assets
  if (request.nextUrl.pathname.toLowerCase().endsWith('.jfif')) {
    response.headers.set('X-Robots-Tag', 'noindex');
  }

  // Allow bfcache on public pages (avoid no-store), while keeping admin routes uncached
  if (request.nextUrl.pathname.startsWith('/admin')) {
    response.headers.set('Cache-Control', 'private, no-cache, no-store, max-age=0, must-revalidate');
  } else {
    response.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
