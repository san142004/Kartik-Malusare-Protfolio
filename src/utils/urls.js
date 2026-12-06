function isSafeUrl(value) {
  if (!value) return false
  try {
    const url = new URL(value)
    return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)
  } catch {
    return false
  }
}

export { isSafeUrl }
