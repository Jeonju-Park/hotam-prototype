import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'cta' | 'secondary' | 'tertiary' | 'destructive'
type Size = 'lg' | 'md' | 'sm'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  glow?: boolean
  fullWidth?: boolean
  leadingIcon?: ReactNode
  children: ReactNode
}

const heights: Record<Size, string> = { lg: 'h-12', md: 'h-10', sm: 'h-8' }
const fonts: Record<Size, string> = { lg: 'text-base', md: 'text-sm', sm: 'text-sm' }
const pads: Record<Size, string> = { lg: 'px-5', md: 'px-4', sm: 'px-3' }

const variants: Record<Variant, string> = {
  // cta = 화면당 1곳 주황 (10% 룰)
  cta: 'bg-primary text-white active:bg-primary-pressed',
  secondary: 'bg-surface text-ink shadow-s1',
  tertiary: 'bg-transparent text-ink',
  destructive: 'bg-error text-white',
}

export default function Button({
  variant = 'secondary',
  size = 'lg',
  glow = false,
  fullWidth = false,
  leadingIcon,
  children,
  className = '',
  disabled,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={[
        'press inline-flex items-center justify-center gap-2 rounded-md font-bold whitespace-nowrap',
        heights[size],
        fonts[size],
        pads[size],
        variants[variant],
        glow && variant === 'cta' ? 'shadow-glow' : '',
        fullWidth ? 'w-full' : '',
        disabled ? 'opacity-40 pointer-events-none' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {leadingIcon}
      {children}
    </button>
  )
}
