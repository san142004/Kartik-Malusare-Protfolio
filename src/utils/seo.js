function setMeta(name, content, attribute = 'name') {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function removeMeta(name, attribute = 'name') {
  document.head.querySelector(`meta[${attribute}="${name}"]`)?.remove()
}

function setCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]')
  if (!url) {
    element?.remove()
    return
  }
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.appendChild(element)
  }
  element.setAttribute('href', url)
}

export { setMeta, removeMeta, setCanonical }
