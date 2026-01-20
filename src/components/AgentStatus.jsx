import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, CheckCircle2, Loader2, Sparkles } from 'lucide-react'

const AgentStatus = ({ agentSteps, currentAgent }) => {
  const getAgentIcon = (agentName) => {
    if (agentName.includes('Planning')) return '🧠'
    if (agentName.includes('Data') || agentName.includes('Analysis')) return '📊'
    if (agentName.includes('Insight')) return '💡'
    if (agentName.includes('Forecast')) return '📈'
    if (agentName.includes('Synthesis')) return '🔗'
    return '🤖'
  }

  const getAgentColor = (agentName) => {
    if (agentName.includes('Planning')) return 'from-purple-500 to-pink-600'
    if (agentName.includes('Data') || agentName.includes('Analysis')) return 'from-blue-500 to-cyan-600'
    if (agentName.includes('Insight')) return 'from-green-500 to-emerald-600'
    if (agentName.includes('Forecast')) return 'from-orange-500 to-red-600'
    if (agentName.includes('Synthesis')) return 'from-indigo-500 to-purple-600'
    return 'from-gray-500 to-gray-600'
  }

  // Show only the current/last agent (sequential display)
  const currentStep = agentSteps.length > 0 ? agentSteps[agentSteps.length - 1] : null
  
  return (
    <div className="space-y-2">
      {currentStep && (
        <motion.div
          key={currentStep.agent + currentStep.status}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`flex items-start space-x-3 p-4 rounded-lg transition-all duration-300 ${
            currentStep.status === 'running' 
              ? 'bg-gray-100 border-2 border-blue-400' 
              : 'bg-gray-50 border-2 border-green-400'
          }`}
        >
          <div className={`p-2 rounded-lg bg-gradient-to-r ${getAgentColor(currentStep.agent)}`}>
            <span className="text-lg">{getAgentIcon(currentStep.agent)}</span>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-sm font-semibold text-black">{currentStep.agent}</span>
              {currentStep.status === 'running' && (
                <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
              )}
              {currentStep.status === 'completed' && (
                <CheckCircle2 className="w-4 h-4 text-green-500" />
              )}
            </div>
            <p className="text-sm text-black">{currentStep.action}</p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default AgentStatus
