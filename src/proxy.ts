import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SITE_URL = 'https://www.condorecoledefootball.com';

/**
 * Edge Security & Routing Proxy - Condor FC
 * 1. Blocage des attaques par traversée de répertoires (Path Traversal / LFI)
 * 2. Blocage des sondes automatisées et scanners de vulnérabilités (.env, .git, .php, etc.)
 * 3. Redirection canonique 301 & Désindexation des domaines temporaires (*.vercel.app)
 * 4. Redirection automatique de l'ancienne page de maintenance vers la page d'accueil (Site en ligne)
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const decodedPath = decodeURIComponent(pathname).toLowerCase();
  const decodedSearch = decodeURIComponent(search).toLowerCase();

  // 1. Détection des attaques par traversée de répertoires (Path Traversal)
  const hasPathTraversal =
    decodedPath.includes('..') ||
    decodedPath.includes('/etc/passwd') ||
    decodedPath.includes('\\..\\') ||
    decodedSearch.includes('..') ||
    decodedSearch.includes('%2e%2e');

  if (hasPathTraversal) {
    return new NextResponse('Blocked: Invalid request sequence.', { status: 400 });
  }

  // 2. Blocage des scanners de fichiers sensibles et d'extensions d'attaques
  const blockedExtensions = [
    '.env', '.git', '.sql', '.bak', '.config', '.ini',
    '.php', '.asp', '.aspx', '.jsp', '.cgi', '.sh', '.bash',
    'wp-login', 'xmlrpc', 'phpmyadmin', '.well-known/security.txt',
  ];

  const isMaliciousScan = blockedExtensions.some(
    (ext) => decodedPath.includes(ext) || decodedSearch.includes(ext)
  );

  if (isMaliciousScan) {
    return new NextResponse('Forbidden: Access denied to protected or unsupported resource.', {
      status: 403,
      headers: {
        'Content-Type': 'text/plain',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  // 3. Redirection canonique 301 & Désindexation des domaines temporaires Vercel (*.vercel.app)
  const host =
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    request.nextUrl.hostname ||
    '';

  if (host.includes('.vercel.app') || host.includes('condor-ecoledefootball.com')) {
    const redirectUrl = new URL(pathname + search, SITE_URL);
    const redirectResponse = NextResponse.redirect(redirectUrl, 301);
    redirectResponse.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    return redirectResponse;
  }

  // 4. Redirection de l'ancienne page de maintenance vers l'accueil (Site ouvert)
  if (pathname.startsWith('/maintenance')) {
    return NextResponse.redirect(new URL('/', request.url), 302);
  }

  // Nettoyer les anciens paramètres preview ou lock s'ils sont présents
  const previewParam = request.nextUrl.searchParams.get('preview');
  const lockParam = request.nextUrl.searchParams.get('lock');
  if (previewParam || lockParam) {
    const cleanUrl = new URL(pathname, request.url);
    const response = NextResponse.redirect(cleanUrl);
    response.cookies.delete('condor_bypass_maintenance');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
