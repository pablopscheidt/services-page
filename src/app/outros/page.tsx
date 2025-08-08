'use client'

import { useLayout } from '@/context/layout-context'
import { useEffect } from 'react'

export default function OutrosPage() {
  const { setPageTitle } = useLayout()

  useEffect(() => {
    setPageTitle('Outros')
  }, [setPageTitle])

  return <div>Outros</div>
}
