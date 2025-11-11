// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const url = new URL(request.url);
  const affiliateCode = url.searchParams.get('affiliate_code');

  if (affiliateCode) {
    const response = NextResponse.next();

    response.cookies.set('affiliate_code', affiliateCode, {
      maxAge: 60 * 60 * 24 * 30, // 30 дней
    });

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/:path*',
};
