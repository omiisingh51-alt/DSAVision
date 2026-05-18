/**
 * BarChart Component
 * Renders animated sorting bars with dynamic color states.
 * Receives data from parent - does NOT implement algorithm logic.
 */

const BAR_STATES = {
  default: {
    bg: 'bg-primary',
    classes: 'rounded-t-sm',
  },
  compare: {
    bg: 'bg-amber-400',
    classes: 'rounded-t-sm shadow-[0_0_12px_rgba(251,191,36,0.3)] border-2 border-amber-300',
  },
  swap: {
    bg: 'bg-tertiary',
    classes: 'rounded-t-sm shadow-[0_0_12px_rgba(78,222,163,0.3)] border-2 border-tertiary-fixed',
  },
  sorted: {
    bg: 'bg-secondary',
    classes: 'rounded-t-sm',
  },
}

export default function BarChart({ data = [], maxValue = 100, highlightedIndices = {} }) {
  // Generate sample data if none provided
  const bars = data.length > 0
    ? data
    : [10, 40, 80, 25, 60, 90, 30, 70, 15, 50, 85, 45, 20]

  const max = maxValue || Math.max(...bars)

  return (
    <div className="flex-1 flex items-end justify-center gap-1 p-8 relative">
      {bars.map((value, index) => {
        const heightPercent = (value / max) * 100
        const state = highlightedIndices[index] || 'default'
        const barStyle = BAR_STATES[state] || BAR_STATES.default

        return (
          <div
            key={index}
            className={`w-8 bar-transition ${barStyle.bg} ${barStyle.classes}`}
            style={{ height: `${heightPercent}%` }}
            title={`Value: ${value}`}
          >
            {bars.length <= 20 && (
              <div className="text-center text-[10px] text-on-surface/60 font-mono mt-1 select-none">
                {value}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
