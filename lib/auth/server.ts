import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { authConfig, authCookieOptions } from './config'

export async function authClient({ readOnly = false } = {}) {
  const store = await cookies()
  const config = authConfig()
  if (!config) return null

  return createServerClient(config.url, config.key, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => store.getAll(),
      setAll(updates) {
        // The proxy refreshes cookies before a dashboard Server Component renders.
        if (readOnly) return
        for (const { name, value, options } of updates) store.set(name, value, options)
      },
    },
  })
}
