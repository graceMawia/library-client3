import { Link, NavLink, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { useAuth } from './context/AuthContext.jsx'
import { useReadingList } from './context/ReadingListContext.jsx'
import BookDetail from './pages/BookDetail.jsx'
import BookList from './pages/BookList.jsx'
import BookSpace from './pages/BookSpace.jsx'
import Login from './pages/Login.jsx'
import ReadingList from './pages/ReadingList.jsx'
import Register from './pages/Register.jsx'

const navClass = ({ isActive }) => `py-1 ${isActive ? 'font-semibold text-spruce underline' : 'text-ink hover:underline'}`

export default function App() {
  const { isAuthenticated, user, logout } = useAuth()
  const { items } = useReadingList()

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4">
          <Link to="/" className="font-serif text-2xl font-bold text-spruce">Library catalog</Link>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm" aria-label="Main">
            <NavLink to="/" end className={navClass}>Catalog</NavLink>
            <NavLink to="/reading-list" className={navClass}>Reading list ({items.length})</NavLink>
            <NavLink to="/book-space" className={navClass}>Book a space</NavLink>
            {isAuthenticated ? (
              <>
                <span className="text-muted">{user?.email}</span>
                <button onClick={logout} className="rounded-md border border-line px-3 py-1">Log out</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navClass}>Log in</NavLink>
                <NavLink to="/register" className={navClass}>Register</NavLink>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/reading-list" element={<ReadingList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/book-space"
            element={
              <ProtectedRoute>
                <BookSpace />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              <p className="py-16 text-center text-muted">
                That page doesn’t exist. <Link className="underline" to="/">Back to the catalog</Link>
              </p>
            }
          />
        </Routes>
      </main>
    </div>
  )
}
