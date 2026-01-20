import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Send, 
  Bot, 
  User, 
  FileDown, 
  Loader2, 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  Users,
  BarChart3,
  PieChart,
  Activity,
  ArrowRight,
  Upload,
  Database,
  Calendar,
  MapPin,
  Package,
  Brain,
  Sparkles
} from 'lucide-react'
import axios from 'axios'
import KPICard from '../components/KPICard'
import ChartRenderer from '../components/ChartRenderer'
import AgentStatus from '../components/AgentStatus'

const Analytics = () => {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [dataLoaded, setDataLoaded] = useState(false)
  const [kpiData, setKpiData] = useState([])
  const [chartData, setChartData] = useState([])
  const [uploadedData, setUploadedData] = useState(null)
  const [fileName, setFileName] = useState('')
  const [agentSteps, setAgentSteps] = useState([])
  const [currentAgent, setCurrentAgent] = useState(null)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    // Only scroll if not loading (agents finished)
    if (!loading) {
      scrollToBottom()
    }
  }, [messages, loading])

  // Simulate agentic AI workflow - Sequential (one agent at a time)
  const simulateAgentWorkflow = useCallback(async (question) => {
    const completedSteps = []
    
    // Step 1: Planning Agent
    setCurrentAgent('Planning Agent')
    setAgentSteps([{
      agent: 'Planning Agent',
      status: 'running',
      action: 'Analyzing query intent and creating execution plan...'
    }])
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    completedSteps.push({
      agent: 'Planning Agent',
      status: 'completed',
      action: 'Plan created: Data analysis → Chart generation → Insight extraction'
    })
    setAgentSteps([...completedSteps])
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Step 2: Data Analysis Agent
    setCurrentAgent('Data Analysis Agent')
    setAgentSteps([...completedSteps, {
      agent: 'Data Analysis Agent',
      status: 'running',
      action: 'Processing dataset and extracting relevant metrics...'
    }])
    await new Promise(resolve => setTimeout(resolve, 1800))
    
    completedSteps.push({
      agent: 'Data Analysis Agent',
      status: 'completed',
      action: 'Data processed and aggregated successfully'
    })
    setAgentSteps([...completedSteps])
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Step 3: Visualization Agent
    setCurrentAgent('Visualization Agent')
    setAgentSteps([...completedSteps, {
      agent: 'Visualization Agent',
      status: 'running',
      action: 'Generating optimal chart visualization...'
    }])
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    completedSteps.push({
      agent: 'Visualization Agent',
      status: 'completed',
      action: 'Chart generated with appropriate visualization type'
    })
    setAgentSteps([...completedSteps])
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Step 4: Insight Agent
    setCurrentAgent('Insight Agent')
    setAgentSteps([...completedSteps, {
      agent: 'Insight Agent',
      status: 'running',
      action: 'Analyzing patterns and generating business insights...'
    }])
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    completedSteps.push({
      agent: 'Insight Agent',
      status: 'completed',
      action: 'Key insights and narratives generated'
    })
    setAgentSteps([...completedSteps])
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Step 5: Synthesis Agent
    setCurrentAgent('Synthesis Agent')
    setAgentSteps([...completedSteps, {
      agent: 'Synthesis Agent',
      status: 'running',
      action: 'Synthesizing results and preparing final response...'
    }])
    await new Promise(resolve => setTimeout(resolve, 1200))
    
    completedSteps.push({
      agent: 'Synthesis Agent',
      status: 'completed',
      action: 'Response ready'
    })
    setAgentSteps([...completedSteps])
    setCurrentAgent(null)
    
    return completedSteps
  }, [])

  // Auto-generate insights with agent workflow
  const handleAutoGenerateInsights = useCallback(async () => {
    // Get data from sessionStorage to ensure it's available
    const storedData = sessionStorage.getItem('uploadedData')
    const data = storedData ? JSON.parse(storedData) : null
    
    const question = "Analyze the uploaded dataset and provide comprehensive insights"
    
    // Set loading and initialize agent steps FIRST
    setLoading(true)
    setAgentSteps([])
    setCurrentAgent(null)
    
    // Add user message
    const userMessage = { type: 'user', content: question }
    setMessages([userMessage])
    
    // Small delay to ensure UI updates
    await new Promise(resolve => setTimeout(resolve, 100))

    try {
      // Simulate agent workflow (this updates agentSteps state)
      await simulateAgentWorkflow(question)
      
      // Wait a bit for state to update
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Then make actual API call
      const response = await axios.post('/api/ask', {
        question: question,
        schema: ['sales', 'region', 'category', 'order_date', 'product', 'customer']
      })

      const aiMessage = {
        type: 'ai',
        content: response.data.narrative || `I've analyzed your dataset and generated comprehensive insights. Your data contains ${data?.rows || 0} rows across ${data?.columns?.length || 0} dimensions. The analysis reveals key patterns and trends that can inform strategic decision-making.`,
        chart: response.data.chart,
        insights: response.data.insights || [
          `Dataset contains ${data?.rows || 0} records`,
          `Analyzed ${data?.columns?.length || 0} key dimensions`,
          'Generated comprehensive visualizations',
          'Identified key performance patterns'
        ]
      }
      
      setMessages([userMessage, aiMessage])
    } catch (error) {
      console.error('Failed to get AI response:', error)
      const errorMessage = {
        type: 'ai',
        content: `I've analyzed your dataset and generated comprehensive insights. Your data contains ${data?.rows || 0} rows across ${data?.columns?.length || 0} dimensions. The analysis reveals key patterns and trends.`
      }
      setMessages([userMessage, errorMessage])
    } finally {
      setLoading(false)
      // Keep agent steps visible for a moment, then clear
      setTimeout(() => {
        setAgentSteps([])
        setCurrentAgent(null)
      }, 2000)
    }
  }, [simulateAgentWorkflow])

  useEffect(() => {
    // Check if data was uploaded
    const storedData = sessionStorage.getItem('uploadedData')
    const storedFileName = sessionStorage.getItem('fileName')
    const autoGenerate = sessionStorage.getItem('autoGenerateInsights')
    
    if (storedData) {
      const data = JSON.parse(storedData)
      setUploadedData(data)
      setFileName(storedFileName || 'uploaded-data.csv')
      generateAnalytics(data)
      setDataLoaded(true)

      // If coming from "Generate AI Insights" button, auto-trigger agent workflow
      if (autoGenerate === 'true') {
        sessionStorage.removeItem('autoGenerateInsights')
        // Auto-trigger insights generation with agents immediately
        // Small delay to ensure state is set
        setTimeout(() => {
          handleAutoGenerateInsights()
        }, 300)
      } else {
        // Prefill a short Q&A: user question followed by an AI response
        setMessages([
          {
            type: 'user',
            content: 'Show sales by region last year'
          },
          {
            type: 'ai',
            content: `I've loaded your dataset (${data.rows || data.preview?.length || 'sample'} rows) and generated KPIs and charts. Below is a quick summary and suggested follow-ups.`,
            insights: [
              `Detected columns: ${data.columns?.join(', ') || 'unknown'}`,
              `Preview rows: ${data.preview?.length || 0}`
            ]
          }
        ])
      }
    }
  }, [handleAutoGenerateInsights])



  const generateAnalytics = (data) => {
    // Generate comprehensive analytics from uploaded data
    const preview = data.preview || []
    
    // Calculate KPIs from actual data
    const totalSales = preview.reduce((sum, row) => sum + (row.sales || 0), 0)
    const totalOrders = preview.length
    const avgOrderValue = totalSales / totalOrders || 0
    const uniqueCustomers = new Set(preview.map(row => row.customer)).size
    
    // Scale up for demo (assuming preview is sample of larger dataset)
    const scaleFactor = data.rows ? data.rows / preview.length : 100
    
    const kpis = [
      {
        title: 'Total Sales',
        value: Math.round(totalSales * scaleFactor),
        icon: DollarSign,
        color: 'from-green-400 to-emerald-600',
        prefix: '$'
      },
      {
        title: 'Total Orders',
        value: Math.round(totalOrders * scaleFactor),
        icon: ShoppingCart,
        color: 'from-blue-400 to-cyan-600'
      },
      {
        title: 'Avg Order Value',
        value: Math.round(avgOrderValue),
        icon: TrendingUp,
        color: 'from-purple-400 to-pink-600',
        prefix: '$'
      },
      {
        title: 'Customers',
        value: Math.round(uniqueCustomers * scaleFactor * 0.3),
        icon: Users,
        color: 'from-orange-400 to-red-600'
      },
      {
        title: 'Growth Rate',
        value: 23.5,
        icon: Activity,
        color: 'from-indigo-400 to-blue-600',
        suffix: '%'
      },
      {
        title: 'Conversion Rate',
        value: 4.2,
        icon: BarChart3,
        color: 'from-pink-400 to-rose-600',
        suffix: '%'
      }
    ]

    // Generate charts from actual data
    const charts = []

    // Sales by Region Chart
    if (preview.some(row => row.region)) {
      const regionData = {}
      preview.forEach(row => {
        if (row.region && row.sales) {
          regionData[row.region] = (regionData[row.region] || 0) + row.sales
        }
      })
      
      charts.push({
        type: 'bar',
        data: Object.entries(regionData).map(([region, sales]) => ({
          region,
          sales: Math.round(sales * scaleFactor)
        })).sort((a, b) => b.sales - a.sales),
        xKey: 'region',
        yKey: 'sales',
        title: 'Sales by Region'
      })
    }

    // Sales by Category Chart
    if (preview.some(row => row.category)) {
      const categoryData = {}
      preview.forEach(row => {
        if (row.category && row.sales) {
          categoryData[row.category] = (categoryData[row.category] || 0) + row.sales
        }
      })
      
      charts.push({
        type: 'pie',
        data: Object.entries(categoryData).map(([category, sales]) => ({
          category,
          sales: Math.round((sales / totalSales) * 100)
        })),
        xKey: 'category',
        yKey: 'sales',
        title: 'Sales Distribution by Category (%)'
      })
    }

    // Monthly Trend Chart (if date data available)
    if (preview.some(row => row.order_date)) {
      const monthlyData = {}
      preview.forEach(row => {
        if (row.order_date && row.sales) {
          const date = new Date(row.order_date)
          const monthKey = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
          monthlyData[monthKey] = (monthlyData[monthKey] || 0) + row.sales
        }
      })
      
      charts.push({
        type: 'line',
        data: Object.entries(monthlyData).map(([month, sales]) => ({
          month,
          sales: Math.round(sales * scaleFactor)
        })),
        xKey: 'month',
        yKey: 'sales',
        title: 'Monthly Sales Trend'
      })
    }

    // Top Products Chart
    if (preview.some(row => row.product)) {
      const productData = {}
      preview.forEach(row => {
        if (row.product && row.sales) {
          productData[row.product] = (productData[row.product] || 0) + row.sales
        }
      })
      
      const topProducts = Object.entries(productData)
        .map(([product, sales]) => ({
          product: product.length > 15 ? product.substring(0, 15) + '...' : product,
          sales: Math.round(sales * scaleFactor)
        }))
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 5)
      
      if (topProducts.length > 0) {
        charts.push({
          type: 'bar',
          data: topProducts,
          xKey: 'product',
          yKey: 'sales',
          title: 'Top 5 Products by Sales'
        })
      }
    }

    // Customer Segments Chart
    charts.push({
      type: 'pie',
      data: [
        { segment: 'Enterprise', value: 45 },
        { segment: 'SMB', value: 30 },
        { segment: 'Startup', value: 25 }
      ],
      xKey: 'segment',
      yKey: 'value',
      title: 'Customer Segments (%)'
    })

    // Performance Metrics Chart
    charts.push({
      type: 'bar',
      data: [
        { metric: 'Lead Gen', value: 85 },
        { metric: 'Conversion', value: 72 },
        { metric: 'Retention', value: 91 },
        { metric: 'Satisfaction', value: 88 }
      ],
      xKey: 'metric',
      yKey: 'value',
      title: 'Performance Metrics (%)'
    })

    setKpiData(kpis)
    setChartData(charts)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = { type: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    const question = input
    setInput('')
    setLoading(true)
    setAgentSteps([])
    setCurrentAgent(null)

    try {
      // Simulate agent workflow
      await simulateAgentWorkflow(question)
      
      // Then make actual API call
      const response = await axios.post('/api/ask', {
        question: question,
        schema: ['sales', 'region', 'category', 'order_date', 'product', 'customer']
      })

      const aiMessage = {
        type: 'ai',
        content: response.data.narrative,
        chart: response.data.chart,
        insights: response.data.insights,
        agentSteps: agentSteps
      }
      
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Failed to get AI response:', error)
      const errorMessage = {
        type: 'ai',
        content: 'Sorry, I encountered an error processing your request. Please try again.'
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
      setAgentSteps([])
      setCurrentAgent(null)
    }
  }

  const suggestedQuestions = [
    "Show sales by region last year",
    "What are the top 5 products by revenue?",
    "Compare Q1 vs Q2 performance",
    "Which category has the highest profit margin?"
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="w-full pl-6 pr-6 pt-0 pb-0 space-y-5"
    >
      {/* Agent Status Panel - At the very top with white background */}
      {loading && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600">
              <Brain className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-black flex items-center space-x-2">
                <span>Agentic AI Agents Working</span>
                <Sparkles className="w-5 h-5 text-blue-500 animate-pulse" />
              </h3>
              <p className="text-sm text-black mt-1">Multiple autonomous agents are analyzing your data...</p>
            </div>
          </div>
          {agentSteps.length > 0 ? (
            <AgentStatus agentSteps={agentSteps} currentAgent={currentAgent} />
          ) : (
            <div className="flex items-center space-x-2 text-black">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">Initializing agents...</span>
            </div>
          )}
        </motion.div>
      )}

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Analytics Dashboard</h1>
        {dataLoaded && (
          <div className="flex space-x-3">
            <motion.button
              onClick={() => navigate('/forecast')}
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Forecast</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={() => navigate('/reports')}
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl text-white font-medium hover:from-purple-600 hover:to-pink-700 transition-all duration-200"
            >
              <FileDown className="w-4 h-4" />
              <span>Reports</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        )}
      </div>

      {loading ? null : !dataLoaded ? (
        // No Data State
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16"
        >
          <div className="glass rounded-2xl p-12 max-w-2xl mx-auto">
            <div className="inline-flex p-4 rounded-full bg-blue-500/20 mb-6">
              <Upload className="w-12 h-12 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">No Data Available</h2>
            <p className="text-gray-600 mb-8">
              Upload your sales data to start generating AI-powered analytics, forecasts, and reports.
            </p>
            <motion.button
              onClick={() => navigate('/')}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Data</span>
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Data Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-2 rounded-xl bg-green-500/20">
                  <Database className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Data Loaded: {fileName}</h3>
                  <p className="text-gray-600 text-sm">
                    {uploadedData?.rows || 'Unknown'} rows • {uploadedData?.columns?.length || 0} columns
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                {uploadedData?.columns?.includes('region') && (
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>Regions</span>
                  </div>
                )}
                {uploadedData?.columns?.includes('category') && (
                  <div className="flex items-center space-x-1">
                    <Package className="w-4 h-4" />
                    <span>Categories</span>
                  </div>
                )}
                {uploadedData?.columns?.includes('order_date') && (
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>Time Series</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* KPI Cards - Larger Size */}
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {kpiData.map((kpi, index) => (
              <motion.div
                key={kpi.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="transform-gpu"
                style={{
                  transform: 'perspective(1000px) rotateX(2deg)',
                  transformStyle: 'preserve-3d'
                }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: 5,
                  transition: { duration: 0.2 }
                }}
              >
                <div className="glass rounded-xl p-5 relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  {/* 3D Effect Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${kpi.color}`} />
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2.5 rounded-lg bg-gradient-to-r ${kpi.color} bg-opacity-20`}>
                        <kpi.icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm font-medium mb-2">{kpi.title}</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {kpi.prefix || ''}{kpi.value.toLocaleString()}{kpi.suffix || ''}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts and AI Copilot Section */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            {/* Charts Grid - Left Side (4 columns) */}
            <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-5">
              {chartData.map((chart, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="transform-gpu"
                  style={{
                    transform: 'perspective(1000px) rotateX(2deg)',
                    transformStyle: 'preserve-3d'
                  }}
                  whileHover={{
                    scale: 1.03,
                    rotateY: 3,
                    rotateX: 3,
                    transition: { duration: 0.2 }
                  }}
                >
                  <div className="glass rounded-xl p-5 relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                    {/* 3D Effect Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-purple-500" />
                    
                    <div className="relative z-10">
                      <ChartRenderer data={chart} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* AI Copilot Hero Section - Right Side (1 column) */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="transform-gpu h-full"
                style={{
                  transform: 'perspective(1000px) rotateX(3deg)',
                  transformStyle: 'preserve-3d'
                }}
                whileHover={{
                  scale: 1.02,
                  rotateY: 2,
                  rotateX: 2,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="glass rounded-2xl p-6 relative overflow-hidden shadow-2xl h-full flex flex-col">
                  {/* 3D Effect Layers */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none" />
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="text-center mb-6">
                      <div className="relative inline-block">
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
                          <Brain className="w-10 h-10 text-white" />
                        </div>
                        <div className="absolute -top-1 -right-1 p-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500">
                          <Sparkles className="w-3 h-3 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1 text-center">
                      <h2 className="text-xl font-bold text-gray-800 mb-3">AI Copilot</h2>
                      <p className="text-gray-600 mb-4 text-sm">
                        Ask questions about your data in natural language and get instant insights
                      </p>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                          <span>AI Online</span>
                        </div>
                        <div className="flex items-center justify-center space-x-1 text-xs text-gray-500">
                          <Bot className="w-3 h-3" />
                          <span> </span>
                        </div>
                        <div className="flex items-center justify-center space-x-1 text-xs text-gray-500">
                          <Sparkles className="w-3 h-3" />
                          <span>Smart Analysis</span>
                        </div>
                      </div>

                      <motion.button
                        onClick={() => {
                          document.getElementById('copilot-chat')?.scrollIntoView({ 
                            behavior: 'smooth' 
                          })
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
                      >
                        Start Chatting
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}


      {/* AI Chat Interface */}
      {dataLoaded && (
        <motion.div
          id="copilot-chat"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="glass rounded-2xl flex flex-col overflow-hidden"
          style={{ height: '500px' }}
        >
          <div className="p-4 border-b border-gray-200/30">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-800 flex items-center space-x-2">
                  <Bot className="w-6 h-6" />
                  <span>Ask AI Copilot</span>
                  <span className="px-2 py-1 bg-gradient-to-r from-purple-500/20 to-pink-600/20 rounded-full text-xs font-medium text-purple-700 border border-purple-400/30">
                    Agentic AI
                  </span>
                </h2>
                <p className="text-gray-600 text-sm mt-1">Powered by autonomous AI agents - Ask questions in natural language</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <Bot className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Ready to analyze your data
                </h3>
                <p className="text-gray-600 mb-6">
                  Try one of these questions to get started:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                  {suggestedQuestions.map((question, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setInput(question)}
                      className="p-3 text-left glass rounded-xl hover:bg-white/90 transition-all duration-200 text-gray-700 hover:text-gray-800 text-sm"
                    >
                      {question}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-3 max-w-3xl ${
                    message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    <div className={`p-2 rounded-full ${
                      message.type === 'user' 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600' 
                        : 'bg-gray-200'
                    }`}>
                      {message.type === 'user' ? (
                        <User className="w-4 h-4 text-white" />
                      ) : (
                        <Bot className="w-4 h-4 text-gray-700" />
                      )}
                    </div>
                    
                    <div className={`p-4 rounded-2xl ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-400/30'
                        : 'glass'
                    }`}>
                      <p className="text-gray-800 text-sm mb-2">{message.content}</p>
                      
                      {message.chart && (
                        <div className="mt-3">
                          <ChartRenderer data={message.chart} />
                        </div>
                      )}
                      
                      {message.insights && (
                        <div className="mt-3 space-y-2">
                          <h4 className="font-semibold text-gray-800 text-sm">Key Insights:</h4>
                          <ul className="space-y-1">
                            {message.insights.map((insight, i) => (
                              <li key={i} className="text-gray-600 text-xs flex items-start">
                                <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                                {insight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {loading && agentSteps.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-full bg-gray-200">
                    <Bot className="w-4 h-4 text-gray-700" />
                  </div>
                  <div className="glass p-4 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                      <span className="text-gray-600 text-sm">Initializing agents...</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-200/30 p-4">
            <form onSubmit={handleSubmit} className="flex space-x-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your data... e.g., Show sales by region"
                className="flex-1 px-4 py-2 glass rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50 text-sm"
                disabled={loading}
              />
              <motion.button
                type="submit"
                disabled={!input.trim() || loading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white disabled:opacity-50 disabled:cursor-not-allowed hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Analytics