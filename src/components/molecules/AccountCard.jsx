import { Eye, EyeOff, CreditCard } from 'lucide-react'
import { useState } from 'react'
import { clsx } from 'clsx'

export default function AccountCard({ account, onClick, showBalance = true }) {
  const [balanceVisible, setBalanceVisible] = useState(true)
  
  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    }).format(amount)
  }
  
  const getGradient = (accountType) => {
    if (accountType === 'Cuenta Corriente') {
      return 'from-bbva-cyan-500 to-bbva-cyan-700'
    }
    return 'from-bbva-blue-500 to-bbva-blue-700'
  }
  
  return (
    <div
      onClick={onClick}
      className={clsx(
        'card-account cursor-pointer transition-all duration-200 hover:scale-[1.02] min-w-[280px]',
        `bg-gradient-to-br ${getGradient(account.accountType)}`
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-white/80 text-sm font-medium">{account.accountType}</p>
          <p className="text-white/60 text-xs mt-1">{account.alias}</p>
        </div>
        <CreditCard className="w-8 h-8 text-white/40" />
      </div>
      
      <div className="mb-4">
        <p className="text-white/70 text-xs mb-1">Número de cuenta</p>
        <p className="text-white font-mono text-sm">{account.accountNumber}</p>
      </div>
      
      {showBalance && (
        <div className="flex items-end justify-between">
          <div>
            <p className="text-white/70 text-xs mb-1">Saldo disponible</p>
            {balanceVisible ? (
              <p className="text-white text-2xl font-bold">
                {formatCurrency(account.availableBalance, account.currency)}
              </p>
            ) : (
              <p className="text-white text-2xl font-bold">
                {account.currency === 'PEN' ? 'S/' : '$'} ••••••
              </p>
            )}
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation()
              setBalanceVisible(!balanceVisible)
            }}
            className="text-white/60 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            {balanceVisible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      )}
      
      {account.isDefault && (
        <div className="mt-3 pt-3 border-t border-white/20">
          <span className="text-white/80 text-xs font-medium">Cuenta predeterminada</span>
        </div>
      )}
    </div>
  )
}





