import { useEffect, useRef } from 'react'

interface SymbolOverviewProps {
  symbol: string
}

export function SymbolOverview({ symbol }: SymbolOverviewProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.innerHTML = ''

    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.async = true
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js'
    script.innerHTML = JSON.stringify({
      symbols: [[`${symbol}|1D`]],
      chartOnly: false,
      width: '100%',
      height: '100%',
      locale: 'zh_TW',
      colorTheme: 'dark',
      isTransparent: true,
      showVolume: true,
      showMA: true,
      hideDateRanges: false,
      hideMarketStatus: false,
      hideSymbolLogo: false,
      scalePosition: 'right',
      scaleMode: 'Normal',
      fontFamily: 'Inter, sans-serif',
      fontSize: '10',
      noTimeScale: false,
      valuesTracking: '1',
      changeMode: 'price-and-percent',
      chartType: 'area',
      lineWidth: 2,
      lineType: 0,
      dateRanges: ['1d|1', '1m|30', '3m|60', '12m|1D', '60m|1W', 'all|1M'],
    })

    container.appendChild(script)

    return () => {
      container.innerHTML = ''
    }
  }, [symbol])

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700/60 bg-[#131722]">
      <div className="border-b border-slate-700/60 px-4 py-3">
        <h3 className="text-sm font-semibold text-slate-200">即時報價</h3>
      </div>
      <div ref={containerRef} className="tradingview-widget-container h-[280px]">
        <div className="tradingview-widget-container__widget h-full" />
      </div>
    </div>
  )
}
