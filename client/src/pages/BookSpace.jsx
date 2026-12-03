import { useState } from 'react'
import Field from '../components/Field.jsx'
import FormError from '../components/FormError.jsx'
import { createBooking, errorMessage } from '../lib/api.js'

const SPACES = ['Quiet study room', 'Group study room', 'Computer lab', 'Meeting room']
const todayStr = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD in local time
const nowTime = () => new Date().toTimeString().slice(0, 5) // HH:MM

export default function BookSpace() {
  const [form, setForm] = useState({ space: '', date: '', start: '', end: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const [confirmed, setConfirmed] = useState(null)

  const set = (name) => (e) => setForm((f) => ({ ...f, [name]: e.target.value }))

  function validate() {
    const e = {}
    if (!form.space) e.space = 'Choose a space.'
    if (!form.date) e.date = 'Pick a date.'
    else if (form.date < todayStr()) e.date = 'Pick today or a later date.'
    if (!form.start) e.start = 'Choose a start time.'
    if (!form.end) e.end = 'Choose an end time.'
    if (form.start && form.end && form.end <= form.start) e.end = 'End time must be after the start time.'
    if (!e.date && !e.start && form.date === todayStr() && form.start < nowTime()) {
      e.start = 'That start time has already passed.'
    }
    return e
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    setSubmitError(null)
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return
    setSubmitting(true)
    try {
      const result = await createBooking({
        space: form.space,
        date: form.date,
        startTime: form.start,
        endTime: form.end,
      })
      setConfirmed(result)
    } catch (err) {
      setSubmitError(errorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  if (confirmed) {
    const prettyDate = new Date(`${confirmed.date}T00:00`).toLocaleDateString(undefined, {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    })
    return (
      <section className="mx-auto max-w-md rounded-md border border-line bg-white p-6">
        <h1 className="font-serif text-2xl font-bold">Booking request ready</h1>
        <p className="mt-3">
          {confirmed.space}, {prettyDate}, {confirmed.startTime}–{confirmed.endTime}
        </p>
        <p className="mt-3 text-sm text-muted">
          Preview only: bookings aren’t saved to the library system yet.
        </p>
        <button
          onClick={() => { setConfirmed(null); setForm({ space: '', date: '', start: '', end: '' }) }}
          className="mt-5 rounded-md border border-spruce px-4 py-2 text-spruce"
        >
          Book another space
        </button>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-md">
      <h1 className="font-serif text-3xl font-bold">Book a space</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <FormError>{submitError}</FormError>
        <Field as="select" id="space" label="Space" value={form.space} onChange={set('space')} error={errors.space}>
          <option value="">Choose a space</option>
          {SPACES.map((s) => <option key={s} value={s}>{s}</option>)}
        </Field>
        <Field id="date" label="Date" type="date" min={todayStr()} value={form.date} onChange={set('date')} error={errors.date} />
        <div className="grid grid-cols-2 gap-4">
          <Field id="start" label="Start time" type="time" value={form.start} onChange={set('start')} error={errors.start} />
          <Field id="end" label="End time" type="time" value={form.end} onChange={set('end')} error={errors.end} />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-spruce px-4 py-2 text-white disabled:opacity-60"
        >
          {submitting ? 'Submitting…' : 'Submit booking'}
        </button>
      </form>
    </section>
  )
}
