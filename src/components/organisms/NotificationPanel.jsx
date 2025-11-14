import { X, Check, Info, AlertTriangle } from 'lucide-react'
import { useEffect } from 'react'
import { mockNotifications } from '../../mocks/mockData'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { clsx } from 'clsx'

const typeIcons = {
  success: Check,
  info: Info,
  warning: AlertTriangle,
  error: AlertTriangle,
}

const typeColors = {
  success: 'text-success-600',
  info: 'text-bbva-blue-600',
  warning: 'text-warning-600',
  error: 'text-error-600',
}

export default function NotificationPanel({ onClose }) {
  useEffect(() => {
    // Cerrar al hacer click fuera
    const handleClickOutside = (e) => {
      if (!e.target.closest('.notification-panel')) {
        onClose()
      }
    }
    
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [onClose])
  
  return (
    <div className="notification-panel absolute right-0 top-12 w-96 bg-white rounded-lg shadow-elevated border border-gray-200 max-h-[500px] overflow-hidden flex flex-col animate-fade-in">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Notificaciones</h3>
        <div className="flex items-center gap-2">
          <button className="text-sm text-bbva-blue-600 hover:text-bbva-blue-700 font-medium">
            Marcar todas como leídas
          </button>
          <button 
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {mockNotifications.length === 0 ? (
          <div className="p-8 text-center">
            <Info className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No tienes notificaciones</p>
          </div>
        ) : (
          mockNotifications.map(notif => {
            const Icon = typeIcons[notif.type]
            return (
              <div
                key={notif.id}
                className={clsx(
                  'px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors',
                  !notif.read && 'bg-bbva-blue-50/30'
                )}
              >
                <div className="flex gap-3">
                  <div className={clsx('flex-shrink-0 mt-1', typeColors[notif.type])}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-gray-900 text-sm">{notif.title}</p>
                      {!notif.read && (
                        <div className="w-2 h-2 bg-bbva-blue-500 rounded-full flex-shrink-0 mt-1"></div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                    <p className="text-xs text-gray-400 mt-2">
                      {format(new Date(notif.timestamp), "d MMM, HH:mm", { locale: es })}
                    </p>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
      
      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
        <button className="text-sm text-bbva-blue-600 hover:text-bbva-blue-700 font-medium w-full text-center">
          Ver todas las notificaciones
        </button>
      </div>
    </div>
  )
}

