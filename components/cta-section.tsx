'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function CtaSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-pretty">
          あなたのブランド、動き出させませんか。
        </h2>
        
        <p className="text-xl mb-8 opacity-90 leading-relaxed">
          今から始めれば、このセッションで最初のデザインが完成します。無料トライアル、クレジットカード不要。
        </p>
        
        <Button 
          size="lg" 
          className="rounded-full px-8 bg-background text-primary hover:bg-secondary"
        >
          無料で今すぐ始める
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </section>
  )
}
