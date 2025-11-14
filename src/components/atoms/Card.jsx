import { clsx } from 'clsx'

export default function Card({ 
  children, 
  className, 
  hover = false,
  onClick,
  ...props 
}) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'card',
        hover && 'cursor-pointer transition-transform hover:scale-[1.02]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}





