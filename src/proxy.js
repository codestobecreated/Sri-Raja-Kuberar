import { NextResponse } from 'next/server';
import { hostOf, sitesOf } from '@/lib/sites';

/** hospital.<domain>/ shows the hospital page; every other page belongs to the temple's own address, and the other way round. */
export function proxy(request) {
  const { pathname, search } = request.nextUrl, { main, hospital } = sitesOf(hostOf(request.headers)), isHospital = pathname === '/hospital';
  const scheme = request.headers.get('x-forwarded-proto')?.split(',')[0] || request.nextUrl.protocol.replace(':', '');
  const goTo = url => NextResponse.redirect(`${scheme}:${url}`);
  if (main) {
    if (pathname === '/') return NextResponse.rewrite(new URL(`/hospital${search}`, request.url));
    // development: Next.js shortens an address on its own host (localhost) to a path, which would lead back here
    if (!isHospital && request.nextUrl.host === main.slice(2)) return NextResponse.next();
    return goTo(isHospital ? `//hospital.${main.slice(2)}/${search}` : main + pathname + search);
  }
  return hospital && isHospital ? goTo(`${hospital}/${search}`) : NextResponse.next();
}

// Pages only: not the API, Next.js' own files, or files in public/ (they have a dot in the name)
export const config = { matcher: ['/((?!api/|_next/|.*\\.).*)'] };
