import { Link } from 'react-router-dom'
import { StarRating, Badge, Icon } from '../ui/index'
import { formatPrice } from '../../lib/format'
import { FALLBACK_IMAGE, handleImageError } from '../../lib/image'

export default function ProductCard({ product, layout = 'grid' }) {
  const { slug, name, subtitle, price, originalPrice, rating, reviewCount, image, badge, description, dosha } = product
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : null

  if (layout === 'featured') {
    const resolvedImage = image || FALLBACK_IMAGE
    return (
      <div className="group relative bg-secondary-container linen-texture rounded-3xl overflow-hidden transition-all duration-500 hover:translate-y-[-4px] hover:shadow-xl hover:shadow-primary/10">
        <div className="aspect-[4/5] overflow-hidden relative">
          <img
            src={resolvedImage}
            alt={name}
            className="w-full h-full object-stretch group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
            onError={handleImageError}
          />
          {badge && (
            <div className="absolute top-4 left-4">
              <Badge variant="gold">{badge}</Badge>
            </div>
          )}
          {discount && (
            <div className="absolute top-4 right-4 bg-error text-on-error text-xs font-bold px-2 py-1 rounded-full">
              -{discount}%
            </div>
          )}
        </div>
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-display text-headline-md text-on-surface">{name}</h3>
              <p className="font-body text-label-lg text-on-surface-variant mt-0.5">{subtitle}</p>
            </div>
            <div className="text-right">
              <p className="font-display text-headline-md text-secondary">{formatPrice(price)}</p>
              {originalPrice && (
                <p className="font-body text-body-md text-outline line-through">{formatPrice(originalPrice)}</p>
              )}
            </div>
          </div>
          <p className="font-body text-body-md text-on-surface-variant mb-4 line-clamp-2">{description}</p>
          <div className="flex items-center justify-between mb-4">
            <StarRating rating={rating} size="sm" />
            <span className="font-body text-body-md text-on-surface-variant">({reviewCount})</span>
            <Badge variant="surface" className="ml-auto">{dosha}</Badge>
          </div>
          <Link
            to={`/products/${slug}`}
            className="w-full bg-secondary text-on-primary font-body text-label-lg py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary active:scale-95 transition-all"
          >
            <Icon name="shopping_bag" />
            Add to Bag
          </Link>
        </div>
      </div>
    )
  }

  // Compact grid card
  return (
    <div className="group bg-surface-container-low rounded-3xl border border-outline-variant/20 hover:border-tertiary/40 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/8">
      <div className="aspect-square overflow-hidden relative">
        <img
          src={image || FALLBACK_IMAGE}
          alt={name}
          className="w-full h-full object-stretch group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
          onError={handleImageError}
        />
        {badge && (
          <div className="absolute top-3 right-3">
            <span className="bg-tertiary text-on-tertiary px-2 py-0.5 rounded-full font-body text-[10px] uppercase tracking-widest">
              {badge}
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-headline-md text-on-surface mb-1 text-center">{name}</h3>
        <p className="font-body text-body-md text-on-surface-variant text-center mb-3 line-clamp-2">{description}</p>
        <p className="font-display text-headline-md text-on-surface text-center mb-4">{formatPrice(price)}</p>
        <Link
          to={`/products/${slug}`}
          className="w-full bg-secondary text-on-primary font-body text-label-lg py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary active:scale-95 transition-all"
        >
          <Icon name="shopping_bag" />
          Add to Bag
        </Link>
      </div>
    </div>
  )
}
