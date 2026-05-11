import { Link } from 'react-router-dom'
import { StarRating, SectionLabel, DividerLine, Icon } from '../ui/index'
import { formatPrice } from '../../lib/format'

// ── HeroSection ───────────────────────────────────────────────
export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden botanical-dot-bg">
      {/* Decorative gradient blob */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-surface-container-low/80 to-transparent pointer-events-none" />

      <div className="container-main grid lg:grid-cols-2 gap-12 items-center py-20">
        {/* Text */}
        <div className="z-10 animate-[fadeUp_0.7s_ease-out_0.1s_both]">
          <SectionLabel>Ancient Ayurveda</SectionLabel>
          <h1 className="font-display text-display-mobile md:text-display-lg text-on-surface leading-tight mt-4 mb-6">
            Ancient Wisdom.
            <br />
            <span className="text-secondary italic">Modern Glow.</span>
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mb-8 max-w-lg">
            Skincare rooted in 5000 years of Ayurvedic tradition. Discover rituals that harmonize your skin's natural intelligence with the purity of Earth's botanical treasures.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/products"
              className="bg-primary text-on-primary px-8 py-4 rounded-xl font-body text-label-lg shadow-lg shadow-primary/20 hover:bg-secondary hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
            >
              Explore Our Rituals
            </Link>
            <Link
              to="/our-story"
              className="flex items-center gap-2 text-tertiary font-body text-label-lg group"
            >
              Our Story
              <Icon name="arrow_forward" className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative animate-[fadeIn_0.8s_ease-out_0.3s_both]">
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/15 relative">
            <img
              src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1200&q=80"
              alt="Ayurvedic skincare ritual with natural ingredients"
              className="w-full h-full object-cover"
            />
            {/* Floating badge */}
            <div className="absolute top-6 right-6 bg-tertiary-fixed text-on-tertiary-fixed px-4 py-1.5 rounded-full font-body text-label-lg shadow-md">
              Best Seller
            </div>
          </div>
          {/* Decorative eco icon */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 opacity-15 pointer-events-none">
            <Icon name="eco" className="text-[120px] text-primary" />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Certifications Bar ─────────────────────────────────────────
export function CertificationsBar() {
  const certs = [
    { icon: 'verified', label: 'ISO 9001 Certified' },
    { icon: 'public', label: 'Made in India' },
    { icon: 'cruelty_free', label: 'Cruelty Free' },
    { icon: 'recycling', label: '100% Recyclable' },
  ]
  return (
    <section className="bg-surface border-y border-outline-variant/30 py-5">
      <div className="container-main flex flex-wrap justify-center items-center gap-8 opacity-60 hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0">
        {certs.map(({ icon, label }) => (
          <div key={label} className="flex items-center gap-2">
            <Icon name={icon} className="text-3xl text-primary" />
            <span className="font-body text-label-lg text-on-surface">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── WhyTwaksaar ───────────────────────────────────────────────
export function WhyTwaksaar() {
  const cards = [
    {
      icon: 'medication',
      title: '12 Sacred Herbs',
      desc: 'A proprietary blend of rare botanicals harvested according to lunar cycles for maximum potency.',
      bg: 'bg-secondary-container/30',
    },
    {
      icon: 'water_drop',
      title: 'Deep Cleansing',
      desc: "Gentle, soap-free formulas that remove impurities without stripping away the skin's essential protective oils (Ojas).",
      bg: 'bg-surface-container-high',
    },
    {
      icon: 'wb_sunny',
      title: 'Skin Brightening',
      desc: 'Harness the natural power of Saffron and Licorice to reveal a radiant, even-toned complexion.',
      bg: 'bg-primary-container/40',
    },
  ]
  return (
    <section className="py-20 bg-surface-container-low relative">
      <div className="container-main">
        <div className="text-center mb-14">
          <SectionLabel>The Difference</SectionLabel>
          <h2 className="font-display text-headline-lg text-on-surface mt-3 mb-4">Why TWAKSAAR?</h2>
          <DividerLine className="mx-auto" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map(({ icon, title, desc, bg }, i) => (
            <div
              key={title}
              className={`${bg} linen-texture p-8 rounded-2xl border border-outline-variant/20 hover:shadow-lg hover:shadow-primary/8 transition-all duration-300 group`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-surface rounded-full flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <Icon name={icon} className="text-primary text-3xl" />
              </div>
              <h3 className="font-display text-headline-md text-on-surface mb-3">{title}</h3>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── FeaturedProduct ───────────────────────────────────────────
export function FeaturedProduct({ product }) {
  if (!product) return null
  const { slug, name, description, price, originalPrice, image } = product
  return (
    <section className="py-20 overflow-hidden">
      <div className="container-main grid lg:grid-cols-2 gap-20 items-center">
        {/* Image */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute inset-0 bg-secondary-fixed-dim/20 rounded-full scale-150 blur-3xl -z-10" />
          <img
            src={image}
            alt={name}
            className="w-full max-w-md mx-auto drop-shadow-2xl rounded-2xl"
          />
          <div className="absolute top-0 right-0 bg-tertiary-fixed text-on-tertiary-fixed px-4 py-1.5 rounded-full font-body text-label-lg shadow-sm">
            Best Seller
          </div>
        </div>

        {/* Details */}
        <div className="order-1 lg:order-2">
          <SectionLabel>Featured Ritual</SectionLabel>
          <h2 className="font-display text-display-mobile md:text-display-lg text-on-surface mt-4 mb-6">
            {name}
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant mb-8">{description}</p>
          <ul className="space-y-4 mb-10">
            {[
              'Pure Mysore Sandalwood extract',
              'Saffron oil for natural luminescence',
              'Free from sulfates, parabens, and synthetic fragrance',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Icon name="check_circle" className="text-tertiary flex-shrink-0" />
                <span className="font-body text-body-md text-on-surface">{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-6">
            <Link
              to={`/products/${slug}`}
              className="bg-primary text-on-primary px-8 py-4 rounded-xl font-body text-label-lg hover:bg-secondary hover:-translate-y-0.5 active:scale-95 transition-all duration-200 shadow-md"
            >
              Add to Ritual
            </Link>
            <div>
              {originalPrice && (
                <span className="font-body text-body-md text-outline line-through block">
                  {formatPrice(originalPrice)}
                </span>
              )}
              <span className="font-display text-headline-md text-on-surface">
                {formatPrice(price)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Testimonials ──────────────────────────────────────────────
export function Testimonials({ testimonials }) {
  return (
    <section className="py-20 bg-surface-dim/10">
      <div className="container-main">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <SectionLabel>Community</SectionLabel>
            <h2 className="font-display text-headline-lg text-on-surface mt-3">The Glow Report</h2>
            <p className="font-body text-body-md text-on-surface-variant mt-2">
              Real stories from the TWAKSAAR community.
            </p>
          </div>
          <div className="bg-surface/80 backdrop-blur px-5 py-3 rounded-xl flex items-center gap-3 border border-outline-variant/30">
            <span className="font-body text-label-lg text-on-surface-variant">As Seen on Amazon</span>
            <StarRating rating={4.8} size="sm" />
            <span className="font-body text-label-lg text-outline">4.8/5</span>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map(({ id, name, initials, rating, text, verified, color }) => (
            <div
              key={id}
              className="bg-surface p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <StarRating rating={rating} size="sm" />
              <p className="font-body text-body-md text-on-surface mt-4 mb-5 italic leading-relaxed">
                "{text}"
              </p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center font-bold font-body text-label-lg flex-shrink-0`}>
                  {initials}
                </div>
                <div>
                  <h5 className="font-body text-label-lg text-on-surface">{name}</h5>
                  {verified && (
                    <span className="font-body text-xs text-on-surface-variant">Verified Buyer</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
