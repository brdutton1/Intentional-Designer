import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/method', label: 'Method' },
  { to: '/inner-circle', label: 'Inner Circle' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Close the mobile dropdown whenever the route changes.
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal">
      <div className="flex items-center justify-between px-6 md:px-10 h-20">
        <Link
          to="/"
          className="font-display font-medium text-linen tracking-wide"
          style={{ fontSize: '20px' }}
        >
          The <span className="text-white">Intentional</span> Designer
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-body font-light text-linen text-sm tracking-widest uppercase hover:text-roseGold"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/inner-circle"
            className="font-body font-medium text-roseGold text-xs tracking-widest uppercase border border-roseGold px-5 py-3 hover:bg-roseGold hover:text-charcoal"
          >
            Apply Now
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-linen"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-charcoal border-t border-roseGold/30">
          <nav className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="font-body font-light text-linen text-sm tracking-widest uppercase px-6 py-5 border-b border-linen/10"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/inner-circle"
              className="font-body font-medium text-roseGold text-xs tracking-widest uppercase px-6 py-6 border-t border-roseGold"
            >
              Apply Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
