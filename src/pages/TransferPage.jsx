import { useState, useEffect } from 'react'
import { Send, Check, AlertCircle, ArrowRight, Clock, Star, Plus } from 'lucide-react'
import Card from '../components/atoms/Card'
import Button from '../components/atoms/Button'
import Input from '../components/atoms/Input'
import Badge from '../components/atoms/Badge'
import { accountService, transactionService, fraudService } from '../services/api'
import { mockAccounts, mockBeneficiaries } from '../mocks/mockData'
import toast from 'react-hot-toast'
import { clsx } from 'clsx'

const BANKS = [
  { code: 'BBVA', name: 'BBVA PERÚ' },
  { code: 'BCP', name: 'Banco de Crédito del Perú' },
  { code: 'IBK', name: 'Interbank' },
  { code: 'SCO', name: 'Scotiabank Perú' },
  { code: 'BIF', name: 'Banbif' },
]

const STEPS = {
  SELECT_ACCOUNT: 1,
  SELECT_BENEFICIARY: 2,
  ENTER_AMOUNT: 3,
  CONFIRM: 4,
  PROCESSING: 5,
  SUCCESS: 6,
}

export default function TransferPage() {
  const [step, setStep] = useState(STEPS.SELECT_ACCOUNT)
  const [accounts, setAccounts] = useState([])
  const [beneficiaries, setBeneficiaries] = useState([])
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [transferType, setTransferType] = useState('existing') // 'existing' | 'new'
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null)
  const [showNewBeneficiary, setShowNewBeneficiary] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const [transferData, setTransferData] = useState({
    amount: '',
    description: '',
    schedule: false,
    scheduleDate: '',
  })
  
  const [newBeneficiary, setNewBeneficiary] = useState({
    name: '',
    bank: 'BCP',
    accountNumber: '',
    documentNumber: '',
  })
  
  useEffect(() => {
    loadData()
  }, [])
  
  const loadData = async () => {
    const [accs, bens] = await Promise.all([
      accountService.getAccounts(),
      transactionService.getBeneficiaries(),
    ])
    setAccounts(accs.filter(acc => acc.status === 'active'))
    setBeneficiaries(bens)
  }
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
      minimumFractionDigits: 2,
    }).format(amount)
  }
  
  const handleAccountSelect = (account) => {
    setSelectedAccount(account)
    setStep(STEPS.SELECT_BENEFICIARY)
  }
  
  const handleBeneficiarySelect = (beneficiary) => {
    setSelectedBeneficiary(beneficiary)
    setStep(STEPS.ENTER_AMOUNT)
  }
  
  const handleAmountSubmit = async () => {
    if (!transferData.amount || parseFloat(transferData.amount) <= 0) {
      toast.error('Ingresa un monto válido')
      return
    }
    
    if (parseFloat(transferData.amount) > selectedAccount.availableBalance) {
      toast.error('Saldo insuficiente')
      return
    }
    
    // Análisis de fraude
    setLoading(true)
    try {
      const fraudAnalysis = await fraudService.analyzeTransaction({
        amount: parseFloat(transferData.amount),
        fromAccount: selectedAccount.id,
        toAccount: selectedBeneficiary.accountNumber,
      })
      
      if (fraudAnalysis.decision === 'block') {
        toast.error('Transacción bloqueada por seguridad. Contacta a soporte.')
        setLoading(false)
        return
      }
      
      if (fraudAnalysis.decision === 'review') {
        toast('Transacción en revisión. Se te enviará una notificación.', { icon: '⚠️' })
      }
      
      setStep(STEPS.CONFIRM)
    } catch (error) {
      toast.error('Error al validar transacción')
    } finally {
      setLoading(false)
    }
  }
  
  const handleConfirm = async () => {
    setLoading(true)
    setStep(STEPS.PROCESSING)
    
    try {
      const result = await transactionService.transfer({
        fromAccountId: selectedAccount.id,
        toBeneficiaryId: selectedBeneficiary.id,
        amount: parseFloat(transferData.amount),
        description: transferData.description,
      })
      
      setStep(STEPS.SUCCESS)
      toast.success('¡Transferencia exitosa!')
    } catch (error) {
      toast.error(error.message || 'Error al procesar transferencia')
      setStep(STEPS.CONFIRM)
    } finally {
      setLoading(false)
    }
  }
  
  const resetTransfer = () => {
    setStep(STEPS.SELECT_ACCOUNT)
    setSelectedAccount(null)
    setSelectedBeneficiary(null)
    setTransferData({ amount: '', description: '', schedule: false, scheduleDate: '' })
  }
  
  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          {['Cuenta', 'Beneficiario', 'Monto', 'Confirmar'].map((label, index) => {
            const stepNumber = index + 1
            const isActive = step >= stepNumber
            const isCurrent = step === stepNumber
            
            return (
              <div key={label} className="flex flex-col items-center relative z-10">
                <div className={clsx(
                  'w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300',
                  isActive ? 'bg-bbva-blue-500 text-white' : 'bg-gray-200 text-gray-500',
                  isCurrent && 'ring-4 ring-bbva-blue-100'
                )}>
                  {isActive && stepNumber < step ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    stepNumber
                  )}
                </div>
                <span className={clsx(
                  'text-xs font-medium mt-2',
                  isActive ? 'text-bbva-blue-600' : 'text-gray-500'
                )}>
                  {label}
                </span>
              </div>
            )
          })}
          
          {/* Progress Line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 -z-0">
            <div 
              className="h-full bg-bbva-blue-500 transition-all duration-500"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      {/* Step Content */}
      {step === STEPS.SELECT_ACCOUNT && (
        <Card>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Selecciona cuenta de origen</h2>
          <p className="text-gray-600 mb-6">Elige la cuenta desde la que deseas transferir</p>
          
          <div className="space-y-3">
            {accounts.map(account => (
              <button
                key={account.id}
                onClick={() => handleAccountSelect(account)}
                className="w-full p-4 border-2 border-gray-200 rounded-bbva hover:border-bbva-blue-500 hover:bg-bbva-blue-50/30 transition-all group text-left"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 group-hover:text-bbva-blue-600">
                      {account.alias}
                    </p>
                    <p className="text-sm text-gray-600">{account.accountNumber}</p>
                    <p className="text-xs text-gray-500 mt-1">{account.accountType}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">
                      {formatCurrency(account.availableBalance)}
                    </p>
                    <p className="text-xs text-gray-500">{account.currency}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>
      )}
      
      {step === STEPS.SELECT_BENEFICIARY && (
        <Card>
          <button 
            onClick={() => setStep(STEPS.SELECT_ACCOUNT)}
            className="text-sm text-bbva-blue-600 hover:text-bbva-blue-700 mb-4 flex items-center gap-1"
          >
            ← Volver
          </button>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Selecciona beneficiario</h2>
          <p className="text-gray-600 mb-6">¿A quién deseas transferir?</p>
          
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setShowNewBeneficiary(false)}
              className={clsx(
                'flex-1 py-2 px-4 rounded-lg font-medium transition-all',
                !showNewBeneficiary
                  ? 'bg-bbva-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              Beneficiarios guardados
            </button>
            <button
              onClick={() => setShowNewBeneficiary(true)}
              className={clsx(
                'flex-1 py-2 px-4 rounded-lg font-medium transition-all',
                showNewBeneficiary
                  ? 'bg-bbva-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              Nuevo beneficiario
            </button>
          </div>
          
          {!showNewBeneficiary ? (
            <div className="space-y-3">
              {beneficiaries.map(ben => (
                <button
                  key={ben.id}
                  onClick={() => handleBeneficiarySelect(ben)}
                  className="w-full p-4 border-2 border-gray-200 rounded-bbva hover:border-bbva-blue-500 hover:bg-bbva-blue-50/30 transition-all group text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {ben.isFavorite && (
                        <Star className="w-5 h-5 text-warning-500 fill-warning-500" />
                      )}
                      <div>
                        <p className="font-semibold text-gray-900 group-hover:text-bbva-blue-600">
                          {ben.name}
                        </p>
                        <p className="text-sm text-gray-600">{ben.bank} · {ben.accountNumber}</p>
                        <p className="text-xs text-gray-500">DNI: {ben.documentNumber}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-bbva-blue-500" />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault()
              handleBeneficiarySelect(newBeneficiary)
            }}>
              <Input
                label="Nombre completo"
                placeholder="Ej: María García Pérez"
                value={newBeneficiary.name}
                onChange={(e) => setNewBeneficiary({ ...newBeneficiary, name: e.target.value })}
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Banco destino
                </label>
                <select
                  value={newBeneficiary.bank}
                  onChange={(e) => setNewBeneficiary({ ...newBeneficiary, bank: e.target.value })}
                  className="input-field"
                >
                  {BANKS.map(bank => (
                    <option key={bank.code} value={bank.name}>{bank.name}</option>
                  ))}
                </select>
              </div>
              
              <Input
                label="Número de cuenta"
                placeholder="Ej: 193-1234567-0-12"
                value={newBeneficiary.accountNumber}
                onChange={(e) => setNewBeneficiary({ ...newBeneficiary, accountNumber: e.target.value })}
                required
              />
              
              <Input
                label="DNI del beneficiario"
                placeholder="Ej: 12345678"
                type="text"
                maxLength={8}
                value={newBeneficiary.documentNumber}
                onChange={(e) => setNewBeneficiary({ ...newBeneficiary, documentNumber: e.target.value.replace(/\D/g, '') })}
                required
              />
              
              <Button type="submit" variant="primary" fullWidth>
                Continuar
              </Button>
            </form>
          )}
        </Card>
      )}
      
      {step === STEPS.ENTER_AMOUNT && (
        <Card>
          <button 
            onClick={() => setStep(STEPS.SELECT_BENEFICIARY)}
            className="text-sm text-bbva-blue-600 hover:text-bbva-blue-700 mb-4 flex items-center gap-1"
          >
            ← Volver
          </button>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Ingresa el monto</h2>
          
          {/* Cuenta seleccionada */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Desde</p>
            <p className="font-semibold text-gray-900">{selectedAccount?.alias}</p>
            <p className="text-sm text-gray-600">
              Saldo disponible: {formatCurrency(selectedAccount?.availableBalance || 0)}
            </p>
          </div>
          
          {/* Beneficiario seleccionado */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Para</p>
            <p className="font-semibold text-gray-900">{selectedBeneficiary?.name}</p>
            <p className="text-sm text-gray-600">
              {selectedBeneficiary?.bank} · {selectedBeneficiary?.accountNumber}
            </p>
          </div>
          
          {/* Monto */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monto a transferir
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">
                S/
              </span>
              <input
                type="number"
                step="0.01"
                min="0.01"
                max={selectedAccount?.availableBalance}
                placeholder="0.00"
                value={transferData.amount}
                onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
                className="w-full pl-14 pr-4 py-4 text-3xl font-bold text-gray-900 rounded-lg border-2 border-gray-300 focus:border-bbva-blue-500 focus:ring-4 focus:ring-bbva-blue-100 outline-none transition-all"
                autoFocus
              />
            </div>
            
            {/* Quick amounts */}
            <div className="flex gap-2 mt-3">
              {[50, 100, 200, 500].map(amount => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setTransferData({ ...transferData, amount: amount.toString() })}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                >
                  S/ {amount}
                </button>
              ))}
            </div>
          </div>
          
          <Input
            label="Concepto (opcional)"
            placeholder="Ej: Pago de alquiler"
            value={transferData.description}
            onChange={(e) => setTransferData({ ...transferData, description: e.target.value })}
          />
          
          {/* Programar transferencia */}
          <div className="mt-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={transferData.schedule}
                onChange={(e) => setTransferData({ ...transferData, schedule: e.target.checked })}
                className="w-4 h-4 text-bbva-blue-500 rounded"
              />
              <span className="text-sm font-medium text-gray-700">Programar transferencia</span>
            </label>
            
            {transferData.schedule && (
              <div className="mt-3">
                <Input
                  type="date"
                  label="Fecha de ejecución"
                  value={transferData.scheduleDate}
                  onChange={(e) => setTransferData({ ...transferData, scheduleDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  leftIcon={<Clock className="w-5 h-5" />}
                  required
                />
              </div>
            )}
          </div>
          
          <div className="mt-6 flex gap-3">
            <Button variant="secondary" onClick={() => setStep(STEPS.SELECT_BENEFICIARY)}>
              Cancelar
            </Button>
            <Button 
              variant="primary" 
              fullWidth 
              onClick={handleAmountSubmit}
              loading={loading}
            >
              Continuar
            </Button>
          </div>
        </Card>
      )}
      
      {step === STEPS.CONFIRM && (
        <Card>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Confirma tu transferencia</h2>
          <p className="text-gray-600 mb-6">Verifica que los datos sean correctos</p>
          
          {/* Resumen */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-gray-600">Desde</span>
              <span className="font-semibold text-gray-900">{selectedAccount?.alias}</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-gray-600">Para</span>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{selectedBeneficiary?.name}</p>
                <p className="text-sm text-gray-500">{selectedBeneficiary?.bank}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-gray-600">Monto</span>
              <span className="text-2xl font-bold text-bbva-blue-600">
                {formatCurrency(parseFloat(transferData.amount))}
              </span>
            </div>
            
            {transferData.description && (
              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600">Concepto</span>
                <span className="font-medium text-gray-900">{transferData.description}</span>
              </div>
            )}
            
            <div className="flex items-center justify-between py-3">
              <span className="text-gray-600">Saldo después de transferir</span>
              <span className="font-semibold text-gray-900">
                {formatCurrency((selectedAccount?.availableBalance || 0) - parseFloat(transferData.amount))}
              </span>
            </div>
          </div>
          
          {/* Security Notice */}
          <div className="flex gap-3 p-4 bg-bbva-blue-50 rounded-lg mb-6">
            <AlertCircle className="w-5 h-5 text-bbva-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-bbva-blue-900">
              <p className="font-medium mb-1">Transferencia segura</p>
              <p className="text-bbva-blue-700">
                Esta operación está protegida con cifrado de extremo a extremo y será procesada instantáneamente.
              </p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep(STEPS.ENTER_AMOUNT)}>
              Modificar
            </Button>
            <Button 
              variant="primary" 
              fullWidth 
              onClick={handleConfirm}
              loading={loading}
              leftIcon={<Send className="w-5 h-5" />}
            >
              Confirmar transferencia
            </Button>
          </div>
        </Card>
      )}
      
      {step === STEPS.PROCESSING && (
        <Card className="text-center py-12">
          <div className="w-20 h-20 bg-bbva-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Send className="w-10 h-10 text-bbva-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Procesando transferencia...</h3>
          <p className="text-gray-600">No cierres esta ventana</p>
        </Card>
      )}
      
      {step === STEPS.SUCCESS && (
        <Card className="text-center py-12">
          <div className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-12 h-12 text-success-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">¡Transferencia exitosa!</h3>
          <p className="text-gray-600 mb-2">
            Transferiste {formatCurrency(parseFloat(transferData.amount))} a {selectedBeneficiary?.name}
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Referencia: TRF-{Date.now()}
          </p>
          
          <div className="flex gap-3 justify-center">
            <Button variant="secondary" onClick={() => navigate('/movements')}>
              Ver movimientos
            </Button>
            <Button variant="primary" onClick={resetTransfer}>
              Nueva transferencia
            </Button>
          </div>
          
          <button className="mt-4 text-sm text-bbva-blue-600 hover:text-bbva-blue-700 font-medium">
            Descargar comprobante
          </button>
        </Card>
      )}
    </div>
  )
}

