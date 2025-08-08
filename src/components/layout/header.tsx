'use client'

import { useLayout } from '@/context/layout-context'
import { BellIcon } from '@phosphor-icons/react'
import { NavUser } from '../ui/nav-user'

export function Header() {
  const { pageTitle } = useLayout()

  const user = {
    name: 'Pablo Pscheidt',
    position: 'Colaborador',
    avatar: 'https://github.com/pablopscheidt.png',
  }

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-3 w-full flex-1 bg-white border-b border-b-gray-300">
      <h1 className="font-medium text-2xl text-darkblue-maxbot">{pageTitle}</h1>

      <div className="flex items-center gap-8">
        <div className="relative cursor-pointer text-gray-500">
          <BellIcon size={24} />
          <span className="absolute size-3 bg-orange-maxbot top-0 right-0 rounded-full border-2 border-white"></span>
        </div>

        <NavUser user={user} />
      </div>
    </header>
  )
}
