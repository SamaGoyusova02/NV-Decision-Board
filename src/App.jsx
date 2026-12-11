import { useState } from 'react'
import DecisionView from './components/DecisionView'
import EmptyState from './components/EmptyState'
import MobileBar from './components/MobileBar'
import Sidebar from './components/Sidebar'
import { useDecisions } from './hooks/useDecisions'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const {
    decisions,
    active,
    selectDecision,
    addDecision,
    deleteDecision,
    renameDecision,
    addOption,
    removeOption,
    chooseOption,
  } = useDecisions()

  const handleSelect = (id) => {
    selectDecision(id)
    setMenuOpen(false)
  }

  const handleCreate = (title) => {
    addDecision(title)
    setMenuOpen(false)
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar
        decisions={decisions}
        activeId={active?.id}
        open={menuOpen}
        theme={theme}
        onSelect={handleSelect}
        onCreate={handleCreate}
        onClose={() => setMenuOpen(false)}
        onToggleTheme={toggleTheme}
      />
      <div className="flex min-w-0 flex-1 flex-col bg-white dark:bg-slate-900">
        <MobileBar onOpen={() => setMenuOpen(true)} />
        <main className="flex flex-1 items-start px-5 py-8 sm:px-10 lg:items-center lg:py-12">
          {active ? (
            <DecisionView
              key={active.id}
              decision={active}
              onRename={(title) => renameDecision(active.id, title)}
              onDelete={() => deleteDecision(active.id)}
              onAddOption={(label) => addOption(active.id, label)}
              onRemoveOption={(optionId) => removeOption(active.id, optionId)}
              onChoose={(optionId) => chooseOption(active.id, optionId)}
            />
          ) : (
            <EmptyState onCreate={handleCreate} />
          )}
        </main>
      </div>
    </div>
  )
}
