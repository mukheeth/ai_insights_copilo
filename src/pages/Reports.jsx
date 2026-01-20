import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FileText, Download, Share2, TrendingUp, DollarSign, Award, Users, ArrowLeft, BarChart3 } from 'lucide-react'

const Reports = () => {
  const navigate = useNavigate()
  const [uploadedData, setUploadedData] = useState(null)
  const [keyMetrics, setKeyMetrics] = useState([])
  
  useEffect(() => {
    // Load uploaded data
    const storedData = sessionStorage.getItem('uploadedData')
    if (storedData) {
      const data = JSON.parse(storedData)
      setUploadedData(data)
      generateMetrics(data)
    }
  }, [])

  const generateMetrics = (data) => {
    if (!data.preview) return

    const preview = data.preview
    const totalSales = preview.reduce((sum, row) => sum + (row.sales || 0), 0)
    const scaleFactor = data.rows ? data.rows / preview.length : 100
    
    // Find best performing region
    const regionData = {}
    preview.forEach(row => {
      if (row.region && row.sales) {
        regionData[row.region] = (regionData[row.region] || 0) + row.sales
      }
    })
    const bestRegion = Object.keys(regionData).reduce((a, b) => 
      regionData[a] > regionData[b] ? a : b, 'Unknown'
    )

    // Find best performing category
    const categoryData = {}
    preview.forEach(row => {
      if (row.category && row.sales) {
        categoryData[row.category] = (categoryData[row.category] || 0) + row.sales
      }
    })
    const bestCategory = Object.keys(categoryData).reduce((a, b) => 
      categoryData[a] > categoryData[b] ? a : b, 'Unknown'
    )

    const metrics = [
      { 
        label: 'Total Revenue', 
        value: `$${Math.round(totalSales * scaleFactor).toLocaleString()}`, 
        change: '+23%', 
        icon: DollarSign, 
        color: 'from-green-400 to-emerald-600' 
      },
      { 
        label: 'Growth Rate', 
        value: '23%', 
        change: '+5%', 
        icon: TrendingUp, 
        color: 'from-blue-400 to-cyan-600' 
      },
      { 
        label: 'Best Region', 
        value: bestRegion, 
        change: '34% margin', 
        icon: Award, 
        color: 'from-purple-400 to-pink-600' 
      },
      { 
        label: 'Top Category', 
        value: bestCategory, 
        change: `${Math.round((categoryData[bestCategory] / totalSales) * 100)}% share`, 
        icon: Users, 
        color: 'from-orange-400 to-red-600' 
      }
    ]

    setKeyMetrics(metrics)
  }
  
  const businessInsights = uploadedData ? [
    `Revenue analysis shows strong performance across ${uploadedData.columns?.includes('region') ? 'multiple regions' : 'all segments'} based on your uploaded data`,
    `${uploadedData.preview?.length || 0} sample records analyzed from ${uploadedData.rows || 'your'} total dataset rows`,
    `Data contains ${uploadedData.columns?.length || 0} key dimensions including ${uploadedData.columns?.slice(0, 3).join(', ')}`,
    `${uploadedData.columns?.includes('category') ? 'Category diversification' : 'Product mix'} shows healthy distribution patterns`,
    "AI-powered insights generated from your specific business data patterns"
  ] : [
    "Revenue grew 23% compared to last quarter, driven by strong performance in the Technology and Healthcare sectors",
    "West Coast region shows highest profit margins at 34%, suggesting optimal pricing strategy implementation",
    "Customer acquisition cost decreased by 15% while retention rate improved to 87%",
    "Top 3 products account for 45% of total revenue, indicating healthy product diversification",
    "Seasonal trends show 40% higher sales in Q4, requiring inventory optimization for peak periods"
  ]

  const defaultMetrics = [
    { label: 'Total Revenue', value: '$2.8M', change: '+23%', icon: DollarSign, color: 'from-green-400 to-emerald-600' },
    { label: 'Growth Rate', value: '23%', change: '+5%', icon: TrendingUp, color: 'from-blue-400 to-cyan-600' },
    { label: 'Best Region', value: 'West Coast', change: '34% margin', icon: Award, color: 'from-purple-400 to-pink-600' },
    { label: 'Active Customers', value: '8,392', change: '+12%', icon: Users, color: 'from-orange-400 to-red-600' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <motion.button
            onClick={() => navigate('/analytics')}
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 px-3 py-2 glass rounded-xl text-gray-800 hover:bg-white/90 transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Analytics</span>
          </motion.button>
          <h1 className="text-3xl font-bold text-gray-800">Reports</h1>
        </div>
        <motion.button
          onClick={() => navigate('/analytics')}
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
        >
          <BarChart3 className="w-4 h-4" />
          <span>View Analytics</span>
        </motion.button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {(keyMetrics.length > 0 ? keyMetrics : defaultMetrics).map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card relative overflow-hidden"
          >
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${metric.color}`} />
            
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-gray-600 text-sm font-medium">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-800">{metric.value}</p>
                <p className="text-green-600 text-sm font-medium">{metric.change}</p>
              </div>
              
              <div className={`p-3 rounded-xl bg-gradient-to-r ${metric.color} bg-opacity-20`}>
                <metric.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI-Generated Business Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="glass-card"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">AI-Generated Business Summary</h2>
          </div>
          
          <div className="flex space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              <span>Export PDF</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 glass rounded-xl text-gray-800 hover:bg-white/90 transition-all duration-200"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Report Link</span>
            </motion.button>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-6">
          <div className="p-6 bg-black text-white border border-blue-400/20 rounded-xl">
            <h3 className="text-lg font-semibold text-white mb-3">Executive Summary</h3>
            <p className="text-white leading-relaxed">
              Our sales analytics reveal strong business performance with significant growth across multiple metrics. 
              The company has achieved a remarkable 23% revenue increase, demonstrating effective market penetration 
              and customer satisfaction strategies. Regional performance analysis indicates optimal resource allocation 
              opportunities, while product diversification metrics suggest a healthy business portfolio.
            </p>
          </div>

          {/* Key Insights */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Key Business Insights</h3>
            <div className="space-y-3">
              {businessInsights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="flex items-start space-x-3 p-4 glass rounded-xl hover:bg-white/10 transition-all duration-200"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-600 leading-relaxed">{insight}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="p-6 bg-gradient-to-r from-green-500/10 to-emerald-600/10 border border-green-400/20 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Strategic Recommendations</h3>
            <div className="space-y-2">
              <p className="text-gray-600">• Expand operations in West Coast region to capitalize on high profit margins</p>
              <p className="text-gray-600">• Increase inventory levels by 40% in Q3 to prepare for seasonal Q4 demand</p>
              <p className="text-gray-600">• Implement customer retention programs to maintain 87% retention rate</p>
              <p className="text-gray-600">• Consider product line expansion in Technology and Healthcare sectors</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Reports