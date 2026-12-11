export function validateTitle(value) {
  const title = value.trim()
  if (!title) return 'Please enter a question.'
  if (title.length < 3) return 'The question must be at least 3 characters.'
  if (title.length > 80) return 'The question must be 80 characters or fewer.'
  return null
}

export function validateOption(value, existingLabels) {
  const label = value.trim()
  if (!label) return 'Please enter an option.'
  if (label.length > 50) return 'The option must be 50 characters or fewer.'
  const duplicate = existingLabels.some(
    (existing) => existing.toLowerCase() === label.toLowerCase(),
  )
  if (duplicate) return 'This option already exists.'
  return null
}
