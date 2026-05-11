import { supabase } from './supabaseClient'

const PRODUCT_SELECT = `
  id,
  name,
  slug,
  subtitle,
  description,
  long_description,
  price,
  original_price,
  dosha,
  ritual_instructions,
  key_benefits,
  tags,
  featured,
  is_new,
  badge,
  rating,
  review_count,
  category_id,
  net_weight,
  category:categories (id, name, slug),
  images:product_images (url, alt_text, is_primary, sort_order)
`

const REVIEW_COLORS = [
    'bg-primary-container text-on-primary-container',
    'bg-surface-dim text-on-surface-variant',
    'bg-secondary-fixed text-on-secondary-fixed',
    'bg-tertiary-fixed text-on-tertiary-fixed',
    'bg-primary-fixed text-on-primary-fixed',
]

const toNumber = (value) => {
    if (value === null || value === undefined) return null
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : null
}

const normalizeBenefits = (value) => {
    if (Array.isArray(value)) return value
    if (typeof value === 'string') {
        try {
            const parsed = JSON.parse(value)
            return Array.isArray(parsed) ? parsed : []
        } catch {
            return []
        }
    }
    return []
}

const sortImages = (images) => {
    if (!Array.isArray(images)) return []
    return [...images].sort((a, b) => (a?.sort_order ?? 0) - (b?.sort_order ?? 0))
}

const mapProduct = (row) => {
    const images = sortImages(row.images)
    const primaryImage = images.find((img) => img.is_primary) || images[0]
    const imageUrls = images.map((img) => img.url).filter(Boolean)
    const image = primaryImage?.url || imageUrls[0] || ''

    return {
        id: row.id,
        slug: row.slug,
        name: row.name,
        subtitle: row.subtitle || row.net_weight || '',
        category: row.category?.slug || '',
        categoryLabel: row.category?.name || '',
        categoryId: row.category_id || row.category?.id || null,
        price: toNumber(row.price) ?? 0,
        originalPrice: toNumber(row.original_price),
        rating: toNumber(row.rating) ?? 0,
        reviewCount: row.review_count ?? 0,
        dosha: row.dosha || '',
        image,
        images: imageUrls.length ? imageUrls : image ? [image] : [],
        badge: row.badge || null,
        description: row.description || '',
        longDescription: row.long_description || row.description || '',
        benefits: normalizeBenefits(row.key_benefits),
        ritual: row.ritual_instructions || '',
        tags: Array.isArray(row.tags) ? row.tags : [],
        featured: Boolean(row.featured),
        isNew: Boolean(row.is_new),
    }
}

const buildInitials = (name) =>
    name
        .split(' ')
        .filter(Boolean)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()

const mapReview = (row, index) => {
    const name = row.is_verified_purchase ? 'Verified Buyer' : 'Customer'
    const text = row.comment || row.title || ''
    return {
        id: row.id,
        name,
        initials: buildInitials(name),
        rating: toNumber(row.rating) ?? 0,
        text,
        verified: Boolean(row.is_verified_purchase),
        color: REVIEW_COLORS[index % REVIEW_COLORS.length],
    }
}

export async function fetchProducts() {
    const { data, error } = await supabase
        .from('products')
        .select(PRODUCT_SELECT)
        .eq('status', 'active')
        .order('featured', { ascending: false })
        .order('created_at', { ascending: false })

    if (error) throw error

    return (data || []).map(mapProduct)
}

export async function fetchProductBySlug(slug) {
    const { data, error } = await supabase
        .from('products')
        .select(PRODUCT_SELECT)
        .eq('slug', slug)
        .eq('status', 'active')
        .maybeSingle()

    if (error) throw error
    return data ? mapProduct(data) : null
}

export async function fetchRelatedProducts(categoryId, excludeSlug, limit = 3) {
    if (!categoryId) return []
    const { data, error } = await supabase
        .from('products')
        .select(PRODUCT_SELECT)
        .eq('status', 'active')
        .eq('category_id', categoryId)
        .neq('slug', excludeSlug)
        .limit(limit)

    if (error) throw error
    return (data || []).map(mapProduct)
}

export async function fetchCategories() {
    const { data, error } = await supabase
        .from('categories')
        .select('id, name, slug, sort_order')
        .order('sort_order', { ascending: true })

    if (error) throw error
    return (data || []).map((row) => ({
        id: row.slug,
        label: row.name,
    }))
}

export async function fetchIngredients() {
    const { data, error } = await supabase
        .from('ingredients')
        .select('id, name, dosha, icon, description, detail, benefit, origin, sort_order')
        .order('sort_order', { ascending: true })

    if (error) throw error
    return data || []
}

export async function fetchTestimonials(limit = 3) {
    const { data, error } = await supabase
        .from('reviews')
        .select('id, rating, title, comment, is_verified_purchase, created_at')
        .eq('approved', true)
        .order('created_at', { ascending: false })
        .limit(limit)

    if (error) throw error
    return (data || [])
        .filter((row) => row.comment || row.title)
        .map(mapReview)
}

export async function fetchReviewsByProduct(productId, limit = 3) {
    if (!productId) return []
    const { data, error } = await supabase
        .from('reviews')
        .select('id, rating, title, comment, is_verified_purchase, created_at')
        .eq('approved', true)
        .eq('product_id', productId)
        .order('created_at', { ascending: false })
        .limit(limit)

    if (error) throw error
    return (data || [])
        .filter((row) => row.comment || row.title)
        .map(mapReview)
}
