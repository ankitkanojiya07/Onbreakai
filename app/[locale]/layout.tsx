import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { isLocale, type Locale } from '@/lib/i18n'
import { withBasePath } from '@/lib/paths'
import '../globals.css'

export const metadata: Metadata = {
  icons: {
    icon: [
      {
        url: withBasePath('/favicon.png'),
        type: 'image/png',
      },
      {
        url: withBasePath('/onbreak-logo-mark.svg'),
        type: 'image/svg+xml',
      },
    ],
    apple: withBasePath('/apple-icon.png'),
  },
}

type LocaleLayoutProps = {
  children: React.ReactNode
  params: Promise<{
    locale: string
  }>
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params
  const htmlLocale: Locale = isLocale(locale) ? locale : 'ja'

  return (
    <html lang={htmlLocale} className="bg-background">
      <body className="font-serif antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
