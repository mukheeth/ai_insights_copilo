import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  Home, 
  BarChart3, 
  TrendingUp, 
  FileText, 
  Settings
} from 'lucide-react'

const Sidebar = () => {
  const navItems = [
    { path: '/', icon: Home, label: 'Overview' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/forecast', icon: TrendingUp, label: 'Forecast' },
    { path: '/reports', icon: FileText, label: 'Reports' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <aside className="fixed left-0 top-16 h-full w-64 glass border-r border-gray-200/30 p-4">
      <nav className="space-y-2">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-gray-800 border border-blue-400/30 shadow-md'
                  : 'text-gray-600 hover:bg-white/70 hover:text-gray-800 hover:shadow-md'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar