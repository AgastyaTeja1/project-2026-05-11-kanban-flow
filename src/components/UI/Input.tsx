import { InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/utils'

type Props = InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }

export const Input = forwardRef<HTMLInputElement, Props>(({ label, error, className, ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && <label className="text-sm font-medium text-gray-300">{label}</label>}
    <input
      ref={ref}
      className={cn(
        'w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-gray-500',
        'focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all',
        error && 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20',
        className
      )}
      {...props}
    />
    {error && <p className="text-xs text-red-400">{error}</p>}
  </div>
))

Input.displayName = 'Input'
