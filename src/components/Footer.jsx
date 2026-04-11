import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-linen">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-6 md:px-10 py-16">
        {/* Left: wordmark + tagline */}
        <div>
          <div className="font-display font-medium text-linen text-xl tracking-wide">
            The <span className="text-white">Intentional</span> Designer
          </div>
          <p className="mt-6 font-body font-light text-stone text-sm leading-relaxed max-w-xs">
            For the designer who still has the calling.
          </p>
          <div className="mt-8 font-display text-roseGold tracking-[0.4em] text-xs">
            T I D
          </div>
        </div>

        {/* Center: nav links */}
        <div className="md:flex md:justify-center">
          <nav className="flex flex-col gap-4">
            <div className="font-body text-roseGold text-[10px] tracking-[0.3em] uppercase mb-2">
              Navigate
            </div>
            <Link
              to="/"
              className="font-body font-light text-linen text-sm tracking-wide hover:text-roseGold"
            >
              Home
            </Link>
            <Link
              to="/method"
              className="font-body font-light text-linen text-sm tracking-wide hover:text-roseGold"
            >
              The Method
            </Link>
            <Link
              to="/inner-circle"
              className="font-body font-light text-linen text-sm tracking-wide hover:text-roseGold"
            >
              Inner Circle
            </Link>
          </nav>
        </div>

        {/* Right: copyright + instagram */}
        <div className="md:flex md:justify-end">
          <div className="flex flex-col gap-4 md:items-end">
            <div className="font-body text-roseGold text-[10px] tracking-[0.3em] uppercase mb-2">
              Connect
            </div>
            <a
              href="https://instagram.com/theintentionaldesigner"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body font-light text-linen text-sm tracking-wide hover:text-roseGold"
            >
              @theintentionaldesigner
            </a>
            <div className="font-body font-light text-stone text-xs tracking-wide mt-4">
              &copy; {year} The Intentional Designer&trade;
            </div>
            <div className="font-body font-light text-stone text-xs tracking-wide">
              All rights reserved.
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 1px rule in rose gold */}
      <div className="h-px w-full bg-roseGold" />
    </footer>
  )
}
