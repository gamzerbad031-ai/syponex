'use client'

import { Check, Languages } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { buttonVariants } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { locales } from '@/messages'
import { cn } from '@/lib/utils'

export function LanguageSelector() {
  const { locale, setLocale } = useLocale()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'gap-1.5 px-2.5 text-muted-foreground')}
        aria-label="Change language"
      >
        <Languages className="size-[18px]" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase">{locale}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Language</DropdownMenuLabel>
          {locales.map((item) => (
            <DropdownMenuItem
              key={item.code}
              disabled={!item.ready}
              onClick={() => setLocale(item.code)}
              className="justify-between"
            >
              <span>{item.label}</span>
              {item.code === locale ? (
                <Check className="size-4" aria-hidden="true" />
              ) : (
                !item.ready && <span className="text-[11px] text-muted-foreground">Soon</span>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
