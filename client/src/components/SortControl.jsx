export default function SortControl({ value, onChange }) {
  return (
    <div>
      <label htmlFor="sort" className="mb-1 block text-sm font-medium">Sort by</label>
      <select
        id="sort"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-line bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-spruce sm:w-44"
      >
        <option value="title">Title (A–Z)</option>
        <option value="author">Author (A–Z)</option>
      </select>
    </div>
  )
}
