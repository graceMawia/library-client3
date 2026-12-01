import { Link } from 'react-router-dom'
import { spineFor } from '../lib/spine.js'

export default function BookCard({ book }) {
  const genre = book.genre?.name
  return (
    <Link
      to={`/books/${book.id}`}
      className="group flex overflow-hidden rounded-md border border-line bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce"
    >
      <div className="w-3 shrink-0" style={{ background: spineFor(genre) }} aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col gap-1 p-4">
        <h2 className="font-serif text-lg font-bold leading-snug group-hover:underline">{book.title}</h2>
        <p className="text-sm text-muted">{book.author}</p>
        {genre && <p className="mt-auto pt-3 text-sm text-spruce">{genre}</p>}
      </div>
    </Link>
  )
}
