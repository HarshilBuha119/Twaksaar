// ── StarRating ──────────────────────────────────────────────
export function StarRating({ rating = 5, max = 5, size = 'md' }) {
  const sizeClass = size === 'sm' ? 'text-base' : 'text-xl'
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => {
        const filled = i < Math.floor(rating)
        const half = !filled && i < rating
        return (
          <span
            key={i}
            className={`material-symbols-outlined ${sizeClass} text-tertiary icon-filled`}
            style={{ fontVariationSettings: `'FILL' ${filled || half ? 1 : 0}` }}
          >
            {half ? 'star_half' : 'star'}
          </span>
        )
      })}
    </div>
  )
}

// ── Badge ────────────────────────────────────────────────────
export function Badge({ children, variant = 'primary', className = '' }) {
  const variants = {
    primary: 'bg-primary-container text-on-primary-container',
    tertiary: 'bg-tertiary-container text-on-tertiary-container',
    secondary: 'bg-secondary-container text-on-secondary-container',
    surface: 'bg-surface-container text-on-surface-variant',
    gold: 'bg-tertiary-fixed text-on-tertiary-fixed',
  }
  return (
    <span
      className={`inline-block px-3 py-0.5 rounded-full font-body text-label-lg ${variants[variant] || variants.primary} ${className}`}
    >
      {children}
    </span>
  )
}

// ── Icon ─────────────────────────────────────────────────────
export function Icon({ name, filled = false, className = '' }) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
    >
      {name}
    </span>
  )
}

// ── Button ───────────────────────────────────────────────────
export function Button({ children, variant = 'primary', className = '', onClick, type = 'button', ...props }) {
  const variants = {
    primary: 'bg-primary text-on-primary hover:bg-secondary',
    secondary: 'border-2 border-secondary text-secondary hover:bg-secondary hover:text-on-secondary',
    ghost: 'text-tertiary hover:bg-tertiary-container',
    outline: 'border border-outline-variant text-on-surface hover:border-primary hover:text-primary',
  }
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-body text-label-lg active:scale-95 transition-all duration-200 ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

// ── SectionLabel ─────────────────────────────────────────────
export function SectionLabel({ children }) {
  return (
    <span className="font-body text-label-lg text-tertiary uppercase tracking-[0.2em] block">
      {children}
    </span>
  )
}

// ── DividerLine ──────────────────────────────────────────────
export function DividerLine({ className = '' }) {
  return <div className={`h-0.5 w-16 bg-tertiary-fixed-dim ${className}`} />
}
