import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/sorting', label: 'Algorithms' },
  { to: '/sorting', label: 'Visualizer' },
  { to: '/learning', label: 'Learning' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="bg-surface/80 backdrop-blur-xl fixed top-0 w-full z-50 border-b border-outline-variant/20 shadow-[0_8px_32px_rgba(173,198,255,0.08)]">
      <div className="flex justify-between items-center px-4 md:px-8 h-16 w-full max-w-[1440px] mx-auto">
        {/* Brand */}
        <Link
          to="/"
          className="text-headline-md font-bold tracking-tight text-primary flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
            account_tree
          </span>
          DSAVision
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-body-md font-medium px-3 py-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'text-primary font-bold border-b-2 border-primary'
                    : 'text-on-surface-variant hover:text-primary hover:bg-white/5'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex">
          <Link
            to="/sorting"
            className="text-label-sm bg-primary text-on-primary px-4 py-2 rounded-lg font-medium glow-button flex items-center gap-2"
          >
            Get Started
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-on-surface-variant hover:text-primary p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-container border-t border-outline-variant/20 px-4 py-4 space-y-2 animate-fade-in-up">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block text-body-md font-medium px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'text-primary bg-primary/10'
                    : 'text-on-surface-variant hover:text-primary hover:bg-white/5'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/sorting"
            onClick={() => setMobileOpen(false)}
            className="block text-label-sm bg-primary text-on-primary px-4 py-2 rounded-lg font-medium text-center mt-2"
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  )
}
