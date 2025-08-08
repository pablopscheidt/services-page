import Image from 'next/image'
import LogoMax from '@public/logo-max.png'
import { NavigationMenu } from '../ui/navigation-menu'
import { PlusIcon } from '@phosphor-icons/react/dist/ssr'

export function Sidebar() {
  return (
    <aside className="sticky top-0 left-0 bg-white flex flex-col items-center w-fit h-screen border-r border-r-gray-300">
      <Image
        src={LogoMax}
        width={30}
        height={30}
        alt="Logo MaxBot"
        title="MaxBot"
        className="mx-4 mt-4 mb-10"
      />

      <div className="size-full flex flex-col items-center">
        <NavigationMenu />
      </div>

      <button className="bg-orange-maxbot hover:bg-orange-maxbot/70 text-white p-1 rounded-sm m-4 cursor-pointer">
        <PlusIcon size={20} weight="bold" />
      </button>
    </aside>
  )
}
