import Logo from './Logo'
import NewDecisionForm from './NewDecisionForm'
import ThemeToggle from './ThemeToggle'
import { CloseIcon } from './icons'

export default function Sidebar({
  decisions,
  activeId,
  open,
  theme,
  onSelect,
  onCreate,
  onClose,
  onToggleTheme,
}) {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/50 transition-opacity lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-navy px-5 py-6 transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <CloseIcon />
          </button>
        </div>

        <p className="mb-3 px-1 text-xs font-medium tracking-widest text-white/50">MY DECISIONS</p>

        <nav aria-label="Decisions" className="-mx-1 flex-1 space-y-1 overflow-y-auto px-1">
          {decisions.length === 0 && (
            <p className="px-3 py-2 text-sm text-white/50">Nothing here yet.</p>
          )}
          {decisions.map((decision) => {
            const isActive = decision.id === activeId
            return (
              <button
                key={decision.id}
                type="button"
                onClick={() => onSelect(decision.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`block w-full truncate rounded-xl px-3 py-3 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-brand-soft ${
                  isActive
                    ? 'bg-navy-light font-medium text-white'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                {decision.title}
              </button>
            )
          })}
        </nav>

        <div className="mt-6 space-y-3">
          <NewDecisionForm onCreate={onCreate} />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </aside>
    </>
  )
}
