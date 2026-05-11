import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/products/ProductCard'
import { fetchCategories, fetchProducts } from '../lib/storefrontData'
import { FALLBACK_IMAGE, handleImageError } from '../lib/image'
import { SectionLabel } from '../components/ui/index'

const doshaFilters = [
  { id: 'all', label: 'All Doshas' },
  { id: 'Vata', label: 'Vata (Dry)' },
  { id: 'Pitta', label: 'Pitta (Sensitive)' },
  { id: 'Kapha', label: 'Kapha (Oily)' },
  { id: 'Tridoshic', label: 'Tridoshic (All)' },
]

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([{ id: 'all', label: 'All Products' }])
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeDosha, setActiveDosha] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ])
        if (!isMounted) return
        setProducts(productsData)
        setCategories([{ id: 'all', label: 'All Products' }, ...categoriesData])
      } catch (err) {
        if (!isMounted) return
        setError(err?.message || 'Unable to load products.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    load()
    return () => {
      isMounted = false
    }
  }, [])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory
      const doshaValue = p.dosha || ''
      const doshaMatch = activeDosha === 'all' || doshaValue.includes(activeDosha)
      return catMatch && doshaMatch
    })
  }, [products, activeCategory, activeDosha])

  // Group by category for section headers
  const grouped = useMemo(() => {
    if (activeCategory !== 'all') {
      return [{
        id: activeCategory,
        label: categories.find((c) => c.id === activeCategory)?.label || activeCategory,
        items: filtered,
      }]
    }
    const map = {}
    filtered.forEach((p) => {
      if (!map[p.category]) {
        map[p.category] = { id: p.category, label: p.categoryLabel || p.category, items: [] }
      }
      map[p.category].items.push(p)
    })
    return Object.values(map)
  }, [filtered, categories, activeCategory])

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative px-gutter py-20 overflow-hidden botanical-dot-bg">
        <div className="container-main text-center relative z-10">
          <SectionLabel>Ancestral Modernity</SectionLabel>
          <h1 className="font-display text-display-mobile md:text-display-lg text-on-surface mt-4 mb-5">
            Ayurvedic Essentials
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Rituals crafted with botanical precision to awaken your natural radiance. Rooted in ancient wisdom, refined for the modern soul.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="container-main my-8">
        <div className="bg-surface-container-low rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-end md:items-center justify-between">
          <div className="flex flex-wrap gap-4">
            {/* Category Filter */}
            <div className="space-y-1">
              <label className="font-body text-label-lg text-on-surface-variant block">Category</label>
              <div className="flex flex-wrap gap-2">
                {categories.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setActiveCategory(id)}
                    className={`px-4 py-1.5 rounded-full font-body text-label-lg transition-all ${
                      activeCategory === id
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dosha Filter */}
            <div className="space-y-1">
              <label className="font-body text-label-lg text-on-surface-variant block">Dosha</label>
              <div className="flex flex-wrap gap-2">
                {doshaFilters.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setActiveDosha(id)}
                    className={`px-4 py-1.5 rounded-full font-body text-label-lg transition-all ${
                      activeDosha === id
                        ? 'bg-tertiary text-on-tertiary shadow-sm'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="font-body text-label-lg text-outline whitespace-nowrap">
            Showing {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>
      </section>

      {/* Product Sections */}
      <div className="container-main pb-20 space-y-16">
        {loading ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-outline-variant">hourglass_empty</span>
            <p className="font-display text-headline-md text-on-surface-variant mt-4">Loading products...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-outline-variant">error</span>
            <p className="font-display text-headline-md text-on-surface-variant mt-4">Unable to load products.</p>
            <p className="font-body text-body-md text-on-surface-variant mt-2">{error}</p>
          </div>
        ) : grouped.length === 0 ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-outline-variant">search_off</span>
            <p className="font-display text-headline-md text-on-surface-variant mt-4">No products match your filters.</p>
            <button
              onClick={() => { setActiveCategory('all'); setActiveDosha('all') }}
              className="mt-6 text-tertiary font-body text-label-lg underline underline-offset-4"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          grouped.map(({ id, label, items }) => (
            <div key={id}>
              <div className="flex items-baseline justify-between mb-8 border-b border-outline-variant/30 pb-3">
                <h2 className="font-display text-headline-lg text-on-surface">{label}</h2>
                <span className="font-body text-label-lg text-tertiary">{items.length} products</span>
              </div>
              {/* Feature the first product of face cleansers differently */}
              {id === 'face-cleansers' && items.length >= 3 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {items.map((p) => <ProductCard key={p.id} product={p} layout="featured" />)}
                </div>
              ) : id === 'artisan-soaps' ? (
                <SoapsLayout items={items} />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((p) => <ProductCard key={p.id} product={p} layout="compact" />)}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

// ── Artisan Soaps asymmetric bento layout
function SoapsLayout({ items }) {
  const [main, ...rest] = items
  if (!main) return null
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
      {/* Large featured card */}
      <div className="md:col-span-2 group relative bg-surface-container linen-texture rounded-3xl overflow-hidden p-7 flex flex-col justify-between h-[480px] hover:shadow-xl transition-all duration-300">
        <div className="relative z-10">
          <span className="font-body text-label-lg text-tertiary mb-1 block">Bestseller</span>
          <h3 className="font-display text-headline-lg text-on-surface mb-3">{main.name}</h3>
          <p className="font-body text-body-md text-on-surface-variant max-w-xs">{main.description}</p>
        </div>
        <img
          src={main.image || FALLBACK_IMAGE}
          alt={main.name}
          className="absolute bottom-0 right-0 w-2/3 h-2/3 object-cover object-bottom-right group-hover:scale-105 transition-transform duration-700 opacity-90 rounded-xl"
          onError={handleImageError}
        />
        <div className="mt-auto relative z-10">
          <span className="block font-display text-headline-md text-on-surface mb-4">
            ₹{main.price.toLocaleString('en-IN')}
          </span>
          <a
            href={`/products/${main.slug}`}
            className="bg-secondary text-on-primary font-body text-label-lg px-7 py-3 rounded-xl hover:bg-primary transition-all active:scale-95 inline-block"
          >
            Add to Bag
          </a>
        </div>
      </div>

      {/* Smaller cards */}
      {rest.map((p) => (
        <div
          key={p.id}
          className="group relative bg-secondary-container linen-texture rounded-3xl overflow-hidden p-5 flex flex-col h-[480px] hover:shadow-lg transition-all duration-300"
        >
          <img
            src={p.image || FALLBACK_IMAGE}
            alt={p.name}
            className="w-full h-44 object-cover rounded-xl mb-4 group-hover:scale-105 transition-transform duration-500"
            onError={handleImageError}
          />
          <h3 className="font-display text-headline-md text-on-surface mb-1">{p.name}</h3>
          <p className="font-body text-body-md text-on-surface-variant mb-4 flex-1 line-clamp-3">{p.description}</p>
          <div className="flex justify-between items-center mt-auto">
            <span className="font-body text-label-lg text-on-surface">₹{p.price.toLocaleString('en-IN')}</span>
            <button className="material-symbols-outlined bg-surface text-on-surface p-2 rounded-full shadow-sm hover:text-tertiary transition-colors">
              add_shopping_cart
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
