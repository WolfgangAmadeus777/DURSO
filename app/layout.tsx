import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Durso Empreendimentos & Serviços Digitais LTDA',
  description:
    'Agência digital brasileira especializada em marketing digital, desenvolvimento web, consultoria e soluções tecnológicas para impulsionar o seu negócio.',
  generator: 'v0.app',
  keywords: [
    'marketing digital',
    'desenvolvimento web',
    'consultoria digital',
    'agência digital',
    'SEO',
    'redes sociais',
  ],
  authors: [{ name: 'Durso Empreendimentos & Serviços Digitais LTDA' }],
  openGraph: {
    title: 'Durso Empreendimentos & Serviços Digitais LTDA',
    description:
      'Soluções digitais completas para transformar e acelerar o crescimento da sua empresa.',
    locale: 'pt_BR',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0F172A',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${geistMono.variable} bg-background scroll-smooth`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
