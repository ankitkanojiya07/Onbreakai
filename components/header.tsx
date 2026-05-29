'use client'

import { Button } from '@/components/ui/button'
import type { Dictionary, Locale } from '@/lib/i18n'
import { withBasePath } from '@/lib/paths'
import Link from 'next/link'

interface HeaderProps {
  copy: Dictionary['header']
  locale: Locale
}

export function Header({ copy, locale }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-2 text-xl font-bold">
          <img
            src={withBasePath('/onbreak-logo-mark.svg')}
            alt=""
            aria-hidden="true"
            className="size-8 object-contain"
          />
          <span className="text-foreground">onbreak</span>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-border bg-secondary/50 p-1 md:flex">
          <Link href={`/${locale}/#features`} className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-background hover:text-foreground">{copy.features}</Link>
          <Link href={`/${locale}/#faq`} className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-background hover:text-foreground">{copy.faq}</Link>
        </nav>

        <Button asChild className="rounded-full">
          <Link href={`/${locale}/contact`}>
            {copy.contact}
          </Link>
        </Button>
      </div>
    </header>
  )
}
