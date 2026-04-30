import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Chirag Singh — Full Stack Developer',
  description:
    'Full Stack Web Developer & Cloud Architect. Building production-grade MERN applications on AWS and Oracle Cloud. 700+ problems solved, 10+ OCI certifications.',
  keywords: [
    'Chirag Singh',
    'Full Stack Developer',
    'React',
    'Node.js',
    'AWS',
    'Cloud Architect',
    'MERN',
    'Portfolio',
  ],
  authors: [{ name: 'Chirag Singh' }],
  openGraph: {
    title: 'Chirag Singh — Full Stack Developer',
    description: 'Building production-grade MERN applications on AWS and Oracle Cloud.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
