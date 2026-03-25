export const metadata = {
  title: 'wolk-ecommerce-starter',
  description: 'Production-ready Next.js ecommerce starter from Wolk Inc.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui', margin: 0, background: '#f6f7fb' }}>{children}</body>
    </html>
  )
}
