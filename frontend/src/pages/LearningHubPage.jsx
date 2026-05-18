import { Link } from 'react-router-dom'

const sidebarModules = [
  { label: 'Introduction', icon: 'play_circle', completed: true },
  { label: 'Big O Theory', icon: 'functions', completed: true },
  { label: 'Sorting Basics', icon: 'sort', current: true, children: ['Bubble Sort', 'Insertion Sort', 'Selection Sort'] },
  { label: 'Advanced Graphs', icon: 'account_tree' },
  { label: 'Dynamic Programming', icon: 'lock', locked: true },
]

export default function LearningHubPage() {
  return (
    <div className="flex pt-16 min-h-screen">
      {/* Sidebar */}
      <aside className="w-80 hidden lg:flex flex-col border-r border-outline-variant/10 bg-surface-container-lowest overflow-y-auto h-[calc(100vh-4rem)] sticky top-16 shrink-0 py-6 px-4">
        <div className="mb-8 px-2">
          <h2 className="text-headline-md text-on-surface mb-2">Data Structures & Algorithms</h2>
          <p className="text-body-md text-on-surface-variant">Master the fundamentals through interactive visualization.</p>
        </div>

        {/* Progress Widget */}
        <div className="bg-surface-container-low rounded-xl p-4 border border-outline-variant/20 mb-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="flex justify-between items-end mb-2 relative z-10">
            <div>
              <span className="text-label-sm text-on-surface-variant uppercase tracking-wider block mb-1">Course Progress</span>
              <span className="text-headline-md text-primary font-bold">34%</span>
            </div>
            <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
          </div>
          <div className="w-full bg-surface-bright h-2 rounded-full overflow-hidden relative z-10">
            <div className="bg-primary h-full rounded-full w-[34%] shadow-[0_0_8px_rgba(173,198,255,0.8)]" />
          </div>
          <p className="text-label-sm text-on-surface-variant mt-3 relative z-10">4/12 Modules Completed</p>
        </div>

        {/* Navigation */}
        <nav className="flex-grow">
          <ul className="space-y-1">
            {sidebarModules.map((mod) => (
              <li key={mod.label}>
                <a href="#" className={`flex items-center justify-between px-3 py-2 rounded-lg transition-colors text-body-md ${
                  mod.current ? 'bg-primary/10 text-primary font-medium border-l-2 border-primary relative overflow-hidden'
                  : mod.locked ? 'text-outline cursor-not-allowed'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}>
                  {mod.current && <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent" />}
                  <div className="flex items-center gap-3 relative z-10">
                    <span className={`material-symbols-outlined text-[18px] ${mod.current ? 'text-primary' : ''}`}
                      style={mod.current ? { fontVariationSettings: "'FILL' 1" } : {}}>{mod.icon}</span>
                    {mod.label}
                  </div>
                  {mod.completed && <span className="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>}
                  {mod.current && <span className="text-label-sm bg-primary text-on-primary-container px-2 py-0.5 rounded relative z-10">Current</span>}
                </a>
                {mod.children && mod.current && (
                  <div className="pl-10 pr-3 py-1 space-y-1 mt-1 border-l border-outline-variant/20 ml-[21px]">
                    {mod.children.map((child, i) => (
                      <a key={child} href="#" className={`block px-3 py-1.5 rounded text-body-md ${
                        i === 0 ? 'text-primary font-medium bg-surface-container' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                      } transition-colors`}>{child}</a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow px-4 md:px-8 py-8 md:py-12 max-w-4xl mx-auto w-full">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-label-sm text-on-surface-variant mb-6">
          <Link to="/learning" className="hover:text-primary transition-colors">Learning Hub</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span>Sorting Basics</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-primary">Bubble Sort</span>
        </div>

        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-label-sm bg-surface-container-high border border-outline-variant/30 text-on-surface px-2 py-1 rounded text-code-md">Algorithm</span>
            <span className="text-label-sm bg-error-container/20 border border-error/30 text-error px-2 py-1 rounded">O(n²) Time</span>
            <span className="text-label-sm bg-tertiary-container/20 border border-tertiary/30 text-tertiary px-2 py-1 rounded">O(1) Space</span>
          </div>
          <h1 className="text-display-lg text-on-surface mb-4">Bubble Sort</h1>
          <p className="text-body-lg text-on-surface-variant leading-relaxed">
            Bubble sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.
          </p>
        </header>

        {/* Visualizer Embed */}
        <section className="mb-12">
          <div className="rounded-xl border border-outline-variant/20 bg-surface-container overflow-hidden relative">
            <div className="bg-surface-container-low border-b border-outline-variant/20 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">visibility</span>
                <span className="text-label-sm text-on-surface font-medium">Interactive Visualizer</span>
              </div>
              <div className="flex items-center gap-3">
                <button className="text-on-surface-variant hover:text-primary transition-colors p-1">
                  <span className="material-symbols-outlined text-[20px]">speed</span>
                </button>
                <button className="text-on-surface-variant hover:text-primary transition-colors p-1">
                  <span className="material-symbols-outlined text-[20px]">refresh</span>
                </button>
              </div>
            </div>
            <div className="h-64 sm:h-80 w-full relative flex items-end justify-center gap-2 p-8" style={{ backgroundImage: 'radial-gradient(circle at center, rgba(173,198,255,0.05) 0%, transparent 70%)' }}>
              {[
                { v: 12, h: 30, state: 'default' },
                { v: 45, h: 70, state: 'default' },
                { v: 67, h: 85, state: 'compare' },
                { v: 23, h: 45, state: 'sorted' },
                { v: 89, h: 95, state: 'default' },
                { v: 92, h: 100, state: 'sorted' },
              ].map((bar, i) => (
                <div key={i} className={`w-8 md:w-12 rounded-t flex items-end justify-center pb-2 transition-all duration-300 ${
                  bar.state === 'compare' ? 'bg-primary/20 border-2 border-primary shadow-[0_0_16px_rgba(173,198,255,0.3)]'
                  : bar.state === 'sorted' ? 'bg-tertiary/10 border border-tertiary/50'
                  : 'bg-surface-bright border border-outline-variant/30'
                }`} style={{ height: `${bar.h}%` }}>
                  <span className={`text-label-sm ${
                    bar.state === 'compare' ? 'text-primary font-bold' : bar.state === 'sorted' ? 'text-tertiary' : 'text-on-surface-variant'
                  }`}>{bar.v}</span>
                </div>
              ))}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-surface-container-high/90 backdrop-blur-md rounded-full border border-outline-variant/30 px-6 py-2 flex items-center gap-4 shadow-lg">
                <button className="text-on-surface hover:text-primary transition-colors"><span className="material-symbols-outlined">skip_previous</span></button>
                <button className="text-on-surface hover:text-primary transition-colors scale-125"><span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span></button>
                <button className="text-on-surface hover:text-primary transition-colors"><span className="material-symbols-outlined">skip_next</span></button>
              </div>
            </div>
          </div>
          <p className="text-center text-label-sm text-on-surface-variant mt-3 italic">Interactive visualization of Bubble Sort swapping elements 67 and 23.</p>
        </section>

        {/* Content */}
        <div className="mb-12">
          <h2 className="text-headline-lg text-on-surface mt-8 mb-4">How it works</h2>
          <p className="text-body-md text-on-surface-variant mb-4 leading-relaxed">
            The algorithm gets its name from the way smaller or larger elements "bubble" to the top of the list. Because it only uses comparisons to operate on elements, it is a comparison sort. Although the algorithm is simple, it is too slow and impractical for most problems even when compared to insertion sort.
          </p>
          <ol className="text-body-md text-on-surface-variant list-decimal pl-5 space-y-2 mb-6">
            <li>Start at the beginning of the array.</li>
            <li>Compare the current element with the next element.</li>
            <li>If the current element is greater than the next element, swap them.</li>
            <li>Move to the next element and repeat step 2 until the end of the array is reached.</li>
            <li>Repeat steps 1-4 until no swaps are needed (the array is sorted).</li>
          </ol>
        </div>

        {/* Code Block */}
        <section className="mb-12">
          <div className="flex items-center justify-between bg-[#13141a] border border-outline-variant/20 border-b-0 rounded-t-xl px-4 py-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">code</span>
              <span className="text-label-sm text-on-surface-variant">python</span>
            </div>
            <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface text-label-sm transition-colors bg-surface-container px-2 py-1 rounded-md border border-outline-variant/10">
              <span className="material-symbols-outlined text-[14px]">content_copy</span> Copy
            </button>
          </div>
          <div className="bg-[#0D0F1A] border border-outline-variant/20 rounded-b-xl p-4 overflow-x-auto">
            <pre className="text-code-md text-on-surface leading-loose font-mono">
{`def bubble_sort(arr):
    n = len(arr)
    # Optimize by checking if any swap happened
    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr`}
            </pre>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-16 pt-8 border-t border-outline-variant/10">
          <a href="#" className="flex flex-col gap-1 group">
            <span className="text-label-sm text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">arrow_back</span> Previous
            </span>
            <span className="text-body-lg text-on-surface font-medium group-hover:text-primary transition-colors">Big O Theory</span>
          </a>
          <a href="#" className="flex flex-col gap-1 text-right group">
            <span className="text-label-sm text-on-surface-variant flex items-center gap-1 justify-end">
              Next <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </span>
            <span className="text-body-lg text-on-surface font-medium group-hover:text-primary transition-colors">Insertion Sort</span>
          </a>
        </div>
      </main>
    </div>
  )
}
