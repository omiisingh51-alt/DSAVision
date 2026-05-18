import { useState } from 'react'
import GraphCanvas from '../components/visualizers/GraphCanvas.jsx'
import ControlPanel from '../components/controls/ControlPanel.jsx'
import CodePanel from '../components/panels/CodePanel.jsx'

const dijkstraCode = [
  { text: 'def dijkstra(graph, start):', tokens: [{ type: 'keyword', value: 'def' }, { type: 'function', value: ' dijkstra' }, { type: 'default', value: '(graph, start):' }] },
  { text: '    distances = {node: float(\'inf\') for node in graph}', tokens: [{ type: 'default', value: '    distances = {node: float(' }, { type: 'string', value: "'inf'" }, { type: 'default', value: ') ' }, { type: 'keyword', value: 'for' }, { type: 'default', value: ' node ' }, { type: 'keyword', value: 'in' }, { type: 'default', value: ' graph}' }] },
  { text: '    distances[start] = 0', tokens: [{ type: 'default', value: '    distances[start] = 0' }] },
  { text: '    pq = [(0, start)]', tokens: [{ type: 'default', value: '    pq = [(0, start)]' }] },
  { text: '    while pq:', tokens: [{ type: 'default', value: '    ' }, { type: 'keyword', value: 'while' }, { type: 'default', value: ' pq:' }] },
  { text: '        current_distance, current_node = heapq.heappop(pq)', tokens: [{ type: 'default', value: '        current_distance, current_node = heapq.heappop(pq)' }] },
  { text: '', tokens: [] },
  { text: '        # Skip if already processed', tokens: [{ type: 'comment', value: '        # Skip if already processed' }] },
  { text: '        if current_distance > distances[current_node]:', tokens: [{ type: 'default', value: '        ' }, { type: 'keyword', value: 'if' }, { type: 'default', value: ' current_distance > distances[current_node]:' }] },
  { text: '            continue', tokens: [{ type: 'default', value: '            ' }, { type: 'keyword', value: 'continue' }] },
  { text: '        for neighbor, weight in graph[current_node].items():', tokens: [{ type: 'default', value: '        ' }, { type: 'keyword', value: 'for' }, { type: 'default', value: ' neighbor, weight ' }, { type: 'keyword', value: 'in' }, { type: 'default', value: ' graph[current_node].items():' }] },
  { text: '            distance = current_distance + weight', tokens: [{ type: 'default', value: '            distance = current_distance + weight' }] },
]

export default function GraphVisualizerPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(75)

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Left Sidebar */}
      <aside className="w-[360px] shrink-0 flex flex-col border-r border-outline-variant/20 bg-surface-container-low overflow-y-auto hidden md:flex">
        <div className="p-4 border-b border-outline-variant/20 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="text-headline-md text-on-surface">Dijkstra's Shortest Path</h2>
            <span className="text-label-sm bg-primary-container text-on-primary-container px-2 py-1 rounded">O(V + E log V)</span>
          </div>
          <select className="w-full bg-surface border border-outline-variant rounded-lg px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none">
            <option>Dijkstra's Algorithm</option>
            <option>Breadth-First Search (BFS)</option>
            <option>Depth-First Search (DFS)</option>
            <option>A* Search</option>
          </select>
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
        <CodePanel code={dijkstraCode} activeLineIndex={4} fileName="dijkstra.py" />
        <div className="h-48 bg-surface-container-lowest p-4 flex flex-col shrink-0">
          <span className="text-label-sm text-outline uppercase mb-2">Execution Log</span>
          <div className="flex-1 overflow-y-auto text-code-md text-[12px] flex flex-col gap-1">
            {[
              { text: '[0ms] Initializing distances to infinity...', color: 'text-outline' },
              { text: '[2ms] Setting distance of A to 0.', color: 'text-outline' },
              { text: '[3ms] Pushing (0, A) to priority queue.', color: 'text-outline' },
              { text: '[15ms] Popped A with distance 0.', color: 'text-primary-fixed-dim' },
              { text: '[18ms] Examining neighbors of A: {B: 4, C: 2}', color: 'text-on-surface' },
              { text: '[22ms] Updating distance of C: 0 + 2 < inf → 2', color: 'text-tertiary' },
              { text: '[25ms] Updating distance of B: 0 + 4 < inf → 4', color: 'text-tertiary' },
            ].map((log, i) => (
              <div key={i} className={log.color}>{log.text}</div>
            ))}
          </div>
        </div>
      </aside>

      {/* Graph Canvas */}
      <GraphCanvas />
    </div>
  )
}
