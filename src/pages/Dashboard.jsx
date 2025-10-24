import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import SearchBar from '../components/SearchBar'
import Card from '../components/Card'

export default function Dashboard() {
  const [data, setData] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(json => {
        setData(json)
        setFiltered(json)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    const term = search.toLowerCase()
    setFiltered(
      data.filter(item =>
        item.title.toLowerCase().includes(term) ||
        item.id.toString().includes(term)
      )
    )
  }, [search, data])

  return (
    <section className="min-h-screen bg-[#f9f9fb] text-gray-900 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl font-extrabold text-center mb-10"
        >
          Explore Campaigns
        </motion.h2>

        <div className="flex justify-center mb-12">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Loading campaigns...</p>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-500">No results found.</p>
        ) : (
          <motion.div
            layout
            className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
              >
                <Card title={item.title} body={item.body} userId={item.userId} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
