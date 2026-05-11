import { Link } from 'react-router-dom'
import { useState } from 'react'

const exploreLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/ingredients', label: 'Ingredients' },
]

const ingredients = [
  { to: '/ingredients', label: 'Ashwagandha' },
  { to: '/ingredients', label: 'Saffron Essence' },
  { to: '/ingredients', label: 'Bakuchiol' },
  { to: '/ingredients', label: 'Neem & Tulsi' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-surface-container w-full rounded-t-3xl mt-20">
      <div className="container-main grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <Link to="/" className="font-display text-headline-lg text-primary block mb-4">
            TWAKSAAR
          </Link>
          <p className="font-body text-body-md text-on-surface-variant italic mb-4">
            "The essence of pure skin."
          </p>
          <p className="font-body text-body-md text-on-surface-variant">
            Merging ancestral Ayurveda with contemporary scientific precision to unlock your skin's innate luminosity.
          </p>
          <div className="flex gap-4 mt-5">
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors" aria-label="Instagram">
              <span className="material-symbols-outlined">photo_camera</span>
            </a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors" aria-label="Twitter">
              <span className="material-symbols-outlined">brand_awareness</span>
            </a>
          </div>
        </div>

        {/* Explore */}
        <div className="flex flex-col gap-3">
          <h4 className="font-body text-label-lg text-primary uppercase tracking-widest mb-1">Explore</h4>
          {exploreLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="font-body text-body-md text-on-surface-variant hover:text-primary hover:translate-x-1 transition-all duration-200 inline-block"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Ingredients */}
        <div className="flex flex-col gap-3">
          <h4 className="font-body text-label-lg text-primary uppercase tracking-widest mb-1">Ingredients</h4>
          {ingredients.map(({ to, label }) => (
            <Link
              key={label}
              to={to}
              className="font-body text-body-md text-on-surface-variant hover:text-primary hover:translate-x-1 transition-all duration-200 inline-block"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-body text-label-lg text-primary uppercase tracking-widest mb-3">Newsletter</h4>
          <p className="font-body text-body-md text-on-surface-variant mb-4">
            Join our circle for ritual updates and Ayurvedic wisdom.
          </p>
          {subscribed ? (
            <div className="bg-tertiary-container text-on-tertiary-container px-4 py-3 rounded-lg font-body text-body-md">
              ✓ Welcome to the wisdom circle!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="bg-surface-container-high border-none rounded-l-lg px-4 py-2.5 w-full font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-tertiary"
              />
              <button
                type="submit"
                className="bg-primary text-on-primary px-4 rounded-r-lg hover:bg-secondary transition-colors flex items-center"
                aria-label="Subscribe"
              >
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-outline-variant/20 py-5">
        <div className="container-main flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="font-body text-label-lg text-on-surface-variant">
            © 2024 TWAKSAAR. Rooted in Ayurveda. Made in India.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-body text-label-lg text-on-surface-variant hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-body text-label-lg text-on-surface-variant hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="font-body text-label-lg text-on-surface-variant hover:text-primary transition-colors">
              Shipping & Returns
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
