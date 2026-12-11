import NewDecisionForm from './NewDecisionForm'

export default function EmptyState({ onCreate }) {
  return (
    <section className="mx-auto w-full max-w-md text-center">
      <h1 className="text-2xl font-bold tracking-tight">No decisions yet</h1>
      <p className="mb-6 mt-2 text-sm text-slate-500 dark:text-slate-400">
        Start with a question, add a few options and pick one.
      </p>
      <div className="text-left">
        <NewDecisionForm onCreate={onCreate} defaultOpen tone="light" />
      </div>
    </section>
  )
}
