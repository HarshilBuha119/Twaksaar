import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { fetchProductBySlug, fetchRelatedProducts, fetchReviewsByProduct } from '../lib/storefrontData'
import { formatPrice } from '../lib/format'
import { FALLBACK_IMAGE, handleImageError } from '../lib/image'
import { StarRating, Badge, Icon } from '../components/ui/index'
import ProductCard from '../components/products/ProductCard'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [productReviews, setProductReviews] = useState([])
  const [activeImg, setActiveImg] = useState(0)
  const [openSection, setOpenSection] = useState('benefits')
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(() => {
    let isMounted = true
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const item = await fetchProductBySlug(slug)
        if (!isMounted) return
        setProduct(item)

        if (!item) {
          setRelated([])
          setProductReviews([])
          return
        }

        const [relatedItems, reviews] = await Promise.all([
          fetchRelatedProducts(item.categoryId, item.slug, 3),
          fetchReviewsByProduct(item.id, 3),
        ])

        if (!isMounted) return
        setRelated(relatedItems)
        setProductReviews(reviews)
      } catch (err) {
        if (!isMounted) return
        setError(err?.message || 'Unable to load product.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    load()
    return () => {
      isMounted = false
    }
  }, [slug])

  useEffect(() => {
    setActiveImg(0)
    setOpenSection('benefits')
    setQty(1)
  }, [product?.id])

  if (loading) {
    return (
      <div className="container-main py-32 text-center">
        <Icon name="hourglass_empty" className="text-7xl text-outline-variant" />
        <h2 className="font-display text-headline-lg text-on-surface mt-4 mb-4">Loading product...</h2>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container-main py-32 text-center">
        <Icon name="error" className="text-7xl text-outline-variant" />
        <h2 className="font-display text-headline-lg text-on-surface mt-4 mb-4">Unable to load product.</h2>
        <p className="font-body text-body-md text-on-surface-variant">{error}</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-main py-32 text-center">
        <Icon name="search_off" className="text-7xl text-outline-variant" />
        <h2 className="font-display text-headline-lg text-on-surface mt-4 mb-4">Product not found</h2>
        <Link to="/products" className="text-tertiary underline underline-offset-4 font-body text-label-lg">
          Browse all products
        </Link>
      </div>
    )
  }

  const {
    name, subtitle, price, originalPrice, rating, reviewCount,
    images, badge, description, longDescription, benefits, ritual, tags,
    dosha,
  } = product

  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : null
  const galleryImages = images?.length ? images : [FALLBACK_IMAGE]
  const activeImage = galleryImages[activeImg] || galleryImages[0]

  const toggle = (key) => setOpenSection(openSection === key ? null : key)

  return (
    <div className="page-enter">
      <div className="container-main pt-8 pb-20">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 font-body text-body-md text-on-surface-variant">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          <span className="text-primary font-semibold">{name}</span>
        </nav>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-4">
            {/* Main Image */}
            <div className="flex-1 aspect-[4/5] rounded-2xl overflow-hidden bg-secondary-container relative shadow-lg">
              <img
                src={activeImage}
                alt={name}
                className="w-full h-full object-cover transition-opacity duration-300"
                onError={handleImageError}
              />
              {badge && (
                <div className="absolute top-4 left-4">
                  <Badge variant="gold">{badge}</Badge>
                </div>
              )}
              {discount && (
                <div className="absolute top-4 right-4 bg-error text-on-error text-xs font-bold px-2.5 py-1 rounded-full">
                  -{discount}% OFF
                </div>
              )}
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex md:flex-col gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-20 md:w-24 aspect-square rounded-xl border-2 overflow-hidden flex-shrink-0 transition-all ${
                      activeImg === i ? 'border-tertiary shadow-md' : 'border-outline-variant/40 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${name} view ${i + 1}`}
                      className="w-full h-full object-cover"
                      onError={handleImageError}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                {badge && <Badge variant="primary">{badge}</Badge>}
                <div className="flex items-center gap-2">
                  <StarRating rating={rating} size="sm" />
                  <span className="font-body text-body-md text-on-surface-variant">({reviewCount} Reviews)</span>
                </div>
              </div>
              <h1 className="font-display text-display-mobile text-primary leading-tight">{name}</h1>
              <p className="font-body text-label-lg text-on-secondary-fixed-variant mt-2">{subtitle}</p>
              <div className="flex items-baseline gap-4 mt-4">
                <span className="font-display text-headline-lg text-secondary">{formatPrice(price)}</span>
                {originalPrice && (
                  <span className="font-body text-body-md text-outline line-through">{formatPrice(originalPrice)}</span>
                )}
              </div>
              <Badge variant="surface" className="mt-3">Dosha: {dosha}</Badge>
            </div>

            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">{description}</p>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-body text-label-lg text-on-surface-variant">Qty:</span>
                <div className="flex items-center border border-outline-variant rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
                  >
                    <Icon name="remove" />
                  </button>
                  <span className="w-12 text-center font-body text-body-md text-on-surface">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
                  >
                    <Icon name="add" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button className="bg-primary text-on-primary font-body text-label-lg py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-secondary hover:-translate-y-0.5 active:scale-95 transition-all shadow-md">
                  <Icon name="shopping_bag" />
                  Add to Cart
                </button>
                <a
                  href="#"
                  className="border-2 border-secondary text-secondary font-body text-label-lg py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-secondary hover:text-on-secondary active:scale-95 transition-all"
                >
                  <Icon name="bolt" />
                  Buy on Amazon
                </a>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="surface">{tag}</Badge>
              ))}
            </div>

            {/* Accordions */}
            <div className="border-t border-outline-variant divide-y divide-outline-variant">
              {/* Benefits */}
              <AccordionItem
                label="Key Benefits"
                id="benefits"
                open={openSection === 'benefits'}
                onToggle={() => toggle('benefits')}
              >
                <div className="space-y-4">
                  {benefits.map(({ icon, text }, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Icon name={icon} className="text-tertiary mt-0.5 flex-shrink-0" />
                      <p className="font-body text-body-md text-on-surface-variant">{text}</p>
                    </div>
                  ))}
                </div>
              </AccordionItem>

              {/* Ritual */}
              <AccordionItem
                label="The Ritual"
                id="ritual"
                open={openSection === 'ritual'}
                onToggle={() => toggle('ritual')}
              >
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">{ritual}</p>
              </AccordionItem>

              {/* Long Description */}
              <AccordionItem
                label="Pure Essence"
                id="essence"
                open={openSection === 'essence'}
                onToggle={() => toggle('essence')}
              >
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">{longDescription}</p>
              </AccordionItem>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mt-20 pt-16 border-t border-outline-variant">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div>
              <h2 className="font-display text-headline-lg text-primary mb-1">Customer Reflections</h2>
              <p className="font-body text-body-md text-on-surface-variant">Real experiences from our global community.</p>
            </div>
            <button className="bg-secondary-fixed text-on-secondary-fixed font-body text-label-lg px-7 py-3 rounded-xl hover:bg-secondary-fixed-dim transition-all">
              Write a Review
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productReviews.map(({ id, name, initials, rating: r, text, verified, color }) => (
              <div
                key={id}
                className="bg-surface-container p-6 rounded-2xl border border-outline-variant/10 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center font-bold font-body text-label-lg`}>
                    {initials}
                  </div>
                  <div>
                    <p className="font-body text-label-lg text-on-surface">{name}</p>
                    {verified && <p className="font-body text-xs text-on-surface-variant">Verified Buyer</p>}
                  </div>
                </div>
                <StarRating rating={r} size="sm" />
                <p className="font-body text-body-md italic text-on-surface-variant">"{text}"</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20 pt-12 border-t border-outline-variant">
            <h2 className="font-display text-headline-lg text-on-surface mb-8">You May Also Enjoy</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} layout="featured" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

function AccordionItem({ label, id, open, onToggle, children }) {
  return (
    <div className="py-4">
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center"
      >
        <span className="font-display text-headline-md text-primary">{label}</span>
        <Icon
          name="expand_more"
          className={`text-on-surface-variant transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
      >
        {children}
      </div>
    </div>
  )
}
