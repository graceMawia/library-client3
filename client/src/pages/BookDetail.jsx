import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReadingListButton from '../components/ReadingListButton.jsx'
import StateMessage from '../components/StateMessage.jsx'
import { errorMessage, fetchBook, isCanceled } from '../lib/api.js'
import { spineFor } from '../lib/spine.js'

// Shows whichever of these fields your Book model actually has.
const FIELDS = [
  ['ISBN', 'isbn'],
  ['Published', 'publishedYear'],
  ['Published', 'publishedAt'],
  ['Publisher', 'publisher'],
  ['Pages', 'pages'],
  ['Copies available', 'availableCopies'],
  ['Copies', 'copies'],
]

export default function BookDetail() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    fetchBook(id, controller.signal)
      .then(setBook)
      .catch((err) => {
        if (!isCanceled(err)) setError(errorMessage(err))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [id, retryKey])

  const back = <Link to="/" className="text-spruce underline">Back to the catalog</Link>

  if (loading) {
    return (
      <div className="animate-pulse space-y-4" aria-busy="true">
        <div className="h-8 w-2/3 rounded bg-line" />
        <div className="h-5 w-1/3 rounded bg-line" />
        <div className="h-32 rounded bg-line" />
      </div>
    )
  }

  if (error) {
    return (
      <StateMessage
        title="Couldn’t load this book"
        action={
          <div className="flex justify-center gap-4">
            <button onClick={() => setRetryKey((k) => k + 1)} className="rounded-md bg-spruce px-4 py-2 text-white">
              Try again
            </button>
            {back}
          </div>
        }
      >
        {error}
      </StateMessage>
    )
  }

  if (!book) return <StateMessage title="Book not found" action={back} />

  const details = FIELDS.filter(([, key]) => book[key] != null && book[key] !== '')
  const show = (key, v) => (key === 'publishedAt' ? new Date(v).toLocaleDateString() : String(v))

  return (
    <article>
      <div className="mb-6">{back}</div>
      <div className="flex overflow-hidden rounded-md border border-line bg-white">
        <div className="w-4 shrink-0" style={{ background: spineFor(book.genre?.name) }} aria-hidden="true" />
        <div className="flex-1 p-6 sm:p-8">
          <h1 className="font-serif text-3xl font-bold leading-tight">{book.title}</h1>
          <p className="mt-1 text-lg text-muted">by {book.author}</p>
          {book.genre?.name && <p className="mt-3 text-spruce">{book.genre.name}</p>}
          <div className="mt-5"><ReadingListButton book={book} /></div>

          {book.description && <p className="mt-6 max-w-prose leading-relaxed">{book.description}</p>}

          {details.length > 0 && (
            <dl className="mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
              {details.map(([label, key]) => (
                <div key={key} className="contents">
                  <dt className="text-muted">{label}</dt>
                  <dd>{show(key, book[key])}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </article>
  )
}
