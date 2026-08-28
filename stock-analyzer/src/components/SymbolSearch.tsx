import { useMemo, useState } from 'react'
import { SYMBOL_PRESETS } from '../data/presets'

interface SymbolSearchProps {
  currentSymbol: string
  onSelect: (symbol: string, name: string) => void
}

export function SymbolSearch({ currentSymbol, onSelect }: SymbolSearchProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SYMBOL_PRESETS

    return SYMBOL_PRESETS.filter(
      (preset) =>
        preset.symbol.toLowerCase().includes(q) ||
        preset.name.toLowerCase().includes(q) ||
        preset.market.toLowerCase().includes(q),
    )
  }, [query])

  const currentName =
    SYMBOL_PRESETS.find((p) => p.symbol === currentSymbol)?.name ??
    currentSymbol.split(':')[1]

  return (
    <div className="relative w-full max-w-md">
      <label htmlFor="symbol-search" className="sr-only">
        搜尋股票代號
      </label>
      <div className="relative">
        <svg
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          id="symbol-search"
          type="search"
          value={open ? query : `${currentName} (${currentSymbol})`}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => {
            setQuery('')
            setOpen(true)
          }}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="搜尋股票代號或名稱…"
          className="w-full rounded-lg border border-slate-700/80 bg-slate-900/80 py-2.5 pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500/60 focus:outline-none focus:ring-1 focus:ring-emerald-500/40"
        />
      </div>

      {open && (
        <ul className="absolute z-50 mt-1 max-h-64 w-full overflow-y-auto rounded-lg border border-slate-700/80 bg-slate-900 shadow-xl">
          {results.length === 0 ? (
            <li className="px-4 py-3 text-sm text-slate-500">找不到符合的標的</li>
          ) : (
            results.map((preset) => (
              <li key={preset.symbol}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-slate-800/80"
                  onMouseDown={() => {
                    onSelect(preset.symbol, preset.name)
                    setQuery('')
                    setOpen(false)
                  }}
                >
                  <span>
                    <span className="font-medium text-slate-200">{preset.name}</span>
                    <span className="ml-2 font-mono text-xs text-slate-500">
                      {preset.symbol}
                    </span>
                  </span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                    {preset.market}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}
