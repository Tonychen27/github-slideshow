import { useEffect, useRef } from 'react'

interface TechnicalAnalysisProps {
  symbol: string
}

export function TechnicalAnalysis({ symbol }: TechnicalAnalysisProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.innerHTML = ''

    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.async = true
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js'
    script.innerHTML = JSON.stringify({
      interval: '1D',
      width: '100%',
      height: 400,
      symbol,
      showIntervalTabs: true,
      displayMode: 'single',
      locale: 'zh_TW',
      colorTheme: 'dark',
      isTransparent: true,
    })

    container.appendChild(script)

    return () => {
      container.innerHTML = ''
    }
  }, [symbol])

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700/60 bg-[#131722]">
      <div className="border-b border-slate-700/60 px-4 py-3">
        <h3 className="text-sm font-semibold text-slate-200">技術分析摘要</h3>
        <p className="mt-0.5 text-xs text-slate-500">TradingView 綜合技術指標評分</p>
      </div>
      <div ref={containerRef} className="tradingview-widget-container min-h-[400px]">
        <div className="tradingview-widget-container__widget" />
      </div>
    </div>
  )
}
