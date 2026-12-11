import { useLocalStorage } from './useLocalStorage'

const createId = () => crypto.randomUUID()

const createOption = (label, votes = 0) => ({ id: createId(), label, votes })

const createSeed = () => {
  const library = createOption('Library', 3)
  return [
    {
      id: createId(),
      title: 'Where should I study?',
      options: [library, createOption('Home', 2), createOption('Cafe', 1)],
      lastChoiceId: library.id,
    },
    {
      id: createId(),
      title: 'Which laptop should I buy?',
      options: [],
      lastChoiceId: null,
    },
    {
      id: createId(),
      title: 'What should I learn today?',
      options: [],
      lastChoiceId: null,
    },
  ]
}

export function useDecisions() {
  const [decisions, setDecisions] = useLocalStorage('decision-board:decisions', createSeed)
  const [storedActiveId, setActiveId] = useLocalStorage('decision-board:active', null)

  const active = decisions.find((decision) => decision.id === storedActiveId) ?? decisions[0] ?? null

  const updateDecision = (id, updater) =>
    setDecisions((current) =>
      current.map((decision) => (decision.id === id ? updater(decision) : decision)),
    )

  const addDecision = (title) => {
    const decision = { id: createId(), title: title.trim(), options: [], lastChoiceId: null }
    setDecisions((current) => [decision, ...current])
    setActiveId(decision.id)
  }

  const deleteDecision = (id) => {
    setDecisions((current) => current.filter((decision) => decision.id !== id))
    setActiveId(null)
  }

  const renameDecision = (id, title) =>
    updateDecision(id, (decision) => ({ ...decision, title: title.trim() }))

  const addOption = (id, label) =>
    updateDecision(id, (decision) => ({
      ...decision,
      options: [...decision.options, createOption(label.trim())],
    }))

  const removeOption = (id, optionId) =>
    updateDecision(id, (decision) => ({
      ...decision,
      options: decision.options.filter((option) => option.id !== optionId),
      lastChoiceId: decision.lastChoiceId === optionId ? null : decision.lastChoiceId,
    }))

  const chooseOption = (id, optionId) =>
    updateDecision(id, (decision) => ({
      ...decision,
      options: decision.options.map((option) =>
        option.id === optionId ? { ...option, votes: option.votes + 1 } : option,
      ),
      lastChoiceId: optionId,
    }))

  return {
    decisions,
    active,
    selectDecision: setActiveId,
    addDecision,
    deleteDecision,
    renameDecision,
    addOption,
    removeOption,
    chooseOption,
  }
}
