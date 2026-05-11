import { useEffect, useMemo, useState } from 'react'
import { HeroSection, CertificationsBar, WhyTwaksaar, FeaturedProduct, Testimonials } from '../components/home/HomeSections'
import ProductCard from '../components/products/ProductCard'
import { fetchIngredients, fetchProducts, fetchTestimonials } from '../lib/storefrontData'
import { Link } from 'react-router-dom'
import { SectionLabel } from '../components/ui/index'

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const [ingredients, setIngredients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const [productsData, testimonialsData, ingredientsData] = await Promise.all([
          fetchProducts(),
          fetchTestimonials(3),
          fetchIngredients(),
        ])
        if (!isMounted) return
        setProducts(productsData)
        setTestimonials(testimonialsData)
        setIngredients(ingredientsData)
      } catch (err) {
        if (!isMounted) return
        setError(err?.message || 'Unable to load home data.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    load()
    return () => {
      isMounted = false
    }
  }, [])

  const featuredProducts = useMemo(
    () => products.filter((p) => p.featured).slice(0, 3),
    [products],
  )
  const heroProd = useMemo(
    () => products.find((p) => p.featured) || products[0] || null,
    [products],
  )
  const ingredientNames = useMemo(
    () => ingredients.slice(0, 6).map((herb) => herb.name),
    [ingredients],
  )

  return (
    <div className="page-enter">
      <HeroSection />
      <CertificationsBar />
      <WhyTwaksaar />
      <FeaturedProduct product={heroProd} />

      {/* Featured Products Grid */}
      <section className="py-20 bg-surface-container-low">
        <div className="container-main">
          <div className="flex items-end justify-between mb-12">
            <div>
              <SectionLabel>Our Collection</SectionLabel>
              <h2 className="font-display text-headline-lg text-on-surface mt-3">
                Sacred Essentials
              </h2>
            </div>
            <Link
              to="/products"
              className="font-body text-label-lg text-tertiary hover:underline underline-offset-4 flex items-center gap-1"
            >
              View All
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading ? (
              <div className="md:col-span-3 text-center py-12">
                <span className="material-symbols-outlined text-6xl text-outline-variant">hourglass_empty</span>
                <p className="font-display text-headline-md text-on-surface-variant mt-4">Loading products...</p>
              </div>
            ) : error ? (
              <div className="md:col-span-3 text-center py-12">
                <span className="material-symbols-outlined text-6xl text-outline-variant">error</span>
                <p className="font-display text-headline-md text-on-surface-variant mt-4">Unable to load products.</p>
                <p className="font-body text-body-md text-on-surface-variant mt-2">{error}</p>
              </div>
            ) : featuredProducts.length === 0 ? (
              <div className="md:col-span-3 text-center py-12">
                <p className="font-body text-body-md text-on-surface-variant">No products available yet.</p>
              </div>
            ) : (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} layout="featured" />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Ingredients Teaser */}
      <section className="py-20 overflow-hidden relative">
        <div className="absolute inset-0 botanical-dot-bg pointer-events-none" />
        <div className="container-main grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <SectionLabel>The Science of Plants</SectionLabel>
            <h2 className="font-display text-headline-lg md:text-display-mobile text-on-surface mt-4 mb-6">
              The Power of 12 Sacred Herbs
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant mb-8 max-w-lg">
              Rooted in 5,000-year-old Ayurvedic tradition, our signature blend harmonizes twelve potent botanicals selected to balance your unique Dosha and restore your skin's ancestral glow.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {loading ? (
                <p className="font-body text-body-md text-on-surface-variant">Loading herbs...</p>
              ) : error ? (
                <p className="font-body text-body-md text-on-surface-variant">Unable to load herbs.</p>
              ) : ingredientNames.length === 0 ? (
                <p className="font-body text-body-md text-on-surface-variant">No herbs available yet.</p>
              ) : (
                ingredientNames.map((herb) => (
                  <div key={herb} className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-tertiary text-sm">eco</span>
                    <span className="font-body text-body-md text-on-surface-variant">{herb}</span>
                  </div>
                ))
              )}
            </div>
            <Link
              to="/ingredients"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-xl font-body text-label-lg hover:bg-secondary hover:-translate-y-0.5 active:scale-95 transition-all duration-200 shadow-md"
            >
              Explore All 12 Herbs
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&q=80"
              alt="Turmeric roots"
              className="rounded-2xl aspect-square object-cover shadow-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=600&q=80"
              alt="Ayurvedic herbs"
              className="rounded-2xl aspect-square object-cover shadow-lg mt-8"
            />
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80"
              alt="Herbal skincare ingredients"
              className="rounded-2xl aspect-square object-cover shadow-lg -mt-8"
            />
            <img
              src="https://images.unsplash.com/photo-1599059813005-11265ba4b4ce?w=600&q=80"
              alt="Sandalwood"
              className="rounded-2xl aspect-square object-cover shadow-lg"
            />
          </div>
        </div>
      </section>

      <Testimonials testimonials={testimonials} />
    </div>
  )
}
