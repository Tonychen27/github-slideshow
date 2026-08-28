import type { WatchlistItem } from '../types'

interface WatchlistProps {
  items: WatchlistItem[]
  currentSymbol: string
  onSelect: (symbol: string) => void
  onRemove: (symbol: string) => void
}

export function Watchlist({ items, currentSymbol, onSelect, onRemove }: WatchlistProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-700/60 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-200">自選股</h2>
        <p className="mt-0.5 text-xs text-slate-500">{items.length} 檔標的</p>
      </div>

      <ul className="flex-1 overflow-y-auto">
        {items.map((item) => {
          const active = item.symbol === currentSymbol
          return (
            <li key={item.symbol} className="group border-b border-slate-800/60">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => onSelect(item.symbol)}
                  className={`flex flex-1 items-center gap-3 px-4 py-3 text-left transition-colors ${
                    active
                      ? 'bg-emerald-500/10 text-emerald-300'
                      : 'text-slate-300 hover:bg-slate-800/50'
                  }`}
                >
                  <div
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      active ? 'bg-emerald-400' : 'bg-slate-600'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{item.name}</p>
                    <p className="truncate font-mono text-xs text-slate-500">
                      {item.symbol}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(item.symbol)}
                  className="mr-2 rounded p-1.5 text-slate-600 opacity-0 transition-opacity hover:bg-slate-800 hover:text-red-400 group-hover:opacity-100"
                  aria-label={`移除 ${item.name}`}
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
