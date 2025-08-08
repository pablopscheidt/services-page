'use client'

import { useLayout } from '@/context/layout-context'
import { useEffect } from 'react'

export default function Home() {
  const { setPageTitle } = useLayout()

  useEffect(() => {
    setPageTitle('Inicio')
  }, [setPageTitle])

  return <div>Pagina inicial</div>
}
