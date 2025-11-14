import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, Fingerprint, Eye, EyeOff } from 'lucide-react'
import clsx from 'clsx'
import Button from '../components/atoms/Button'
import Input from '../components/atoms/Input'
import { useAuthStore } from '../store/authStore'
import { authService } from '../services/api'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore(state => state.login)
  
  const [loginMethod, setLoginMethod] = useState('password') // 'password' | 'biometric'
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: 'demo@bbva.pe',
    password: 'demo123'
  })
  
  const handlePasswordLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await authService.login(formData)
      login(response.user, response.tokens)
      toast.success(`¡Bienvenido, ${response.user.fullName}!`)
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.message || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }
  
  const handleBiometricLogin = async () => {
    setLoading(true)
    
    try {
      const response = await authService.biometricLogin()
      login(response.user, response.tokens)
      toast.success(`¡Bienvenido, ${response.user.fullName}!`)
      navigate('/dashboard')
    } catch (error) {
      toast.error('Error en autenticación biométrica')
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-bbva-blue-500 via-bbva-blue-600 to-bbva-blue-700 flex items-center justify-center p-4">
      {/* Decoración de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white rounded-2xl shadow-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-bbva-blue-500 font-bold text-4xl">B</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">BBVA Perú</h1>
          <p className="text-white/80 text-lg">Banca Digital</p>
        </div>
        
        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Iniciar sesión</h2>
          <p className="text-gray-600 mb-6">Accede a tu banca digital de forma segura</p>
          
          {/* Login Method Tabs */}
          <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-lg">
            <button
              onClick={() => setLoginMethod('password')}
              className={clsx(
                'flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200',
                loginMethod === 'password'
                  ? 'bg-white text-bbva-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              Contraseña
            </button>
            <button
              onClick={() => setLoginMethod('biometric')}
              className={clsx(
                'flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200',
                loginMethod === 'biometric'
                  ? 'bg-white text-bbva-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              Biometría
            </button>
          </div>
          
          {loginMethod === 'password' ? (
            <form onSubmit={handlePasswordLogin} className="space-y-4">
              <Input
                label="Correo electrónico"
                type="email"
                placeholder="ejemplo@correo.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                leftIcon={<Mail className="w-5 h-5" />}
                required
              />
              
              <Input
                label="Contraseña"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                leftIcon={<Lock className="w-5 h-5" />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                }
                required
              />
              
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-bbva-blue-500 rounded" />
                  <span className="text-gray-700">Recordarme</span>
                </label>
                <button type="button" className="text-bbva-blue-600 hover:text-bbva-blue-700 font-medium">
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              
              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
              >
                Iniciar sesión
              </Button>
            </form>
          ) : (
            <div className="text-center py-8">
              <div className="w-24 h-24 bg-bbva-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Fingerprint className="w-14 h-14 text-bbva-blue-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Autenticación Biométrica
              </h3>
              <p className="text-gray-600 mb-6">
                Usa tu huella digital o reconocimiento facial para acceder
              </p>
              <Button
                variant="primary"
                fullWidth
                loading={loading}
                onClick={handleBiometricLogin}
                leftIcon={<Fingerprint className="w-5 h-5" />}
              >
                Autenticar con biometría
              </Button>
            </div>
          )}
          
          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm font-medium text-yellow-800 mb-1">Demo Credentials:</p>
            <p className="text-xs text-yellow-700">Email: demo@bbva.pe</p>
            <p className="text-xs text-yellow-700">Password: demo123</p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="mt-6 text-center text-white/80 text-sm">
          <p>© 2024 BBVA Perú. Todos los derechos reservados.</p>
          <p className="mt-2">
            <a href="#" className="hover:text-white">Términos y Condiciones</a>
            {' · '}
            <a href="#" className="hover:text-white">Privacidad</a>
            {' · '}
            <a href="#" className="hover:text-white">Seguridad</a>
          </p>
        </div>
      </div>
    </div>
  )
}

