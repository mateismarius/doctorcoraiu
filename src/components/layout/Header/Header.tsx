// src/components/layout/Header/Header.tsx
'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, Menu, X, Clock, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Typography } from '@/components/core/Typography'
import { Container } from '@/components/core/Container'
import { HoverScale } from '@/components/motion'
import { cn } from '@/lib/utils'

const navigation = [
    { name: 'Acasă', href: '/' },
    { name: 'Despre Mine', href: '/despre' },
    {
        name: 'Servicii',
        href: '/servicii',
        submenu: [
            { name: 'Reconstructia Mâinii', href: '/reconstructia-mainii' },
            { name: 'Reconstructia Antebrațului', href: '/reconstructia-antebratului' },
            { name: 'Tratament Arsuri', href: '/tratament-arsuri' },
            { name: 'Microchirurgie', href: '/microchirurgie' },
            { name: 'Chirurgie Tumori Cutanate', href: '/chirurgie-tumori-cutanate' },
            { name: 'Urgențe Chirurgicale', href: '/urgente-chirurgicale' },
        ]
    },
    { name: 'Mărturii', href: '/marturii' },
    { name: 'Contact', href: '/contact' },
    { name: 'Blog', href: '/blog' },
]

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)
    const pathname = usePathname()

    const isActivePage = (href: string) => {
        if (href === '/') return pathname === '/'
        return pathname.startsWith(href)
    }

    return (
        <header className="bg-white/95 backdrop-blur-sm border-b border-medical-neutral-light sticky top-0 z-50 shadow-sm">
            {/* Top Bar - Contact Info */}
            <div className="bg-medical-primary text-white py-2">
                <Container size="xl" padding="md">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4" />
                                <Link href="tel:+40723099768" className="hover:text-medical-primary-light transition-colors">
                                    0723.099.768
                                </Link>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                <Link href="mailto:contact@doctorcoraiu.ro" className="hover:text-medical-primary-light transition-colors">
                                    contact@doctorcoraiu.ro
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                <span>L-V: 08:00-18:00</span>
                            </div>
                            <Badge variant="secondary" className="bg-medical-emergency text-white hover:bg-medical-emergency/90">
                                Urgențe: 24/7
                            </Badge>
                        </div>
                    </div>
                </Container>
            </div>

            {/* Main Header */}
            <Container size="xl" padding="md">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <HoverScale scale={1.02}>
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-medical-primary rounded-full flex items-center justify-center">
                                <span className="text-white text-xl font-bold">DC</span>
                            </div>
                            <div>
                                <Typography variant="h5" className="text-medical-primary font-bold leading-tight">
                                    Dr. Claudiu Corâiu
                                </Typography>
                                <Typography variant="small" className="text-medical-neutral">
                                    Chirurg Plastician Brașov
                                </Typography>
                            </div>
                        </Link>
                    </HoverScale>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-1">
                        {navigation.map((item) => (
                            <div key={item.name} className="relative group">
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "px-4 py-2 rounded-lg font-medium transition-all duration-200 relative",
                                        isActivePage(item.href)
                                            ? "text-medical-primary bg-medical-primary-light"
                                            : "text-medical-neutral hover:text-medical-primary hover:bg-medical-primary-light/50"
                                    )}
                                    onMouseEnter={() => item.submenu && setActiveSubmenu(item.name)}
                                    onMouseLeave={() => setActiveSubmenu(null)}
                                >
                                    {item.name}
                                    {isActivePage(item.href) && (
                                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-medical-primary rounded-full" />
                                    )}
                                </Link>

                                {/* Submenu */}
                                {item.submenu && activeSubmenu === item.name && (
                                    <div
                                        className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-medical-neutral-light z-50"
                                        onMouseEnter={() => setActiveSubmenu(item.name)}
                                        onMouseLeave={() => setActiveSubmenu(null)}
                                    >
                                        <div className="p-2">
                                            {item.submenu.map((subItem) => (
                                                <Link
                                                    key={subItem.name}
                                                    href={subItem.href}
                                                    className={cn(
                                                        "block px-4 py-3 rounded-lg text-sm transition-colors",
                                                        isActivePage(subItem.href)
                                                            ? "text-medical-primary bg-medical-primary-light font-medium"
                                                            : "text-medical-neutral hover:text-medical-primary hover:bg-medical-primary-light/50"
                                                    )}
                                                >
                                                    {subItem.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* CTA & Mobile Menu */}
                    <div className="flex items-center gap-4">
                        <Button
                            asChild
                            className="hidden sm:flex bg-medical-emergency hover:bg-medical-emergency/90 text-white"
                        >
                            <Link href="tel:+40723099768">
                                <Phone className="h-4 w-4 mr-2" />
                                Urgentă
                            </Link>
                        </Button>

                        {/* Mobile Menu Button */}
                        <Button
                            variant="ghost"
                            size="sm"
                            className="lg:hidden text-medical-primary hover:bg-medical-primary-light"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="lg:hidden border-t border-medical-neutral-light py-4 space-y-2">
                        {navigation.map((item) => (
                            <div key={item.name}>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "block px-4 py-3 rounded-lg font-medium transition-colors",
                                        isActivePage(item.href)
                                            ? "text-medical-primary bg-medical-primary-light"
                                            : "text-medical-neutral hover:text-medical-primary hover:bg-medical-primary-light/50"
                                    )}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                                {/* Mobile Submenu */}
                                {item.submenu && (
                                    <div className="ml-4 mt-2 space-y-1">
                                        {item.submenu.map((subItem) => (
                                            <Link
                                                key={subItem.name}
                                                href={subItem.href}
                                                className={cn(
                                                    "block px-4 py-2 rounded-lg text-sm transition-colors",
                                                    isActivePage(subItem.href)
                                                        ? "text-medical-primary bg-medical-primary-light font-medium"
                                                        : "text-medical-neutral-dark hover:text-medical-primary hover:bg-medical-primary-light/50"
                                                )}
                                                onClick={() => setIsMenuOpen(false)}
                                            >
                                                {subItem.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Mobile CTA */}
                        <div className="pt-4 border-t border-medical-neutral-light">
                            <Button
                                asChild
                                className="w-full bg-medical-emergency hover:bg-medical-emergency/90 text-white"
                            >
                                <Link href="tel:+40723099768">
                                    <Phone className="h-4 w-4 mr-2" />
                                    Apelează pentru Urgență
                                </Link>
                            </Button>
                        </div>
                    </div>
                )}
            </Container>
        </header>
    )
}