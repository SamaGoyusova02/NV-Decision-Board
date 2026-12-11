import { useState } from 'react'
import { validateTitle } from '../utils/validation'
import { PlusIcon } from './icons'

const tones = {
  dark: {
    trigger:
      'border-white/30 text-white/80 hover:border-white/60 hover:text-white',
    input:
      'border-white/20 bg-white/10 text-white placeholder:text-white/40 focus:border-brand-soft',
    error: 'text-red-300',
    cancel: 'text-white/60 hover:text-white',
  },
  light: {
    trigger:
      'border-slate-300 text-slate-600 hover:border-brand hover:text-brand dark:border-slate-600 dark:text-slate-300',
    input:
      'border-slate-300 bg-white text-navy placeholder:text-slate-400 focus:border-brand dark:border-slate-600 dark:bg-slate-800 dark:text-white',
    error: 'text-red-600 dark:text-red-400',
    cancel: 'text-slate-500 hover:text-navy dark:hover:text-white',
  },
}

export default function NewDecisionForm({ onCreate, defaultOpen = false, tone = 'dark' }) {
  const [open, setOpen] = useState(defaultOpen)
  const [value, setValue] = useState('')
  const [error, setError] = useState(null)
  const styles = tones[tone]

  const close = () => {
    setOpen(false)
    setValue('')
    setError(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const message = validateTitle(value)
    if (message) {
      setError(message)
      return
    }
    onCreate(value)
    close()
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`flex w-full items-center justify-center gap-2 rounded-xl border border-dashed px-3 py-3 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-brand-soft ${styles.trigger}`}
      >
        <PlusIcon />
        New decision
      </button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2" noValidate>
      <input
        autoFocus
        value={value}
        onChange={(event) => {
          setValue(event.target.value)
          setError(null)
        }}
        onKeyDown={(event) => event.key === 'Escape' && close()}
        placeholder="e.g. Where should I study?"
        aria-label="Decision question"
        aria-invalid={Boolean(error)}
        className={`w-full rounded-xl border px-3 py-2.5 text-sm outline-none transition ${styles.input}`}
      />
      {error && <p className={`text-xs ${styles.error}`}>{error}</p>}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Create
        </button>
        <button type="button" onClick={close} className={`text-sm transition ${styles.cancel}`}>
          Cancel
        </button>
      </div>
    </form>
  )
}
