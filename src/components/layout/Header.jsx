import { Bell, Search, Settings, User } from 'lucide-react'
import { useState } from 'react'
import { useAuthStore } from '../../store/authStore'
import NotificationPanel from '../organisms/NotificationPanel'

export default function Header() {
  const user = useAuthStore(state => state.user)
  const [showNotifications, setShowNotifications] = useState(false)
  const [unreadCount, setUnreadCount] = useState(2) // Mock
  
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-40">
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar transacciones, beneficiarios..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:border-bbva-blue-500 focus:ring-2 focus:ring-bbva-blue-100 outline-none transition-all"
            />
          </div>
        </div>
        
        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-600 hover:text-bbva-blue-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Bell className="w-6 h-6" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            
            {showNotifications && (
              <NotificationPanel onClose={() => setShowNotifications(false)} />
            )}
          </div>
          
          {/* Settings */}
          <button className="p-2 text-gray-600 hover:text-bbva-blue-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings className="w-6 h-6" />
          </button>
          
          {/* User Menu */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">{user?.fullName || 'Usuario'}</p>
              <p className="text-xs text-gray-500">
                {user?.segment || 'Cliente'} · {user?.documentNumber || ''}
              </p>
            </div>
            <div className="w-10 h-10 bg-bbva-blue-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-bbva-blue-600" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}





