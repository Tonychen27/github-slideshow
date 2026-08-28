export type ChartInterval = '1' | '5' | '15' | '60' | 'D' | 'W' | 'M'

export type ChartStyle = '0' | '1' | '2' | '3' | '8' | '9'

export interface SymbolPreset {
  symbol: string
  name: string
  market: string
}

export interface WatchlistItem {
  symbol: string
  name: string
  addedAt: number
}

export const INTERVAL_LABELS: Record<ChartInterval, string> = {
  '1': '1 分',
  '5': '5 分',
  '15': '15 分',
  '60': '1 小時',
  D: '日線',
  W: '週線',
  M: '月線',
}

export const STYLE_LABELS: Record<ChartStyle, string> = {
  '0': '美國線',
  '1': 'K 線',
  '2': '空心 K 線',
  '3': '山形線',
  '8': 'Heikin Ashi',
  '9': '空心山形線',
}
