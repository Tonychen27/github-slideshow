import { useEffect, useRef } from 'react'

interface TickerTapeProps {
  symbols: string[]
}

export function TickerTape({ symbols }: TickerTapeProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.innerHTML = ''

    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.async = true
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js'
    script.innerHTML = JSON.stringify({
      symbols: symbols.map((symbol) => ({ proName: symbol, title: symbol.split(':')[1] })),
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: 'adaptive',
      colorTheme: 'dark',
      locale: 'zh_TW',
    })

    container.appendChild(script)

    return () => {
      container.innerHTML = ''
    }
  }, [symbols])

  return (
    <div className="overflow-hidden rounded-lg border border-slate-700/60 bg-[#131722]">
      <div ref={containerRef} className="tradingview-widget-container">
        <div className="tradingview-widget-container__widget" />
      </div>
    </div>
  )
}
