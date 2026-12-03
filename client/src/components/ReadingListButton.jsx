import { useReadingList } from '../context/ReadingListContext.jsx'

export default function ReadingListButton({ book }) {
  const { has, add, remove } = useReadingList()
  const saved = has(book.id)
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => (saved ? remove(book.id) : add(book))}
      className={`rounded-md border border-spruce px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spruce ${
        saved ? 'bg-spruce text-white' : 'bg-white text-spruce'
      }`}
    >
      {saved ? '✓ In reading list' : '+ Add to reading list'}
    </button>
  )
}
