import { ReactNode, useEffect, useMemo, useState } from 'react'
import { SortButton, SortDirection } from '../../Controls/SortButton'
import { SearchInput } from '../../Controls/SearchInput'
import { Pagination } from '../Pagination'
import styles from './styles.module.css'
import hidden from '../../../utils/visuallyHidden.module.css'

export type DataTableColumn<T> = {
  key: string,
  header: ReactNode,
  /** what the cell shows */
  cell: (row: T) => ReactNode,
  /** makes the column sortable (client mode sorts by this value; server mode just reports the key) */
  sortValue?: (row: T) => string | number,
  /** for server mode: the column can be sorted even without a sortValue */
  sortable?: boolean,
  /** right-aligned, tabular numbers */
  numeric?: boolean,
  /** the direction a column starts in when first picked (default: desc for numbers, asc for text) */
  firstDirection?: SortDirection
}
export type DataTableSort = { key: string, direction: SortDirection }

/** Server mode: you fetch each page; the table only shows it and reports what the user asks for. */
export type DataTableServer = {
  total: number,
  page: number,
  onPageChange: (page: number) => void,
  pageSize: number,
  onPageSizeChange: (size: number) => void,
  sort: DataTableSort,
  onSortChange: (sort: DataTableSort) => void,
  /** the search text; onSearchChange is debounced by searchDelay */
  search?: string,
  onSearchChange?: (search: string) => void,
  loading?: boolean
}

export type DataTableProps<T> = {
  rows: T[],
  columns: DataTableColumn<T>[],
  rowKey: (row: T) => string,
  /** names the table (caption) and its scroll region */
  label: string,
  /** client mode: the text each row is searched by; shows a search box */
  searchText?: (row: T) => string,
  searchPlaceholder?: string,
  /** extra controls next to the search box, e.g. filter selects */
  toolbar?: ReactNode,
  initialSort?: DataTableSort,
  pageSizes?: number[],
  initialPageSize?: number,
  emptyText?: ReactNode,
  /** text under the table next to the pager, e.g. a total */
  footerNote?: ReactNode,
  server?: DataTableServer,
  /** debounce for server-mode search, in ms (default 250) */
  searchDelay?: number,
  className?: string
}

const DEFAULT_PAGE_SIZES = [10, 25, 50, 100]

/**
 * A table with sortable headers (click to sort, click again to flip), an optional search box and
 * toolbar, and pages. Client mode does the searching, sorting and paging itself; pass `server` to
 * do them on your server instead.
 */
export function DataTable<T>(props: DataTableProps<T>) {
  const { rows, columns, rowKey, label, searchText, searchPlaceholder, toolbar, initialSort, pageSizes = DEFAULT_PAGE_SIZES,
    initialPageSize = 25, emptyText = 'Nothing to show.', footerNote, server, searchDelay = 250, className = '' } = props

  // Client-mode state (server mode reads everything from `server`)
  const [sortState, setSortState] = useState<DataTableSort | null>(initialSort ?? null)
  const [pageState, setPageState] = useState(1)
  const [pageSizeState, setPageSizeState] = useState(initialPageSize)
  const [searchInput, setSearchInput] = useState(server?.search ?? '')

  const hasSearch = !!searchText || !!server?.onSearchChange
  // Client search filters as you type (back to the first page); server search is debounced below
  const onSearchInput = (text: string) => {
    setSearchInput(text)
    if (!server) setPageState(1)
  }
  useEffect(() => {
    if (!server?.onSearchChange || searchInput === (server.search ?? '')) return
    const timer = setTimeout(() => server.onSearchChange!(searchInput), searchDelay)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput])

  const sort = server ? server.sort : sortState
  const pageSize = server ? server.pageSize : pageSizeState

  const clientRows = useMemo(() => {
    if (server) return rows
    const needle = searchInput.trim().toLowerCase()
    let result = needle && searchText ? rows.filter(row => searchText(row).toLowerCase().includes(needle)) : rows
    const column = sort && columns.find(c => c.key === sort.key)
    if (column?.sortValue) {
      const value = column.sortValue
      const dir = sort!.direction === 'asc' ? 1 : -1
      result = [...result].sort((a, b) => {
        const x = value(a), y = value(b)
        return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * dir
      })
    }
    return result
  }, [rows, searchInput, searchText, sort, columns, server])

  const total = server ? server.total : clientRows.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(server ? server.page : pageState, pageCount)
  const shown = server ? rows : clientRows.slice((page - 1) * pageSize, page * pageSize)
  const first = total ? (page - 1) * pageSize + 1 : 0
  const last = Math.min(page * pageSize, total)

  const setPage = (next: number) => (server ? server.onPageChange(next) : setPageState(next))
  const setPageSize = (size: number) => { if (server) server.onPageSizeChange(size); else { setPageSizeState(size); setPageState(1) } }
  const sortBy = (column: DataTableColumn<T>) => {
    const next: DataTableSort = sort?.key === column.key
      ? { key: column.key, direction: sort.direction === 'asc' ? 'desc' : 'asc' }
      : { key: column.key, direction: column.firstDirection ?? (column.numeric ? 'desc' : 'asc') }
    if (server) server.onSortChange(next)
    else { setSortState(next); setPageState(1) }
  }

  return <div className={`${styles.DataTable} ${className}`} aria-busy={server?.loading || undefined}>
    {(hasSearch || toolbar) && <div className={styles.Toolbar}>
      {hasSearch && <SearchInput className={styles.Search} value={searchInput} onChange={onSearchInput}
                                 label={`Search ${label}`} placeholder={searchPlaceholder ?? 'Search'} />}
      {toolbar}
    </div>}

    <div className={styles.Scroll} role="region" aria-label={`${label} table`} tabIndex={0}>
      <table>
        <caption className={hidden.VisuallyHidden}>{label}</caption>
        <thead>
          <tr>
            {columns.map(column => {
              const sortable = !!column.sortValue || !!column.sortable
              const active = sortable && sort?.key === column.key
              return <th key={column.key} scope="col" className={column.numeric ? styles.Numeric : ''}
                         aria-sort={sortable ? (active ? (sort!.direction === 'asc' ? 'ascending' : 'descending') : 'none') : undefined}>
                {sortable
                  ? <SortButton active={active} direction={sort?.direction} onClick={() => sortBy(column)}>{column.header}</SortButton>
                  : <span className={styles.HeaderLabel}>{column.header}</span>}
              </th>
            })}
          </tr>
        </thead>
        <tbody>
          {shown.map(row => <tr key={rowKey(row)}>
            {columns.map(column => <td key={column.key} className={column.numeric ? styles.Numeric : ''}>{column.cell(row)}</td>)}
          </tr>)}
          {shown.length === 0 && <tr><td colSpan={columns.length} className={styles.Empty}>{emptyText}</td></tr>}
        </tbody>
      </table>
    </div>

    {total > 0 && <div className={styles.Footer}>
      <Pagination page={page} pageCount={pageCount} onPageChange={setPage} label={`${label} pages`}
                  pageSize={pageSize} pageSizes={pageSizes} onPageSizeChange={setPageSize}
                  summary={<>{first}–{last} of {total}{footerNote ? <span className={styles.FooterNote}> · {footerNote}</span> : null}</>} />
    </div>}
  </div>
}
