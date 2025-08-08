import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import './globals.css'
import { Sidebar } from '@/components/layout/sidebar'
import { Header } from '@/components/layout/header'
import { LayoutProvider } from '@/context/layout-context'

const roboto = Roboto({
  weight: ['100', '300', '400', '500', '700', '900'],
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'MaxBot Test',
  description: 'Test for a Front End Role in MaxBot.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-br">
      <body className={`flex ${roboto.className}`}>
        <LayoutProvider>
          <Sidebar />

          <div className="flex flex-col size-full">
            <Header />
            {children}
          </div>
        </LayoutProvider>
      </body>
    </html>
  )
}
