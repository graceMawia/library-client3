export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex-1">
      <label htmlFor="search" className="mb-1 block text-sm font-medium">Search</label>
      <input
        id="search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Title or author"
        className="w-full rounded-md border border-line bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-spruce"
      />
    </div>
  )
}
