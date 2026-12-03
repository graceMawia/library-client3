import { Link } from 'react-router-dom'
import { spineFor } from '../lib/spine.js'
import ReadingListButton from './ReadingListButton.jsx'

export default function BookCard({ book }) {
  const genre = book.genre?.name
  return (
    <article className="flex overflow-hidden rounded-md border border-line bg-white">
      <div className="w-3 shrink-0" style={{ background: spineFor(genre) }} aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col gap-1 p-4">
        <Link
          to={`/books/${book.id}`}
          className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce"
        >
          <h2 className="font-serif text-lg font-bold leading-snug hover:underline">{book.title}</h2>
        </Link>
        <p className="text-sm text-muted">{book.author}</p>
        {genre && <p className="text-sm text-spruce">{genre}</p>}
        <div className="mt-auto pt-3">
          <ReadingListButton book={book} />
        </div>
      </div>
    </article>
  )
}
