import type { Metadata } from 'next'
import './globals.css'
import '@/shared/styles/colors.css'
import '@/shared/styles/typography.css'
import '@/shared/styles/resume-font.css'

export const metadata: Metadata = {
  applicationName: 'Repo',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  title: {
    default: 'Repo',
    template: '%s | Repo',
  },
  description: '대덕소프트마이스터고 학생을 위한 이력서/포트폴리오 관리 플랫폼',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preload" href="/assets/fonts/resume/PretendardVariable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
