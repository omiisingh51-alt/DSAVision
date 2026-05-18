/**
 * TreeCanvas Component
 * SVG-based tree rendering with recursive layout.
 * Renders tree structure only - does NOT implement traversal algorithms.
 */

const defaultTreeData = {
  value: 50, state: 'visited',
  children: [
    { value: 30, state: 'visited', children: [
      { value: 20, state: 'active', children: [] },
      { value: 40, state: 'default', children: [] },
    ]},
    { value: 70, state: 'default', children: [
      { value: 60, state: 'default', children: [] },
      { value: 80, state: 'default', children: [] },
    ]},
  ],
}

const NODE_COLORS = {
  active: { stroke: '#adc6ff', fill: 'rgba(173,198,255,0.1)', text: '#e2e2eb', glow: 'drop-shadow(0 0 12px rgba(173,198,255,0.5))' },
  visited: { stroke: '#4edea3', fill: 'rgba(78,222,163,0.1)', text: '#e2e2eb', glow: 'none' },
  default: { stroke: '#424754', fill: '#1A1D2E', text: '#8c909f', glow: 'none' },
}

function flattenTree(node, depth = 0, xMin = 0, xMax = 800, parent = null) {
  const x = (xMin + xMax) / 2
  const y = 60 + depth * 110
  const result = [{ ...node, x, y, parentX: parent?.x, parentY: parent?.y }]
  if (node.children?.length === 2) {
    result.push(...flattenTree(node.children[0], depth + 1, xMin, (xMin + xMax) / 2, { x, y }))
    result.push(...flattenTree(node.children[1], depth + 1, (xMin + xMax) / 2, xMax, { x, y }))
  } else if (node.children?.length === 1) {
    result.push(...flattenTree(node.children[0], depth + 1, xMin, xMax, { x, y }))
  }
  return result
}

export default function TreeCanvas({ tree = defaultTreeData, traversalType = 'In-Order' }) {
  const flatNodes = flattenTree(tree, 0, 50, 750)

  return (
    <div className="flex-1 relative flex items-center justify-center p-8">
      <div className="absolute inset-0 ide-grid" />
      <div className="absolute top-4 left-4 z-20">
        <div className="bg-surface/90 backdrop-blur-md border border-outline-variant/30 rounded-lg px-4 py-2 flex items-center gap-3">
          <span className="text-label-sm text-outline uppercase">Traversal:</span>
          <span className="text-label-sm text-primary font-bold">{traversalType}</span>
        </div>
      </div>
      <svg className="w-full h-full relative z-10" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet">
        {flatNodes.map((node, idx) => {
          if (node.parentX == null) return null
          const edgeColor = node.state === 'visited' ? '#4edea3' : node.state === 'active' ? '#adc6ff' : '#424754'
          return (
            <line key={`edge-${idx}`} x1={node.parentX} y1={node.parentY} x2={node.x} y2={node.y}
              stroke={edgeColor} strokeWidth="2" style={{ transition: 'stroke 0.3s ease' }} />
          )
        })}
        {flatNodes.map((node, idx) => {
          const colors = NODE_COLORS[node.state] || NODE_COLORS.default
          const r = node.state === 'active' ? 28 : 24
          return (
            <g key={idx} transform={`translate(${node.x}, ${node.y})`} style={{ filter: colors.glow }}>
              <circle r={r} fill={colors.fill} stroke={colors.stroke}
                strokeWidth={node.state === 'active' ? 3 : 2} style={{ transition: 'all 0.3s ease' }} />
              <text dy="6" fill={colors.text} textAnchor="middle" fontWeight="bold" fontSize="16"
                fontFamily="'JetBrains Mono', monospace">{node.value}</text>
            </g>
          )
        })}
      </svg>
      <div className="absolute bottom-8 left-8 right-8 bg-surface/80 backdrop-blur-md border border-outline-variant/30 rounded-lg p-3 flex items-center gap-4 overflow-x-auto">
        <span className="text-label-sm text-outline uppercase whitespace-nowrap">Order:</span>
        <div className="flex items-center gap-2">
          {flatNodes.filter((n) => n.state === 'visited' || n.state === 'active').map((n, idx, arr) => (
            <div key={idx} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm font-mono ${
                n.state === 'active' ? 'bg-primary/20 border border-primary text-primary' : 'bg-tertiary/20 border border-tertiary text-tertiary'
              }`}>{n.value}</div>
              {idx < arr.length - 1 && <span className="material-symbols-outlined text-outline text-sm">arrow_forward</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
