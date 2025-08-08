'use client'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FunnelIcon } from '@phosphor-icons/react'
import { Button } from './button'
import { Label } from './label'
import { Separator } from './separator'
import { Input } from './input'
import { Dispatch, SetStateAction, useState } from 'react'
import { FiltersProps } from '@/app/atendimento/segmentos/page'

export function Filter({
  setFilters,
}: {
  setFilters: Dispatch<SetStateAction<FiltersProps>>
}) {
  const [tipo, setTipo] = useState<'contato' | 'protocolo' | 'todos'>('todos')
  const [titulo, setTitulo] = useState<string | null>(null)

  const handleApplyFilters = () => {
    setFilters({ tipo, titulo })
  }

  return (
    <Dialog>
      <Button
        asChild
        variant="outline"
        className="rounded gap-2 cursor-pointer"
      >
        <DialogTrigger>
          <FunnelIcon size={20} />
          <span className="text-base">Filtros</span>
        </DialogTrigger>
      </Button>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-gray-800">Filtros</DialogTitle>
        </DialogHeader>
        <Separator />
        <div className="flex flex-col gap-1">
          <Label className="text-gray-700">Tipo:</Label>
          <Select
            defaultValue={tipo}
            onValueChange={(value: 'contato' | 'protocolo' | 'todos') =>
              setTipo(value)
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Filtre pelo tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="contato">Contato</SelectItem>
              <SelectItem value="protocolo">Protocolo</SelectItem>
              <SelectItem value="todos">Todos os tipos</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1">
          <Label className="text-gray-700">Título:</Label>
          <Input
            type="text"
            placeholder="Filtre pelo título"
            className="w-full"
            onChange={(event) => {
              setTitulo(event.target.value)
            }}
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              onClick={handleApplyFilters}
              className="bg-darkblue-maxbot hover:bg-darkblue-maxbot/80 cursor-pointer"
            >
              Aplicar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
