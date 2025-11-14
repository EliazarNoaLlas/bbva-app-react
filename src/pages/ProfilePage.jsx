import { useState } from 'react'
import { User, Mail, Phone, MapPin, Calendar, Shield, Bell, CreditCard, LogOut } from 'lucide-react'
import Card from '../components/atoms/Card'
import Button from '../components/atoms/Button'
import Input from '../components/atoms/Input'
import Badge from '../components/atoms/Badge'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const user = useAuthStore(state => state.user)
  const updateUser = useAuthStore(state => state.updateUser)
  const logout = useAuthStore(state => state.logout)
  
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  })
  
  const handleSave = () => {
    updateUser(formData)
    setEditMode(false)
    toast.success('Perfil actualizado correctamente')
  }
  
  const customerSinceYears = user?.customerSince 
    ? new Date().getFullYear() - new Date(user.customerSince).getFullYear()
    : 0
  
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mi Perfil</h1>
        <p className="text-gray-600 mt-1">Administra tu información personal y configuración</p>
      </div>
      
      {/* Profile Header */}
      <Card className="bg-gradient-to-br from-bbva-blue-500 to-bbva-blue-700 text-white border-0">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <User className="w-12 h-12" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">{user?.fullName}</h2>
            <p className="text-white/80 mb-2">{user?.email}</p>
            <div className="flex items-center gap-3">
              <Badge variant="info" className="bg-white/20 text-white border-white/30">
                Cliente {user?.segment}
              </Badge>
              <span className="text-white/70 text-sm">
                Cliente desde {customerSinceYears} años
              </span>
            </div>
          </div>
          <Button 
            variant="secondary" 
            onClick={() => setEditMode(!editMode)}
          >
            {editMode ? 'Cancelar' : 'Editar perfil'}
          </Button>
        </div>
      </Card>
      
      {/* Personal Information */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 mb-6">Información Personal</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
              <User className="w-4 h-4" />
              Nombre completo
            </p>
            <p className="font-semibold text-gray-900">{user?.fullName}</p>
          </div>
          
          <div>
            <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Documento de identidad
            </p>
            <p className="font-semibold text-gray-900">{user?.documentType} {user?.documentNumber}</p>
          </div>
          
          {editMode ? (
            <>
              <Input
                label="Correo electrónico"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                leftIcon={<Mail className="w-4 h-4" />}
              />
              
              <Input
                label="Teléfono"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                leftIcon={<Phone className="w-4 h-4" />}
              />
              
              <div className="md:col-span-2">
                <Input
                  label="Dirección"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  leftIcon={<MapPin className="w-4 h-4" />}
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Correo electrónico
                </p>
                <p className="font-semibold text-gray-900">{user?.email}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Teléfono
                </p>
                <p className="font-semibold text-gray-900">{user?.phone}</p>
              </div>
              
              <div className="md:col-span-2">
                <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Dirección
                </p>
                <p className="font-semibold text-gray-900">{user?.address}</p>
              </div>
            </>
          )}
          
          <div>
            <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Fecha de nacimiento
            </p>
            <p className="font-semibold text-gray-900">
              {user?.dateOfBirth && new Date(user.dateOfBirth).toLocaleDateString('es-PE', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </p>
          </div>
        </div>
        
        {editMode && (
          <div className="mt-6 flex gap-3">
            <Button variant="secondary" onClick={() => setEditMode(false)}>
              Cancelar
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Guardar cambios
            </Button>
          </div>
        )}
      </Card>
      
      {/* Security Settings */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Shield className="w-6 h-6 text-bbva-blue-500" />
          Seguridad
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Autenticación de dos factores (2FA)</p>
              <p className="text-sm text-gray-600">Protege tu cuenta con un segundo factor</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-bbva-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success-500"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Autenticación biométrica</p>
              <p className="text-sm text-gray-600">Usa huella o reconocimiento facial</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-bbva-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success-500"></div>
            </label>
          </div>
          
          <Button variant="secondary" fullWidth>
            Cambiar contraseña
          </Button>
          
          <Button variant="ghost" fullWidth>
            Gestionar dispositivos autorizados
          </Button>
        </div>
      </Card>
      
      {/* Notification Settings */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Bell className="w-6 h-6 text-bbva-blue-500" />
          Notificaciones
        </h3>
        
        <div className="space-y-4">
          {[
            { label: 'Notificaciones push', description: 'Recibe alertas en tiempo real' },
            { label: 'Email', description: 'Confirmaciones por correo' },
            { label: 'SMS', description: 'Mensajes de texto para operaciones' },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{item.label}</p>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-bbva-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success-500"></div>
              </label>
            </div>
          ))}
        </div>
      </Card>
      
      {/* Danger Zone */}
      <Card className="border-2 border-error-200">
        <h3 className="text-lg font-bold text-error-600 mb-4">Zona de Peligro</h3>
        <div className="space-y-3">
          <Button variant="ghost" fullWidth className="text-error-600 hover:bg-error-50">
            Cerrar sesión en todos los dispositivos
          </Button>
          <Button variant="ghost" fullWidth className="text-error-600 hover:bg-error-50">
            Cerrar cuenta
          </Button>
        </div>
      </Card>
    </div>
  )
}

