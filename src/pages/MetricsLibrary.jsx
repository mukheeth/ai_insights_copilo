import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calculator, X, TrendingUp, DollarSign, Users, Target } from 'lucide-react'
import businessMetricsData from '../mock/business_metrics.json'

const MetricsLibrary = () => {
  const [selectedMetric, setSelectedMetric] = useState(null)
  const [filterCategory, setFilterCategory] = useState('All')

  const categories = ['All', ...new Set(businessMetricsData.map(m => m.category))]
  const filteredMetrics = filterCategory === 'All' 
    ? businessMetricsData 
    : businessMetricsData.filter(m => m.category === filterCategory)

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Financial': return DollarSign
      case 'Sales': return TrendingUp
      case 'Customer': return Users
      case 'Marketing': return Target
      case 'Growth': return TrendingUp
      default: return Calculator
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Financial': return 'from-green-400 to-emerald-600'
      case 'Sales': return 'from-blue-400 to-cyan-600'
      case 'Customer': return 'from-purple-400 to-pink-600'
      case 'Marketing': return 'from-orange-400 to-red-600'
      case 'Growth': return 'from-indigo-400 to-blue-600'
      default: return 'from-gray-400 to-gray-600'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Business Metrics Library</h1>
            <p className="text-gray-600">Semantic business metrics with definitions and formulas</p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center space-x-3 flex-wrap gap-2">
          <span className="text-sm font-medium text-gray-700">Filter by Category:</span>
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setFilterCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                filterCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : 'glass text-gray-700 hover:bg-white/90'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMetrics.map((metric) => {
          const Icon = getCategoryIcon(metric.category)
          const colorClass = getCategoryColor(metric.category)
          
          return (
            <motion.div
              key={metric.id}
              onClick={() => setSelectedMetric(metric)}
              whileHover={{ scale: 1.02, y: -4 }}
              className="glass rounded-xl p-6 cursor-pointer hover:bg-white/90 transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${colorClass}`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs px-2 py-1 bg-gray-200 rounded-full text-gray-600">
                  {metric.category}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{metric.name}</h3>
              <p className="text-sm text-gray-600 line-clamp-2 mb-4">{metric.definition}</p>
              
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{metric.unit}</span>
                <span className="font-medium text-blue-600">View Details →</span>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Metric Detail Modal */}
      <AnimatePresence>
        {selectedMetric && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedMetric(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  {(() => {
                    const Icon = getCategoryIcon(selectedMetric.category)
                    const colorClass = getCategoryColor(selectedMetric.category)
                    return (
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${colorClass}`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    )
                  })()}
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedMetric.name}</h2>
                    <span className="text-sm text-gray-600">{selectedMetric.category} • {selectedMetric.unit}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMetric(null)}
                  className="p-2 rounded-lg hover:bg-white/50 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Definition */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Definition</h3>
                  <p className="text-gray-700 leading-relaxed">{selectedMetric.definition}</p>
                </div>

                {/* Formula */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Formula</h3>
                  <div className="p-4 bg-gray-100 rounded-lg">
                    <code className="text-sm text-gray-800">{selectedMetric.formula}</code>
                  </div>
                </div>

                {/* Calculation */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Calculation Method</h3>
                  <p className="text-gray-700">{selectedMetric.calculation}</p>
                </div>

                {/* Use Case */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Use Case</h3>
                  <p className="text-gray-700">{selectedMetric.useCase}</p>
                </div>

                {/* Target */}
                <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-400/20">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Target</h3>
                  <p className="text-gray-700 font-medium">{selectedMetric.target}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default MetricsLibrary
