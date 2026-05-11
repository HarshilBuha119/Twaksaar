export const formatPrice = (value) => {
  const numberValue = Number(value ?? 0)
  const safeValue = Number.isFinite(numberValue) ? numberValue : 0
  return `\u20B9${safeValue.toLocaleString('en-IN')}`
}
