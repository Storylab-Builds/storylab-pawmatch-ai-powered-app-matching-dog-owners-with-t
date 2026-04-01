import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, PawPrint, Search, LayoutDashboard, Dog } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const NAV_LINKS = [
  { to: '/search', label: 'Find Sitters', icon: Search },
  { to: '/dog-profile', label: 'My Dogs', icon: Dog },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
]

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" aria-label="PawMatch home">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <PawPrint className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="font-heading text-xl text-text group-hover:text-primary transition-colors">
              PawMatch
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(link => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActive(link.to) ? 'page' : undefined}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-heading transition-all ${
                  isActive(link.to)
                    ? 'bg-primary-50 text-primary'
                    : 'text-text-muted hover:text-text hover:bg-surface'
                }`}
              >
                <link.icon className="w-4 h-4" aria-hidden="true" />
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Auth buttons (desktop) */}
          <div className="hidden md:flex items-center gap-2">
            <button className="px-4 py-2 text-sm font-heading text-text-muted hover:text-text transition-colors">
              Log In
            </button>
            <button className="px-5 py-2 text-sm font-heading bg-primary text-white rounded-xl hover:bg-primary-600 transition-colors">
              Sign Up
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-surface transition-colors"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="w-5 h-5 text-text" aria-hidden="true" /> : <Menu className="w-5 h-5 text-text" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              role="navigation"
              aria-label="Mobile navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-border/50"
            >
              <div className="px-4 py-4 space-y-1 bg-background">
                {NAV_LINKS.map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(link.to) ? 'page' : undefined}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-heading transition-all ${
                      isActive(link.to)
                        ? 'bg-primary-50 text-primary'
                        : 'text-text-muted hover:bg-surface'
                    }`}
                  >
                    <link.icon className="w-4 h-4" aria-hidden="true" />
                    {link.label}
                  </Link>
                ))}
                <hr className="border-border my-2" />
                <div className="flex gap-2 pt-1">
                  <button className="flex-1 py-2.5 text-sm font-heading text-text-muted border border-border rounded-xl hover:border-primary/50 transition-colors">
                    Log In
                  </button>
                  <button className="flex-1 py-2.5 text-sm font-heading bg-primary text-white rounded-xl hover:bg-primary-600 transition-colors">
                    Sign Up
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border mt-16" aria-label="Site footer">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-3" aria-label="PawMatch home">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <PawPrint className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <span className="font-heading text-lg text-text">PawMatch</span>
              </Link>
              <p className="text-sm text-text-muted leading-relaxed">
                AI-powered pet sitter matching for breed-specific, personalized care.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-heading text-sm text-text mb-3">For Owners</h3>
              <ul className="space-y-2">
                <li><Link to="/search" className="text-sm text-text-muted hover:text-primary transition-colors">Find a Sitter</Link></li>
                <li><Link to="/dog-profile" className="text-sm text-text-muted hover:text-primary transition-colors">Add Your Dog</Link></li>
                <li><Link to="/dashboard" className="text-sm text-text-muted hover:text-primary transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-sm text-text mb-3">For Sitters</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-text-muted hover:text-primary transition-colors">Become a Sitter</a></li>
                <li><a href="#" className="text-sm text-text-muted hover:text-primary transition-colors">Resources</a></li>
                <li><a href="#" className="text-sm text-text-muted hover:text-primary transition-colors">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-sm text-text mb-3">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-text-muted hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="text-sm text-text-muted hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="text-sm text-text-muted hover:text-primary transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>

          <hr className="border-border my-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-text-light">&copy; 2026 PawMatch. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-text-light hover:text-primary transition-colors" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="text-text-light hover:text-primary transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="#" className="text-text-light hover:text-primary transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
