function formatDuration(item) {
  const start = item.startDate || ''
  const end = item.isCurrent ? 'Present' : item.endDate || ''
  if (start && end) return `${start} — ${end}`
  return start || end || 'Duration not provided'
}

export { formatDuration }
