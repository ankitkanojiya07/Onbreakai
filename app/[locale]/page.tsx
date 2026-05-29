import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/hero-section'
import { ProblemSection } from '@/components/problem-section'
import { SolutionSection } from '@/components/solution-section'
import { FeaturesSection } from '@/components/features-section'
import { HowItWorksSection } from '@/components/how-it-works-section'
import { FaqSection } from '@/components/faq-section'
import { CtaActionsSection } from '@/components/cta-actions-section'
import { getDictionary, isLocale, locales } from '@/lib/i18n'
import { withBasePath } from '@/lib/paths'

type LocalePageProps = {
  params: Promise<{
    locale: string
  }>
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params

  if (!isLocale(locale)) {
    return {}
  }

  const dictionary = getDictionary(locale)

  return {
    title: dictionary.metadata.title,
    description: dictionary.metadata.description,
    alternates: {
      canonical: withBasePath(`/${locale}`),
      languages: {
        ja: withBasePath('/ja'),
        en: withBasePath('/en'),
      },
    },
  }
}

export default async function Home({ params }: LocalePageProps) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  const dictionary = getDictionary(locale)

  return (
    <main className="min-h-screen flex flex-col">
      <Header copy={dictionary.header} locale={locale} />
      <HeroSection copy={dictionary.hero} locale={locale} />
      <ProblemSection copy={dictionary.problem} />
      <SolutionSection copy={dictionary.solution} />
      <FeaturesSection id="features" copy={dictionary.features} />
      <HowItWorksSection copy={dictionary.howItWorks} />
      <FaqSection id="faq" copy={dictionary.faq} />
      <CtaActionsSection copy={dictionary.cta} />
      <Footer copy={dictionary.footer} locale={locale} />
    </main>
  )
}
