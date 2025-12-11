import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Master Farmer - Fishing Scene',
  description: 'Scene 2: Master Farmer decides to fish',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
