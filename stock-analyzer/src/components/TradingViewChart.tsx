import { useEffect, useId, useRef } from 'react'
import { DEFAULT_STUDIES } from '../data/presets'
import { useTradingViewScript } from '../hooks/useTradingViewScript'
import type { ChartInterval, ChartStyle } from '../types'
import type { TradingViewWidget } from '../types/tradingview'

interface TradingViewChartProps {
  symbol: string
  interval: ChartInterval
  style: ChartStyle
}

export function TradingViewChart({ symbol, interval, style }: TradingViewChartProps) {
  const containerId = useId().replace(/:/g, '')
  const widgetRef = useRef<TradingViewWidget | null>(null)
  const { ready, error } = useTradingViewScript()

  useEffect(() => {
    if (!ready || !window.TradingView) return

    widgetRef.current?.remove()
    widgetRef.current = null

    const container = document.getElementById(containerId)
    if (container) container.innerHTML = ''

    widgetRef.current = new window.TradingView.widget({
      autosize: true,
      symbol,
      interval,
      timezone: 'Asia/Taipei',
      theme: 'dark',
      style,
      locale: 'zh_TW',
      toolbar_bg: '#131722',
      enable_publishing: false,
      allow_symbol_change: false,
      withdateranges: true,
      hide_side_toolbar: false,
      details: true,
      hotlist: true,
      calendar: false,
      studies: DEFAULT_STUDIES,
      container_id: containerId,
    })

    return () => {
      widgetRef.current?.remove()
      widgetRef.current = null
    }
  }, [ready, symbol, interval, style, containerId])

  if (error) {
    return (
      <div className="flex h-full items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center text-sm text-red-300">
        {error}
      </div>
    )
  }

  return (
    <div className="relative h-full min-h-[320px] w-full overflow-hidden rounded-xl border border-slate-700/60 bg-[#131722]">
      {!ready && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#131722]">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-400 border-t-transparent" />
            <p className="text-sm text-slate-400">載入 TradingView 圖表中…</p>
          </div>
        </div>
      )}
      <div id={containerId} className="h-full w-full" />
    </div>
  )
}
