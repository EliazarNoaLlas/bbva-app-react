import { useState, useEffect } from 'react'
import { CreditCard, Calculator, TrendingUp, Calendar, DollarSign } from 'lucide-react'
import Card from '../components/atoms/Card'
import Button from '../components/atoms/Button'
import Input from '../components/atoms/Input'
import Badge from '../components/atoms/Badge'
import { loanService } from '../services/api'
import { mockLoans } from '../mocks/mockData'
import toast from 'react-hot-toast'
import { clsx } from 'clsx'

export default function LoansPage() {
  const [activeTab, setActiveTab] = useState('my-loans') // 'my-loans' | 'simulator' | 'apply'
  const [loans, setLoans] = useState([])
  const [simulation, setSimulation] = useState(null)
  const [simulatorData, setSimulatorData] = useState({
    amount: '10000',
    term: '24',
  })
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    loadLoans()
  }, [])
  
  const loadLoans = async () => {
    const data = await loanService.getLoans()
    setLoans(data)
  }
  
  const handleSimulate = async () => {
    setLoading(true)
    try {
      const result = await loanService.simulateLoan({
        amount: parseFloat(simulatorData.amount),
        term: parseInt(simulatorData.term),
      })
      setSimulation(result)
      toast.success('Simulación completada')
    } catch (error) {
      toast.error('Error en simulación')
    } finally {
      setLoading(false)
    }
  }
  
  const handleApplyLoan = async () => {
    if (!simulation) {
      toast.error('Primero simula tu préstamo')
      return
    }
    
    setLoading(true)
    try {
      const result = await loanService.applyForLoan({
        amount: parseFloat(simulatorData.amount),
        term: parseInt(simulatorData.term),
      })
      
      if (result.status === 'approved') {
        toast.success(result.message, { duration: 5000 })
        setActiveTab('my-loans')
      }
    } catch (error) {
      toast.error('Error al solicitar préstamo')
    } finally {
      setLoading(false)
    }
  }
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(amount)
  }
  
  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Préstamos</h1>
        <p className="text-gray-600 mt-1">Gestiona tus préstamos y solicita nuevos créditos</p>
      </div>
      
      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        {[
          { id: 'my-loans', label: 'Mis Préstamos', icon: CreditCard },
          { id: 'simulator', label: 'Simulador', icon: Calculator },
          { id: 'apply', label: 'Solicitar', icon: TrendingUp },
        ].map(tab => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                'flex items-center gap-2 px-6 py-3 font-medium transition-all relative',
                activeTab === tab.id
                  ? 'text-bbva-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              <Icon className="w-5 h-5" />
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-bbva-blue-600"></div>
              )}
            </button>
          )
        })}
      </div>
      
      {/* Mis Préstamos */}
      {activeTab === 'my-loans' && (
        <div className="space-y-4">
          {loans.length > 0 ? (
            loans.map(loan => (
              <Card key={loan.id}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-gray-900">{loan.loanType}</h3>
                    <Badge variant="success">Activo</Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Saldo</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(loan.balance)}</p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Monto original</p>
                    <p className="font-semibold text-gray-900">{formatCurrency(loan.amount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Cuota mensual</p>
                    <p className="font-semibold text-gray-900">{formatCurrency(loan.monthlyPayment)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Tasa anual</p>
                    <p className="font-semibold text-gray-900">{loan.interestRate}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Plazo</p>
                    <p className="font-semibold text-gray-900">{loan.term} meses</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Progreso</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {loan.paidInstallments} / {loan.totalInstallments} cuotas
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-success-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(loan.paidInstallments / loan.totalInstallments) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-warning-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-warning-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Próximo pago</p>
                      <p className="text-xs text-gray-600">
                        {new Date(loan.nextPaymentDate).toLocaleDateString('es-PE', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-warning-700">
                    {formatCurrency(loan.nextPaymentAmount)}
                  </p>
                </div>
              </Card>
            ))
          ) : (
            <Card className="text-center py-12">
              <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No tienes préstamos activos</p>
              <Button variant="primary" onClick={() => setActiveTab('simulator')}>
                Simular un préstamo
              </Button>
            </Card>
          )}
        </div>
      )}
      
      {/* Simulador */}
      {activeTab === 'simulator' && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Calculator className="w-6 h-6 text-bbva-blue-500" />
              Simulador de Préstamos
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monto que necesitas
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-gray-400">
                    S/
                  </span>
                  <input
                    type="number"
                    step="100"
                    min="500"
                    max="100000"
                    value={simulatorData.amount}
                    onChange={(e) => setSimulatorData({ ...simulatorData, amount: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 text-2xl font-bold text-gray-900 rounded-lg border-2 border-gray-300 focus:border-bbva-blue-500 focus:ring-4 focus:ring-bbva-blue-100 outline-none"
                  />
                </div>
                <input
                  type="range"
                  min="500"
                  max="100000"
                  step="500"
                  value={simulatorData.amount}
                  onChange={(e) => setSimulatorData({ ...simulatorData, amount: e.target.value })}
                  className="w-full mt-2"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Plazo (meses)
                </label>
                <select
                  value={simulatorData.term}
                  onChange={(e) => setSimulatorData({ ...simulatorData, term: e.target.value })}
                  className="input-field"
                >
                  <option value="6">6 meses</option>
                  <option value="12">12 meses</option>
                  <option value="18">18 meses</option>
                  <option value="24">24 meses</option>
                  <option value="36">36 meses</option>
                  <option value="48">48 meses</option>
                  <option value="60">60 meses</option>
                </select>
              </div>
              
              <Button 
                variant="primary" 
                fullWidth 
                onClick={handleSimulate}
                loading={loading}
                leftIcon={<Calculator className="w-5 h-5" />}
              >
                Simular
              </Button>
            </div>
          </Card>
          
          {simulation && (
            <Card className="bg-gradient-to-br from-bbva-blue-50 to-white">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Resultado de la Simulación</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                  <span className="text-gray-600">Cuota mensual</span>
                  <span className="text-2xl font-bold text-bbva-blue-600">
                    {formatCurrency(parseFloat(simulation.monthlyPayment))}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-gray-500">Total a pagar</p>
                    <p className="font-bold text-gray-900">{formatCurrency(parseFloat(simulation.totalPayment))}</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-gray-500">Total intereses</p>
                    <p className="font-bold text-gray-900">{formatCurrency(parseFloat(simulation.totalInterest))}</p>
                  </div>
                </div>
                
                <div className="p-4 bg-success-50 rounded-lg border border-success-200">
                  <p className="text-sm font-medium text-success-800 mb-1">✅ Pre-aprobado</p>
                  <p className="text-xs text-success-700">
                    Tienes un préstamo pre-aprobado por {formatCurrency(parseFloat(simulation.approvedAmount))}
                  </p>
                </div>
                
                <Button 
                  variant="primary" 
                  fullWidth
                  onClick={() => setActiveTab('apply')}
                  leftIcon={<TrendingUp className="w-5 h-5" />}
                >
                  Solicitar este préstamo
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}
      
      {/* Solicitar */}
      {activeTab === 'apply' && (
        <Card className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Solicitar Préstamo</h2>
          <p className="text-gray-600 mb-6">Completa los datos para solicitar tu préstamo</p>
          
          {simulation ? (
            <div className="space-y-6">
              {/* Resumen de simulación */}
              <div className="p-4 bg-bbva-blue-50 rounded-lg">
                <p className="font-semibold text-gray-900 mb-2">Tu préstamo simulado:</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Monto:</span>
                    <span className="font-bold text-gray-900 ml-2">
                      {formatCurrency(parseFloat(simulation.approvedAmount))}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Cuota:</span>
                    <span className="font-bold text-gray-900 ml-2">
                      {formatCurrency(parseFloat(simulation.monthlyPayment))}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Formulario */}
              <form className="space-y-4">
                <Input
                  label="Motivo del préstamo"
                  placeholder="Ej: Remodelación de vivienda"
                  required
                />
                
                <Input
                  label="Ingresos mensuales"
                  type="number"
                  placeholder="0.00"
                  leftIcon={<DollarSign className="w-5 h-5" />}
                  required
                />
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de empleo
                  </label>
                  <select className="input-field" required>
                    <option value="">Selecciona...</option>
                    <option value="dependent">Dependiente</option>
                    <option value="independent">Independiente</option>
                    <option value="business">Negocio propio</option>
                  </select>
                </div>
                
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    📄 Necesitarás subir: DNI, Recibo de servicios, Boletas de pago (últimos 3 meses)
                  </p>
                </div>
                
                <Button 
                  type="button"
                  variant="primary" 
                  fullWidth
                  onClick={handleApplyLoan}
                  loading={loading}
                >
                  Enviar solicitud
                </Button>
              </form>
            </div>
          ) : (
            <div className="text-center py-8">
              <Calculator className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Primero simula tu préstamo</p>
              <Button variant="primary" onClick={() => setActiveTab('simulator')}>
                Ir al simulador
              </Button>
            </div>
          )}
        </Card>
      )}
    </div>
  )
}

