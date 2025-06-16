// src/components/sections/StatsSection/StatsSection.tsx
'use client'
import React, { useState, useEffect, useRef } from 'react'
import { Users, Award, Heart, MapPin, Clock, Star, Shield} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Typography } from '@/components/core/Typography'
import { Section } from '@/components/core/Section'
import { FadeIn, SlideUp, Stagger, StaggerItem, Scale } from '@/components/motion'
import { doctor } from '@/data/doctor'
import { locations } from '@/data/locations'

interface Stat {
    id: string
    value: number
    suffix?: string
    prefix?: string
    label: string
    description: string
    icon: React.ReactNode
    color: 'primary' | 'secondary' | 'trust' | 'success' | 'warning'
    highlight?: boolean
}

const defaultStats: Stat[] = [
    {
        id: 'patients',
        value: doctor.experience.patientsHelped,
        suffix: '+',
        label: 'Pacienți Tratați',
        description: 'Pacienți cu recuperare completă',
        icon: <Users className="h-8 w-8" />,
        color: 'primary',
        highlight: true
    },
    {
        id: 'experience',
        value: doctor.experience.years,
        suffix: '+',
        label: 'Ani Experiență',
        description: 'În chirurgie plastică și reconstructivă',
        icon: <Award className="h-8 w-8" />,
        color: 'trust',
        highlight: true
    },
    {
        id: 'success-rate',
        value: doctor.experience.successRate,
        suffix: '%',
        label: 'Rata de Succes',
        description: 'Intervenții cu rezultat optim',
        icon: <Heart className="h-8 w-8" />,
        color: 'success',
        highlight: true
    },
    {
        id: 'locations',
        value: locations.length,
        label: 'Locații în Brașov',
        description: 'Cabinet privat și spital județean',
        icon: <MapPin className="h-8 w-8" />,
        color: 'secondary',
        highlight: false
    },
    {
        id: 'emergency-hours',
        value: 24,
        suffix: '/7',
        label: 'Urgențe',
        description: 'Disponibilitate pentru cazuri critice',
        icon: <Clock className="h-8 w-8" />,
        color: 'warning',
        highlight: false
    },
    {
        id: 'rating',
        value: 5,
        suffix: '.0',
        label: 'Rating Pacienți',
        description: 'Evaluare medie a serviciilor',
        icon: <Star className="h-8 w-8" />,
        color: 'warning',
        highlight: false
    }
]

const colorClasses = {
    primary: {
        bg: 'bg-medical-primary',
        bgLight: 'bg-medical-primary-light',
        text: 'text-medical-primary',
        icon: 'text-medical-primary',
        border: 'border-medical-primary'
    },
    secondary: {
        bg: 'bg-medical-secondary',
        bgLight: 'bg-medical-secondary-light',
        text: 'text-medical-secondary',
        icon: 'text-medical-secondary',
        border: 'border-medical-secondary'
    },
    trust: {
        bg: 'bg-medical-trust',
        bgLight: 'bg-medical-trust-light',
        text: 'text-medical-trust',
        icon: 'text-medical-trust',
        border: 'border-medical-trust'
    },
    success: {
        bg: 'bg-medical-success',
        bgLight: 'bg-medical-success-light',
        text: 'text-medical-success',
        icon: 'text-medical-success',
        border: 'border-medical-success'
    },
    warning: {
        bg: 'bg-medical-warning',
        bgLight: 'bg-medical-warning-light',
        text: 'text-medical-warning',
        icon: 'text-medical-warning',
        border: 'border-medical-warning'
    }
}

// Hook pentru animația counter
function useCountUp(end: number, duration: number = 2000, start: number = 0) {
    const [count, setCount] = useState(start)
    const [isVisible, setIsVisible] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isVisible) {
                    setIsVisible(true)
                }
            },
            { threshold: 0.3 }
        )

        if (ref.current) {
            observer.observe(ref.current)
        }

        return () => observer.disconnect()
    }, [isVisible])

    useEffect(() => {
        if (!isVisible) return

        let startTime: number
        let animationFrame: number

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = Math.min((timestamp - startTime) / duration, 1)

            // Easing function pentru smooth animation
            const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
            const current = start + (end - start) * easeOutExpo

            setCount(Math.floor(current))

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate)
            } else {
                setCount(end)
            }
        }

        animationFrame = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(animationFrame)
    }, [isVisible, end, duration, start])

    return { count, ref }
}

// Componenta pentru un singur stat
interface StatCardProps {
    stat: Stat
    variant: 'default' | 'minimal' | 'detailed' | 'highlight'
    index: number
}

function StatCard({ stat, variant, index }: StatCardProps) {
    const { count, ref } = useCountUp(stat.value, 2000 + index * 200)
    const colors = colorClasses[stat.color]

    if (variant === 'minimal') {
        return (
            <div ref={ref} className="text-center">
                <div className={`${colors.icon} mb-2`}>
                    {stat.icon}
                </div>
                <Typography variant="h3" className={`${colors.text} mb-1`}>
                    {stat.prefix}{count}{stat.suffix}
                </Typography>
                <Typography variant="small" color="medical-neutral">
                    {stat.label}
                </Typography>
            </div>
        )
    }

    if (variant === 'highlight' && stat.highlight) {
        return (
            <Card ref={ref} className={`bg-white shadow-xl border-t-4 ${colors.border} hover:shadow-2xl transition-all duration-500 group overflow-hidden`}>
                <CardContent className="p-8 text-center relative">
                    {/* Background pattern */}
                    <div className={`absolute top-0 right-0 w-32 h-32 ${colors.bgLight} rounded-full -translate-y-16 translate-x-16 opacity-20 group-hover:scale-110 transition-transform duration-500`} />

                    <div className={`${colors.bgLight} rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                        <div className={colors.icon}>
                            {stat.icon}
                        </div>
                    </div>

                    <Typography variant="h1" className={`${colors.text} mb-3 relative z-10`}>
                        {stat.prefix}{count}{stat.suffix}
                    </Typography>

                    <Typography variant="h4" color="medical-neutral" className="mb-2 relative z-10">
                        {stat.label}
                    </Typography>

                    <Typography variant="small" color="medical-neutral" className="relative z-10">
                        {stat.description}
                    </Typography>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card ref={ref} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-0 group">
            <CardContent className="p-6 text-center">
                <div className={`${colors.bgLight} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <div className={colors.icon}>
                        {stat.icon}
                    </div>
                </div>

                <Typography variant="h2" className={`${colors.text} mb-2`}>
                    {stat.prefix}{count}{stat.suffix}
                </Typography>

                <Typography variant="body" color="medical-neutral" className="font-medium mb-1">
                    {stat.label}
                </Typography>

                <Typography variant="small" color="medical-neutral">
                    {stat.description}
                </Typography>
            </CardContent>
        </Card>
    )
}

interface StatsSectionProps {
    variant?: 'default' | 'minimal' | 'detailed' | 'highlight' | 'mixed'
    layout?: 'grid' | 'horizontal' | 'carousel'
    background?: 'default' | 'gradient' | 'medical-primary' | 'medical-neutral'
    showTitle?: boolean
    title?: string
    subtitle?: string
    customStats?: Stat[]
    maxStats?: number
    highlightStats?: boolean
    showBadge?: boolean
}

export function StatsSection({
                                 variant = 'default',
                                 layout = 'grid',
                                 background = 'gradient',
                                 showTitle = true,
                                 title = "Rezultate și Experiență în Cifre",
                                 subtitle = "Performanțe demonstrabile în chirurgia plastică și reconstructivă",
                                 customStats,
                                 maxStats,
                                 showBadge = true
                             }: StatsSectionProps) {

    const stats = customStats || defaultStats
    const displayStats = maxStats ? stats.slice(0, maxStats) : stats

    // Separă stats highlight vs normale pentru mixed variant
    const highlightedStats = displayStats.filter(stat => stat.highlight)
    const normalStats = displayStats.filter(stat => !stat.highlight)

    const getGridLayout = () => {
        const count = displayStats.length
        if (layout === 'horizontal') return 'grid-cols-2 md:grid-cols-4 lg:grid-cols-6'
        if (count <= 2) return 'grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto'
        if (count <= 3) return 'grid-cols-1 md:grid-cols-3'
        if (count <= 4) return 'grid-cols-2 md:grid-cols-4'
        return 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6'
    }

    const getSectionBackground = () => {
        switch (background) {
            case 'gradient':
                return 'medical-gradient'
            case 'medical-primary':
                return 'medical-primary'
            case 'medical-neutral':
                return 'medical-neutral'
            default:
                return 'default'
        }
    }

    if (variant === 'mixed') {
        return (
            <Section background={getSectionBackground()} spacing="xl" containerProps={{ size: 'xl' }}>
                {showTitle && (
                    <div className="text-center mb-16">
                        <FadeIn>
                            {showBadge && (
                                <Badge className="bg-medical-trust text-white mb-4">
                                    <Shield className="h-4 w-4 mr-2" />
                                    Experiență Demonstrată
                                </Badge>
                            )}
                        </FadeIn>
                        <SlideUp delay={0.2}>
                            <Typography
                                variant="h2"
                                color={background === 'default' ? 'medical-primary' : 'white'}
                                className="mb-6"
                            >
                                {title}
                            </Typography>
                        </SlideUp>
                        <SlideUp delay={0.4}>
                            <Typography
                                variant="lead"
                                color={background === 'default' ? 'medical-neutral' : 'white'}
                                className="max-w-3xl mx-auto opacity-90"
                            >
                                {subtitle}
                            </Typography>
                        </SlideUp>
                    </div>
                )}

                {/* Highlighted Stats */}
                {highlightedStats.length > 0 && (
                    <Stagger staggerDelay={0.1} delayChildren={0.6}>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                            {highlightedStats.map((stat, index) => (
                                <StaggerItem key={stat.id}>
                                    <Scale delay={0.1 * index}>
                                        <StatCard stat={stat} variant="highlight" index={index} />
                                    </Scale>
                                </StaggerItem>
                            ))}
                        </div>
                    </Stagger>
                )}

                {/* Normal Stats */}
                {normalStats.length > 0 && (
                    <Stagger staggerDelay={0.1} delayChildren={1.0}>
                        <div className="grid grid-cols-3 gap-6">
                            {normalStats.map((stat, index) => (
                                <StaggerItem key={stat.id}>
                                    <StatCard stat={stat} variant="minimal" index={index + highlightedStats.length} />
                                </StaggerItem>
                            ))}
                        </div>
                    </Stagger>
                )}
            </Section>
        )
    }

    return (
        <Section background={getSectionBackground()} spacing="xl" containerProps={{ size: 'xl' }}>
            {showTitle && (
                <div className="text-center mb-16">
                    <FadeIn>
                        {showBadge && (
                            <Badge className="bg-medical-trust text-white mb-4">
                                <Shield className="h-4 w-4 mr-2" />
                                Experiență Demonstrată
                            </Badge>
                        )}
                    </FadeIn>
                    <SlideUp delay={0.2}>
                        <Typography
                            variant="h2"
                            color={background === 'default' ? 'medical-primary' : 'white'}
                            className="mb-6"
                        >
                            {title}
                        </Typography>
                    </SlideUp>
                    <SlideUp delay={0.4}>
                        <Typography
                            variant="lead"
                            color={background === 'default' ? 'medical-neutral' : 'white'}
                            className="max-w-3xl mx-auto opacity-90"
                        >
                            {subtitle}
                        </Typography>
                    </SlideUp>
                </div>
            )}

            <Stagger staggerDelay={0.1} delayChildren={0.6}>
                <div className={`grid ${getGridLayout()} gap-6`}>
                    {displayStats.map((stat, index) => (
                        <StaggerItem key={stat.id}>
                            <StatCard stat={stat} variant={variant} index={index} />
                        </StaggerItem>
                    ))}
                </div>
            </Stagger>
        </Section>
    )
}

// Componente specializate pentru diferite use case-uri

// Homepage - versiunea mixed cu highlight
export function HomepageStats() {
    return (
        <StatsSection
            variant="mixed"
            background="gradient"
            title="Rezultate și Experiență Demonstrabile"
            subtitle="Cifre reale care confirmă calitatea serviciilor de chirurgie plastică în Brașov"
        />
    )
}

// About page - focus pe experiență
export function ExperienceStats() {
    const experienceStats = defaultStats.filter(s =>
        ['patients', 'experience', 'success-rate'].includes(s.id)
    )

    return (
        <StatsSection
            variant="highlight"
            background="medical-neutral"
            customStats={experienceStats}
            title="Experiența Dr. Claudiu Corâiu"
            subtitle="Rezultate demonstrate în chirurgia reconstructivă"
        />
    )
}

// Service page - stats relevante pentru serviciu
export function ServiceStats() {
    return (
        <StatsSection
            variant="minimal"
            layout="horizontal"
            background="default"
            showTitle={false}
            maxStats={4}
        />
    )
}

// Footer/Sidebar - versiune compactă
export function CompactStats() {
    const compactStats = defaultStats.slice(0, 4)

    return (
        <StatsSection
            variant="minimal"
            layout="grid"
            background="default"
            showTitle={false}
            showBadge={false}
            customStats={compactStats}
        />
    )
}

// Export default
export default StatsSection