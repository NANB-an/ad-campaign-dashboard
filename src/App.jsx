import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'

const Dashboard = lazy(() => import('./pages/Dashboard'))

export default function App() {
  return (
    <div className="min-h-screen bg-[#0f0f10] text-white overflow-x-hidden">
      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h1 className="text-6xl sm:text-7xl font-bold tracking-tight leading-none mb-6">
            Ad Campaign Dashboard
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore campaign insights with style, speed, and impact.
          </p>
        </motion.div>

        {/* Animated background gradient */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-700 via-purple-600 to-cyan-500 opacity-20 blur-3xl"></div>

        <motion.div
          className="absolute bottom-10 text-gray-300 text-sm animate-bounce"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Scroll to explore ↓
        </motion.div>
      </section>

      {/* DASHBOARD */}
      <Suspense fallback={<div className="text-center py-20">Loading dashboard...</div>}>
        <Dashboard />
      </Suspense>
    </div>
  )
}
