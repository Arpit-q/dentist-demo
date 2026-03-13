import type { Metadata, Viewport } from 'next'
import { Poppins, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'BrightSmile Dental Clinic | Premium Dental Care',
  description: 'Experience premium dental care at BrightSmile Dental Clinic. Modern treatments, experienced dentists, and comfortable patient care in a hygienic environment.',
  keywords: 'dental clinic, dentist, teeth cleaning, root canal, dental implants, teeth whitening, smile makeover',
}

export const viewport: Viewport = {
  themeColor: '#1E3A5F',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
