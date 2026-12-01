export default function GenreFilter({ genres, value, onChange }) {
  return (
    <div>
      <label htmlFor="genre" className="mb-1 block text-sm font-medium">Genre</label>
      <select
        id="genre"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-line bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-spruce sm:w-48"
      >
        <option value="">All genres</option>
        {genres.map((g) => (
          <option key={g.id} value={g.id}>{g.name}</option>
        ))}
      </select>
    </div>
  )
}
