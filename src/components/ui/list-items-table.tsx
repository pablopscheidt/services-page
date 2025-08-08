'use client'

import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from '@tanstack/react-table'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ArrowsDownUpIcon, DotsThreeIcon } from '@phosphor-icons/react'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './pagination'
import { cn } from '@/lib/utils'
import { FiltersProps } from '@/app/atendimento/segmentos/page'

export type AtendimentoProps = {
  id: string
  titulo: string
  tipo: 'contato' | 'protocolo'
}

const data: AtendimentoProps[] = [
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
  { id: '1', titulo: 'titulo teste', tipo: 'contato' },
  { id: '2', titulo: 'titulo aleatorio', tipo: 'protocolo' },
  { id: '3', titulo: 'revisão de contrato', tipo: 'contato' },
  { id: '4', titulo: 'protocolo de suporte', tipo: 'protocolo' },
  { id: '5', titulo: 'agendamento com cliente', tipo: 'contato' },
  { id: '6', titulo: 'protocolo de cancelamento', tipo: 'protocolo' },
  { id: '7', titulo: 'chamada de follow-up', tipo: 'contato' },
  { id: '8', titulo: 'protocolo de reembolso', tipo: 'protocolo' },
  { id: '9', titulo: 'verificação de dados', tipo: 'contato' },
  { id: '10', titulo: 'protocolo de troca', tipo: 'protocolo' },
  { id: '11', titulo: 'envio de contrato', tipo: 'contato' },
  { id: '12', titulo: 'protocolo de entrega', tipo: 'protocolo' },
  { id: '13', titulo: 'atendimento especial', tipo: 'contato' },
  { id: '14', titulo: 'protocolo de manutenção', tipo: 'protocolo' },
  { id: '15', titulo: 'retorno do cliente', tipo: 'contato' },
]

export const columns: ColumnDef<AtendimentoProps>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'titulo',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Título
          <ArrowsDownUpIcon />
        </Button>
      )
    },
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue('titulo')}</div>
    ),
  },
  {
    accessorKey: 'tipo',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Tipo
          <ArrowsDownUpIcon />
        </Button>
      )
    },
    cell: ({ row }) => <div className="capitalize">{row.getValue('tipo')}</div>,
  },
  {
    id: 'actions',
    enableHiding: false,
    header: 'Ações',
    cell: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Ações</span>
            <DotsThreeIcon weight="bold" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Ações</DropdownMenuLabel>
          <DropdownMenuItem>Realizar ação 1</DropdownMenuItem>
          <DropdownMenuItem>Realizar ação 1</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
]

export function ListItemsTable({
  filters,
  setFilters,
}: {
  filters: FiltersProps
  setFilters: Dispatch<SetStateAction<FiltersProps>>
}) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [rowSelection, setRowSelection] = useState({})
  const { tipo, titulo } = filters

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      rowSelection,
    },
  })

  useEffect(() => {
    console.log(titulo)
    table.getColumn('titulo')?.setFilterValue(titulo ?? null)

    console.log(tipo)

    table.getColumn('tipo')?.setFilterValue(tipo === 'todos' ? null : tipo)
  }, [titulo, tipo, table])

  return (
    <div className="w-full">
      <div className="flex items-center justify-between pb-6">
        <div className="flex items-center gap-4">
          <Select
            value={String(table.getState().pagination.pageSize)}
            onValueChange={(value: string) => {
              table.setPageSize(Number(value))
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={String(pageSize)}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span>{data.length} registros enconstrados</span>
        </div>
        <Input
          placeholder="Pesquisar"
          value={(table.getColumn('titulo')?.getFilterValue() as string) ?? ''}
          onChange={(event) => {
            table.getColumn('titulo')?.setFilterValue(event.target.value)
            setFilters({ titulo: event.target.value, tipo })
          }}
          className="max-w-sm rounded-2xl"
        />
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Nenhum resultado encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-end space-x-2 py-4">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={() => table.previousPage()}
                className={cn(
                  !table.getCanPreviousPage() &&
                    'opacity-50 pointer-events-none',
                )}
              />
            </PaginationItem>

            {(() => {
              const pageIndex = table.getState().pagination.pageIndex
              const pageCount = table.getPageCount()

              const pages: number[] = []

              const firstPage = 0
              const lastPage = pageCount - 1

              pages.push(firstPage)

              if (pageIndex === firstPage) {
                if (firstPage + 1 < lastPage) pages.push(firstPage + 1)
                if (firstPage + 2 < lastPage) pages.push(firstPage + 2)
                if (firstPage + 3 < lastPage) pages.push(-1)
              } else {
                if (pageIndex - 1 > firstPage + 1) {
                  pages.push(-1)
                }

                if (pageIndex - 1 > firstPage) {
                  pages.push(pageIndex - 1)
                }

                if (pageIndex !== firstPage && pageIndex !== lastPage) {
                  pages.push(pageIndex)
                }

                if (pageIndex + 1 < lastPage) {
                  pages.push(pageIndex + 1)
                }

                if (pageIndex + 2 < lastPage) {
                  pages.push(-2)
                }
              }

              if (lastPage !== firstPage) {
                pages.push(lastPage)
              }

              return pages.map((page, i) => {
                if (page === -1 || page === -2) {
                  return (
                    <PaginationItem key={`ellipsis-${i}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  )
                }

                return (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      isActive={page === pageIndex}
                      onClick={() => table.setPageIndex(page)}
                    >
                      {page + 1}
                    </PaginationLink>
                  </PaginationItem>
                )
              })
            })()}

            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={() => table.nextPage()}
                className={cn(
                  !table.getCanNextPage() && 'opacity-50 pointer-events-none',
                )}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}
