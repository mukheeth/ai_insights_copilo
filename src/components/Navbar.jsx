import React from 'react'
import { User, Brain } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-200/30 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-800">Sales Insight Copilot</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="p-2 rounded-full glass hover:bg-white/90 transition-colors cursor-pointer">
            <User className="w-5 h-5 text-gray-700" />
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar