/**
 * StackQueueCanvas Component
 * Renders stack and queue visualizations with push/pop animations.
 * Renders structure only - does NOT implement stack/queue logic.
 */

import { useState } from 'react'

const defaultStackItems = [
  { value: 42, state: 'default' },
  { value: 17, state: 'default' },
  { value: 89, state: 'default' },
  { value: 33, state: 'active' },
]

const defaultQueueItems = [
  { value: 15, state: 'default' },
  { value: 28, state: 'default' },
  { value: 63, state: 'default' },
  { value: 71, state: 'active' },
]

const STATE_STYLES = {
  active: 'border-primary bg-primary/10 text-primary shadow-[0_0_12px_rgba(173,198,255,0.3)]',
  new: 'border-tertiary bg-tertiary/10 text-tertiary',
  removing: 'border-error bg-error/10 text-error',
  default: 'border-outline-variant bg-surface-container text-on-surface',
}

export default function StackQueueCanvas({ mode = 'both', stackItems = defaultStackItems, queueItems = defaultQueueItems }) {
  const [activeTab, setActiveTab] = useState(mode === 'both' ? 'stack' : mode)

  return (
    <div className="flex-1 relative flex flex-col items-center justify-center p-8 gap-8">
      <div className="absolute inset-0 ide-grid" />
      {mode === 'both' && (
        <div className="relative z-10 flex gap-2 bg-surface-container rounded-lg p-1 border border-outline-variant/20">
          {['stack', 'queue'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-label-sm font-medium transition-all duration-200 ${
                activeTab === tab ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-primary'
              }`}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
          ))}
        </div>
      )}
      <div className="relative z-10 w-full max-w-lg">
        {activeTab === 'stack' ? (
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-headline-md text-on-surface mb-2">Stack <span className="text-label-sm text-outline">(LIFO)</span></h3>
            <div className="text-label-sm text-primary flex items-center gap-1 mb-2">
              <span className="material-symbols-outlined text-[16px]">arrow_downward</span> TOP (Push/Pop)
            </div>
            <div className="w-64 flex flex-col gap-1">
              {[...stackItems].reverse().map((item, idx) => (
                <div key={idx} className={`flex items-center justify-between px-4 py-3 rounded-lg border-2 transition-all duration-300 ${
                  STATE_STYLES[item.state] || STATE_STYLES.default
                } ${idx === 0 ? 'animate-fade-in-up' : ''}`}>
                  <span className="font-mono font-bold text-lg">{item.value}</span>
                  {idx === 0 && <span className="text-label-sm text-primary">← TOP</span>}
                </div>
              ))}
            </div>
            <div className="w-64 h-1 bg-outline-variant/50 rounded mt-1" />
            <span className="text-label-sm text-outline mt-1">BOTTOM</span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <h3 className="text-headline-md text-on-surface mb-2">Queue <span className="text-label-sm text-outline">(FIFO)</span></h3>
            <div className="flex items-center gap-4">
              <div className="text-label-sm text-error flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">arrow_back</span> Dequeue
              </div>
              <div className="flex gap-1 overflow-x-auto">
                {queueItems.map((item, idx) => (
                  <div key={idx} className={`flex flex-col items-center justify-center px-4 py-3 rounded-lg border-2 min-w-[56px] transition-all duration-300 ${
                    STATE_STYLES[item.state] || STATE_STYLES.default
                  }`}>
                    <span className="font-mono font-bold text-lg">{item.value}</span>
                    {idx === 0 && <span className="text-[10px] text-error mt-1">FRONT</span>}
                    {idx === queueItems.length - 1 && <span className="text-[10px] text-tertiary mt-1">REAR</span>}
                  </div>
                ))}
              </div>
              <div className="text-label-sm text-tertiary flex flex-col items-center gap-1">
                Enqueue <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
