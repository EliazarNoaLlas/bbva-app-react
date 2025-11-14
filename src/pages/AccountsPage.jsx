import { useState, useEffect } from 'react'
import { Download, Eye, EyeOff, Plus, ArrowUpDown } from 'lucide-react'
import AccountCard from '../components/molecules/AccountCard'
import TransactionItem from '../components/molecules/TransactionItem'
import Card from '../components/atoms/Card'
import Button from '../components/atoms/Button'
import Badge from '../components/atoms/Badge'
import { accountService } from '../services/api'
import { mockAccounts } from '../mocks/mockData'
import toast from 'react-hot-toast'

export default function AccountsPage() {
  const [accounts, setAccounts] = useState([])
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [movements, setMovements] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingMovements, setLoadingMovements] = useState(false)
  
  useEffect(() => {
    loadAccounts()
  }, [])
  
  const loadAccounts = async () => {
    try {
      setLoading(true)
      const data = await accountService.getAccounts()
      setAccounts(data)
      
      // Seleccionar cuenta principal por defecto
      const defaultAccount = data.find(acc => acc.isDefault) || data[0]
      if (defaultAccount) {
        handleAccountSelect(defaultAccount)
      }
    } catch (error) {
      toast.error('Error al cargar cuentas')
    } finally {
      setLoading(false)
    }
  }
  
  const handleAccountSelect = async (account) => {
    setSelectedAccount(account)
    setLoadingMovements(true)
    
    try {
      const movs = await accountService.getMovements(account.id)
      setMovements(movs)
    } catch (error) {
      toast.error('Error al cargar movimientos')
    } finally {
      setLoadingMovements(false)
    }
  }
  
  const handleDownloadStatement = async () => {
    try {
      const result = await accountService.downloadStatement(selectedAccount.id, '2024-11')
      toast.success(result.message)
    } catch (error) {
      toast.error('Error al generar estado de cuenta')
    }
  }
  
  const formatCurrency = (amount, currency = 'PEN') => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    }).format(amount)
  }
  
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="skeleton h-48 w-full rounded-bbva"></div>
        <div className="skeleton h-96 w-full rounded-bbva"></div>
      </div>
    )
  }
  
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mis Cuentas</h1>
          <p className="text-gray-600 mt-1">Administra tus cuentas y transacciones</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="w-5 h-5" />}>
          Nueva cuenta
        </Button>
      </div>
      
      {/* Accounts Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {accounts.map(account => (
          <div
            key={account.id}
            onClick={() => handleAccountSelect(account)}
            className={selectedAccount?.id === account.id ? 'ring-4 ring-bbva-blue-200 rounded-bbva' : ''}
          >
            <AccountCard account={account} />
          </div>
        ))}
      </div>
      
      {/* Account Details */}
      {selectedAccount && (
        <div className="grid md:grid-cols-3 gap-6">
          {/* Account Info */}
          <Card className="md:col-span-1">
            <h3 className="font-bold text-gray-900 mb-4">Información de la Cuenta</h3>
            
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500">Tipo de cuenta</p>
                <p className="font-semibold text-gray-900">{selectedAccount.accountType}</p>
              </div>
              
              <div>
                <p className="text-xs text-gray-500">Número de cuenta</p>
                <p className="font-mono text-sm text-gray-900">{selectedAccount.accountNumber}</p>
              </div>
              
              <div>
                <p className="text-xs text-gray-500">Moneda</p>
                <p className="font-semibold text-gray-900">{selectedAccount.currency}</p>
              </div>
              
              <div>
                <p className="text-xs text-gray-500">Saldo total</p>
                <p className="text-xl font-bold text-bbva-blue-600">
                  {formatCurrency(selectedAccount.balance, selectedAccount.currency)}
                </p>
              </div>
              
              <div>
                <p className="text-xs text-gray-500">Saldo disponible</p>
                <p className="text-lg font-bold text-success-600">
                  {formatCurrency(selectedAccount.availableBalance, selectedAccount.currency)}
                </p>
              </div>
              
              {selectedAccount.interestRate && (
                <div>
                  <p className="text-xs text-gray-500">Tasa de interés</p>
                  <p className="font-semibold text-gray-900">{selectedAccount.interestRate}% anual</p>
                </div>
              )}
              
              <div>
                <p className="text-xs text-gray-500">Estado</p>
                <Badge variant="success">Activa</Badge>
              </div>
            </div>
            
            <div className="mt-6 space-y-2">
              <Button variant="secondary" fullWidth leftIcon={<Download className="w-4 h-4" />} onClick={handleDownloadStatement}>
                Descargar estado de cuenta
              </Button>
              <Button variant="ghost" fullWidth>
                Configurar cuenta
              </Button>
            </div>
          </Card>
          
          {/* Movements */}
          <Card className="md:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Movimientos</h3>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <ArrowUpDown className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
            
            {loadingMovements ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="skeleton h-20 rounded-lg"></div>
                ))}
              </div>
            ) : movements.length > 0 ? (
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {movements.map(movement => (
                  <TransactionItem key={movement.id} movement={movement} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">No hay movimientos para mostrar</p>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}

