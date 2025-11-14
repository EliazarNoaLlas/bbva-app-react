import { useState, useEffect } from 'react'
import { Receipt, Search, Star, ChevronRight } from 'lucide-react'
import Card from '../components/atoms/Card'
import Button from '../components/atoms/Button'
import Input from '../components/atoms/Input'
import { paymentService, accountService } from '../services/api'
import { mockPaymentServices, mockAccounts } from '../mocks/mockData'
import toast from 'react-hot-toast'
import { clsx } from 'clsx'

export default function PaymentsPage() {
  const [services, setServices] = useState([])
  const [accounts, setAccounts] = useState([])
  const [selectedService, setSelectedService] = useState(null)
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [debt, setDebt] = useState(null)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1) // 1: select service, 2: consult, 3: confirm
  const [searchTerm, setSearchTerm] = useState('')
  
  useEffect(() => {
    loadData()
  }, [])
  
  const loadData = async () => {
    const [servs, accs] = await Promise.all([
      paymentService.getPaymentServices(),
      accountService.getAccounts(),
    ])
    setServices(servs)
    setAccounts(accs)
    setSelectedAccount(accs.find(acc => acc.isDefault))
  }
  
  const handleServiceSelect = async (service) => {
    setSelectedService(service)
    setLoading(true)
    
    try {
      const debtData = await paymentService.consultDebt(service.id)
      setDebt(debtData)
      setStep(2)
    } catch (error) {
      toast.error('Error al consultar deuda')
    } finally {
      setLoading(false)
    }
  }
  
  const handlePayment = async () => {
    setLoading(true)
    
    try {
      const result = await paymentService.payService({
        serviceId: selectedService.id,
        accountId: selectedAccount.id,
        amount: debt.amount,
      })
      
      toast.success('¡Pago realizado exitosamente!')
      setStep(1)
      setSelectedService(null)
      setDebt(null)
    } catch (error) {
      toast.error('Error al procesar pago')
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
  
  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.category.toLowerCase().includes(searchTerm.toLowerCase())
  )
  
  const categorizedServices = filteredServices.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = []
    }
    acc[service.category].push(service)
    return acc
  }, {})
  
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Pagar Servicios</h1>
        <p className="text-gray-600 mt-1">Paga tus servicios de forma rápida y segura</p>
      </div>
      
      {step === 1 && (
        <>
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar servicio..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-bbva border border-gray-300 focus:border-bbva-blue-500 focus:ring-2 focus:ring-bbva-blue-100 outline-none transition-all"
            />
          </div>
          
          {/* Servicios Frecuentes */}
          <div>
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Star className="w-5 h-5 text-warning-500 fill-warning-500" />
              Servicios Frecuentes
            </h3>
            <div className="grid md:grid-cols-2 gap-3">
              {services.filter(s => s.isFavorite).map(service => (
                <button
                  key={service.id}
                  onClick={() => handleServiceSelect(service)}
                  className="card hover:shadow-card-hover text-left transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-bbva-blue-50 rounded-full flex items-center justify-center text-3xl group-hover:bg-bbva-blue-500 transition-colors">
                      {service.logo}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 group-hover:text-bbva-blue-600">
                        {service.name}
                      </p>
                      <p className="text-sm text-gray-600">{service.category}</p>
                      <p className="text-xs text-gray-500 mt-1">N° {service.accountNumber}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-bbva-blue-500" />
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Todos los Servicios por Categoría */}
          <div>
            <h3 className="font-bold text-gray-900 mb-3">Todos los Servicios</h3>
            <div className="space-y-4">
              {Object.entries(categorizedServices).map(([category, categoryServices]) => (
                <div key={category}>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">{category}</h4>
                  <div className="space-y-2">
                    {categoryServices.map(service => (
                      <button
                        key={service.id}
                        onClick={() => handleServiceSelect(service)}
                        className="w-full p-4 border border-gray-200 rounded-lg hover:border-bbva-blue-500 hover:bg-bbva-blue-50/30 transition-all group text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{service.logo}</span>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 group-hover:text-bbva-blue-600">
                              {service.name}
                            </p>
                            <p className="text-xs text-gray-500">N° {service.accountNumber}</p>
                          </div>
                          {service.isFavorite && (
                            <Star className="w-4 h-4 text-warning-500 fill-warning-500" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      
      {step === 2 && selectedService && debt && (
        <Card>
          <button 
            onClick={() => { setStep(1); setSelectedService(null); setDebt(null); }}
            className="text-sm text-bbva-blue-600 hover:text-bbva-blue-700 mb-4"
          >
            ← Volver
          </button>
          
          <div className="text-center mb-6">
            <span className="text-5xl mb-4 block">{selectedService.logo}</span>
            <h2 className="text-2xl font-bold text-gray-900">{selectedService.name}</h2>
            <p className="text-gray-600">Deuda consultada</p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <p className="text-sm text-gray-600 mb-2">Monto a pagar</p>
            <p className="text-4xl font-bold text-bbva-blue-600">{formatCurrency(debt.amount)}</p>
            <p className="text-sm text-gray-600 mt-3">
              Vencimiento: {new Date(debt.dueDate).toLocaleDateString('es-PE')}
            </p>
            <p className="text-xs text-gray-500">Ref: {debt.referenceNumber}</p>
          </div>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pagar desde
            </label>
            <select
              value={selectedAccount?.id}
              onChange={(e) => {
                const acc = accounts.find(a => a.id === e.target.value)
                setSelectedAccount(acc)
              }}
              className="input-field"
            >
              {accounts.map(acc => (
                <option key={acc.id} value={acc.id}>
                  {acc.alias} - {formatCurrency(acc.availableBalance, acc.currency)}
                </option>
              ))}
            </select>
          </div>
          
          <Button 
            variant="primary" 
            fullWidth 
            onClick={handlePayment}
            loading={loading}
            leftIcon={<Receipt className="w-5 h-5" />}
          >
            Pagar {formatCurrency(debt.amount)}
          </Button>
        </Card>
      )}
    </div>
  )
}

