import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('llh-tk')?.value;
  const role = req.cookies.get('llh-role')?.value;
  const id = req.cookies.get('llh-id')?.value;
  const { pathname } = req.nextUrl;

  // Allow requests to /auth/* without auth
  if (pathname.startsWith('/auth')) {
    return NextResponse.next();
  }

  // Redirect to login if not authenticated
  if (!token) {
    const loginUrl = new URL('/auth/login', req.url);
    return NextResponse.redirect(loginUrl);
  }

  // If agent tries to access /home, redirect to /agent/{id}
  if (pathname === '/home' && role === 'agent' && id) {
    const agentUrl = new URL(`/agent/${id}`, req.url);
    return NextResponse.redirect(agentUrl);
  }

  return NextResponse.next();
}

// ✅ Only run on routes you care about
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
