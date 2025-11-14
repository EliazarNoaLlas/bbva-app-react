import { Send, Receipt, CreditCard, List, Home, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { clsx } from 'clsx'

const icons = {
  send: Send,
  receipt: Receipt,
  'credit-card': CreditCard,
  list: List,
  home: Home,
  user: User,
}

export default function QuickAction({ action }) {
  const navigate = useNavigate()
  const Icon = icons[action.icon] || Send
  
  return (
    <button
      onClick={() => navigate(action.route)}
      className="flex flex-col items-center gap-2 p-4 rounded-bbva hover:bg-gray-100 transition-all duration-200 group"
    >
      <div className={clsx(
        'w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200',
        `bg-${action.color}/10 text-${action.color} group-hover:bg-${action.color} group-hover:text-white`
      )}>
        <Icon className="w-7 h-7" />
      </div>
      <span className="text-sm font-medium text-gray-700 group-hover:text-bbva-blue-600">
        {action.label}
      </span>
    </button>
  )
}





