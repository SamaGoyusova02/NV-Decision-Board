import { MenuIcon } from './icons'

export default function MobileBar({ onOpen }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden dark:border-slate-800 dark:bg-slate-900/90">
      <button
        type="button"
        onClick={onOpen}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300"
      >
        <MenuIcon />
        My Decisions
      </button>
    </header>
  )
}
