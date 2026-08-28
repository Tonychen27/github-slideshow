import type { ChartInterval, ChartStyle } from '../types'
import { INTERVAL_LABELS, STYLE_LABELS } from '../types'

interface ChartControlsProps {
  interval: ChartInterval
  style: ChartStyle
  onIntervalChange: (interval: ChartInterval) => void
  onStyleChange: (style: ChartStyle) => void
}

const INTERVALS: ChartInterval[] = ['1', '5', '15', '60', 'D', 'W', 'M']
const STYLES: ChartStyle[] = ['1', '0', '2', '3', '8']

export function ChartControls({
  interval,
  style,
  onIntervalChange,
  onStyleChange,
}: ChartControlsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex flex-wrap gap-1 rounded-lg border border-slate-700/60 bg-slate-900/50 p-1">
        {INTERVALS.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onIntervalChange(value)}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
              interval === value
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            {INTERVAL_LABELS[value]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1 rounded-lg border border-slate-700/60 bg-slate-900/50 p-1">
        {STYLES.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onStyleChange(value)}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
              style === value
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            {STYLE_LABELS[value]}
          </button>
        ))}
      </div>
    </div>
  )
}
