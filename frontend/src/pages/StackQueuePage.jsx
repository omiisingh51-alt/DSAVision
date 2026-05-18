import { useState } from 'react'
import StackQueueCanvas from '../components/visualizers/StackQueueCanvas.jsx'
import ControlPanel from '../components/controls/ControlPanel.jsx'

export default function StackQueuePage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(50)

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      <aside className="w-80 shrink-0 flex flex-col border-r border-outline-variant/20 bg-surface-container-low hidden lg:flex">
        <div className="p-4 border-b border-outline-variant/20">
          <h2 className="text-headline-md text-on-surface mb-4">Stack & Queue</h2>
          <div className="space-y-3">
            <div>
              <label className="text-label-sm text-outline uppercase block mb-1">Operation</label>
              <div className="grid grid-cols-2 gap-2">
                {['Push', 'Pop', 'Enqueue', 'Dequeue'].map((op) => (
                  <button key={op} className="bg-surface border border-outline-variant rounded-lg px-3 py-2 text-label-sm text-on-surface hover:border-primary hover:text-primary transition-colors">
                    {op}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-label-sm text-outline uppercase block mb-1">Value</label>
              <div className="flex gap-2">
                <input type="number" className="flex-1 bg-surface border border-outline-variant rounded-lg px-3 py-2 text-on-surface font-mono focus:border-primary outline-none" placeholder="Value..." />
                <button className="bg-primary text-on-primary px-3 py-2 rounded-lg text-label-sm font-medium glow-button">Add</button>
              </div>
            </div>
          </div>
        </div>
        <div className="p-4 flex-1">
          <h3 className="text-label-sm text-outline uppercase mb-3">Complexity</h3>
          <div className="space-y-2">
            {[
              { op: 'Push/Enqueue', val: 'O(1)', color: 'text-tertiary' },
              { op: 'Pop/Dequeue', val: 'O(1)', color: 'text-tertiary' },
              { op: 'Peek/Front', val: 'O(1)', color: 'text-tertiary' },
              { op: 'Search', val: 'O(n)', color: 'text-error' },
            ].map((c) => (
              <div key={c.op} className="flex justify-between items-center bg-surface p-2 rounded border border-outline-variant/30">
                <span className="text-body-md text-on-surface-variant text-sm">{c.op}</span>
                <span className={`text-label-sm ${c.color}`}>{c.val}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
      <section className="flex-1 flex flex-col relative bg-surface-dim">
        <StackQueueCanvas />
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <ControlPanel isPlaying={isPlaying} speed={speed}
            onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)}
            onStepForward={() => {}} onStepBackward={() => {}}
            onReset={() => setIsPlaying(false)} onSpeedChange={setSpeed} />
        </div>
      </section>
    </div>
  )
}
