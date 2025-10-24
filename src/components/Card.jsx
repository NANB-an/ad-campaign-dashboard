import { motion } from 'framer-motion'

export default function Card({ title, body, userId }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      className="relative rounded-3xl overflow-hidden shadow-lg bg-white group"
    >
      <div className="h-48 bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 group-hover:opacity-90 transition duration-300"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>

      <div className="p-6 relative z-10">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
          {title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3">{body}</p>
        <div className="mt-4 text-xs text-gray-400">User ID: {userId}</div>
      </div>
    </motion.div>
  )
}
