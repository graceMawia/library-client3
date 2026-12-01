import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000',
})

// Accept either a bare array or a wrapped { data: [...] } response.
const unwrap = (res) => (Array.isArray(res.data) ? res.data : res.data?.data ?? res.data)

/**
 * ASSUMPTIONS about your Nest API (adjust here if yours differ):
 *   GET /books?search=<text>&genreId=<id>  -> Book[]  (each with an optional `genre` object)
 *   GET /books/:id                         -> Book
 *   GET /genres                            -> Genre[]  ({ id, name })
 */
export async function fetchBooks({ search, genreId }, signal) {
  const params = {}
  if (search) params.search = search
  if (genreId) params.genreId = genreId
  return unwrap(await api.get('/books', { params, signal }))
}

export async function fetchBook(id, signal) {
  return unwrap(await api.get(`/books/${id}`, { signal }))
}

export async function fetchGenres(signal) {
  return unwrap(await api.get('/genres', { signal }))
}

export function errorMessage(err) {
  if (err?.response?.status === 404) return 'We couldn’t find that.'
  if (err?.response) return `The server returned an error (${err.response.status}). Try again in a moment.`
  return 'Can’t reach the library server. Check that the API is running and your connection is working.'
}

export const isCanceled = axios.isCancel
