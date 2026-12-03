import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { useAuth } from './AuthContext.jsx'

const ReadingListContext = createContext(null)
const GUEST_KEY = 'readingList:guest'

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function save(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items))
  } catch {
    // storage full or blocked: the list still works for this session
  }
}

const snapshot = (b) => ({ id: b.id, title: b.title, author: b.author, genre: b.genre?.name ?? null })
const same = (a, b) => String(a) === String(b)

// state = { key, items }: `key` says which localStorage list `items` belongs to.
function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return state.items.some((i) => same(i.id, action.book.id))
        ? state
        : { ...state, items: [...state.items, snapshot(action.book)] }
    case 'REMOVE':
      return { ...state, items: state.items.filter((i) => !same(i.id, action.id)) }
    case 'CLEAR':
      return { ...state, items: [] }
    case 'SET':
      return { key: action.key, items: action.items }
    default:
      return state
  }
}

export function ReadingListProvider({ children }) {
  const { user } = useAuth()
  // Guests and each logged-in user get their own list.
  const key = user ? `readingList:user:${user.email}` : GUEST_KEY
  const [state, dispatch] = useReducer(reducer, key, (k) => ({ key: k, items: load(k) }))

  // Someone logged in or out: switch lists. On login, merge the guest's list in.
  useEffect(() => {
    if (state.key === key) return
    let items = load(key)
    if (key !== GUEST_KEY) {
      const have = new Set(items.map((i) => String(i.id)))
      items = [...items, ...load(GUEST_KEY).filter((g) => !have.has(String(g.id)))]
      localStorage.removeItem(GUEST_KEY)
    }
    dispatch({ type: 'SET', key, items })
  }, [key, state.key])

  // Persist, but only once `items` really belongs to the current key.
  useEffect(() => {
    if (state.key === key) save(key, state.items)
  }, [state, key])

  const value = useMemo(
    () => ({
      items: state.items,
      add: (book) => dispatch({ type: 'ADD', book }),
      remove: (id) => dispatch({ type: 'REMOVE', id }),
      clear: () => dispatch({ type: 'CLEAR' }),
      has: (id) => state.items.some((i) => same(i.id, id)),
    }),
    [state.items]
  )

  return <ReadingListContext.Provider value={value}>{children}</ReadingListContext.Provider>
}

export function useReadingList() {
  const ctx = useContext(ReadingListContext)
  if (!ctx) throw new Error('useReadingList must be used inside <ReadingListProvider>')
  return ctx
}
