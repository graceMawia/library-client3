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

// ---------- Week 4: auth + bookings ----------

// Attach the JWT (if the user is logged in) to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

/**
 * ASSUMPTIONS about your Week 2 auth endpoints (adjust here if yours differ):
 *   POST /auth/register  { email, password, name? }  -> created user
 *   POST /auth/login     { email, password }         -> { access_token }
 */
export async function loginRequest(email, password) {
  const res = await api.post('/auth/login', { email: email.trim(), password })
  const token = res.data?.access_token ?? res.data?.accessToken ?? res.data?.token
  if (!token) throw new Error('The server did not return a login token.')
  return token
}

export async function registerRequest({ name, email, password }) {
  const body = { email: email.trim(), password }
  if (name?.trim()) body.name = name.trim()
  return (await api.post('/auth/register', body)).data
}

export function authErrorMessage(err) {
  const status = err?.response?.status
  const msg = err?.response?.data?.message
  if (status === 401) return 'Incorrect email or password.'
  if (status === 409) return 'An account with that email already exists. Try logging in instead.'
  if (status === 400 && msg) return Array.isArray(msg) ? msg.join('. ') : String(msg)
  if (err?.response || err?.request) return errorMessage(err)
  return err?.message ?? 'Something went wrong. Please try again.'
}

// PLACEHOLDER: the bookings backend arrives next week. Replace the body with
//   return (await api.post('/bookings', booking)).data
export async function createBooking(booking) {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return { ...booking, id: Date.now() }
}
