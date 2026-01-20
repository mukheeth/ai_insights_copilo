import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const KPICard = ({ title, value, icon: Icon, color, prefix = '', suffix = '' }) => {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  const formatNumber = (num) => {
    return new Intl.NumberFormat().format(num)
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="glass-card relative overflow-hidden"
    >
      {/* Gradient Border */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${color}`} />
      
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <motion.p
            className="text-3xl font-bold text-gray-800"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {prefix}{formatNumber(displayValue)}{suffix}
          </motion.p>
        </div>
        
        <div className={`p-3 rounded-xl bg-gradient-to-r ${color} bg-opacity-20`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  )
}

export default KPICard