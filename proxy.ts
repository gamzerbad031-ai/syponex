import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { authConfig, authCookieOptions } from '@/lib/auth/config'

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request })
  const config = authConfig()
  if (!config) return NextResponse.redirect(new URL('/login', request.url))

  const client = createServerClient(config.url, config.key, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(updates, headers) {
        for (const { name, value } of updates) request.cookies.set(name, value)
        response = NextResponse.next({ request })
        for (const { name, value, options } of updates) response.cookies.set(name, value, options)
        for (const [name, value] of Object.entries(headers ?? {})) response.headers.set(name, value)
      },
    },
  })
  const { data } = await client.auth.getClaims()
  if (data?.claims.sub) {
    response.headers.set('Cache-Control', 'private, no-store')
    return response
  }

  const redirect = NextResponse.redirect(new URL('/login', request.url))
  for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie)
  redirect.headers.set('Cache-Control', 'private, no-store')
  return redirect
}

export const config = { matcher: ['/dashboard/:path*', '/admin/:path*'] }
