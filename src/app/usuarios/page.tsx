'use client'

import { useLayout } from '@/context/layout-context'
import { useEffect } from 'react'

export default function UsuariosPage() {
  const { setPageTitle } = useLayout()

  useEffect(() => {
    setPageTitle('Usuários')
  }, [setPageTitle])

  return <div>Usuários</div>
}
