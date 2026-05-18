import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="w-full bg-surface border-t border-outline-variant/10">
      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-8 py-12 gap-6 max-w-[1440px] mx-auto">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link to="/" className="text-headline-md font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined">account_tree</span>
            DSAVision
          </Link>
          <p className="text-body-md text-on-surface-variant">
            © 2024 DSAVision. Powered by DSAVision.
          </p>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap justify-center gap-6">
          {['Documentation', 'Changelog', 'Status', 'Contact'].map((label) => (
            <a
              key={label}
              href="#"
              className="text-body-md text-on-surface-variant hover:text-tertiary transition-colors duration-200 opacity-80 hover:opacity-100"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
