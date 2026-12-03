import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import Field from '../components/Field.jsx'
import FormError from '../components/FormError.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { authErrorMessage } from '../lib/api.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Register() {
  const { register, isAuthenticated } = useAuth()
  const location = useLocation()
  const from = location.state?.from ?? '/'

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) return <Navigate to={from} replace />

  const set = (name) => (e) => setForm((f) => ({ ...f, [name]: e.target.value }))

  function validate() {
    const e = {}
    if (!EMAIL_RE.test(form.email.trim())) e.email = 'Enter a valid email address.'
    if (form.password.length < 8) e.password = 'Use at least 8 characters.'
    if (form.confirm !== form.password) e.confirm = 'Passwords don’t match.'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return
    setSubmitting(true)
    try {
      await register(form)
    } catch (err) {
      setError(authErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <section className="mx-auto max-w-sm">
      <h1 className="font-serif text-3xl font-bold">Create an account</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <FormError>{error}</FormError>
        <Field id="name" label="Name (optional)" autoComplete="name" value={form.name} onChange={set('name')} />
        <Field id="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
        <Field id="password" label="Password" type="password" autoComplete="new-password" value={form.password} onChange={set('password')} error={errors.password} hint="At least 8 characters." />
        <Field id="confirm" label="Confirm password" type="password" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} />
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-spruce px-4 py-2 text-white disabled:opacity-60"
        >
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <p className="mt-4 text-sm text-muted">
        Already have an account? <Link to="/login" state={{ from }} className="text-spruce underline">Log in</Link>
      </p>
    </section>
  )
}
