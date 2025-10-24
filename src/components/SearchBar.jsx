export default function SearchBar({ value, onChange }) {
  return (
    <div className="w-full sm:w-96">
      <input
        type="text"
        placeholder="Search campaigns..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-5 py-3 text-gray-900 rounded-full bg-white shadow focus:ring-4 focus:ring-indigo-300 focus:outline-none transition-all duration-200"
      />
    </div>
  )
}
