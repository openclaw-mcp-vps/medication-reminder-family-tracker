import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MedTrack Family — Family Medication Tracking with Caregiver Alerts',
  description: 'Track medication schedules for family members with photo confirmation and instant caregiver alerts when doses are missed.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3f020ca2-ef34-4faa-8c5c-c9282a57d051"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
