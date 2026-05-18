import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const sidebarSections = [
  {
    title: 'Sorting',
    icon: 'sort',
    items: [
      { label: 'Bubble Sort', to: '/sorting?algo=bubble' },
      { label: 'Merge Sort', to: '/sorting?algo=merge' },
      { label: 'Quick Sort', to: '/sorting?algo=quick' },
      { label: 'Heap Sort', to: '/sorting?algo=heap' },
    ],
  },
  {
    title: 'Graph',
    icon: 'account_tree',
    items: [
      { label: 'BFS Traversal', to: '/graph?algo=bfs' },
      { label: 'DFS Traversal', to: '/graph?algo=dfs' },
      { label: "Dijkstra's", to: '/graph?algo=dijkstra' },
    ],
  },
  {
    title: 'Trees',
    icon: 'park',
    items: [
      { label: 'Binary Search Tree', to: '/tree?type=bst' },
      { label: 'AVL Tree', to: '/tree?type=avl' },
    ],
  },
  {
    title: 'Linear',
    icon: 'view_list',
    items: [
      { label: 'Linked List', to: '/linked-list' },
      { label: 'Stack & Queue', to: '/stack-queue' },
    ],
  },
]

export default function Sidebar({ collapsed = false, onToggle }) {
  const [expandedSections, setExpandedSections] = useState({ Sorting: true })

  const toggleSection = (title) => {
    setExpandedSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  if (collapsed) {
    return (
      <aside className="w-14 bg-surface-container border-r border-outline-variant/20 flex flex-col items-center py-4 gap-4 shrink-0 transition-all duration-300">
        <button
          onClick={onToggle}
          className="text-on-surface-variant hover:text-primary transition-colors p-1"
          aria-label="Expand sidebar"
        >
          <span className="material-symbols-outlined text-[20px]">menu</span>
        </button>
        {sidebarSections.map((section) => (
          <NavLink
            key={section.title}
            to={section.items[0].to}
            className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-lg hover:bg-white/5"
            title={section.title}
          >
            <span className="material-symbols-outlined text-[20px]">{section.icon}</span>
          </NavLink>
        ))}
      </aside>
    )
  }

  return (
    <aside className="w-72 bg-surface-container border-r border-outline-variant/20 flex flex-col h-full shrink-0 transition-all duration-300">
      {/* Search */}
      <div className="p-4 border-b border-outline-variant/20">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant text-[20px]">
            search
          </span>
          <input
            className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-4 py-2 text-on-surface text-label-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder:text-outline"
            placeholder="Search algorithms..."
            type="text"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {sidebarSections.map((section) => (
          <div key={section.title}>
            <button
              onClick={() => toggleSection(section.title)}
              className="flex items-center gap-2 mb-2 text-on-surface-variant cursor-pointer hover:text-on-surface w-full text-left"
            >
              <span className="material-symbols-outlined text-[18px]">
                {expandedSections[section.title] ? 'expand_more' : 'chevron_right'}
              </span>
              <span className="text-label-sm font-semibold tracking-wider uppercase">
                {section.title}
              </span>
            </button>

            {expandedSections[section.title] && (
              <ul className="pl-6 space-y-1">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `block py-1.5 px-3 rounded-md text-body-md text-sm transition-colors ${
                          isActive
                            ? 'bg-surface-variant text-primary border-l-2 border-primary shadow-[0_0_8px_rgba(173,198,255,0.15)]'
                            : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Collapse Button */}
      <div className="p-4 border-t border-outline-variant/20">
        <button
          onClick={onToggle}
          className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-label-sm w-full"
        >
          <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          Collapse
        </button>
      </div>
    </aside>
  )
}
