import { ArrowUpRight, ArrowDownLeft, Receipt, CreditCard, DollarSign } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { clsx } from 'clsx'
import Badge from '../atoms/Badge'

const categoryIcons = {
  'Transferencia': ArrowUpRight,
  'Depósito': ArrowDownLeft,
  'Servicios': Receipt,
  'Compras': CreditCard,
  'Nómina': DollarSign,
  'Suscripciones': Receipt,
}

export default function TransactionItem({ movement, onClick }) {
  const Icon = categoryIcons[movement.category] || Receipt
  const isCredit = movement.type === 'credit'
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
      minimumFractionDigits: 2,
    }).format(Math.abs(amount))
  }
  
  const formatDate = (date) => {
    return format(new Date(date), "d 'de' MMMM, HH:mm", { locale: es })
  }
  
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group"
    >
      <div className={clsx(
        'w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0',
        isCredit ? 'bg-success-50 text-success-600' : 'bg-gray-100 text-gray-600'
      )}>
        <Icon className="w-6 h-6" />
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate group-hover:text-bbva-blue-600 transition-colors">
          {movement.description}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-xs text-gray-500">{formatDate(movement.date)}</p>
          <Badge variant={isCredit ? 'success' : 'neutral'} className="text-xs">
            {movement.category}
          </Badge>
        </div>
        <p className="text-xs text-gray-400 mt-1">{movement.reference}</p>
      </div>
      
      <div className="text-right flex-shrink-0">
        <p className={clsx(
          'text-lg font-bold',
          isCredit ? 'text-success-600' : 'text-gray-900'
        )}>
          {isCredit ? '+' : '-'} {formatCurrency(movement.amount)}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Saldo: {formatCurrency(movement.balanceAfter)}
        </p>
      </div>
    </div>
  )
}





