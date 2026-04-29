'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utilities/ui'

const appButtonVariants = cva(
  'relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-2xl border text-center font-[family-name:var(--font-zain)] font-bold leading-none tracking-normal text-white transition-all duration-300 ease-out after:pointer-events-none after:absolute after:inset-0 after:bg-white/0 after:transition-all after:duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA5E7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5FF] disabled:pointer-events-none disabled:opacity-60 hover:-translate-y-[3px] hover:shadow-[0_14px_40px_rgba(137,94,248,0.54)] hover:after:bg-white/[0.13] active:translate-y-0 active:scale-[0.99]',
  {
    variants: {
      variant: {
        primary:
          'border-transparent bg-[linear-gradient(90deg,#895EF8_0%,#A987FF_100%)] shadow-[0_8px_28px_rgba(137,94,248,0.42)]',
      },
      size: {
        sm: 'min-h-11 px-7 py-2.5 text-[15px]',
        md: 'min-h-12 px-8 py-3 text-[16px]',
        lg: 'min-h-[52px] px-10 py-3 text-[17px]',
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
    },
  },
)

type AppButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof appButtonVariants> & {
    asChild?: boolean
  }

export function AppButton({ className, variant, size, fullWidth, asChild = false, ...props }: AppButtonProps) {
  const Comp = asChild ? Slot : 'button'

  return <Comp className={cn(appButtonVariants({ variant, size, fullWidth }), className)} {...props} />
}
