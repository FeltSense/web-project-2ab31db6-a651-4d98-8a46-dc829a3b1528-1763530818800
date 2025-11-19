import './globals.css'

export const metadata = {
  title: 'Atelier Luxe',
  description: 'Professional fashion services'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  )
}
