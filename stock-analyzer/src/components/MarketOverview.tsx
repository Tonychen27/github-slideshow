import { useEffect, useRef } from 'react'

export function MarketOverview() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.innerHTML = ''

    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.async = true
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js'
    script.innerHTML = JSON.stringify({
      colorTheme: 'dark',
      dateRange: '12M',
      showChart: true,
      locale: 'zh_TW',
      isTransparent: true,
      showSymbolLogo: true,
      showFloatingTooltip: false,
      width: '100%',
      height: '100%',
      plotLineColorGrowing: 'rgba(52, 211, 153, 1)',
      plotLineColorFalling: 'rgba(248, 113, 113, 1)',
      gridLineColor: 'rgba(42, 46, 57, 0.5)',
      scaleFontColor: 'rgba(148, 163, 184, 1)',
      belowLineFillColorGrowing: 'rgba(52, 211, 153, 0.12)',
      belowLineFillColorFalling: 'rgba(248, 113, 113, 0.12)',
      belowLineFillColorGrowingBottom: 'rgba(52, 211, 153, 0)',
      belowLineFillColorFallingBottom: 'rgba(248, 113, 113, 0)',
      symbolActiveColor: 'rgba(52, 211, 153, 0.12)',
      tabs: [
        {
          title: '台股',
          symbols: [
            { s: 'TWSE:2330', d: '台積電' },
            { s: 'TWSE:2317', d: '鴻海' },
            { s: 'TWSE:2454', d: '聯發科' },
            { s: 'TWSE:2308', d: '台達電' },
            { s: 'TWSE:2881', d: '富邦金' },
            { s: 'TWSE:2882', d: '國泰金' },
          ],
        },
        {
          title: '美股',
          symbols: [
            { s: 'NASDAQ:AAPL', d: 'Apple' },
            { s: 'NASDAQ:NVDA', d: 'NVIDIA' },
            { s: 'NASDAQ:TSLA', d: 'Tesla' },
            { s: 'NASDAQ:MSFT', d: 'Microsoft' },
            { s: 'NYSE:JPM', d: 'JPMorgan' },
            { s: 'NYSE:V', d: 'Visa' },
          ],
        },
        {
          title: '加密',
          symbols: [
            { s: 'BINANCE:BTCUSDT', d: 'Bitcoin' },
            { s: 'BINANCE:ETHUSDT', d: 'Ethereum' },
            { s: 'BINANCE:SOLUSDT', d: 'Solana' },
          ],
        },
      ],
    })

    container.appendChild(script)

    return () => {
      container.innerHTML = ''
    }
  }, [])

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700/60 bg-[#131722]">
      <div className="border-b border-slate-700/60 px-4 py-3">
        <h3 className="text-sm font-semibold text-slate-200">市場總覽</h3>
        <p className="mt-0.5 text-xs text-slate-500">台股、美股、加密貨幣</p>
      </div>
      <div ref={containerRef} className="tradingview-widget-container h-[420px]">
        <div className="tradingview-widget-container__widget h-full" />
      </div>
    </div>
  )
}
