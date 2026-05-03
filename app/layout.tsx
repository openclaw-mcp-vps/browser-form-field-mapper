import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FormFiller AI — Auto-fill any form from your data profiles',
  description: 'Store reusable data profiles and let AI intelligently map your info to any web form. Perfect for job seekers and anyone dealing with repetitive forms.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1cd3c3e6-0ba1-46b0-9f3f-0be722cb6d5b"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
