'use client'

import { CheckCircle2 } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n'
import { withBasePath } from '@/lib/paths'
import Image from 'next/image'

interface SolutionSectionProps {
  copy: Dictionary['solution']
}

export function SolutionSection({ copy }: SolutionSectionProps) {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="mb-4 inline-block text-sm font-semibold text-primary">{copy.label}</span>
            <h2 className="mb-6 text-3xl font-bold text-pretty sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mb-5 text-lg leading-relaxed text-muted-foreground">
              {copy.paragraphs[0]}
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {copy.paragraphs[1]}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/75 p-2 shadow-2xl shadow-primary/15 backdrop-blur">
            <Image
              src={withBasePath('/solution-brand-learning-agent.png')}
              alt={copy.imageAlt}
              width={1672}
              height={941}
              className="aspect-[16/9] w-full rounded-xl object-cover"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {copy.highlights.map(([title, description]) => (
            <div key={title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <CheckCircle2 className="size-5 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
