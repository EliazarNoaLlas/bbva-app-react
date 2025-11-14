import { useState, useEffect } from 'react'
import { Filter, Download, Search, Calendar } from 'lucide-react'
import clsx from 'clsx'
import Card from '../components/atoms/Card'
import Button from '../components/atoms/Button'
import TransactionItem from '../components/molecules/TransactionItem'
import { accountService } from '../services/api'
import { mockAccounts, mockMovements } from '../mocks/mockData'
import toast from 'react-hot-toast'

export default function MovementsPage() {
  const [accounts, setAccounts] = useState([])
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [movements, setMovements] = useState([])
  const [filteredMovements, setFilteredMovements] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    type: 'all', // all, credit, debit
    category: 'all',
    dateFrom: '',
    dateTo: '',
  })
  
  useEffect(() => {
    loadData()
  }, [])
  
  useEffect(() => {
    applyFilters()
  }, [movements, filters, searchTerm])
  
  const loadData = async () => {
    try {
      const accs = await accountService.getAccounts()
      setAccounts(accs)
      
      const defaultAccount = accs.find(acc => acc.isDefault) || accs[0]
      if (defaultAccount) {
        handleAccountSelect(defaultAccount)
      }
    } catch (error) {
      toast.error('Error al cargar datos')
    } finally {
      setLoading(false)
    }
  }
  
  const handleAccountSelect = async (account) => {
    setSelectedAccount(account)
    setLoading(true)
    
    try {
      const movs = await accountService.getMovements(account.id)
      setMovements(movs)
    } catch (error) {
      toast.error('Error al cargar movimientos')
    } finally {
      setLoading(false)
    }
  }
  
  const applyFilters = () => {
    let filtered = [...movements]
    
    // Filtro por tipo
    if (filters.type !== 'all') {
      filtered = filtered.filter(mov => mov.type === filters.type)
    }
    
    // Filtro por categoría
    if (filters.category !== 'all') {
      filtered = filtered.filter(mov => mov.category === filters.category)
    }
    
    // Filtro por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(mov =>
        mov.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mov.reference.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    setFilteredMovements(filtered)
  }
  
  const categories = [...new Set(movements.map(mov => mov.category))]
  
  const totalCredits = movements
    .filter(mov => mov.type === 'credit')
    .reduce((sum, mov) => sum + mov.amount, 0)
  
  const totalDebits = movements
    .filter(mov => mov.type === 'debit')
    .reduce((sum, mov) => sum + Math.abs(mov.amount), 0)
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(amount)
  }
  
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Movimientos</h1>
          <p className="text-gray-600 mt-1">Consulta todas tus transacciones</p>
        </div>
        <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
          Exportar a Excel
        </Button>
      </div>
      
      {/* Account Selector */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {accounts.map(account => (
          <button
            key={account.id}
            onClick={() => handleAccountSelect(account)}
            className={clsx(
              'px-6 py-3 rounded-bbva border-2 transition-all whitespace-nowrap',
              selectedAccount?.id === account.id
                ? 'border-bbva-blue-500 bg-bbva-blue-50 text-bbva-blue-700 font-semibold'
                : 'border-gray-200 hover:border-gray-300 text-gray-700'
            )}
          >
            {account.alias}
          </button>
        ))}
      </div>
      
      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <p className="text-sm text-gray-600 mb-1">Total Ingresos</p>
          <p className="text-2xl font-bold text-success-600">{formatCurrency(totalCredits)}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600 mb-1">Total Egresos</p>
          <p className="text-2xl font-bold text-error-500">{formatCurrency(totalDebits)}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600 mb-1">Balance</p>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalCredits - totalDebits)}</p>
        </Card>
      </div>
      
      {/* Filters */}
      <Card>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por descripción o referencia..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:border-bbva-blue-500 focus:ring-2 focus:ring-bbva-blue-100 outline-none"
              />
            </div>
          </div>
          
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:border-bbva-blue-500 outline-none"
          >
            <option value="all">Todos los tipos</option>
            <option value="credit">Solo ingresos</option>
            <option value="debit">Solo egresos</option>
          </select>
          
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:border-bbva-blue-500 outline-none"
          >
            <option value="all">Todas las categorías</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </Card>
      
      {/* Movements List */}
      <Card>
        {loading ? (
          <div className="space-y-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="skeleton h-20 rounded-lg"></div>
            ))}
          </div>
        ) : filteredMovements.length > 0 ? (
          <div className="space-y-2">
            {filteredMovements.map(movement => (
              <TransactionItem 
                key={movement.id} 
                movement={movement}
                onClick={() => toast('Detalle de transacción (por implementar)')}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No se encontraron movimientos</p>
            <p className="text-sm text-gray-500 mt-2">Intenta ajustar los filtros</p>
          </div>
        )}
      </Card>
    </div>
  )
}

