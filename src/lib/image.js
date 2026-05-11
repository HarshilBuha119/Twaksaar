export const FALLBACK_IMAGE = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='1000' viewBox='0%200%20800%201000'><rect width='800' height='1000' fill='%23f2ece7'/><circle cx='400' cy='360' r='140' fill='%23e3d9cf'/><rect x='220' y='560' width='360' height='36' fill='%23c7b8a6'/><rect x='180' y='640' width='440' height='40' fill='%23c7b8a6'/></svg>"

export const handleImageError = (event) => {
  const target = event?.currentTarget
  if (!target) return
  if (target.src !== FALLBACK_IMAGE) {
    target.src = FALLBACK_IMAGE
  }
}
