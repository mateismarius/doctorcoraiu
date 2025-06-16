// src/components/layout/Layout/Layout.tsx
import { ReactNode } from 'react'
import { Header } from '@/components/layout/Header/Header'
import { Footer } from '@/components/layout/Footer/Footer'
import { PageTransition } from '@/components/motion'

interface LayoutProps {
    children: ReactNode
    className?: string
}

export function Layout({ children, className = '' }: LayoutProps) {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header />
            <PageTransition className={`flex-1 ${className}`}>
                <main className="flex-1">
                    {children}
                </main>
            </PageTransition>
            <Footer />
        </div>
    )
}