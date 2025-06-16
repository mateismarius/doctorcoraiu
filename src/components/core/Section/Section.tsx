// src/components/core/Section/Section.tsx - Cu tipuri exportate
import React, { JSX, ReactNode, forwardRef, createElement } from 'react'
import { Container, type ContainerProps } from '../Container'
import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const sectionVariants = cva('', {
    variants: {
        spacing: {
            none: 'py-0',
            xs: 'py-4 md:py-6',
            sm: 'py-8 md:py-12',
            md: 'py-12 md:py-16 lg:py-20',
            lg: 'py-16 md:py-20 lg:py-24',
            xl: 'py-20 md:py-24 lg:py-32',
            '2xl': 'py-24 md:py-32 lg:py-40',
        },
        background: {
            default: 'bg-background',
            muted: 'bg-muted/30',
            card: 'bg-card',
            primary: 'bg-primary text-primary-foreground',
            secondary: 'bg-secondary text-secondary-foreground',
            accent: 'bg-accent text-accent-foreground',
            'medical-primary': 'bg-medical-primary text-white',
            'medical-secondary': 'bg-medical-secondary text-white',
            'medical-neutral': 'bg-medical-neutral-light',
            'medical-trust': 'bg-medical-trust text-white',
            gradient: 'bg-gradient-to-br from-primary to-primary/80 text-primary-foreground',
            'medical-gradient': 'bg-gradient-to-br from-medical-primary to-medical-trust text-white',
        },
        position: {
            relative: 'relative',
            sticky: 'sticky top-0 z-10',
            fixed: 'fixed inset-x-0 top-0 z-50',
        },
        overflow: {
            visible: 'overflow-visible',
            hidden: 'overflow-hidden',
            scroll: 'overflow-auto',
        }
    },
    defaultVariants: {
        spacing: 'md',
        background: 'default',
        position: 'relative',
        overflow: 'visible',
    },
})

export interface SectionProps extends VariantProps<typeof sectionVariants> {
    children: ReactNode
    className?: string
    containerProps?: Omit<ContainerProps, 'children'>
    as?: keyof JSX.IntrinsicElements
    /** Add a pattern overlay */
    pattern?: boolean
    /** Make section full height */
    fullHeight?: boolean
    /** Center content vertically */
    centerContent?: boolean
}

export const Section = forwardRef<
    HTMLElement,
    SectionProps & React.HTMLAttributes<HTMLElement>
>(({
       children,
       spacing,
       background,
       position,
       overflow,
       className,
       containerProps,
       as = 'section',
       pattern = false,
       fullHeight = false,
       centerContent = false,
       ...props
   }, ref) => {
    return createElement(
        as,
        {
            ref: as === 'section' ? ref : undefined,
            className: cn(
                sectionVariants({ spacing, background, position, overflow }),
                fullHeight && 'min-h-screen',
                centerContent && 'flex items-center',
                pattern && 'relative',
                className
            ),
            ...props
        },
        <>
            {pattern && (
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0 bg-[url('/pattern.svg')] bg-repeat"></div>
                </div>
            )}
            <Container
                {...containerProps}
                flex={centerContent}
                centerY={centerContent}
            >
                {children}
            </Container>
        </>
    )
})

Section.displayName = 'Section'