'use client'

import { Button } from '@/components/ui/button'
import {
  ArrowRight,
  Sparkles,
  Wand2,
} from 'lucide-react'
import type { Dictionary, Locale } from '@/lib/i18n'
import { withBasePath } from '@/lib/paths'
import Image from 'next/image'
import Link from 'next/link'

interface HeroSectionProps {
  copy: Dictionary['hero']
  locale: Locale
}

export function HeroSection({ copy, locale }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,oklch(0.98_0.001_247.839)_0%,oklch(0.965_0.025_218)_52%,oklch(0.985_0.008_88)_100%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-24 bg-background/80" />
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/80 px-4 py-2 text-sm font-medium text-secondary-foreground shadow-sm backdrop-blur">
            <Sparkles className="size-4 text-primary" />
            {copy.badge}
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-pretty text-foreground sm:text-5xl lg:text-6xl">
            {copy.title}
          </h1>

          <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground text-balance sm:text-xl">
            {copy.description}
          </p>

          <div className="mb-10">
            <Button asChild size="lg" className="h-12 rounded-full px-7 text-base shadow-lg shadow-primary/20">
              <Link href={`/${locale}/contact`}>
                {copy.contact}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            {copy.stats.map(([title, description]) => (
              <div key={title} className="rounded-lg border border-border/70 bg-background/70 p-4 shadow-sm backdrop-blur">
                <p className="font-semibold text-foreground">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:mt-16">
          <div className="absolute -left-6 top-12 z-10 hidden rounded-lg border border-teal-100 bg-white/90 p-4 shadow-xl shadow-teal-950/10 backdrop-blur lg:block">
            <p className="mb-3 text-xs font-semibold text-muted-foreground">{copy.brandKit}</p>
            <div className="flex gap-2">
              <span className="size-6 rounded-full bg-[#ff4d45]" />
              <span className="size-6 rounded-full bg-[#05233f]" />
              <span className="size-6 rounded-full bg-[#ffd23f]" />
              <span className="size-6 rounded-full bg-[#10a7a7]" />
            </div>
            <div className="mt-4 space-y-2">
              <div className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground">
                Inter
              </div>
              <div className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-serif text-foreground">
                Playfair
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/75 p-2 shadow-2xl shadow-primary/15 backdrop-blur">
            <Image
              src={withBasePath('/hero-ai-banner-generation.png')}
              alt={copy.imageAlt}
              width={1586}
              height={992}
              priority
              className="h-auto w-full rounded-xl"
            />
          </div>

          <div
            className="absolute -bottom-5 right-5 hidden rounded-lg border border-amber-100 bg-white/90 p-4 shadow-xl shadow-amber-950/10 backdrop-blur sm:block"
          >
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Wand2 className="size-4 text-primary" />
              {copy.editImmediately}
            </div>
            <p className="text-xs text-muted-foreground">{copy.layerEditing}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
