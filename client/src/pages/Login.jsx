import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import Field from '../components/Field.jsx'
import FormError from '../components/FormError.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { authErrorMessage } from '../lib/api.js'

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const location = useLocation()
  const from = location.state?.from ?? '/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) return <Navigate to={from} replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    if (!email.trim() || !password) {
      setError('Enter your email and password.')
      return
    }
    setSubmitting(true)
    try {
      await login(email, password) // on success the redirect above takes over
    } catch (err) {
      setError(authErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <section className="mx-auto max-w-sm">
      <h1 className="font-serif text-3xl font-bold">Log in</h1>
      {from !== '/' && <p className="mt-2 text-muted">Please log in to continue.</p>}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <FormError>{error}</FormError>
        <Field id="email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field id="password" label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-spruce px-4 py-2 text-white disabled:opacity-60"
        >
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>
      <p className="mt-4 text-sm text-muted">
        New here? <Link to="/register" state={{ from }} className="text-spruce underline">Create an account</Link>
      </p>
    </section>
  )
}
