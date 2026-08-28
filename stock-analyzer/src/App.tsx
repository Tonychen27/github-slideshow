import { useMemo, useState } from 'react'
import { ChartControls } from './components/ChartControls'
import { Header } from './components/Header'
import { MarketOverview } from './components/MarketOverview'
import { SymbolOverview } from './components/SymbolOverview'
import { TechnicalAnalysis } from './components/TechnicalAnalysis'
import { TickerTape } from './components/TickerTape'
import { TradingViewChart } from './components/TradingViewChart'
import { Watchlist } from './components/Watchlist'
import { SYMBOL_PRESETS } from './data/presets'
import { useWatchlist } from './hooks/useWatchlist'
import type { ChartInterval, ChartStyle } from './types'

type Tab = 'chart' | 'analysis' | 'market'

function App() {
  const { items, add, remove, has, defaultSymbol } = useWatchlist()
  const [symbol, setSymbol] = useState(defaultSymbol)
  const [interval, setInterval] = useState<ChartInterval>('D')
  const [style, setStyle] = useState<ChartStyle>('1')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<Tab>('chart')

  const currentName =
    SYMBOL_PRESETS.find((p) => p.symbol === symbol)?.name ??
    items.find((i) => i.symbol === symbol)?.name ??
    symbol.split(':')[1]

  const tickerSymbols = useMemo(
    () => items.slice(0, 8).map((item) => item.symbol),
    [items],
  )

  const handleSymbolSelect = (nextSymbol: string, name: string) => {
    setSymbol(nextSymbol)
    add(nextSymbol, name)
    setSidebarOpen(false)
  }

  const handleToggleWatchlist = () => {
    if (has(symbol)) {
      remove(symbol)
    } else {
      add(symbol, currentName)
    }
  }

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#0b0e14]">
      <Header
        currentSymbol={symbol}
        currentName={currentName}
        inWatchlist={has(symbol)}
        onSymbolSelect={handleSymbolSelect}
        onToggleWatchlist={handleToggleWatchlist}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
        sidebarOpen={sidebarOpen}
      />

      <div className="shrink-0 px-4 py-2 lg:px-6">
        <TickerTape symbols={tickerSymbols} />
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-800 bg-[#0f1219] transition-transform lg:static lg:translate-x-0`}
        >
          <Watchlist
            items={items}
            currentSymbol={symbol}
            onSelect={(s) => {
              setSymbol(s)
              setSidebarOpen(false)
            }}
            onRemove={remove}
          />
        </aside>

        {sidebarOpen && (
          <button
            type="button"
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="關閉側邊欄"
          />
        )}

        {/* Main content */}
        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {/* Mobile tabs */}
          <div className="flex gap-1 border-b border-slate-800 px-4 py-2 lg:hidden">
            {(
              [
                ['chart', 'K 線圖'],
                ['analysis', '技術分析'],
                ['market', '市場'],
              ] as const
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`flex-1 rounded-lg py-2 text-xs font-medium ${
                  activeTab === tab
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'text-slate-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 lg:p-6">
            {/* Chart section */}
            <section
              className={`flex min-h-[420px] flex-1 flex-col gap-3 ${
                activeTab !== 'chart' ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <ChartControls
                interval={interval}
                style={style}
                onIntervalChange={setInterval}
                onStyleChange={setStyle}
              />
              <div className="min-h-[360px] flex-1 lg:min-h-[500px]">
                <TradingViewChart
                  key={`${symbol}-${interval}-${style}`}
                  symbol={symbol}
                  interval={interval}
                  style={style}
                />
              </div>
            </section>

            {/* Analysis & overview grid */}
            <section
              className={`grid gap-4 lg:grid-cols-2 ${
                activeTab === 'analysis'
                  ? 'grid'
                  : activeTab === 'market'
                    ? 'grid'
                    : 'hidden lg:grid'
              }`}
            >
              <div className={activeTab === 'market' ? 'hidden lg:block' : ''}>
                <TechnicalAnalysis symbol={symbol} />
              </div>
              <div className={activeTab === 'analysis' ? 'hidden lg:block' : ''}>
                <SymbolOverview symbol={symbol} />
              </div>
            </section>

            <section
              className={`${
                activeTab === 'market' ? 'block' : 'hidden lg:block'
              }`}
            >
              <MarketOverview />
            </section>
          </div>
        </main>
      </div>

      <footer className="shrink-0 border-t border-slate-800 px-4 py-2 text-center text-[10px] text-slate-600">
        圖表由{' '}
        <a
          href="https://www.tradingview.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 hover:text-emerald-400"
        >
          TradingView
        </a>{' '}
        提供 · 資料僅供參考，不構成投資建議
      </footer>
    </div>
  )
}

export default App
