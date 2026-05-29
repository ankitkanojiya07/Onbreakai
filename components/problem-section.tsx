'use client'

import { AlertTriangle, Coins, MessageSquareText, Palette } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n'

interface ProblemSectionProps {
  copy: Dictionary['problem']
}

export function ProblemSection({ copy }: ProblemSectionProps) {
  const icons = [
    MessageSquareText,
    Palette,
    AlertTriangle,
    Coins,
  ]

  return (
    <section className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-6 lg:grid-cols-[0.72fr_1fr] lg:items-end">
          <div>
            <span className="mb-4 inline-block text-sm font-semibold text-primary">{copy.label}</span>
            <h2 className="text-3xl font-bold text-pretty sm:text-4xl">
              {copy.title}
            </h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {copy.items.map((title, index) => {
            const Icon = icons[index]
            return (
            <div key={title} className="rounded-xl border border-border bg-background p-6 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="size-5 text-primary" />
                </div>
                <span className="text-sm font-bold text-muted-foreground">{index + 1}</span>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">{title}</h3>
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
