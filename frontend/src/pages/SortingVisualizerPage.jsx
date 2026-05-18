import { useState } from 'react'
import Sidebar from '../components/ui/Sidebar.jsx'
import BarChart from '../components/visualizers/BarChart.jsx'
import ControlPanel from '../components/controls/ControlPanel.jsx'
import ComplexityPanel from '../components/panels/ComplexityPanel.jsx'
import CodePanel from '../components/panels/CodePanel.jsx'

const ALGO_DATA = {
  merge: { name: 'Merge Sort', time: 'O(n log n)', space: 'O(n)', file: 'MergeSort.java' },
  bubble: { name: 'Bubble Sort', time: 'O(n²)', space: 'O(1)', file: 'BubbleSort.java' },
  quick: { name: 'Quick Sort', time: 'O(n log n)', space: 'O(log n)', file: 'QuickSort.java' },
  heap: { name: 'Heap Sort', time: 'O(n log n)', space: 'O(1)', file: 'HeapSort.java' },
}

export default function SortingVisualizerPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(50)
  const [currentAlgo] = useState('merge')

  const algo = ALGO_DATA[currentAlgo]
  const sampleData = [10, 40, 80, 25, 60, 90, 30, 70, 15, 50, 85, 45, 20]
  const highlightedIndices = { 2: 'compare', 3: 'compare', 6: 'swap', 7: 'swap', 8: 'sorted', 9: 'sorted' }

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>

      {/* Center - Visualization Canvas */}
      <section className="flex-1 flex flex-col relative bg-surface-dim">
        {/* Top Bar */}
        <header className="h-14 border-b border-outline-variant/20 bg-surface flex items-center justify-between px-6 shrink-0">
          <h1 className="text-headline-md font-semibold text-on-surface">{algo.name}</h1>
          <div className="flex gap-4">
            {[
              { label: 'Default', color: 'bg-primary', shadow: 'rgba(173,198,255,0.5)' },
              { label: 'Compare', color: 'bg-amber-400', shadow: 'rgba(251,191,36,0.5)' },
              { label: 'Swap', color: 'bg-tertiary', shadow: 'rgba(78,222,163,0.5)' },
              { label: 'Sorted', color: 'bg-secondary', shadow: 'rgba(208,188,255,0.5)' },
            ].map((legend) => (
              <div key={legend.label} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${legend.color}`} style={{ boxShadow: `0 0 8px ${legend.shadow}` }} />
                <span className="text-label-sm text-on-surface-variant">{legend.label}</span>
              </div>
            ))}
          </div>
        </header>

        {/* Bar Chart Visualization */}
        <BarChart data={sampleData} highlightedIndices={highlightedIndices} />

        {/* Floating Controls */}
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
            onGenerateNew={() => {}}
          />
        </div>
      </section>

      {/* Right Sidebar - Code & Complexity */}
      <aside className="w-96 bg-surface-container border-l border-outline-variant/20 flex flex-col h-full shrink-0 hidden xl:flex">
        <ComplexityPanel timeAverage={algo.time} space={algo.space} algorithmName={algo.name} />
        <CodePanel fileName={algo.file} />
      </aside>
    </div>
  )
}
