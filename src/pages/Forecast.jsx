import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { TrendingUp, Download, Calendar, ArrowLeft, BarChart3, Brain, Sparkles } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import forecastModelsData from '../mock/forecast_models.json'
import AgentStatus from '../components/AgentStatus'

const Forecast = () => {
  const navigate = useNavigate()
  const [metric, setMetric] = useState('sales')
  const [period, setPeriod] = useState('6')
  const [forecastModel, setForecastModel] = useState('linear-regression')
  const [forecastData, setForecastData] = useState(null)
  const [currentModelInfo, setCurrentModelInfo] = useState(null)
  const [uploadedData, setUploadedData] = useState(null)
  const [agentSteps, setAgentSteps] = useState([])
  const [currentAgent, setCurrentAgent] = useState(null)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    // Load uploaded data
    const storedData = sessionStorage.getItem('uploadedData')
    if (storedData) {
      setUploadedData(JSON.parse(storedData))
    }
  }, [])

  // Mock forecast data
  const mockForecastData = {
    data: [
      { month: 'Jan', historical: 120000, predicted: null, lower: null, upper: null },
      { month: 'Feb', historical: 135000, predicted: null, lower: null, upper: null },
      { month: 'Mar', historical: 142000, predicted: null, lower: null, upper: null },
      { month: 'Apr', historical: 138000, predicted: null, lower: null, upper: null },
      { month: 'May', historical: 155000, predicted: null, lower: null, upper: null },
      { month: 'Jun', historical: 148000, predicted: null, lower: null, upper: null },
      { month: 'Jul', historical: null, predicted: 162000, lower: 145000, upper: 179000 },
      { month: 'Aug', historical: null, predicted: 168000, lower: 148000, upper: 188000 },
      { month: 'Sep', historical: null, predicted: 175000, lower: 152000, upper: 198000 },
      { month: 'Oct', historical: null, predicted: 182000, lower: 158000, upper: 206000 },
      { month: 'Nov', historical: null, predicted: 189000, lower: 163000, upper: 215000 },
      { month: 'Dec', historical: null, predicted: 195000, lower: 168000, upper: 222000 },
    ],
    summary: "Based on historical trends and seasonal patterns, sales are projected to grow by 18% over the next 6 months. The forecast shows steady growth with peak performance expected in December. Key drivers include seasonal demand and market expansion initiatives."
  }

  // Simulate agentic forecast generation
  const simulateForecastAgents = async () => {
    const steps = []
    
    // Data Preparation Agent
    setCurrentAgent('Data Preparation Agent')
    steps.push({
      agent: 'Data Preparation Agent',
      status: 'running',
      action: 'Preparing historical data for analysis...'
    })
    setAgentSteps([...steps])
    await new Promise(resolve => setTimeout(resolve, 600))
    
    steps[steps.length - 1].status = 'completed'
    steps.push({
      agent: 'Data Preparation Agent',
      status: 'completed',
      action: 'Historical data cleaned and prepared'
    })
    setAgentSteps([...steps])
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // Model Selection Agent
    setCurrentAgent('Model Selection Agent')
    steps.push({
      agent: 'Model Selection Agent',
      status: 'running',
      action: `Selecting optimal ${forecastModel.replace('-', ' ')} model...`
    })
    setAgentSteps([...steps])
    await new Promise(resolve => setTimeout(resolve, 800))
    
    steps[steps.length - 1].status = 'completed'
    steps.push({
      agent: 'Model Selection Agent',
      status: 'completed',
      action: 'Model parameters optimized'
    })
    setAgentSteps([...steps])
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // Forecast Generation Agent
    setCurrentAgent('Forecast Agent')
    steps.push({
      agent: 'Forecast Agent',
      status: 'running',
      action: `Generating ${period}-period forecast with confidence intervals...`
    })
    setAgentSteps([...steps])
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    steps[steps.length - 1].status = 'completed'
    steps.push({
      agent: 'Forecast Agent',
      status: 'completed',
      action: 'Forecast generated successfully'
    })
    setAgentSteps([...steps])
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // Analysis Agent
    setCurrentAgent('Analysis Agent')
    steps.push({
      agent: 'Analysis Agent',
      status: 'running',
      action: 'Analyzing forecast trends and generating insights...'
    })
    setAgentSteps([...steps])
    await new Promise(resolve => setTimeout(resolve, 800))
    
    steps[steps.length - 1].status = 'completed'
    steps.push({
      agent: 'Analysis Agent',
      status: 'completed',
      action: 'Analysis complete with business recommendations'
    })
    setAgentSteps([...steps])
    setCurrentAgent(null)
    
    return steps
  }

  // Generate forecast based on selected model
  const generateForecast = async () => {
    setGenerating(true)
    setAgentSteps([])
    setCurrentAgent(null)
    
    // Simulate agent workflow
    await simulateForecastAgents()
    
    // Then generate actual forecast
    // Find the selected model from forecast_models.json
    const selectedModel = forecastModelsData.models.find(m => m.id === forecastModel)
    
    if (!selectedModel) {
      // Fallback to default linear regression
      setForecastData({
        data: mockForecastData.data,
        summary: mockForecastData.summary,
        modelInfo: null
      })
      return
    }

    // Use model's forecast data
    let modelForecast = [...selectedModel.forecast]
    
    // Adjust forecast period if needed
    const periodNum = parseInt(period)
    if (periodNum === 3) {
      // Show only first 3 predicted months
      modelForecast = modelForecast.filter((item, index) => {
        if (item.predicted === null) return true // Keep all historical
        return index < 9 // Keep first 3 predictions (indices 6, 7, 8)
      })
    } else if (periodNum === 12) {
      // Extend forecast to 12 months (add 6 more months)
      const lastPredicted = modelForecast.filter(item => item.predicted !== null)
      const lastValue = lastPredicted[lastPredicted.length - 1]
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
      const extendedMonths = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
      const startIndex = modelForecast.length
      
      for (let i = 0; i < 6; i++) {
        const growthFactor = 1 + (0.05 * (i + 1))
        modelForecast.push({
          month: extendedMonths[startIndex - 6 + i],
          historical: null,
          predicted: Math.round(lastValue.predicted * growthFactor),
          lower: Math.round(lastValue.predicted * growthFactor * 0.9),
          upper: Math.round(lastValue.predicted * growthFactor * 1.1)
        })
      }
    }
    
    // Scale data if uploaded data exists
    if (uploadedData && uploadedData.preview) {
      const preview = uploadedData.preview
      const totalSales = preview.reduce((sum, row) => sum + (row.sales || 0), 0)
      const avgSales = totalSales / preview.length
      const scaleFactor = uploadedData.rows ? uploadedData.rows / preview.length : 100
      const scaledAvg = avgSales * scaleFactor
      const baseValue = modelForecast.find(item => item.historical !== null)?.historical || 120000
      const scaleRatio = scaledAvg / baseValue
      
      modelForecast = modelForecast.map(item => ({
        ...item,
        historical: item.historical ? Math.round(item.historical * scaleRatio) : null,
        predicted: item.predicted ? Math.round(item.predicted * scaleRatio) : null,
        lower: item.lower ? Math.round(item.lower * scaleRatio) : null,
        upper: item.upper ? Math.round(item.upper * scaleRatio) : null
      }))
    }
    
    setForecastData({
      data: modelForecast,
      summary: selectedModel.narrative,
      modelInfo: selectedModel
    })
    setCurrentModelInfo(selectedModel)
    setGenerating(false)
    setAgentSteps([])
    setCurrentAgent(null)
  }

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
          <h1 className="text-3xl font-bold text-gray-800">Forecast</h1>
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

      {/* Controls */}
      <div className="glass-card">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Forecast Model</label>
            <select
              value={forecastModel}
              onChange={(e) => {
                setForecastModel(e.target.value)
                setForecastData(null) // Reset forecast when model changes
              }}
              className="w-full px-4 py-3 glass rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
            >
              {forecastModelsData.models.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Metric</label>
            <select
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
              className="w-full px-4 py-3 glass rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
            >
              <option value="sales">Sales</option>
              <option value="profit">Profit</option>
              <option value="orders">Orders</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Forecast Period</label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full px-4 py-3 glass rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
            >
              <option value="3">3 months</option>
              <option value="6">6 months</option>
              <option value="12">12 months</option>
            </select>
          </div>

          <div className="flex items-end">
            <motion.button
              onClick={generateForecast}
              disabled={generating}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50"
            >
              <TrendingUp className="w-5 h-5" />
              <span>{generating ? 'Agents Working...' : 'Generate Forecast'}</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Agent Status Display */}
      {generating && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-6"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600">
              <Brain className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
                <span>Agentic AI Forecasting</span>
                <Sparkles className="w-4 h-4 text-blue-500 animate-pulse" />
              </h3>
              <p className="text-sm text-gray-600">Multiple agents working autonomously...</p>
            </div>
          </div>
          <AgentStatus agentSteps={agentSteps} currentAgent={currentAgent} />
        </motion.div>
      )}

      {forecastData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Model Information */}
          {currentModelInfo && (
            <div className="glass-card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">{currentModelInfo.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{currentModelInfo.description}</p>
                    
                    {/* Model Parameters */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {Object.entries(currentModelInfo.parameters).map(([key, value]) => (
                        <div key={key} className="p-3 bg-white/50 rounded-lg">
                          <div className="text-xs text-gray-500 uppercase mb-1">{key.replace('_', ' ')}</div>
                          <div className="text-sm font-semibold text-gray-800">
                            {typeof value === 'number' 
                              ? key === 'r_squared' 
                                ? `${(value * 100).toFixed(0)}%`
                                : value.toLocaleString(undefined, { maximumFractionDigits: 2 })
                              : Array.isArray(value)
                              ? `[${value.join(', ')}]`
                              : value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Forecast Chart */}
          <div className="glass-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">
                {metric.charAt(0).toUpperCase() + metric.slice(1)} Forecast - {period} Months
                {currentModelInfo && (
                  <span className="ml-2 text-sm font-normal text-gray-600">
                    ({currentModelInfo.name})
                  </span>
                )}
              </h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 px-4 py-2 glass rounded-xl text-gray-800 hover:bg-white/90 transition-all duration-200"
              >
                <Download className="w-4 h-4" />
                <span>Download Report</span>
              </motion.button>
            </div>

            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={forecastData.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                    border: '1px solid rgba(75, 85, 99, 0.3)',
                    borderRadius: '8px'
                  }} 
                />
                
                {/* Historical line */}
                <Line 
                  type="monotone" 
                  dataKey="historical" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  connectNulls={false}
                />
                
                {/* Predicted line */}
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#8B5CF6" 
                  strokeWidth={3}
                  strokeDasharray="8 8"
                  dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                  connectNulls={false}
                />
                
                {/* Confidence interval */}
                <Line 
                  type="monotone" 
                  dataKey="upper" 
                  stroke="#8B5CF6" 
                  strokeWidth={1}
                  strokeOpacity={0.3}
                  dot={false}
                  connectNulls={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="lower" 
                  stroke="#8B5CF6" 
                  strokeWidth={1}
                  strokeOpacity={0.3}
                  dot={false}
                  connectNulls={false}
                />
                
                <ReferenceLine x="Jun" stroke="#EF4444" strokeDasharray="2 2" />
              </LineChart>
            </ResponsiveContainer>

            <div className="flex items-center justify-center space-x-6 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-0.5 bg-blue-500"></div>
                <span className="text-sm text-gray-700">Historical</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-0.5 bg-purple-500 border-dashed"></div>
                <span className="text-sm text-gray-700">Predicted</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-0.5 bg-purple-300 opacity-50"></div>
                <span className="text-sm text-gray-700">Confidence Interval</span>
              </div>
            </div>
          </div>

          {/* AI Summary */}
          <div className="glass-card">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">AI Forecast Analysis</h3>
              {currentModelInfo && (
                <span className="text-sm text-gray-600 ml-2">
                  ({currentModelInfo.type.replace('_', ' ')} model)
                </span>
              )}
            </div>
            <p className="text-gray-700 leading-relaxed">{forecastData.summary}</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Forecast