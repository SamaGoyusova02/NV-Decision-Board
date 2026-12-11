export function getTotalVotes(options) {
  return options.reduce((sum, option) => sum + option.votes, 0)
}

export function getPercentages(options) {
  const total = getTotalVotes(options)

  if (total === 0) {
    return Object.fromEntries(options.map((option) => [option.id, 0]))
  }

  const entries = options.map((option) => {
    const exact = (option.votes / total) * 100
    return { id: option.id, exact, value: Math.floor(exact) }
  })

  let remainder = 100 - entries.reduce((sum, entry) => sum + entry.value, 0)

  const byFraction = [...entries].sort(
    (a, b) => b.exact - b.value - (a.exact - a.value),
  )

  for (const entry of byFraction) {
    if (remainder === 0) break
    entry.value += 1
    remainder -= 1
  }

  return Object.fromEntries(entries.map((entry) => [entry.id, entry.value]))
}

export function getLeaders(options) {
  const top = Math.max(0, ...options.map((option) => option.votes))
  if (top === 0) return []
  return options.filter((option) => option.votes === top)
}
