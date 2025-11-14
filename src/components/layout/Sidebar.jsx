import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Wallet, 
  Send, 
  Receipt, 
  CreditCard, 
  List,
  User,
  LogOut,
  HelpCircle
} from 'lucide-react'
import { clsx } from 'clsx'
import { useAuthStore } from '../../store/authStore'
import toast from 'react-hot-toast'

const navItems = [
  { path: '/dashboard', label: 'Inicio', icon: LayoutDashboard },
  { path: '/accounts', label: 'Mis Cuentas', icon: Wallet },
  { path: '/transfer', label: 'Transferir', icon: Send },
  { path: '/payments', label: 'Pagar Servicios', icon: Receipt },
  { path: '/loans', label: 'Préstamos', icon: CreditCard },
  { path: '/movements', label: 'Movimientos', icon: List },
  { path: '/profile', label: 'Mi Perfil', icon: User },
]

export default function Sidebar() {
  const logout = useAuthStore(state => state.logout)
  
  const handleLogout = () => {
    toast.success('Sesión cerrada correctamente')
    logout()
  }
  
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-bbva-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">B</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-bbva-blue-500">BBVA Perú</h1>
            <p className="text-xs text-gray-500">Banca Digital</p>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => clsx(
                'flex items-center gap-3 px-4 py-3 rounded-bbva transition-all duration-200',
                isActive 
                  ? 'bg-bbva-blue-500 text-white shadow-md' 
                  : 'text-gray-700 hover:bg-gray-100 hover:text-bbva-blue-600'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
      
      {/* Footer */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-bbva text-gray-700 hover:bg-gray-100 transition-colors">
          <HelpCircle className="w-5 h-5" />
          <span className="font-medium">Ayuda</span>
        </button>
        
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-bbva text-error-500 hover:bg-error-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Cerrar sesión</span>
        </button>
      </div>
    </aside>
  )
}





