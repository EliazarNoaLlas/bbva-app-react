import { useEffect, useState } from 'react'
import { ArrowUpRight, TrendingUp, PiggyBank, CreditCard, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AccountCard from '../components/molecules/AccountCard'
import TransactionItem from '../components/molecules/TransactionItem'
import Card from '../components/atoms/Card'
import Button from '../components/atoms/Button'
import { accountService, analyticsService } from '../services/api'
import { mockAccounts, mockMovements, mockQuickActions, mockOffers } from '../mocks/mockData'
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts'

export default function DashboardPage() {
  const navigate = useNavigate()
  const [accounts, setAccounts] = useState([])
  const [recentMovements, setRecentMovements] = useState([])
  const [insights, setInsights] = useState(null)
  const [offers, setOffers] = useState([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    loadDashboardData()
  }, [])
  
  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const [accountsData, insightsData, offersData] = await Promise.all([
        accountService.getAccounts(),
        analyticsService.getInsights(),
        analyticsService.getOffers(),
      ])
      
      setAccounts(accountsData)
      setInsights(insightsData)
      setOffers(offersData)
      
      // Últimas 5 transacciones de la cuenta principal
      const mainAccount = accountsData.find(acc => acc.isDefault)
      if (mainAccount) {
        const movements = await accountService.getMovements(mainAccount.id)
        setRecentMovements(movements.slice(0, 5))
      }
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const totalBalance = accounts.reduce((sum, acc) => {
    // Convertir a PEN para suma (usando tipo de cambio fijo mock)
    const amount = acc.currency === 'USD' ? acc.balance * 3.75 : acc.balance
    return sum + amount
  }, 0)
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
      minimumFractionDigits: 2,
    }).format(amount)
  }
  
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="skeleton h-32 w-full rounded-bbva"></div>
        <div className="grid grid-cols-3 gap-4">
          <div className="skeleton h-40 rounded-bbva"></div>
          <div className="skeleton h-40 rounded-bbva"></div>
          <div className="skeleton h-40 rounded-bbva"></div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <Card className="gradient-bbva-primary text-white border-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">¡Hola! 👋</h2>
            <p className="text-white/90 mb-4">Bienvenido a tu banca digital</p>
            <div className="flex items-baseline gap-2">
              <span className="text-white/70 text-sm">Patrimonio total</span>
              <span className="text-3xl font-bold">{formatCurrency(totalBalance)}</span>
            </div>
          </div>
          <div className="hidden md:block">
            <TrendingUp className="w-24 h-24 text-white/20" />
          </div>
        </div>
      </Card>
      
      {/* Mis Cuentas */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">Mis Cuentas</h3>
          <Button variant="ghost" size="sm" onClick={() => navigate('/accounts')}>
            Ver todas <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {accounts.map(account => (
            <AccountCard
              key={account.id}
              account={account}
              onClick={() => navigate('/accounts')}
            />
          ))}
        </div>
      </div>
      
      {/* Quick Actions */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Acciones Rápidas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {mockQuickActions.map(action => (
            <button
              key={action.id}
              onClick={() => navigate(action.route)}
              className="card hover:shadow-card-hover flex flex-col items-center gap-3 p-6 transition-all duration-200 group"
            >
              <div className="w-14 h-14 bg-bbva-blue-50 rounded-full flex items-center justify-center group-hover:bg-bbva-blue-500 transition-colors">
                {action.icon === 'send' && <ArrowUpRight className="w-7 h-7 text-bbva-blue-500 group-hover:text-white" />}
                {action.icon === 'receipt' && <CreditCard className="w-7 h-7 text-bbva-blue-500 group-hover:text-white" />}
                {action.icon === 'credit-card' && <CreditCard className="w-7 h-7 text-bbva-blue-500 group-hover:text-white" />}
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-bbva-blue-600">
                {action.label}
              </span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Últimas Transacciones */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Últimas Transacciones</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate('/movements')}>
              Ver todas
            </Button>
          </div>
          
          <div className="space-y-2">
            {recentMovements.length > 0 ? (
              recentMovements.map(movement => (
                <TransactionItem
                  key={movement.id}
                  movement={movement}
                  onClick={() => navigate('/movements')}
                />
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No hay transacciones recientes</p>
            )}
          </div>
        </Card>
        
        {/* Gastos del Mes */}
        {insights && (
          <Card>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Gastos este Mes</h3>
            
            <div className="mb-4">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gray-900">
                  {formatCurrency(insights.monthlySpending.total)}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Total gastado en noviembre</p>
            </div>
            
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={insights.monthlySpending.categories}
                  dataKey="amount"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, percentage }) => `${name} ${percentage.toFixed(1)}%`}
                >
                  {insights.monthlySpending.categories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="mt-4 space-y-2">
              {insights.monthlySpending.categories.map(cat => (
                <div key={cat.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <span className="text-gray-700">{cat.name}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{formatCurrency(cat.amount)}</span>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
      
      {/* Ofertas Personalizadas */}
      {offers.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Ofertas Personalizadas</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {offers.map(offer => (
              <Card key={offer.id} hover className="group">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{offer.icon}</span>
                  <span className="px-2 py-1 bg-warning-50 text-warning-700 text-xs font-medium rounded">
                    {offer.tag}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2 group-hover:text-bbva-blue-600 transition-colors">
                  {offer.title}
                </h4>
                <p className="text-sm text-gray-600 mb-4">{offer.description}</p>
                <Button variant="ghost" size="sm" fullWidth>
                  {offer.cta}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}
      
      {/* Meta de Ahorro */}
      {insights && (
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-success-50 rounded-full flex items-center justify-center">
              <PiggyBank className="w-6 h-6 text-success-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Meta de Ahorro</h3>
              <p className="text-sm text-gray-600">Ahorra S/ 50,000 para tus vacaciones</p>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Progreso</span>
              <span className="text-sm font-semibold text-gray-900">
                {insights.savingsProgress.percentage.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-success-500 h-full transition-all duration-500 rounded-full"
                style={{ width: `${insights.savingsProgress.percentage}%` }}
              ></div>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm text-gray-600">
                {formatCurrency(insights.savingsProgress.current)}
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {formatCurrency(insights.savingsProgress.goal)}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-success-50 rounded-lg">
            <span className="text-sm text-gray-700">Ahorro este mes</span>
            <span className="text-lg font-bold text-success-600">
              {formatCurrency(insights.savingsProgress.currentMonth)}
            </span>
          </div>
        </Card>
      )}
    </div>
  )
}

