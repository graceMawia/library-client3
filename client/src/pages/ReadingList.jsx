import { Link } from 'react-router-dom'
import StateMessage from '../components/StateMessage.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useReadingList } from '../context/ReadingListContext.jsx'
import { spineFor } from '../lib/spine.js'

export default function ReadingList() {
  const { items, remove, clear } = useReadingList()
  const { isAuthenticated } = useAuth()

  if (items.length === 0) {
    return (
      <StateMessage
        title="Your reading list is empty"
        action={<Link to="/" className="rounded-md bg-spruce px-4 py-2 text-white">Browse the catalog</Link>}
      >
        Choose “Add to reading list” on any book to save it here.
      </StateMessage>
    )
  }

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-bold">Reading list</h1>
        <button
          onClick={() => window.confirm('Remove every book from your reading list?') && clear()}
          className="rounded-md border border-line bg-white px-3 py-1.5 text-sm"
        >
          Clear all
        </button>
      </div>
      {!isAuthenticated && (
        <p className="mt-2 text-sm text-muted">
          Saved on this device. <Link to="/login" className="text-spruce underline">Log in</Link> and it will be added to your account.
        </p>
      )}
      <ul className="mt-6 space-y-3">
        {items.map((b) => (
          <li key={b.id} className="flex overflow-hidden rounded-md border border-line bg-white">
            <div className="w-3 shrink-0" style={{ background: spineFor(b.genre ?? '') }} aria-hidden="true" />
            <div className="flex min-w-0 flex-1 items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <Link to={`/books/${b.id}`} className="font-serif text-lg font-bold hover:underline">{b.title}</Link>
                <p className="text-sm text-muted">{b.author}</p>
              </div>
              <button
                onClick={() => remove(b.id)}
                aria-label={`Remove ${b.title} from reading list`}
                className="shrink-0 rounded-md border border-line px-3 py-1.5 text-sm"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
