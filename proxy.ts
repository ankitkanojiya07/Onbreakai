import { NextRequest, NextResponse } from 'next/server'
import { getPreferredLocale, isLocale } from '@/lib/i18n'
import { BASE_PATH } from '@/lib/paths'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const pathnameWithoutBasePath = pathname.startsWith(`${BASE_PATH}/`)
    ? pathname.slice(BASE_PATH.length)
    : pathname === BASE_PATH
      ? '/'
      : pathname
  const firstSegment = pathnameWithoutBasePath.split('/')[1]

  if (isLocale(firstSegment)) {
    return NextResponse.next()
  }

  const locale = getPreferredLocale(request.headers.get('accept-language'))
  const url = request.nextUrl.clone()
  url.pathname = `${BASE_PATH}/${locale}${pathnameWithoutBasePath === '/' ? '/' : pathnameWithoutBasePath}`

  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
}
