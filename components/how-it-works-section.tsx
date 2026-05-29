'use client'

import { ArrowRight, ClipboardCheck, Link2, Send } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n'

interface HowItWorksSectionProps {
  copy: Dictionary['howItWorks']
}

export function HowItWorksSection({ copy }: HowItWorksSectionProps) {
  const icons = [
    Link2,
    ClipboardCheck,
    Send,
  ]

  return (
    <section className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-6 lg:grid-cols-[0.78fr_1fr] lg:items-end">
          <div>
            <span className="mb-4 inline-block text-sm font-semibold text-primary">{copy.label}</span>
            <h2 className="text-3xl font-bold text-pretty sm:text-4xl">
              {copy.title}
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {copy.steps.map(([title, description], index) => {
            const Icon = icons[index]
            return (
            <div key={title} className="relative rounded-xl border border-border bg-background p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="size-5" />
                </div>
                <span className="text-4xl font-bold text-primary/15">{index + 1}</span>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{description}</p>
              {index < copy.steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-border bg-background p-2 lg:block">
                  <ArrowRight className="size-4 text-primary" />
                </div>
              )}
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
