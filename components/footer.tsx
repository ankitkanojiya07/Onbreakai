'use client'

import type { Dictionary, Locale } from '@/lib/i18n'
import { Linkedin } from 'lucide-react'
import Link from 'next/link'

interface FooterProps {
  copy: Dictionary['footer']
  locale: Locale
}

export function Footer({ copy, locale }: FooterProps) {
  const linkedInUrl = 'https://www.linkedin.com/company/onbreak-ai/'
  const xUrl = 'https://x.com/onbreakai'

  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="font-semibold text-foreground mb-4">{copy.product}</h3>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li><Link href={`/${locale}/#features`} className="hover:text-foreground transition-colors">{copy.features}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">{copy.company}</h3>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li><Link href={`/${locale}/contact`} className="hover:text-foreground transition-colors">{copy.contact}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">{copy.social}</h3>
            <ul className="flex items-center gap-3 text-muted-foreground">
              <li>
                <a
                  href={xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="inline-flex size-9 items-center justify-center rounded-lg text-sm font-semibold transition-colors hover:bg-background hover:text-foreground"
                >
                  X
                </a>
              </li>
              <li>
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-background hover:text-[#0A66C2]"
                >
                  <Linkedin className="size-5" strokeWidth={1.75} />
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 pt-8 text-sm text-muted-foreground">
          <p>{copy.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
