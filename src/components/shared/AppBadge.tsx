'use client'

import type { HTMLAttributes, ReactNode } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utilities/ui'

export const appBadgeCtaClass =
  "relative inline-flex min-h-12 min-w-[245px] items-center justify-center overflow-hidden whitespace-nowrap rounded-2xl !border-transparent !bg-[linear-gradient(90deg,#895EF8_0%,#A987FF_100%)] px-8 py-4 font-[family-name:var(--font-zain)] text-[16px] font-bold text-white shadow-[0_8px_28px_rgba(137,94,248,0.42)] transition-all duration-300 after:pointer-events-none after:absolute after:inset-0 after:bg-white/0 after:transition-all after:duration-300 hover:-translate-y-[3px] hover:shadow-[0_14px_40px_rgba(137,94,248,0.54)] hover:after:bg-white/[0.13] active:translate-y-0 active:scale-[0.99]"

export const appBadgeCtaCompactClass =
  "relative inline-flex items-center justify-center overflow-hidden whitespace-nowrap rounded-xl !border-transparent !bg-[linear-gradient(90deg,#895EF8_0%,#A987FF_100%)] px-4 py-2 font-[family-name:var(--font-zain)] text-[13px] font-bold text-white shadow-[0_8px_28px_rgba(137,94,248,0.42)] transition-all duration-300 after:pointer-events-none after:absolute after:inset-0 after:bg-white/0 after:transition-all after:duration-300 hover:-translate-y-[3px] hover:shadow-[0_14px_40px_rgba(137,94,248,0.54)] hover:after:bg-white/[0.13] active:translate-y-0 active:scale-[0.99]"

export const appBadgeCtaSecondaryClass =
  "relative inline-flex min-h-12 min-w-[245px] items-center justify-center overflow-hidden whitespace-nowrap rounded-2xl border-[#cfc0f5] bg-[#f0ebff] px-8 py-4 font-[family-name:var(--font-zain)] text-[16px] font-bold text-[#6a4de0] shadow-[0_8px_28px_rgba(137,94,248,0.42)] transition-all duration-300 after:pointer-events-none after:absolute after:inset-0 after:bg-white/0 after:transition-all after:duration-300 hover:-translate-y-[3px] hover:shadow-[0_14px_40px_rgba(137,94,248,0.54)] hover:after:bg-white/[0.18] active:translate-y-0 active:scale-[0.99]"

const appBadgeVariants = cva(
  'inline-flex items-center gap-2 border border-[#cfc0f5] bg-[#f0ebff] font-[family-name:var(--font-zain)] font-bold leading-none text-[#6a4de0]',
  {
    variants: {
      variant: {
        soft: 'border-[#cfc0f5] bg-[#f0ebff] text-[#6a4de0]',
        outline: 'border-[#cfc0f5] bg-white/70 text-[#6a4de0]',
      },
      size: {
        xs: 'px-3 py-1 text-[11px]',
        sm: 'px-3.5 py-1.5 text-[12px]',
        md: 'px-4 py-2 text-[13px]',
        lg: 'px-4.5 py-2.5 text-[14px]',
      },
      casing: {
        normal: '',
        upper: 'uppercase',
      },
      radius: {
        full: 'rounded-full',
        pill: 'rounded-full',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
      },
    },
    defaultVariants: {
      variant: 'soft',
      size: 'md',
      casing: 'normal',
      radius: 'full',
    },
  },
)

type AppBadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof appBadgeVariants> & {
    asChild?: boolean
    dot?: boolean
    dotClassName?: string
    icon?: ReactNode
  }

export function AppBadge({
  asChild = false,
  className,
  dot,
  dotClassName,
  icon,
  variant,
  size,
  casing,
  radius,
  children,
  ...props
}: AppBadgeProps) {
  const Comp = asChild ? Slot : 'span'

  if (asChild) {
    return (
      <Comp
        className={cn(appBadgeVariants({ variant, size, casing, radius }), className)}
        {...props}
      >
        {children}
      </Comp>
    )
  }

  return (
    <Comp
      className={cn(appBadgeVariants({ variant, size, casing, radius }), className)}
      {...props}
    >
      {dot && <span className={cn('h-2 w-2 rounded-full bg-current', dotClassName)} />}
      {icon}
      {children}
    </Comp>
  )
}
