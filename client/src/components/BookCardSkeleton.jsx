export default function BookCardSkeleton() {
  return (
    <div className="flex animate-pulse overflow-hidden rounded-md border border-line bg-white" aria-hidden="true">
      <div className="w-3 shrink-0 bg-line" />
      <div className="flex-1 space-y-3 p-4">
        <div className="h-5 w-3/4 rounded bg-line" />
        <div className="h-4 w-1/2 rounded bg-line" />
        <div className="h-4 w-1/4 rounded bg-line" />
      </div>
    </div>
  )
}
