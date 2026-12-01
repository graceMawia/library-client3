import { Link, Route, Routes } from 'react-router-dom'
import BookList from './pages/BookList.jsx'
import BookDetail from './pages/BookDetail.jsx'

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="font-serif text-2xl font-bold text-spruce">
            Library catalog
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route
            path="*"
            element={
              <p className="py-16 text-center text-muted">
                That page doesn't exist. <Link className="underline" to="/">Back to the catalog</Link>
              </p>
            }
          />
        </Routes>
      </main>
    </div>
  )
}
