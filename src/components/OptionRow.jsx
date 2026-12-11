import { CloseIcon } from './icons'

export default function OptionRow({ option, percent, isActive, onSelect, onRemove }) {
  return (
    <li className="group flex items-start gap-2">
      <button
        type="button"
        role="radio"
        aria-checked={isActive}
        onClick={() => onSelect(option.id)}
        className="min-w-0 flex-1 rounded-lg py-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <span className="mb-2 flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2.5">
            <span
              className={`h-3 w-3 shrink-0 rounded-full border-2 transition ${
                isActive
                  ? 'border-navy bg-navy dark:border-white dark:bg-white'
                  : 'border-navy dark:border-slate-300'
              }`}
            />
            <span className={`truncate ${isActive ? 'font-bold' : 'font-medium'}`}>
              {option.label}
            </span>
          </span>
          <span className="shrink-0 text-sm font-semibold tabular-nums">{percent}%</span>
        </span>
        <span className="block h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <span
            className={`block h-full rounded-full transition-[width] duration-500 ease-out ${
              isActive ? 'bg-brand' : 'bg-brand-soft'
            }`}
            style={{ width: `${percent}%` }}
          />
        </span>
      </button>
      <button
        type="button"
        onClick={() => onRemove(option.id)}
        aria-label={`Remove ${option.label}`}
        className="mt-1.5 rounded-md p-1.5 text-slate-400 opacity-100 transition hover:bg-red-50 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 dark:hover:bg-red-950/40"
      >
        <CloseIcon />
      </button>
    </li>
  )
}
