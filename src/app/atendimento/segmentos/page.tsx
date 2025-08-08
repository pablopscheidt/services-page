'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Filter } from '@/components/ui/filter'
import { ListItemsTable } from '@/components/ui/list-items-table'

import { Separator } from '@/components/ui/separator'
import { MagnifyingGlassIcon, PlusIcon, XIcon } from '@phosphor-icons/react'
import { useState } from 'react'

export interface FiltersProps {
  tipo: 'contato' | 'protocolo' | 'todos'
  titulo?: string | null
}

export default function SegmentosPage() {
  const [filters, setFilters] = useState<FiltersProps>({ tipo: 'todos' })

  return (
    <div className="flex flex-col px-8 py-6 gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl text-darkblue-maxbot font-medium">
          Segmentação
        </h2>

        <div className="flex items-center gap-4">
          <Filter setFilters={setFilters} />

          <Button className="rounded" title="Novo">
            <PlusIcon size={20} weight="bold" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-4 h-9">
        <div className="flex gap-2">
          <Badge className="bg-blue-maxbot/10 text-blue-maxbot border border-blue-maxbot/25 px-3 py-1 text-sm rounded-xl gap-2">
            {filters.tipo !== 'todos' ? (
              <>
                Tipo: {filters.tipo}
                <div
                  onClick={() => setFilters({ tipo: 'todos' })}
                  className="cursor-pointer z-10"
                >
                  <XIcon size={12} weight="bold" />
                </div>
              </>
            ) : (
              <span>Todos os tipos</span>
            )}
          </Badge>
          <Badge className="bg-blue-maxbot/10 text-blue-maxbot border border-blue-maxbot/25 px-3 py-1 text-sm rounded-xl gap-2">
            {filters.titulo ? (
              <>
                Título: {filters.titulo}
                <div
                  onClick={() =>
                    setFilters({ titulo: null, tipo: filters.tipo })
                  }
                  className="cursor-pointer z-10"
                >
                  <XIcon size={12} weight="bold" />
                </div>
              </>
            ) : (
              <span>Todos os títulos</span>
            )}
          </Badge>
        </div>
        <Separator orientation="vertical" />
        <Button className="rounded px-4">
          <MagnifyingGlassIcon size={16} weight="bold" />
          Buscar
        </Button>
      </div>

      <ListItemsTable filters={filters} setFilters={setFilters} />
    </div>
  )
}
