import { useEffect, useState } from 'react'
import { fetchIngredients } from '../lib/storefrontData'
import { SectionLabel } from '../components/ui/index'
import { Link } from 'react-router-dom'

const doshaColors = {
  Pitta: 'bg-tertiary-container text-on-tertiary-container',
  Vata: 'bg-primary-container text-on-primary-container',
  Kapha: 'bg-surface-dim text-on-surface-variant',
  Tridoshic: 'bg-secondary-fixed text-on-secondary-fixed',
}

export default function IngredientsPage() {
  const [ingredients, setIngredients] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchIngredients()
        if (!isMounted) return
        setIngredients(data)
        setSelected(null)
      } catch (err) {
        if (!isMounted) return
        setError(err?.message || 'Unable to load ingredients.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    load()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative px-gutter py-20 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute -top-10 -left-10 w-64 h-64 opacity-10 pointer-events-none rotate-12">
          <span className="material-symbols-outlined text-[200px] text-primary">eco</span>
        </div>
        <div className="absolute -bottom-20 -right-20 w-80 h-80 opacity-10 pointer-events-none -rotate-12">
          <span className="material-symbols-outlined text-[250px] text-primary">psychology_alt</span>
        </div>
        <div className="max-w-4xl z-10">
          <SectionLabel>Ancient Wisdom for Modern Skin</SectionLabel>
          <h1 className="font-display text-display-mobile md:text-display-lg text-on-surface mt-5 mb-5">
            The Power of 12 Sacred Herbs
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Rooted in the 5,000-year-old tradition of Ayurveda, our signature blend harmonizes twelve potent botanicals meticulously selected to balance your unique Dosha and restore your skin's ancestral glow.
          </p>
        </div>
      </section>

      {/* Ingredient Grid */}
      <section className="container-main pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {loading ? (
            <div className="col-span-full text-center py-16">
              <span className="material-symbols-outlined text-6xl text-outline-variant">hourglass_empty</span>
              <p className="font-display text-headline-md text-on-surface-variant mt-4">Loading ingredients...</p>
            </div>
          ) : error ? (
            <div className="col-span-full text-center py-16">
              <span className="material-symbols-outlined text-6xl text-outline-variant">error</span>
              <p className="font-display text-headline-md text-on-surface-variant mt-4">Unable to load ingredients.</p>
              <p className="font-body text-body-md text-on-surface-variant mt-2">{error}</p>
            </div>
          ) : (
            ingredients.map((herb) => (
              <IngredientCard
                key={herb.id}
                herb={herb}
                isSelected={selected?.id === herb.id}
                onClick={() => setSelected(selected?.id === herb.id ? null : herb)}
              />
            ))
          )}
        </div>

        {/* Detail Panel */}
        {selected && (
          <div className="mt-8 bg-surface rounded-2xl border border-outline-variant/20 shadow-lg p-8 animate-[fadeUp_0.35s_ease-out]">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-tertiary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {selected.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-headline-lg text-primary">{selected.name}</h3>
                    <span className={`inline-block mt-1 px-3 py-0.5 rounded-full font-body text-label-lg ${doshaColors[selected.dosha] || 'bg-surface-container text-on-surface-variant'}`}>
                      {selected.dosha} Dosha
                    </span>
                  </div>
                </div>
                <p className="font-body text-body-lg text-on-surface-variant leading-relaxed mb-4">
                  {selected.detail}
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="bg-surface-container px-4 py-2 rounded-xl">
                    <p className="font-body text-label-lg text-on-surface-variant">Origin</p>
                    <p className="font-body text-body-md text-on-surface font-semibold">{selected.origin}</p>
                  </div>
                  <div className="bg-surface-container px-4 py-2 rounded-xl">
                    <p className="font-body text-label-lg text-on-surface-variant">Primary Benefit</p>
                    <p className="font-body text-body-md text-on-surface font-semibold capitalize">{selected.benefit}</p>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-low rounded-xl p-6">
                <h4 className="font-display text-headline-md text-primary mb-4">Products with {selected.name}</h4>
                <div className="space-y-3">
                  <Link
                    to="/products"
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface hover:bg-primary-container transition-colors group"
                  >
                    <span className="material-symbols-outlined text-primary">eco</span>
                    <span className="font-body text-body-md text-on-surface group-hover:text-primary">
                      View all products →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="relative px-gutter py-20 bg-surface-container overflow-hidden">
        <div className="container-main text-center relative z-10">
          <h2 className="font-display text-headline-lg md:text-display-mobile text-on-surface mb-5">
            Holistic Harmony Awaits
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-xl mx-auto mb-10">
            Why choose one when you can harness them all? Our flagship elixir blends these 12 sacred herbs into a single, transformative ritual.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-3 bg-primary text-on-primary px-10 py-5 rounded-xl font-body text-label-lg hover:bg-secondary hover:-translate-y-0.5 active:scale-95 transition-all shadow-lg shadow-primary/20"
          >
            Experience All 12 Herbs — Shop Now
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=1200&q=80"
            alt="Ayurvedic herbs background"
            className="w-full h-full object-cover grayscale"
          />
        </div>
      </section>
    </div>
  )
}

function IngredientCard({ herb, isSelected, onClick }) {
  const { name, dosha, icon, description } = herb
  return (
    <button
      onClick={onClick}
      className={`group text-left bg-secondary-container/30 linen-texture rounded-2xl p-5 flex flex-col items-start gap-3 transition-all duration-300 border ${
        isSelected
          ? 'border-tertiary shadow-xl shadow-tertiary/10 scale-[1.02]'
          : 'border-transparent hover:shadow-lg hover:shadow-tertiary-fixed/20 hover:-translate-y-1'
      }`}
    >
      <div className="bg-surface rounded-full p-2.5 self-start shadow-sm">
        <span
          className="material-symbols-outlined text-tertiary"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          {icon}
        </span>
      </div>
      <h3 className={`font-display text-headline-md transition-colors ${isSelected ? 'text-tertiary' : 'text-tertiary-fixed-dim group-hover:text-tertiary'}`}>
        {name}
      </h3>
      <p className="font-body text-body-md text-on-surface-variant text-sm leading-relaxed flex-1">
        {description}
      </p>
      <div className="mt-auto pt-3 w-full border-t border-outline-variant/30 flex justify-between items-center">
        <span className="font-body text-[10px] uppercase tracking-widest text-on-surface-variant">Dosha</span>
        <span className={`px-3 py-0.5 rounded-full font-body text-xs font-bold ${doshaColors[dosha] || 'bg-surface text-secondary'}`}>
          {dosha}
        </span>
      </div>
    </button>
  )
}
