export interface TradingViewWidgetOptions {
  autosize?: boolean
  width?: number | string
  height?: number | string
  symbol: string
  interval?: string
  timezone?: string
  theme?: 'light' | 'dark'
  style?: string
  locale?: string
  toolbar_bg?: string
  enable_publishing?: boolean
  hide_top_toolbar?: boolean
  hide_legend?: boolean
  save_image?: boolean
  container_id: string
  studies?: string[]
  allow_symbol_change?: boolean
  withdateranges?: boolean
  hide_side_toolbar?: boolean
  details?: boolean
  hotlist?: boolean
  calendar?: boolean
  show_popup_button?: boolean
  popup_width?: string
  popup_height?: string
  support_host?: string
}

export interface TradingViewWidget {
  remove: () => void
}

declare global {
  interface Window {
    TradingView?: {
      widget: new (options: TradingViewWidgetOptions) => TradingViewWidget
    }
  }
}

export {}
