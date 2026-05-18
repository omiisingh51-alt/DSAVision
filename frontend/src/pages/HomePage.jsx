import { Link } from 'react-router-dom'

const features = [
  {
    icon: 'speed',
    title: 'Real-time Complexity Analysis',
    description: 'Instantly see Big O notation updates as algorithms execute. Understand space and time constraints viscerally.',
    chips: ['O(n log n)', 'O(1) Space'],
    span: 'md:col-span-2 row-span-2',
    color: 'primary',
  },
  {
    icon: 'sync_alt',
    title: 'Code Synchronization',
    description: 'Line-by-line execution mapping visually tracks exact state changes.',
    color: 'secondary',
  },
  {
    icon: 'step_into',
    title: 'Step-by-Step Traversal',
    description: 'Pause, rewind, and advance frame by frame to grasp complex logic.',
    color: 'tertiary',
  },
]

const visualizers = [
  { icon: 'sort', title: 'Sorting', desc: 'Bubble, Merge, Quick, Heap', to: '/sorting', color: 'primary' },
  { icon: 'account_tree', title: 'Graphs', desc: 'BFS, DFS, Dijkstra', to: '/graph', color: 'tertiary' },
  { icon: 'park', title: 'Trees', desc: 'BST, AVL, Traversals', to: '/tree', color: 'secondary' },
  { icon: 'view_list', title: 'Linked Lists', desc: 'Singly, Doubly, Circular', to: '/linked-list', color: 'primary' },
  { icon: 'stacks', title: 'Stack & Queue', desc: 'Push, Pop, Enqueue, Dequeue', to: '/stack-queue', color: 'tertiary' },
  { icon: 'school', title: 'Learning Hub', desc: 'Tutorials & interactive guides', to: '/learning', color: 'secondary' },
]

export default function HomePage() {
  return (
    <div className="flex flex-col pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center px-4 md:px-8 text-center overflow-hidden">
        {/* Background blurs */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-30">
          <div className="w-[800px] h-[800px] rounded-full bg-primary/10 blur-[100px] mix-blend-screen absolute" />
          <div className="w-[600px] h-[600px] rounded-full bg-secondary/10 blur-[80px] mix-blend-screen absolute translate-x-32 -translate-y-32" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8 flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-label-sm text-primary animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>v2.0 Beta Now Available</span>
          </div>

          {/* Headline */}
          <h1 className="text-display-lg text-on-surface animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Master Algorithms through{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Visualization.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-body-lg text-on-surface-variant max-w-2xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            The ultimate playground for developers to see, learn, and master data structures. High-performance, interactive, and built for modern minds.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link
              to="/sorting"
              className="bg-primary text-on-primary text-body-md px-8 py-4 rounded-xl font-semibold glow-button flex items-center justify-center gap-2"
            >
              Start Visualizing
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
            <Link
              to="/learning"
              className="glass-panel text-on-surface text-body-md px-8 py-4 rounded-xl font-semibold hover:bg-surface-bright transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">terminal</span>
              Browse Algorithms
            </Link>
          </div>
        </div>

        {/* Decorative Bars */}
        <div className="relative z-10 mt-16 w-full max-w-5xl h-64 glass-panel rounded-2xl overflow-hidden hidden md:block animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <div className="absolute inset-0 flex items-end justify-center gap-[2px] p-8 opacity-70">
            {[12, 24, 32, 16, 40, 8, 20, 36, 28, 44, 14, 30, 22, 38, 10, 34, 18, 42, 26, 46].map((h, i) => {
              const barColor = i === 4 ? { bg: '#adc6ff', shadow: '0 0 12px rgba(173,198,255,0.8)' }
                : i === 2 || i === 3 ? { bg: '#d0bcff', shadow: 'none' }
                : i === 6 || i === 7 ? { bg: '#4edea3', shadow: 'none' }
                : { bg: `rgba(173,198,255,${0.3 + (i % 5) * 0.15})`, shadow: 'none' }
              return (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm transition-all duration-500"
                  style={{ height: `${(h / 46) * 100}%`, backgroundColor: barColor.bg, boxShadow: barColor.shadow }}
                />
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-24 px-4 md:px-8 bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-headline-lg text-center mb-16">High-Fidelity Learning.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => {
              const colorMap = { primary: '#adc6ff', secondary: '#d0bcff', tertiary: '#4edea3' }
              const c = colorMap[feature.color] || colorMap.primary
              return (
                <div
                  key={feature.title}
                  className={`glass-panel p-8 rounded-2xl flex flex-col relative overflow-hidden group ${feature.span || ''}`}
                >
                  <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[60px] transition-opacity group-hover:opacity-100 opacity-50" style={{ backgroundColor: c, opacity: 0.05 }} />
                  <span className="material-symbols-outlined mb-4" style={{ color: c, fontSize: feature.span ? '40px' : '32px' }}>
                    {feature.icon}
                  </span>
                  <h3 className={`text-headline-md mb-2 ${feature.span ? '' : 'text-[20px]'}`}>{feature.title}</h3>
                  <p className="text-on-surface-variant text-body-md max-w-md">{feature.description}</p>
                  {feature.chips && (
                    <div className="mt-8 bg-surface border border-outline-variant/30 rounded-xl p-4 flex gap-4 text-code-md w-max">
                      {feature.chips.map((chip) => (
                        <span key={chip} className="bg-surface-bright px-2 py-1 rounded text-primary">{chip}</span>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Visualizer Cards */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-headline-lg text-center mb-4">Explore Visualizers</h2>
          <p className="text-body-lg text-on-surface-variant text-center mb-16 max-w-2xl mx-auto">
            Dive into interactive visualizations for every major data structure and algorithm.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visualizers.map((viz) => {
              const colorMap = { primary: '#adc6ff', secondary: '#d0bcff', tertiary: '#4edea3' }
              const c = colorMap[viz.color] || colorMap.primary
              return (
                <Link
                  key={viz.title}
                  to={viz.to}
                  className="group glass-panel rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(173,198,255,0.1)]"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ backgroundColor: `${c}15`, border: `1px solid ${c}30` }}>
                    <span className="material-symbols-outlined" style={{ color: c }}>{viz.icon}</span>
                  </div>
                  <h3 className="text-headline-md text-[20px] mb-1 group-hover:text-primary transition-colors">{viz.title}</h3>
                  <p className="text-on-surface-variant text-body-md text-sm">{viz.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-label-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
