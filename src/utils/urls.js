export function publicAssetUrl(path) {
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//')
    ? import.meta.env.BASE_URL + path.slice(1)
    : path
}

function isSafeUrl(value) {
  if (!value) return false
  try {
    const url = new URL(value)
    return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)
  } catch {
    return false
  }
}

function isSafeHttpUrl(value) {
  if (typeof value !== 'string' || !/^https?:\/\//i.test(value) || /[\\\s]/.test(value)) return false
  try {
    const url = new URL(value)
    return Boolean(url.hostname) && !url.username && !url.password
  } catch {
    return false
  }
}

function isLocalPdfPath(value) {
  return typeof value === 'string' && /^\/(?:[\w-][\w.-]*\/)*[\w-][\w.-]*\.pdf$/i.test(value)
}

function emailHref(value) {
  return typeof value === 'string' && /^[\w.!+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(value)
    ? `mailto:${value}`
    : ''
}

function phoneHref(value) {
  if (typeof value !== 'string') return ''
  const number = value.replace(/^tel:/i, '')
  return /^\+?[\d().\s-]+$/.test(number) && /\d/.test(number)
    ? `tel:${number.replace(/[^+\d]/g, '')}`
    : ''
}

function getSocialLinks(links) {
  return Object.entries(links ?? {}).flatMap(([platform, value]) => {
    if (!/^[a-z][a-z0-9_-]*$/i.test(platform)) return []
    const href = platform === 'email'
      ? emailHref(typeof value === 'string' ? value.replace(/^mailto:/i, '') : value)
      : isSafeHttpUrl(value) ? value : ''
    return href ? [{ platform, href }] : []
  })
}

export { emailHref, getSocialLinks, isLocalPdfPath, isSafeHttpUrl, isSafeUrl, phoneHref }
