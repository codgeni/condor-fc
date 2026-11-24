import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Site complètement fermé / Hors service
 * Toutes les routes publiques, privées et API sont désactivées.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Bloquer toutes les routes API avec 503 Service Unavailable
  if (pathname.startsWith('/api')) {
    return NextResponse.json(
      { error: 'Site fermé — Hors service' },
      {
        status: 503,
        headers: {
          'X-Robots-Tag': 'noindex, nofollow, noarchive',
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  // Laisser passer la page de fermeture (/maintenance) et robots.txt
  if (pathname === '/maintenance' || pathname === '/robots.txt') {
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    return response;
  }

  // Rediriger toutes les autres routes (y compris /, /admin, /login, /teams, etc.) vers /maintenance
  const closedUrl = new URL('/maintenance', request.url);
  const redirectResponse = NextResponse.redirect(closedUrl, 307);
  redirectResponse.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  redirectResponse.headers.set('Cache-Control', 'no-store');
  return redirectResponse;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
