import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CanvasCode – Visual Developer Studio',
  description:
    'A dual-layer visual developer tool for designing UIs and orchestrating backend logic in one unified workspace.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Google Fonts — must be <link> tags, not @import after @tailwind */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        {/* Material Symbols Outlined icon font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface font-body-sm h-screen overflow-hidden antialiased">
        {children}
      </body>
    </html>
  )
}
