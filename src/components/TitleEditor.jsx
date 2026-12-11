import { useState } from 'react'
import { validateTitle } from '../utils/validation'
import { CheckIcon, PencilIcon } from './icons'

export default function TitleEditor({ title, onSave }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(title)
  const [error, setError] = useState(null)

  const startEditing = () => {
    setValue(title)
    setError(null)
    setEditing(true)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const message = validateTitle(value)
    if (message) {
      setError(message)
      return
    }
    onSave(value)
    setEditing(false)
  }

  if (!editing) {
    return (
      <div className="flex min-w-0 items-center gap-2">
        <h1 className="truncate text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        <button
          type="button"
          onClick={startEditing}
          aria-label="Edit question"
          className="shrink-0 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-brand dark:hover:bg-slate-800"
        >
          <PencilIcon />
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="min-w-0 flex-1" noValidate>
      <div className="flex items-center gap-2">
        <input
          autoFocus
          value={value}
          onChange={(event) => {
            setValue(event.target.value)
            setError(null)
          }}
          onKeyDown={(event) => event.key === 'Escape' && setEditing(false)}
          aria-label="Question"
          aria-invalid={Boolean(error)}
          className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-lg font-semibold outline-none focus:border-brand dark:border-slate-600 dark:bg-slate-800"
        />
        <button
          type="submit"
          aria-label="Save question"
          className="shrink-0 rounded-lg bg-brand p-2.5 text-white transition hover:bg-blue-600"
        >
          <CheckIcon />
        </button>
      </div>
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </form>
  )
}
