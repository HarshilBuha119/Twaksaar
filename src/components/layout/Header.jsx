import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/ingredients', label: 'Ingredients' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [cartCount] = useState(0)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/95 backdrop-blur-md shadow-sm border-b border-outline-variant/30'
          : 'bg-surface/80 backdrop-blur-sm'
      }`}
    >
      <nav className="container-main h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-headline-md tracking-widest text-primary hover:text-secondary transition-colors"
        >
          TWAKSAAR
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `font-body text-label-lg tracking-widest uppercase transition-colors ${
                  isActive
                    ? 'text-primary font-bold border-b-2 border-tertiary pb-0.5'
                    : 'text-on-surface-variant hover:text-primary'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <button
            className="relative p-2 text-on-surface-variant hover:text-primary transition-colors"
            aria-label="Shopping cart"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-tertiary text-on-tertiary text-xs rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>

          {/* Amazon CTA */}
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-lg font-body text-label-lg hover:bg-secondary active:scale-95 transition-all duration-200"
          >
            Shop on Amazon
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-on-surface-variant hover:text-primary transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-surface border-t border-outline-variant/20`}
      >
        <div className="container-main py-4 flex flex-col gap-1">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `py-3 px-4 rounded-lg font-body text-body-md transition-colors ${
                  isActive
                    ? 'bg-primary-container text-primary font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <a
            href="#"
            className="mt-2 text-center bg-primary text-on-primary py-3 px-4 rounded-lg font-body text-label-lg"
          >
            Shop on Amazon
          </a>
        </div>
      </div>
    </header>
  )
}
