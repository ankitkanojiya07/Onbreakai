import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CtaActionsSection } from '@/components/cta-actions-section'
import { getDictionary, isLocale, locales } from '@/lib/i18n'
import { withBasePath } from '@/lib/paths'

type ContactPageProps = {
  params: Promise<{
    locale: string
  }>
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params

  if (!isLocale(locale)) {
    return {}
  }

  const dictionary = getDictionary(locale)

  return {
    title: dictionary.contactPage.title,
    description: dictionary.contactPage.description,
    alternates: {
      canonical: withBasePath(`/${locale}/contact`),
      languages: {
        ja: withBasePath('/ja/contact'),
        en: withBasePath('/en/contact'),
      },
    },
  }
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  const dictionary = getDictionary(locale)

  return (
    <main className="min-h-screen flex flex-col">
      <Header copy={dictionary.header} locale={locale} />
      <CtaActionsSection
        copy={dictionary.cta}
        pageCopy={dictionary.contactPage}
        variant="page"
      />
      <Footer copy={dictionary.footer} locale={locale} />
    </main>
  )
}
