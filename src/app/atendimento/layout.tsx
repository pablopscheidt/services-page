'use client'

import { useLayout } from '@/context/layout-context'
import { useEffect } from 'react'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { setPageTitle } = useLayout()

  useEffect(() => {
    setPageTitle('Atendimento')
  }, [setPageTitle])

  return <>{children}</>
}
