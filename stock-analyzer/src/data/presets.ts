import type { SymbolPreset } from '../types'

export const SYMBOL_PRESETS: SymbolPreset[] = [
  { symbol: 'TWSE:2330', name: '台積電', market: '台股' },
  { symbol: 'TWSE:2317', name: '鴻海', market: '台股' },
  { symbol: 'TWSE:2454', name: '聯發科', market: '台股' },
  { symbol: 'TWSE:2308', name: '台達電', market: '台股' },
  { symbol: 'TWSE:2881', name: '富邦金', market: '台股' },
  { symbol: 'TWSE:2882', name: '國泰金', market: '台股' },
  { symbol: 'NYSE:TSM', name: '台積電 ADR', market: '美股' },
  { symbol: 'NASDAQ:AAPL', name: 'Apple', market: '美股' },
  { symbol: 'NASDAQ:NVDA', name: 'NVIDIA', market: '美股' },
  { symbol: 'NASDAQ:TSLA', name: 'Tesla', market: '美股' },
  { symbol: 'NASDAQ:MSFT', name: 'Microsoft', market: '美股' },
  { symbol: 'NYSE:JPM', name: 'JPMorgan', market: '美股' },
  { symbol: 'BINANCE:BTCUSDT', name: '比特幣', market: '加密' },
]

export const DEFAULT_SYMBOL = 'TWSE:2330'

export const DEFAULT_STUDIES = [
  'MASimple@tv-basicstudies',
  'RSI@tv-basicstudies',
  'MACD@tv-basicstudies',
  'Volume@tv-basicstudies',
]
