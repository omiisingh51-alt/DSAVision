import { useState } from 'react'
import TreeCanvas from '../components/visualizers/TreeCanvas.jsx'
import ControlPanel from '../components/controls/ControlPanel.jsx'
import ComplexityPanel from '../components/panels/ComplexityPanel.jsx'

export default function TreeVisualizerPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(50)
  const [traversalType, setTraversalType] = useState('In-Order')

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Left Controls */}
      <aside className="w-80 shrink-0 flex flex-col border-r border-outline-variant/20 bg-surface-container-low hidden lg:flex">
        <div className="p-4 border-b border-outline-variant/20">
          <h2 className="text-headline-md text-on-surface mb-4">Binary Search Tree</h2>
          <div className="space-y-3">
            <div>
              <label className="text-label-sm text-outline uppercase block mb-1">Tree Type</label>
              <select className="w-full bg-surface border border-outline-variant rounded-lg px-3 py-2 text-body-md text-on-surface focus:border-primary outline-none">
                <option>Binary Search Tree</option>
                <option>AVL Tree</option>
                <option>Red-Black Tree</option>
              </select>
            </div>
            <div>
              <label className="text-label-sm text-outline uppercase block mb-1">Traversal</label>
              <select
                value={traversalType}
                onChange={(e) => setTraversalType(e.target.value)}
                className="w-full bg-surface border border-outline-variant rounded-lg px-3 py-2 text-body-md text-on-surface focus:border-primary outline-none"
              >
                <option value="In-Order">In-Order</option>
                <option value="Pre-Order">Pre-Order</option>
                <option value="Post-Order">Post-Order</option>
                <option value="Level-Order">Level-Order (BFS)</option>
              </select>
            </div>
            <div>
              <label className="text-label-sm text-outline uppercase block mb-1">Insert Value</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  className="flex-1 bg-surface border border-outline-variant rounded-lg px-3 py-2 text-on-surface font-mono focus:border-primary outline-none"
                  placeholder="Enter value..."
                />
                <button className="bg-primary text-on-primary px-3 py-2 rounded-lg text-label-sm font-medium glow-button">
                  Insert
                </button>
              </div>
            </div>
          </div>
        </div>
        <ComplexityPanel
          timeAverage="O(log n)"
          timeBest="O(log n)"
          timeWorst="O(n)"
          space="O(n)"
          algorithmName="BST Traversal"
        />
      </aside>

      {/* Tree Canvas */}
      <section className="flex-1 flex flex-col relative bg-surface-dim">
        <TreeCanvas traversalType={traversalType} />
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <ControlPanel
            isPlaying={isPlaying}
            speed={speed}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onStepForward={() => {}}
            onStepBackward={() => {}}
            onReset={() => setIsPlaying(false)}
            onSpeedChange={setSpeed}
          />
        </div>
      </section>
    </div>
  )
}
