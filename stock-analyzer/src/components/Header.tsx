import { SymbolSearch } from './SymbolSearch'

interface HeaderProps {
  currentSymbol: string
  currentName: string
  inWatchlist: boolean
  onSymbolSelect: (symbol: string, name: string) => void
  onToggleWatchlist: () => void
  onToggleSidebar: () => void
  sidebarOpen: boolean
}

export function Header({
  currentSymbol,
  currentName,
  inWatchlist,
  onSymbolSelect,
  onToggleWatchlist,
  onToggleSidebar,
  sidebarOpen,
}: HeaderProps) {
  return (
    <header className="flex shrink-0 flex-wrap items-center gap-3 border-b border-slate-800 bg-[#0f1219] px-4 py-3 lg:px-6">
      <button
        type="button"
        onClick={onToggleSidebar}
        className="rounded-lg border border-slate-700/60 p-2 text-slate-400 hover:bg-slate-800 hover:text-slate-200 lg:hidden"
        aria-label={sidebarOpen ? '關閉側邊欄' : '開啟側邊欄'}
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20">
          <svg
            className="h-4 w-4 text-emerald-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-base font-bold text-slate-100">StockLens</h1>
          <p className="text-[10px] text-slate-500">Powered by TradingView</p>
        </div>
      </div>

      <div className="w-full sm:w-auto sm:flex-1">
        <SymbolSearch currentSymbol={currentSymbol} onSelect={onSymbolSelect} />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-200">{currentName}</p>
          <p className="font-mono text-xs text-slate-500">{currentSymbol}</p>
        </div>

        <button
          type="button"
          onClick={onToggleWatchlist}
          className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
            inWatchlist
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-slate-700/60 text-slate-400 hover:border-slate-600 hover:text-slate-200'
          }`}
        >
          {inWatchlist ? '★ 已加入' : '☆ 加入自選'}
        </button>
      </div>
    </header>
  )
}
