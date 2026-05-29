'use client'

import { Boxes, Palette, Sparkles, Zap } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n'
import { withBasePath } from '@/lib/paths'
import Image from 'next/image'

interface FeaturesSectionProps {
  id?: string
  copy: Dictionary['features']
}

export function FeaturesSection({ id, copy }: FeaturesSectionProps) {
  const features = copy.items.map((item, index) => ({
    ...item,
    ...[
    {
      icon: Zap,
      accent: 'bg-[#f5a623]/15 text-[#9a5f00]',
      image: withBasePath('/feature-designer-quality.png'),
    },
    {
      icon: Palette,
      accent: 'bg-[#3fc1c9]/15 text-[#087980]',
      image: withBasePath('/feature-prompt-once-canvas.png'),
    },
    {
      icon: Boxes,
      accent: 'bg-primary/10 text-primary',
      image: withBasePath('/feature-multi-brand-management.png'),
    },
    {
      icon: Sparkles,
      accent: 'bg-rose-100 text-rose-700',
      image: withBasePath('/feature-brand-asset-copy-management.png'),
    },
  ][index],
  }))

  return (
    <section id={id} className="scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-6 lg:grid-cols-[0.75fr_1fr] lg:items-end">
          <div>
            <span className="mb-4 inline-block text-sm font-semibold text-primary">{copy.label}</span>
            <h2 className="text-3xl font-bold text-pretty sm:text-4xl">
              {copy.title}
            </h2>
          </div>
          <p className="text-xl text-muted-foreground">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 ${feature.image ? 'p-0' : 'p-7'}`}
              >
                {feature.image && (
                  <div className="border-b border-border bg-secondary/40 p-2">
                    <Image
                      src={feature.image}
                      alt={feature.imageAlt}
                      width={1672}
                      height={941}
                      className="aspect-[16/9] w-full rounded-lg object-cover"
                    />
                  </div>
                )}
                <div className={feature.image ? 'p-7' : ''}>
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className={`rounded-lg p-3 ${feature.accent}`}>
                      <Icon className="size-5" />
                    </div>
                    <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                      {feature.tag}
                    </span>
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
