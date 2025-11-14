import { clsx } from 'clsx'

const variants = {
  success: 'badge badge-success',
  warning: 'badge badge-warning',
  error: 'badge badge-error',
  info: 'badge bg-bbva-blue-50 text-bbva-blue-700',
  neutral: 'badge bg-gray-100 text-gray-700',
}

export default function Badge({ children, variant = 'neutral', className }) {
  return (
    <span className={clsx(variants[variant], className)}>
      {children}
    </span>
  )
}





