export default function StateMessage({ title, children, action }) {
  return (
    <div role="status" className="rounded-md border border-dashed border-line bg-white px-6 py-14 text-center">
      <h2 className="font-serif text-xl font-bold">{title}</h2>
      {children && <p className="mx-auto mt-2 max-w-md text-muted">{children}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
