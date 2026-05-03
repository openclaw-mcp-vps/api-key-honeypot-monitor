import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Key Honeypot Monitor — Detect Compromised Keys Instantly',
  description: 'Deploy honeypot API keys, get real-time alerts when they are used, and track breach sources with geographic and timing data.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="046f0e62-cae6-4150-b7bb-50673a3e64d6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
