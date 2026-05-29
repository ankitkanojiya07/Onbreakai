'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n'

interface FaqSectionProps {
  id?: string
  copy: Dictionary['faq']
}

export function FaqSection({ id, copy }: FaqSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)

  return (
    <section id={id} className="scroll-mt-16 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <span className="inline-block text-sm font-semibold text-primary mb-4">{copy.label}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-pretty">
            {copy.title}
          </h2>
        </div>
        
        <div className="space-y-4">
          {copy.items.map(([question, answer], index) => (
            <div 
              key={question}
              className="border border-border rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 hover:bg-secondary transition-colors text-left"
              >
                <h3 className="font-semibold text-lg text-foreground pr-6">
                  {question}
                </h3>
                <ChevronDown 
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    expandedIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {expandedIndex === index && (
                <div className="px-6 pb-6 pt-0 text-muted-foreground leading-relaxed border-t border-border">
                  {answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
