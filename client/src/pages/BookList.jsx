import { useEffect, useMemo, useState } from 'react'
import BookCard from '../components/BookCard.jsx'
import BookCardSkeleton from '../components/BookCardSkeleton.jsx'
import GenreFilter from '../components/GenreFilter.jsx'
import SearchBar from '../components/SearchBar.jsx'
import SortControl from '../components/SortControl.jsx'
import StateMessage from '../components/StateMessage.jsx'
import useDebounce from '../hooks/useDebounce.js'
import { errorMessage, fetchBooks, fetchGenres, isCanceled } from '../lib/api.js'

export default function BookList() {
  const [books, setBooks] = useState([])
  const [genres, setGenres] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [searchInput, setSearchInput] = useState('')
  const [genreId, setGenreId] = useState('')
  const [sort, setSort] = useState('title')
  const [retryKey, setRetryKey] = useState(0)

  const search = useDebounce(searchInput.trim(), 400)

  // Genres load once; a failure here shouldn't block the catalog.
  useEffect(() => {
    const controller = new AbortController()
    fetchGenres(controller.signal).then(setGenres).catch(() => {})
    return () => controller.abort()
  }, [])

  // Books reload when the debounced search or genre changes.
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    fetchBooks({ search, genreId }, controller.signal)
      .then((data) => setBooks(Array.isArray(data) ? data : []))
      .catch((err) => {
        if (isCanceled(err)) return // a newer request replaced this one
        setError(errorMessage(err))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [search, genreId, retryKey])

  const visible = useMemo(() => {
    const q = search.toLowerCase()
    // Local filter is a safety net in case the API ignores a query param.
    const filtered = books.filter((b) => {
      const matchesText = !q || b.title?.toLowerCase().includes(q) || b.author?.toLowerCase().includes(q)
      const matchesGenre = !genreId || String(b.genreId ?? b.genre?.id) === String(genreId)
      return matchesText && matchesGenre
    })
    return [...filtered].sort((a, b) => (a[sort] ?? '').localeCompare(b[sort] ?? '', undefined, { sensitivity: 'base' }))
  }, [books, search, genreId, sort])

  const hasFilters = Boolean(search || genreId)
  const clearFilters = () => {
    setSearchInput('')
    setGenreId('')
  }

  return (
    <section>
      <h1 className="font-serif text-3xl font-bold">Browse books</h1>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end">
        <SearchBar value={searchInput} onChange={setSearchInput} />
        <GenreFilter genres={genres} value={genreId} onChange={setGenreId} />
        <SortControl value={sort} onChange={setSort} />
      </div>

      <div className="mt-8" aria-live="polite" aria-busy={loading}>
        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => <BookCardSkeleton key={i} />)}
          </div>
        )}

        {!loading && error && (
          <StateMessage
            title="Couldn’t load the catalog"
            action={
              <button
                onClick={() => setRetryKey((k) => k + 1)}
                className="rounded-md bg-spruce px-4 py-2 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce"
              >
                Try again
              </button>
            }
          >
            {error}
          </StateMessage>
        )}

        {!loading && !error && visible.length === 0 && (
          <StateMessage
            title={hasFilters ? 'No books match' : 'The catalog is empty'}
            action={
              hasFilters && (
                <button onClick={clearFilters} className="rounded-md border border-spruce px-4 py-2 text-spruce">
                  Clear search and filters
                </button>
              )
            }
          >
            {hasFilters ? 'Try a different title, author or genre.' : 'No books have been added yet. Check back soon.'}
          </StateMessage>
        )}

        {!loading && !error && visible.length > 0 && (
          <>
            <p className="mb-3 text-sm text-muted">{visible.length} {visible.length === 1 ? 'book' : 'books'}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((b) => <BookCard key={b.id} book={b} />)}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
