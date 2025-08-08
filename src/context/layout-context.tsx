'use client'

import { createContext, useContext, useState } from 'react'

type LayoutContextType = {
  pageTitle: string
  setPageTitle: (title: string) => void
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined)

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const [pageTitle, setPageTitle] = useState('')

  return (
    <LayoutContext.Provider value={{ pageTitle, setPageTitle }}>
      {children}
    </LayoutContext.Provider>
  )
}

export function useLayout() {
  const context = useContext(LayoutContext)

  if (!context) {
    throw new Error('useLayout deve ser usado dentro do LayoutProvider')
  }

  return context
}
