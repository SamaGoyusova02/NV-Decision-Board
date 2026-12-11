import { useEffect, useRef, useState } from 'react'
import { getLeaders, getPercentages } from '../utils/stats'
import AddOptionForm from './AddOptionForm'
import DeleteButton from './DeleteButton'
import OptionRow from './OptionRow'
import ResultBanner from './ResultBanner'
import TitleEditor from './TitleEditor'

const CHOOSE_COOLDOWN_MS = 400

export default function DecisionView({
  decision,
  onRename,
  onDelete,
  onAddOption,
  onRemoveOption,
  onChoose,
}) {
  const [selectedId, setSelectedId] = useState(null)
  const lockedRef = useRef(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const { options, lastChoiceId } = decision
  const percentages = getPercentages(options)
  const leaders = getLeaders(options)
  const lastChoice = options.find((option) => option.id === lastChoiceId)
  const activeId = selectedId ?? lastChoiceId

  const handleChoose = () => {
    if (!selectedId || lockedRef.current) return
    lockedRef.current = true
    onChoose(selectedId)
    setSelectedId(null)
    timerRef.current = setTimeout(() => {
      lockedRef.current = false
    }, CHOOSE_COOLDOWN_MS)
  }

  const handleRemove = (optionId) => {
    if (optionId === selectedId) setSelectedId(null)
    onRemoveOption(optionId)
  }

  return (
    <section className="mx-auto w-full max-w-2xl">
      <div className="flex items-start justify-between gap-4">
        <TitleEditor title={decision.title} onSave={onRename} />
        <DeleteButton onConfirm={onDelete} />
      </div>

      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        {options.length} {options.length === 1 ? 'option' : 'options'}
        {lastChoice && ` · last choice: ${lastChoice.label}`}
      </p>

      {options.length === 0 ? (
        <p className="mt-8 rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          No options yet. Add your first one below.
        </p>
      ) : (
        <ul role="radiogroup" aria-label="Options" className="mt-6 space-y-3">
          {options.map((option) => (
            <OptionRow
              key={option.id}
              option={option}
              percent={percentages[option.id]}
              isActive={option.id === activeId}
              onSelect={setSelectedId}
              onRemove={handleRemove}
            />
          ))}
        </ul>
      )}

      <div className="mt-6 space-y-4">
        <AddOptionForm
          existingLabels={options.map((option) => option.label)}
          onAdd={onAddOption}
        />

        {options.length > 0 && (
          <button
            type="button"
            onClick={handleChoose}
            disabled={!selectedId}
            className="w-full rounded-xl bg-brand py-3.5 text-sm font-semibold text-white transition enabled:hover:bg-blue-600 enabled:active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Choose
          </button>
        )}

        <ResultBanner leaders={leaders} />
      </div>
    </section>
  )
}
