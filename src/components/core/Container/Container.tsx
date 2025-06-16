// src/components/core/Container/Container.tsx - Cu tipuri exportate
import { JSX, ReactNode, forwardRef, createElement } from 'react'
import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const containerVariants = cva(
    'mx-auto w-full',
    {
        variants: {
            size: {
                xs: 'max-w-xl',
                sm: 'max-w-3xl',
                md: 'max-w-5xl',
                lg: 'max-w-7xl',
                xl: 'max-w-screen-xl',
                '2xl': 'max-w-screen-2xl',
                full: 'max-w-none',
            },
            padding: {
                none: 'px-0',
                xs: 'px-2 sm:px-4',
                sm: 'px-4 sm:px-6',
                md: 'px-4 sm:px-6 lg:px-8',
                lg: 'px-6 sm:px-8 lg:px-12',
                xl: 'px-8 sm:px-12 lg:px-16',
            },
        },
        defaultVariants: {
            size: 'lg',
            padding: 'md',
        },
    }
)

export interface ContainerProps extends VariantProps<typeof containerVariants> {
    children: ReactNode
    className?: string
    as?: keyof JSX.IntrinsicElements
    /** Center content vertically when used as flex container */
    centerY?: boolean
    /** Make container a flex container */
    flex?: boolean
}

export const Container = forwardRef<
    HTMLDivElement,
    ContainerProps & React.HTMLAttributes<HTMLDivElement>
>(({
       children,
       size,
       padding,
       className,
       as = 'div',
       centerY = false,
       flex = false,
       ...props
   }, ref) => {
    return createElement(
        as,
        {
            ref: as === 'div' ? ref : undefined,
            className: cn(
                containerVariants({ size, padding }),
                flex && 'flex',
                centerY && 'items-center justify-center',
                className
            ),
            ...props
        },
        children
    )
})

Container.displayName = 'Container'