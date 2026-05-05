import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PayRetry — Automatically retry failed payments with smart timing',
  description: 'Monitors Stripe webhooks and retries failed payments using ML to optimize retry timing and messaging. Recover lost revenue automatically.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2dffe585-3791-4769-9a12-f1bf1c1033ba"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
