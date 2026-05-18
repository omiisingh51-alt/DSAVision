import { useState } from 'react'
import LinkedListCanvas from '../components/visualizers/LinkedListCanvas.jsx'
import ControlPanel from '../components/controls/ControlPanel.jsx'

export default function LinkedListPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(50)

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Left Controls */}
      <aside className="w-80 shrink-0 flex flex-col border-r border-outline-variant/20 bg-surface-container-low hidden lg:flex">
        <div className="p-4 border-b border-outline-variant/20">
          <h2 className="text-headline-md text-on-surface mb-4">Linked List</h2>
          <div className="space-y-3">
            <div>
              <label className="text-label-sm text-outline uppercase block mb-1">Type</label>
              <select className="w-full bg-surface border border-outline-variant rounded-lg px-3 py-2 text-body-md text-on-surface focus:border-primary outline-none">
                <option>Singly Linked List</option>
                <option>Doubly Linked List</option>
                <option>Circular Linked List</option>
              </select>
            </div>
            <div>
              <label className="text-label-sm text-outline uppercase block mb-1">Operation</label>
              <select className="w-full bg-surface border border-outline-variant rounded-lg px-3 py-2 text-body-md text-on-surface focus:border-primary outline-none">
                <option>Insert at Head</option>
                <option>Insert at Tail</option>
                <option>Delete Node</option>
                <option>Search</option>
                <option>Reverse</option>
              </select>
            </div>
            <div>
              <label className="text-label-sm text-outline uppercase block mb-1">Value</label>
              <div className="flex gap-2">
                <input type="number" className="flex-1 bg-surface border border-outline-variant rounded-lg px-3 py-2 text-on-surface font-mono focus:border-primary outline-none" placeholder="Value..." />
                <button className="bg-primary text-on-primary px-3 py-2 rounded-lg text-label-sm font-medium glow-button">Run</button>
              </div>
            </div>
          </div>
        </div>
        <div className="p-4 flex-1">
          <h3 className="text-label-sm text-outline uppercase mb-3">Complexity</h3>
          <div className="space-y-2">
            {[
              { op: 'Access', val: 'O(n)', color: 'text-error' },
              { op: 'Search', val: 'O(n)', color: 'text-error' },
              { op: 'Insert', val: 'O(1)', color: 'text-tertiary' },
              { op: 'Delete', val: 'O(1)', color: 'text-tertiary' },
            ].map((c) => (
              <div key={c.op} className="flex justify-between items-center bg-surface p-2 rounded border border-outline-variant/30">
                <span className="text-body-md text-on-surface-variant text-sm">{c.op}</span>
                <span className={`text-label-sm ${c.color}`}>{c.val}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Canvas */}
      <section className="flex-1 flex flex-col relative bg-surface-dim">
        <LinkedListCanvas />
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
