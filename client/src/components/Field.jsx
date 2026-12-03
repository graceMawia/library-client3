// A labelled form control. Use as="select" with <option> children for dropdowns.
export default function Field({ label, id, hint, error, as: Tag = 'input', children, ...props }) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <Tag
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className="w-full rounded-md border border-line bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-spruce aria-[invalid=true]:border-red-600"
        {...props}
      >
        {children}
      </Tag>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">{hint}</p>
      ) : null}
    </div>
  )
}
