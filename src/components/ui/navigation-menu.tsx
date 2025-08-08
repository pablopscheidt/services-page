'use client'

import { cn } from '@/lib/utils'
import {
  ChartBarIcon,
  ChatTextIcon,
  GearIcon,
  GraduationCapIcon,
  HeadphonesIcon,
  HouseIcon,
  LightningIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import Link, { LinkProps } from 'next/link'
import { usePathname } from 'next/navigation'
import { ElementType } from 'react'

export interface ItemProps {
  id: string
  title: string
  icon: ElementType
  link: LinkProps
}

export function NavigationMenu() {
  const pathname = usePathname()

  const navigationItemsMenu: ItemProps[] = [
    {
      id: 'home',
      title: 'Inicio',
      icon: HouseIcon,
      link: { href: '/' },
    },
    {
      id: 'services',
      title: 'Atendimento',
      icon: ChatTextIcon,
      link: { href: '/atendimento' },
    },
    {
      id: 'users',
      title: 'Usuários',
      icon: UsersIcon,
      link: { href: '/usuarios' },
    },
    {
      id: 'other-1',
      title: 'Outros',
      icon: ChartBarIcon,
      link: { href: '/outros' },
    },
    {
      id: 'other-2',
      title: 'Outros',
      icon: LightningIcon,
      link: { href: '/outros' },
    },
    {
      id: 'other-3',
      title: 'Outros',
      icon: GraduationCapIcon,
      link: { href: '/outros' },
    },
    {
      id: 'other-4',
      title: 'Outros',
      icon: GearIcon,
      link: { href: '/outros' },
    },
    {
      id: 'other-5',
      title: 'Outros',
      icon: HeadphonesIcon,
      link: { href: '/outros' },
    },
  ]

  return (
    <>
      {navigationItemsMenu.map((item) => {
        const isActive =
          pathname === item.link.href ||
          pathname.startsWith(item.link.href + '/')
        const Icon = item.icon

        return (
          <Link
            key={item.id}
            title={item.title}
            className={cn(
              'text-darkblue-maxbot hover:text-blue-maxbot px-4 py-3',
              isActive &&
                'text-blue-maxbot border-4 border-white border-l-blue-maxbot',
            )}
            {...item.link}
          >
            <Icon size={24} weight={isActive ? 'fill' : 'regular'} />
          </Link>
        )
      })}
    </>
  )
}
