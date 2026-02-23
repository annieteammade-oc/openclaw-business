import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'OpenClaw for Business | AI Employees voor Bedrijven',
  description: 'Krijg je eigen AI Employee die 24/7 werkt aan je bedrijfsgroei. Marketing, SEO, content en meer - volledig geautomatiseerd door Team Made.',
  keywords: 'AI employee, bedrijfs automatisering, marketing AI, OpenClaw, Team Made',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <body className={inter.className}>{children}</body>
    </html>
  )
}