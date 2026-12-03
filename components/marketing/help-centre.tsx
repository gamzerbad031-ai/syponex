'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { inputClass } from '@/components/forms/field'
import { cn } from '@/lib/utils'

const articles = [
  { topic: 'Wallet', q: 'How do I fund my wallet?', a: 'Go to Wallet, choose Fund wallet and pay by bank transfer to your dedicated account number or by card. Funds usually reflect within a minute.' },
  { topic: 'Wallet', q: 'Can I withdraw money from my wallet?', a: 'Verified accounts can withdraw to a Nigerian bank account in their own name from the Wallet page.' },
  { topic: 'Transactions', q: 'My data was not delivered. What should I do?', a: 'Most failed purchases are reversed automatically within minutes. If the status still shows pending after 15 minutes, open the transaction and tap Report an issue.' },
  { topic: 'Transactions', q: 'How do I get a receipt?', a: 'Open any transaction from your history and select Download receipt to save or share it as a PDF.' },
  { topic: 'Electricity', q: 'Where do I find my token?', a: 'Your prepaid token is shown on the success screen, sent by SMS and saved in your transaction history.' },
  { topic: 'Security', q: 'I forgot my transaction PIN.', a: 'Go to Settings, then Security, and choose Reset PIN. You will verify with a code sent to your phone.' },
  { topic: 'Security', q: 'How do I turn on two-factor sign-in?', a: 'In Settings, open Security and enable two-factor sign-in using an authenticator app or SMS.' },
  { topic: 'Account', q: 'How do I upgrade to a reseller account?', a: 'Visit the Resellers page or contact support. Your discount level is set automatically from your monthly volume.' },
]

const topics = ['All', ...new Set(articles.map((a) => a.topic))]

export function HelpCentre() {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('All')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter(
      (a) => (topic === 'All' || a.topic === topic) && (!q || a.q.toLowerCase().includes(q) || a.a.toLowerCase().includes(q)),
    )
  }, [query, topic])

  return (
    <div className="flex flex-col gap-6">
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <label htmlFor="help-search" className="sr-only">
          Search help articles
        </label>
        <input
          id="help-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for answers, e.g. refund, token, PIN"
          className={cn(inputClass, 'h-12 pl-10')}
        />
      </div>
      <div role="group" aria-label="Topics" className="flex flex-wrap gap-2">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={topic === t}
            onClick={() => setTopic(t)}
            className={cn(
              'h-9 rounded-full border px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/30',
              topic === t ? 'border-primary bg-accent text-accent-foreground' : 'bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {t}
          </button>
        ))}
      </div>
      {results.length ? (
        <Accordion className="rounded-xl border bg-card px-5">
          {results.map((a) => (
            <AccordionItem key={a.q} value={a.q}>
              <AccordionTrigger className="text-left text-[15px]">{a.q}</AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">{a.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <p className="rounded-xl border bg-card p-8 text-center text-sm text-muted-foreground">
          No articles match “{query}”. Try a different word or contact support.
        </p>
      )}
    </div>
  )
}
