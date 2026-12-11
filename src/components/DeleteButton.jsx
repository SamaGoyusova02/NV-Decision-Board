import { useState } from 'react'
import { TrashIcon } from './icons'

export default function DeleteButton({ onConfirm }) {
  const [confirming, setConfirming] = useState(false)

  if (confirming) {
    return (
      <div className="flex shrink-0 items-center gap-2 text-sm">
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-lg bg-red-500 px-3 py-1.5 font-medium text-white transition hover:bg-red-600"
        >
          Delete
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="text-slate-500 transition hover:text-navy dark:hover:text-white"
        >
          Cancel
        </button>
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className="flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/40"
    >
      <TrashIcon />
      Delete
    </button>
  )
}
