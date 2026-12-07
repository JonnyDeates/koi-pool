import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DataTable, DataTableColumn, DataTableSort, Pagination } from '../lib/main'

type Row = { id: string, name: string, amount: number }
const rows: Row[] = Array.from({ length: 30 }, (_, i) => ({ id: String(i), name: `Item ${String.fromCharCode(65 + (i % 26))}${i}`, amount: (i * 37) % 100 }))
const columns: DataTableColumn<Row>[] = [
  { key: 'name', header: 'Name', cell: r => r.name, sortValue: r => r.name },
  { key: 'amount', header: 'Amount', cell: r => `$${r.amount}`, sortValue: r => r.amount, numeric: true },
  { key: 'note', header: 'Note', cell: () => '—' }
]
const bodyRows = () => within(screen.getAllByRole('rowgroup')[1]).getAllByRole('row')

describe('Pagination', () => {
  it('moves between pages and changes the page size', async () => {
    const onPageChange = vi.fn(), onPageSizeChange = vi.fn()
    render(<Pagination page={2} pageCount={5} onPageChange={onPageChange} label="Items pages"
                       pageSize={25} pageSizes={[10, 25]} onPageSizeChange={onPageSizeChange} summary="26–50 of 120" />)
    expect(screen.getByRole('navigation', { name: 'Items pages' }).tagName).toBe('DIV')
    await userEvent.click(screen.getByRole('button', { name: 'Next page' }))
    await userEvent.click(screen.getByRole('button', { name: 'First page' }))
    expect(onPageChange.mock.calls).toEqual([[3], [1]])
    fireEvent.change(screen.getByLabelText('Rows'), { target: { value: '10' } })
    expect(onPageSizeChange).toHaveBeenCalledWith(10)
    expect(screen.getByText('26–50 of 120')).toBeInTheDocument()
  })
})

describe('DataTable (client mode)', () => {
  it('pages, sorts from the headers (again to flip) and searches', async () => {
    render(<DataTable rows={rows} columns={columns} rowKey={r => r.id} label="Items" initialPageSize={10}
                      searchText={r => r.name} initialSort={{ key: 'amount', direction: 'desc' }} />)
    expect(bodyRows()).toHaveLength(10)
    expect(screen.getByText('1–10 of 30')).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /Amount/ })).toHaveAttribute('aria-sort', 'descending')
    expect(bodyRows()[0]).toHaveTextContent('$99')

    await userEvent.click(screen.getByRole('button', { name: /^Amount/ }))
    expect(bodyRows()[0]).toHaveTextContent('$0')
    await userEvent.click(screen.getByRole('button', { name: /^Name/ }))
    expect(screen.getByRole('columnheader', { name: /Name/ })).toHaveAttribute('aria-sort', 'ascending')
    expect(screen.getByRole('columnheader', { name: 'Note' })).not.toHaveAttribute('aria-sort')

    await userEvent.click(screen.getByRole('button', { name: 'Next page' }))
    expect(screen.getByText('11–20 of 30')).toBeInTheDocument()
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'B1' } })
    expect(bodyRows().map(r => r.textContent)).toEqual([expect.stringContaining('Item B1')])
  })

  it('says when there is nothing to show', () => {
    render(<DataTable rows={[]} columns={columns} rowKey={r => r.id} label="Items" emptyText="No items yet." />)
    expect(screen.getByText('No items yet.')).toBeInTheDocument()
  })
})

describe('DataTable (server mode)', () => {
  it('reports sorting, paging and (debounced) searching, and shows the rows it is given', async () => {
    vi.useFakeTimers()
    const changes: string[] = []
    function Demo() {
      const [sort, setSort] = useState<DataTableSort>({ key: 'name', direction: 'asc' })
      const [page, setPage] = useState(1)
      const [search, setSearch] = useState('')
      return <DataTable rows={rows.slice(0, 5)} columns={columns} rowKey={r => r.id} label="Items"
                        server={{ total: 47, page, onPageChange: p => { changes.push(`page ${p}`); setPage(p) }, pageSize: 5,
                          onPageSizeChange: () => {}, sort, onSortChange: s => { changes.push(`sort ${s.key} ${s.direction}`); setSort(s) },
                          search, onSearchChange: s => { changes.push(`search ${s}`); setSearch(s) } }} />
    }
    render(<Demo />)
    expect(bodyRows()).toHaveLength(5)
    expect(screen.getByText('1–5 of 47')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /^Amount/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Last page' }))
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'tax' } })
    expect(changes).toEqual(['sort amount desc', 'page 10'])
    await act(async () => { vi.advanceTimersByTime(300) })
    expect(changes).toEqual(['sort amount desc', 'page 10', 'search tax'])
    vi.useRealTimers()
  })
})
