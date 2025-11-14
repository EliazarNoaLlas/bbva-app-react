import { useNavigate } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import Button from '../components/atoms/Button'

export default function NotFoundPage() {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-bbva-blue-500 mb-2">404</h1>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Página no encontrada</h2>
          <p className="text-gray-600">
            Lo sentimos, la página que buscas no existe o ha sido movida.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button 
            variant="secondary"
            onClick={() => navigate(-1)}
            leftIcon={<ArrowLeft className="w-5 h-5" />}
          >
            Volver atrás
          </Button>
          <Button 
            variant="primary"
            onClick={() => navigate('/dashboard')}
            leftIcon={<Home className="w-5 h-5" />}
          >
            Ir al inicio
          </Button>
        </div>
      </div>
    </div>
  )
}

