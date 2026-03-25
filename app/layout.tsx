import './globals.css'

export const metadata = {
  title: 'Wolk Ecommerce Starter',
  description: 'Production-ready Next.js ecommerce starter from Wolk Inc.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
