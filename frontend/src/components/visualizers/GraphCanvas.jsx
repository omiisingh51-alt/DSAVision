/**
 * GraphCanvas Component
 * SVG-based graph rendering with animated nodes and edges.
 * Renders graph data only - does NOT implement traversal algorithms.
 */

const defaultNodes = [
  { id: 'A', x: 200, y: 300, state: 'visited', distance: 0 },
  { id: 'B', x: 350, y: 150, state: 'visited', distance: 3 },
  { id: 'C', x: 350, y: 450, state: 'active', distance: 2 },
  { id: 'D', x: 550, y: 250, state: 'unvisited', distance: '∞' },
  { id: 'E', x: 550, y: 350, state: 'unvisited', distance: '∞' },
  { id: 'F', x: 700, y: 300, state: 'unvisited', distance: '∞', isTarget: true },
]

const defaultEdges = [
  { from: 'A', to: 'B', weight: 4, state: 'visited' },
  { from: 'A', to: 'C', weight: 2, state: 'visited' },
  { from: 'B', to: 'D', weight: 5, state: 'default' },
  { from: 'C', to: 'E', weight: 8, state: 'active' },
  { from: 'B', to: 'C', weight: 1, state: 'default' },
  { from: 'D', to: 'F', weight: 6, state: 'default' },
  { from: 'E', to: 'F', weight: 3, state: 'default' },
]

const NODE_STYLES = {
  active: {
    fill: '#1A1D2E',
    stroke: '#adc6ff',
    strokeWidth: 3,
    r: 28,
    textFill: '#e2e2eb',
    distFill: '#adc6ff',
    filter: 'drop-shadow(0 0 16px rgba(173, 198, 255, 0.4))',
  },
  visited: {
    fill: '#1A1D2E',
    stroke: '#4edea3',
    strokeWidth: 2,
    r: 24,
    textFill: '#e2e2eb',
    distFill: '#4edea3',
    filter: 'none',
  },
  unvisited: {
    fill: '#1A1D2E',
    stroke: '#424754',
    strokeWidth: 2,
    r: 24,
    textFill: '#8c909f',
    distFill: '#8c909f',
    filter: 'none',
  },
}

const EDGE_STYLES = {
  active: { stroke: '#adc6ff', filter: 'drop-shadow(0 0 8px rgba(173, 198, 255, 0.6))' },
  visited: { stroke: '#4edea3', filter: 'none' },
  default: { stroke: '#424754', filter: 'none' },
}

export default function GraphCanvas({ nodes = defaultNodes, edges = defaultEdges }) {
  const nodeMap = {}
  nodes.forEach((n) => { nodeMap[n.id] = n })

  return (
    <div className="flex-1 relative flex items-center justify-center p-8">
      {/* IDE Grid Background */}
      <div className="absolute inset-0 ide-grid" />

      {/* SVG Canvas */}
      <svg className="w-full h-full relative z-10" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet">
        {/* Edges */}
        {edges.map((edge, idx) => {
          const from = nodeMap[edge.from]
          const to = nodeMap[edge.to]
          if (!from || !to) return null
          const style = EDGE_STYLES[edge.state] || EDGE_STYLES.default
          const midX = (from.x + to.x) / 2
          const midY = (from.y + to.y) / 2

          return (
            <g key={idx}>
              <line
                x1={from.x} y1={from.y}
                x2={to.x} y2={to.y}
                stroke={style.stroke}
                strokeWidth="2"
                style={{ filter: style.filter, transition: 'stroke 0.3s ease, filter 0.3s ease' }}
              />
              <text
                x={midX} y={midY - 8}
                fill="#e2e2eb"
                textAnchor="middle"
                className="text-code-md"
                fontSize="14"
              >
                {edge.weight}
              </text>
            </g>
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const style = NODE_STYLES[node.state] || NODE_STYLES.unvisited

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              style={{ filter: style.filter, transition: 'filter 0.3s ease' }}
            >
              {/* Node Circle */}
              <circle
                r={style.r}
                fill={style.fill}
                stroke={style.stroke}
                strokeWidth={style.strokeWidth}
                strokeDasharray={node.isTarget ? '4' : 'none'}
                style={{ transition: 'stroke 0.3s ease, r 0.3s ease' }}
              />
              {/* Node Label */}
              <text
                dy="6"
                fill={style.textFill}
                textAnchor="middle"
                fontWeight="bold"
                fontSize="18"
                fontFamily="Geist, sans-serif"
              >
                {node.id}
              </text>
              {/* Distance Badge */}
              <rect
                x="-15" y="-49"
                width="30" height="20"
                rx="4"
                fill="#191b22"
                stroke={style.stroke}
                strokeWidth="1"
              />
              <text
                x="0" y="-36"
                fill={style.distFill}
                textAnchor="middle"
                fontSize="12"
                fontFamily="'JetBrains Mono', monospace"
              >
                {node.distance}
              </text>
            </g>
          )
        })}
      </svg>

      {/* Priority Queue Panel */}
      <div className="absolute top-8 right-8 bg-surface/90 backdrop-blur-md border border-outline-variant/30 rounded-lg shadow-[0_8px_32px_rgba(0,0,0,0.5)] p-4 min-w-[200px]">
        <h3 className="text-label-sm text-outline uppercase tracking-wide mb-3 flex items-center gap-2">
          <span className="material-symbols-outlined text-[16px]">queue</span>
          Priority Queue
        </h3>
        <div className="flex flex-col gap-2">
          {nodes
            .filter((n) => n.state === 'active' || n.state === 'visited')
            .sort((a, b) => (typeof a.distance === 'number' ? a.distance : Infinity) - (typeof b.distance === 'number' ? b.distance : Infinity))
            .map((n, idx) => (
              <div
                key={n.id}
                className={`flex justify-between items-center bg-surface-container px-3 py-1.5 rounded ${
                  idx === 0 ? 'border-l-2 border-primary' : 'border border-outline-variant/20'
                }`}
              >
                <span className="text-code-md text-on-surface">Node {n.id}</span>
                <span className={`text-code-md ${idx === 0 ? 'text-primary' : 'text-outline'}`}>
                  Dist: {n.distance}
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Visited Path */}
      <div className="absolute bottom-8 left-8 right-8 bg-surface/80 backdrop-blur-md border border-outline-variant/30 rounded-lg p-3 flex items-center gap-4 overflow-x-auto">
        <span className="text-label-sm text-outline uppercase whitespace-nowrap">Visited Path:</span>
        <div className="flex items-center gap-2">
          {nodes
            .filter((n) => n.state === 'visited' || n.state === 'active')
            .map((n, idx, arr) => (
              <div key={n.id} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    n.state === 'active'
                      ? 'bg-primary/20 border border-primary text-primary shadow-[0_0_10px_rgba(173,198,255,0.3)]'
                      : 'bg-tertiary/20 border border-tertiary text-tertiary'
                  }`}
                >
                  {n.id}
                </div>
                {idx < arr.length - 1 && (
                  <span className="material-symbols-outlined text-outline text-sm">arrow_forward</span>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
