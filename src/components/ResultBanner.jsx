import { CheckIcon } from './icons'

function getMessage(leaders) {
  if (leaders.length === 0) return null
  if (leaders.length === 1) return `Result: ${leaders[0].label} is your choice`
  return `Tie: ${leaders.map((leader) => leader.label).join(', ')}`
}

export default function ResultBanner({ leaders }) {
  const message = getMessage(leaders)

  if (!message) {
    return (
      <p className="rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-500 dark:bg-slate-800 dark:text-slate-400">
        Select an option and press Choose to see the result.
      </p>
    )
  }

  return (
    <p
      role="status"
      className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
    >
      <CheckIcon />
      {message}
    </p>
  )
}
