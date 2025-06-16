// src/components/core/Typography/Typography.tsx - Cu tipuri exportate (Fixed)
import React, { JSX, ReactNode, forwardRef, createElement } from 'react'
import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const typographyVariants = cva('', {
    variants: {
        variant: {
            h1: 'text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight',
            h2: 'text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight',
            h3: 'text-2xl md:text-3xl font-semibold tracking-tight',
            h4: 'text-xl md:text-2xl font-semibold tracking-tight',
            h5: 'text-lg md:text-xl font-medium tracking-tight',
            h6: 'text-base md:text-lg font-medium tracking-tight',
            subtitle: 'text-lg md:text-xl text-muted-foreground',
            body: 'text-base leading-relaxed',
            small: 'text-sm text-muted-foreground',
            lead: 'text-xl text-muted-foreground leading-relaxed',
            muted: 'text-sm text-muted-foreground',
            caption: 'text-xs text-muted-foreground uppercase tracking-wide',
            quote: 'text-lg italic border-l-4 border-primary pl-4',
            code: 'font-mono text-sm bg-muted px-2 py-1 rounded',
        },
        textColor: {
            default: 'text-foreground',
            muted: 'text-muted-foreground',
            primary: 'text-primary',
            secondary: 'text-secondary-foreground',
            accent: 'text-accent-foreground',
            destructive: 'text-destructive',
            success: 'text-green-600 dark:text-green-400',
            warning: 'text-yellow-600 dark:text-yellow-400',
            'medical-primary': 'text-medical-primary',
            'medical-secondary': 'text-medical-secondary',
            'medical-trust': 'text-medical-trust',
            'medical-neutral': 'text-medical-neutral',
            'medical-success': 'text-medical-success',
            'medical-warning': 'text-medical-warning',
            'medical-emergency': 'text-medical-emergency',
            white: 'text-white',
        },
        align: {
            left: 'text-left',
            center: 'text-center',
            right: 'text-right',
            justify: 'text-justify',
        },
        weight: {
            thin: 'font-thin',
            light: 'font-light',
            normal: 'font-normal',
            medium: 'font-medium',
            semibold: 'font-semibold',
            bold: 'font-bold',
            extrabold: 'font-extrabold',
        },
        transform: {
            none: 'normal-case',
            uppercase: 'uppercase',
            lowercase: 'lowercase',
            capitalize: 'capitalize',
        },
        truncate: {
            none: '',
            truncate: 'truncate',
            'overflow-ellipsis': 'text-ellipsis overflow-hidden',
            'line-clamp-2': 'line-clamp-2',
            'line-clamp-3': 'line-clamp-3',
        }
    },
    defaultVariants: {
        variant: 'body',
        textColor: 'default',
        align: 'left',
        weight: 'normal',
        transform: 'none',
        truncate: 'none',
    },
})

export interface TypographyProps extends Omit<VariantProps<typeof typographyVariants>, 'textColor'> {
    children: ReactNode
    className?: string
    as?: keyof JSX.IntrinsicElements
    /** Text color variant */
    color?: VariantProps<typeof typographyVariants>['textColor']
    /** Make text gradient */
    gradient?: boolean
    /** Add hover effects */
    hover?: boolean
}

export const Typography = forwardRef<
    HTMLElement,
    TypographyProps & Omit<React.HTMLAttributes<HTMLElement>, 'color'>
>(({
       children,
       variant,
       color,
       align,
       weight,
       transform,
       truncate,
       className,
       as,
       gradient = false,
       hover = false,
       ...props
   }, ref) => {
    const element = as || getDefaultElement(variant || 'body')

    return createElement(
        element,
        {
            ref: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'div'].includes(element) ? ref : undefined,
            className: cn(
                typographyVariants({
                    variant,
                    textColor: color,
                    align,
                    weight,
                    transform,
                    truncate
                }),
                gradient && 'bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent',
                hover && 'transition-colors duration-200 hover:text-primary',
                className
            ),
            ...props
        },
        children
    )
})

Typography.displayName = 'Typography'

function getDefaultElement(variant: string): keyof JSX.IntrinsicElements {
    const elementMap: Record<string, keyof JSX.IntrinsicElements> = {
        h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5', h6: 'h6',
        subtitle: 'p', body: 'p', small: 'small', lead: 'p', muted: 'p',
        caption: 'span', quote: 'blockquote', code: 'code',
    }
    return elementMap[variant] || 'p'
}

// Helper components
export const Heading = forwardRef<
    HTMLElement,
    Omit<TypographyProps, 'variant'> & { level: 1 | 2 | 3 | 4 | 5 | 6 } & Omit<React.HTMLAttributes<HTMLElement>, 'color'>
>((props, ref) => {
    const { level, ...rest } = props
    return <Typography ref={ref} variant={`h${level}` as const} {...rest} />
})

Heading.displayName = 'Heading'

export const Text = forwardRef<
    HTMLElement,
    Omit<TypographyProps, 'variant'> & Omit<React.HTMLAttributes<HTMLElement>, 'color'>
>((props, ref) => {
    return <Typography ref={ref} variant="body" {...props} />
})

Text.displayName = 'Text'

export const Lead = forwardRef<
    HTMLElement,
    Omit<TypographyProps, 'variant'> & Omit<React.HTMLAttributes<HTMLElement>, 'color'>
>((props, ref) => {
    return <Typography ref={ref} variant="lead" {...props} />
})

Lead.displayName = 'Lead'

export const Quote = forwardRef<
    HTMLElement,
    Omit<TypographyProps, 'variant'> & Omit<React.HTMLAttributes<HTMLElement>, 'color'>
>((props, ref) => {
    return <Typography ref={ref} variant="quote" {...props} />
})

Quote.displayName = 'Quote'