import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Role-based access control middleware
export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = request.nextUrl;

  // Public paths that don't require authentication
  const publicPaths = ['/', '/products', '/api/auth', '/login', '/register'];
  if (publicPaths.some(path => pathname.startsWith(path)) && !pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // If no token and trying to access protected route, redirect to login
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  const userRole = token.role as string;

  // FOUNDER ONLY ROUTES (Hidden System)
  if (pathname.startsWith('/founder') || pathname.startsWith('/api/founder')) {
    if (userRole !== 'FOUNDER') {
      // Log unauthorized access attempt
      console.warn(`[SECURITY] Unauthorized founder access attempt by user: ${token.sub}`);
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  // ADMIN ROUTES
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    if (userRole !== 'ADMIN' && userRole !== 'FOUNDER') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  // SELLER ROUTES
  if (pathname.startsWith('/seller') || pathname.startsWith('/api/seller')) {
    if (userRole !== 'SELLER' && userRole !== 'ADMIN' && userRole !== 'FOUNDER') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  // CUSTOMER ROUTES
  if (pathname.startsWith('/customer') || pathname.startsWith('/api/customer')) {
    if (userRole !== 'CUSTOMER' && userRole !== 'ADMIN' && userRole !== 'FOUNDER') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/seller/:path*',
    '/founder/:path*',
    '/admin/:path*',
    '/customer/:path*',
    '/api/seller/:path*',
    '/api/founder/:path*',
    '/api/admin/:path*',
  ],
};