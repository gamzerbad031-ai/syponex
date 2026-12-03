'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { messages, type LocaleCode, type MessageKey } from '@/messages'

interface LocaleContextValue {
  locale: LocaleCode
  setLocale: (locale: LocaleCode) => void
  t: (key: MessageKey) => string
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>('en')

  const setLocale = useCallback((next: LocaleCode) => {
    setLocaleState(next)
    document.documentElement.lang = next === 'en' ? 'en-NG' : next
  }, [])

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t: (key) => messages[locale][key] }),
    [locale, setLocale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used within LocaleProvider')
  return context
}

export function T({ k }: { k: MessageKey }) {
  return <>{useLocale().t(k)}</>
}
