import React, { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Upload as UploadIcon, 
  Database, 
  FileText, 
  Loader2, 
  Brain,
  BarChart3,
  TrendingUp,
  PieChart,
  Activity
} from 'lucide-react'
import axios from 'axios'

const Overview = () => {
  const navigate = useNavigate()
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadComplete, setUploadComplete] = useState(false)

  // Check if data is already uploaded when component mounts
  useEffect(() => {
    const existingData = sessionStorage.getItem('uploadedData')
    const existingFileName = sessionStorage.getItem('fileName')
    
    if (existingData && existingFileName) {
      setUploadComplete(true)
      setFile({ name: existingFileName })
    }
  }, [])

  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleChange = (e) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = async (selectedFile) => {
    console.log('File selected:', selectedFile.name) // Debug log
    setFile(selectedFile)
    setUploading(true)

    // Simulate file processing for demo purposes
    setTimeout(() => {
      console.log('Processing complete') // Debug log
      // Mock successful upload response
      const mockResponse = {
        preview: [
          { sales: 45000, region: 'West', category: 'Technology', order_date: '2024-01-15', product: 'Software A', customer: 'Company 1' },
          { sales: 32000, region: 'East', category: 'Healthcare', order_date: '2024-01-16', product: 'Device B', customer: 'Company 2' },
          { sales: 28000, region: 'North', category: 'Finance', order_date: '2024-01-17', product: 'Service C', customer: 'Company 3' },
          { sales: 51000, region: 'West', category: 'Technology', order_date: '2024-01-18', product: 'Software D', customer: 'Company 4' },
          { sales: 39000, region: 'South', category: 'Retail', order_date: '2024-01-19', product: 'Product E', customer: 'Company 5' }
        ],
        columns: ['sales', 'region', 'category', 'order_date', 'product', 'customer'],
        rows: 1000,
        message: 'File uploaded and processed successfully'
      }
      
      setUploadComplete(true)
      setUploading(false)
      // Store data in sessionStorage for analytics page
      sessionStorage.setItem('uploadedData', JSON.stringify(mockResponse))
      sessionStorage.setItem('fileName', selectedFile.name)
      console.log('Upload complete, data stored') // Debug log
    }, 2000)
  }

  const handleGenerateInsights = () => {
    console.log('Navigating to analytics') // Debug log
    // Set flag to trigger agent workflow
    sessionStorage.setItem('autoGenerateInsights', 'true')
    navigate('/analytics')
  }

  const handleUploadAnother = () => {
    setUploadComplete(false)
    setFile(null)
    setUploading(false)
    // Clear previous data
    sessionStorage.removeItem('uploadedData')
    sessionStorage.removeItem('fileName')
  }

  const features = [
    {
      icon: BarChart3,
      title: 'Smart Analytics',
      description: 'AI-powered data analysis with natural language queries',
      color: 'from-blue-400 to-cyan-600'
    },
    {
      icon: TrendingUp,
      title: 'Forecasting',
      description: 'Predictive analytics with confidence intervals',
      color: 'from-green-400 to-emerald-600'
    },
    {
      icon: PieChart,
      title: 'Visualizations',
      description: 'Interactive charts and dynamic dashboards',
      color: 'from-purple-400 to-pink-600'
    },
    {
      icon: Activity,
      title: 'Real-time Insights',
      description: 'Instant business intelligence and recommendations',
      color: 'from-orange-400 to-red-600'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center space-x-4"
        >
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600">
            <Brain className="w-12 h-12 text-white" />
          </div>
          <div className="text-left">
            <h1 className="text-5xl font-bold text-gray-800">Sales Insight Copilot</h1>
            <p className="text-xl text-gray-600 mt-2">AI-Powered Business Intelligence Platform</p>
            <p className="text-sm text-blue-600 mt-1">📁 Overview Page - Upload Your Data</p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-gray-600 max-w-3xl mx-auto"
        >
          Transform your sales data into actionable insights with advanced AI analytics. 
          Upload your data, ask natural language questions, and get professional business intelligence reports.
        </motion.p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card text-center"
          >
            <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} bg-opacity-20 mb-4`}>
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Upload Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="glass rounded-2xl p-8"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Get Started</h2>
          <p className="text-gray-600">Upload your sales data to begin generating AI-powered insights</p>
        </div>

        {!uploadComplete ? (
          <div className="space-y-6">
            {/* Drag & Drop Area */}
            <motion.div
              className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
                dragActive 
                  ? 'border-blue-400 bg-blue-400/10' 
                  : 'border-gray-600 hover:border-gray-500'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              whileHover={{ scale: 1.02 }}
            >
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              
              <div className="space-y-4">
                {uploading ? (
                  <Loader2 className="w-16 h-16 text-blue-400 mx-auto animate-spin" />
                ) : (
                  <UploadIcon className="w-16 h-16 text-gray-400 mx-auto" />
                )}
                
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {uploading ? 'Processing your data...' : 'Drop your sales data here'}
                  </h3>
                  <p className="text-gray-600">
                    {uploading ? 'Analyzing columns and preparing insights...' : 'Supports CSV, Excel files (xlsx, xls)'}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Alternative Upload */}
            <div className="flex items-center justify-center space-x-4">
              <div className="flex-1 h-px bg-gray-400"></div>
              <span className="text-gray-600">or</span>
              <div className="flex-1 h-px bg-gray-400"></div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full flex items-center justify-center space-x-3 py-4 glass rounded-2xl text-gray-800 hover:bg-white/90 transition-all duration-300"
            >
              <Database className="w-5 h-5" />
              <span>Connect Database</span>
            </motion.button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <div className="inline-flex p-4 rounded-full bg-green-500/20">
              <FileText className="w-8 h-8 text-green-400" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Data Uploaded Successfully!</h3>
              <p className="text-gray-600 mb-2">
                Your file "{file?.name}" has been processed and is ready for analysis.
              </p>
              <p className="text-sm text-gray-500 mb-6">
                1,000 rows • 6 columns detected • Ready for AI insights
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  onClick={handleGenerateInsights}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl text-white font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
                >
                  <Brain className="w-5 h-5" />
                  <span>Generate AI Insights</span>
                </motion.button>
                
                <motion.button
                  onClick={handleUploadAnother}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center space-x-3 px-6 py-4 glass rounded-2xl text-gray-800 hover:bg-white/90 transition-all duration-300"
                >
                  <UploadIcon className="w-5 h-5" />
                  <span>Upload Another File</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Sample Data Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="glass rounded-2xl p-6"
      >
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Expected Data Format</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-medium text-gray-800 mb-2">Required Columns</h4>
            <div className="space-y-2">
              {['Sales/Revenue', 'Date/Order Date', 'Region/Location', 'Category/Product Type'].map((col, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span className="text-gray-600 text-sm">{col}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-medium text-gray-800 mb-2">Optional Columns</h4>
            <div className="space-y-2">
              {['Customer Name', 'Product Name', 'Profit', 'Quantity'].map((col, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-gray-600 text-sm">{col}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Overview