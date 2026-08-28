import { useEffect, useState } from 'react'

const SCRIPT_URL = 'https://s3.tradingview.com/tv.js'
let scriptPromise: Promise<void> | null = null

function loadTradingViewScript(): Promise<void> {
  if (window.TradingView) return Promise.resolve()
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_URL}"]`,
    )
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('TradingView script failed')))
      if (window.TradingView) resolve()
      return
    }

    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('TradingView script failed'))
    document.head.appendChild(script)
  })

  return scriptPromise
}

export function useTradingViewScript() {
  const [ready, setReady] = useState(Boolean(window.TradingView))
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (window.TradingView) {
      setReady(true)
      return
    }

    loadTradingViewScript()
      .then(() => setReady(true))
      .catch(() => setError('無法載入 TradingView 圖表元件'))
  }, [])

  return { ready, error }
}
