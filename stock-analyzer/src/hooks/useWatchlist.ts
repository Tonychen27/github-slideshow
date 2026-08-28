import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_SYMBOL, SYMBOL_PRESETS } from '../data/presets'
import type { WatchlistItem } from '../types'

const STORAGE_KEY = 'stocklens-watchlist'

function getDefaultWatchlist(): WatchlistItem[] {
  return SYMBOL_PRESETS.slice(0, 6).map((preset) => ({
    symbol: preset.symbol,
    name: preset.name,
    addedAt: Date.now(),
  }))
}

function loadWatchlist(): WatchlistItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultWatchlist()
    const parsed = JSON.parse(raw) as WatchlistItem[]
    return parsed.length > 0 ? parsed : getDefaultWatchlist()
  } catch {
    return getDefaultWatchlist()
  }
}

export function useWatchlist() {
  const [items, setItems] = useState<WatchlistItem[]>(loadWatchlist)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const add = useCallback((symbol: string, name: string) => {
    setItems((prev) => {
      if (prev.some((item) => item.symbol === symbol)) return prev
      return [{ symbol, name, addedAt: Date.now() }, ...prev]
    })
  }, [])

  const remove = useCallback((symbol: string) => {
    setItems((prev) => prev.filter((item) => item.symbol !== symbol))
  }, [])

  const has = useCallback(
    (symbol: string) => items.some((item) => item.symbol === symbol),
    [items],
  )

  return { items, add, remove, has, defaultSymbol: DEFAULT_SYMBOL }
}
