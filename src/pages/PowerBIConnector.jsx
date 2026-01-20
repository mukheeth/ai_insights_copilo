import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Database, 
  ChevronRight, 
  Loader2, 
  Play, 
  ArrowLeft,
  CheckCircle2,
  BarChart3
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import workspacesData from '../mock/powerbi_workspaces.json'
import datasetsData from '../mock/powerbi_datasets.json'
import semanticModelData from '../mock/semantic_model.json'
import daxQueryResults from '../mock/dax_query_results.json'

const PowerBIConnector = () => {
  const [connected, setConnected] = useState(false)
  const [workspaces, setWorkspaces] = useState([])
  const [selectedWorkspace, setSelectedWorkspace] = useState(null)
  const [datasets, setDatasets] = useState([])
  const [selectedDataset, setSelectedDataset] = useState(null)
  const [semanticModel, setSemanticModel] = useState(null)
  const [queryResults, setQueryResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState('connect') // connect, workspaces, datasets, semantic, query

  useEffect(() => {
    if (connected) {
      setWorkspaces(workspacesData)
      setCurrentStep('workspaces')
    }
  }, [connected])

  const handleConnect = () => {
    setLoading(true)
    setTimeout(() => {
      setConnected(true)
      setLoading(false)
    }, 1500)
  }

  const handleWorkspaceClick = (workspace) => {
    setSelectedWorkspace(workspace)
    const workspaceDatasets = datasetsData[workspace.id] || []
    setDatasets(workspaceDatasets)
    setCurrentStep('datasets')
  }

  const handleDatasetClick = (dataset) => {
    setSelectedDataset(dataset)
    const model = semanticModelData[dataset.id]
    setSemanticModel(model)
    setCurrentStep('semantic')
  }

  const handleRunDAXQuery = () => {
    setLoading(true)
    setTimeout(() => {
      // Use first query result as example
      const result = daxQueryResults.queries[0]
      setQueryResults(result)
      setCurrentStep('query')
      setLoading(false)
    }, 1000)
  }

  const renderChart = () => {
    if (!queryResults) return null

    const chartData = queryResults.results.map(item => ({
      name: item[Object.keys(item)[0]],
      value: item[Object.keys(item)[1]]
    }))

    return (
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="name" 
            stroke="#9CA3AF"
            angle={-45}
            textAnchor="end"
            height={100}
          />
          <YAxis stroke="#9CA3AF" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(17, 24, 39, 0.9)', 
              border: '1px solid rgba(75, 85, 99, 0.3)',
              borderRadius: '8px',
              color: '#fff'
            }} 
          />
          <Legend />
          <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    )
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
          <h1 className="text-3xl font-bold text-gray-800">Power BI Connector</h1>
          {connected && (
            <div className="flex items-center space-x-2 px-3 py-1 bg-green-500/20 rounded-full">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-600 font-medium">Connected</span>
            </div>
          )}
        </div>
        {currentStep !== 'connect' && (
          <motion.button
            onClick={() => {
              setCurrentStep('workspaces')
              setSelectedDataset(null)
              setSemanticModel(null)
              setQueryResults(null)
            }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 px-4 py-2 glass rounded-xl text-gray-800 hover:bg-white/90 transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </motion.button>
        )}
      </div>

      {/* Connect Step */}
      {currentStep === 'connect' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-2xl p-12 text-center"
        >
          <div className="inline-flex p-4 rounded-full bg-blue-500/20 mb-6">
            <Database className="w-12 h-12 text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Connect to Power BI</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Connect to your Power BI workspace to access semantic models, datasets, and run DAX queries.
          </p>
          <motion.button
            onClick={handleConnect}
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Connecting...</span>
              </>
            ) : (
              <>
                <Database className="w-5 h-5" />
                <span>Connect to Power BI</span>
              </>
            )}
          </motion.button>
        </motion.div>
      )}

      {/* Workspaces Step */}
      {currentStep === 'workspaces' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-semibold text-gray-800">Select a Workspace</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {workspaces.map((workspace) => (
              <motion.div
                key={workspace.id}
                onClick={() => handleWorkspaceClick(workspace)}
                whileHover={{ scale: 1.02 }}
                className="glass rounded-xl p-6 cursor-pointer hover:bg-white/90 transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-blue-500/20">
                      <Database className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{workspace.name}</h3>
                      <p className="text-sm text-gray-600">{workspace.description}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>{workspace.datasets} datasets</span>
                  <span>•</span>
                  <span>{workspace.reports} reports</span>
                  <span>•</span>
                  <span className="px-2 py-1 bg-purple-500/20 rounded-full text-purple-600">
                    {workspace.type}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Datasets Step */}
      {currentStep === 'datasets' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
            <span>Workspace:</span>
            <span className="font-semibold text-gray-800">{selectedWorkspace?.name}</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-800">Select a Dataset</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {datasets.map((dataset) => (
              <motion.div
                key={dataset.id}
                onClick={() => handleDatasetClick(dataset)}
                whileHover={{ scale: 1.02 }}
                className="glass rounded-xl p-6 cursor-pointer hover:bg-white/90 transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{dataset.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{dataset.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>{dataset.tables} tables</span>
                  <span>•</span>
                  <span>{dataset.measures} measures</span>
                  <span>•</span>
                  <span>{dataset.size}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Semantic Model Step */}
      {currentStep === 'semantic' && semanticModel && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
            <span>Dataset:</span>
            <span className="font-semibold text-gray-800">{selectedDataset?.name}</span>
          </div>

          <div className="glass rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Semantic Model: {semanticModel.name}</h2>

            {/* Measures */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Measures</h3>
              <div className="space-y-3">
                {semanticModel.measures.map((measure, index) => (
                  <div key={index} className="p-4 bg-white/50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-800">{measure.name}</h4>
                      <span className="text-xs px-2 py-1 bg-blue-500/20 rounded-full text-blue-600">
                        {measure.format}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{measure.description}</p>
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700">
                      {measure.expression}
                    </code>
                  </div>
                ))}
              </div>
            </div>

            {/* Dimensions */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Dimensions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {semanticModel.dimensions.map((dimension, index) => (
                  <div key={index} className="p-4 bg-white/50 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">{dimension.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">Type: {dimension.type}</p>
                    <div className="text-xs text-gray-500">
                      Hierarchy: {dimension.hierarchy.join(' → ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Run DAX Query Button */}
            <motion.button
              onClick={handleRunDAXQuery}
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full flex items-center justify-center space-x-3 px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Running Query...</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  <span>Run DAX Query</span>
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Query Results Step */}
      {currentStep === 'query' && queryResults && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">DAX Query Results</h2>
                <p className="text-sm text-gray-600">{queryResults.description}</p>
              </div>
              <div className="flex items-center space-x-2 px-3 py-1 bg-green-500/20 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 font-medium">Query Executed</span>
              </div>
            </div>

            <div className="mb-4 p-4 bg-gray-100 rounded-lg">
              <code className="text-sm text-gray-700">{queryResults.query}</code>
            </div>

            <div className="mb-6">
              {renderChart()}
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Query Results Data</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      {Object.keys(queryResults.results[0]).map((key) => (
                        <th key={key} className="text-left py-3 px-4 font-semibold text-gray-800">
                          {key}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {queryResults.results.map((row, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        {Object.values(row).map((value, idx) => (
                          <td key={idx} className="py-3 px-4 text-gray-700">
                            {typeof value === 'number' ? value.toLocaleString() : value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default PowerBIConnector
