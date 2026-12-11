import { useState } from 'react'
import { validateOption } from '../utils/validation'

export default function AddOptionForm({ existingLabels, onAdd }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const message = validateOption(value, existingLabels)
    if (message) {
      setError(message)
      return
    }
    onAdd(value)
    setValue('')
    setError(null)
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex gap-2">
        <input
          value={value}
          onChange={(event) => {
            setValue(event.target.value)
            setError(null)
          }}
          placeholder="Add an option…"
          aria-label="New option"
          aria-invalid={Boolean(error)}
          className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand dark:border-slate-600 dark:bg-slate-800 dark:placeholder:text-slate-500"
        />
        <button
          type="submit"
          className="rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Add
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </form>
  )
}
