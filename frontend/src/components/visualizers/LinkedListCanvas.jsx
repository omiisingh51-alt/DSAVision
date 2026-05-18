/**
 * LinkedListCanvas Component
 * Renders linked list nodes with pointer arrows.
 * Renders structure only - does NOT implement list operations.
 */

const defaultNodes = [
  { value: 12, state: 'default' },
  { value: 45, state: 'visited' },
  { value: 67, state: 'active' },
  { value: 23, state: 'default' },
  { value: 89, state: 'default' },
]

const STATE_STYLES = {
  active: 'border-primary bg-primary/10 text-primary shadow-[0_0_16px_rgba(173,198,255,0.4)]',
  visited: 'border-tertiary bg-tertiary/10 text-tertiary',
  default: 'border-outline-variant bg-surface-container text-on-surface',
  new: 'border-secondary bg-secondary/10 text-secondary',
}

export default function LinkedListCanvas({ nodes = defaultNodes, title = 'Singly Linked List' }) {
  return (
    <div className="flex-1 relative flex flex-col items-center justify-center p-8 gap-6">
      <div className="absolute inset-0 ide-grid" />
      <div className="relative z-10 text-center mb-4">
        <h3 className="text-headline-md text-on-surface">{title}</h3>
        <p className="text-label-sm text-outline mt-1">HEAD → ... → NULL</p>
      </div>
      <div className="relative z-10 flex items-center gap-2 overflow-x-auto px-4">
        <div className="flex items-center gap-1 text-label-sm text-primary font-bold mr-2">
          <span className="material-symbols-outlined text-[16px]">start</span> HEAD
        </div>
        {nodes.map((node, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <div className={`flex items-center rounded-lg border-2 overflow-hidden transition-all duration-300 ${STATE_STYLES[node.state] || STATE_STYLES.default}`}>
              <div className="px-4 py-3 font-mono font-bold text-lg min-w-[56px] text-center">{node.value}</div>
              <div className="w-px h-full bg-outline-variant/30" />
              <div className="px-2 py-3">
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </div>
            </div>
            {idx < nodes.length - 1 && (
              <div className="flex items-center">
                <div className={`w-8 h-0.5 ${node.state === 'active' ? 'bg-primary' : node.state === 'visited' ? 'bg-tertiary' : 'bg-outline-variant'} transition-colors duration-300`} />
                <div className={`w-0 h-0 border-t-[4px] border-b-[4px] border-l-[6px] border-transparent ${
                  node.state === 'active' ? 'border-l-primary' : node.state === 'visited' ? 'border-l-tertiary' : 'border-l-outline-variant'
                }`} />
              </div>
            )}
          </div>
        ))}
        <div className="flex items-center gap-1 text-label-sm text-error font-bold ml-2">
          NULL <span className="material-symbols-outlined text-[16px]">block</span>
        </div>
      </div>
      <div className="relative z-10 flex gap-6 mt-8">
        {Object.entries({ Default: 'default', Visited: 'visited', Active: 'active' }).map(([label, state]) => (
          <div key={state} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${
              state === 'active' ? 'bg-primary shadow-[0_0_8px_rgba(173,198,255,0.5)]'
              : state === 'visited' ? 'bg-tertiary' : 'bg-outline-variant'
            }`} />
            <span className="text-label-sm text-on-surface-variant">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
