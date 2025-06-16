
// src/components/sections/ServicesGrid/ServicesGrid.tsx - Updated
import Link from 'next/link'
import { Phone, CheckCircle, ArrowRight, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Typography } from '@/components/core/Typography'
import { Section } from '@/components/core/Section'
import { FadeIn, SlideUp, Stagger, StaggerItem, HoverScale } from '@/components/motion'
import { getFeaturedServices, type Service } from '@/data/services'

const colorClasses = {
    primary: {
        border: 'border-medical-primary',
        bg: 'bg-medical-primary',
        bgLight: 'bg-medical-primary-light',
        text: 'text-medical-primary',
        hover: 'hover:bg-medical-primary-dark'
    },
    secondary: {
        border: 'border-medical-secondary',
        bg: 'bg-medical-secondary',
        bgLight: 'bg-medical-secondary-light',
        text: 'text-medical-secondary',
        hover: 'hover:bg-medical-secondary-dark'
    },
    trust: {
        border: 'border-medical-trust',
        bg: 'bg-medical-trust',
        bgLight: 'bg-medical-trust-light',
        text: 'text-medical-trust',
        hover: 'hover:bg-medical-trust'
    },
    warning: {
        border: 'border-medical-warning',
        bg: 'bg-medical-warning',
        bgLight: 'bg-medical-warning-light',
        text: 'text-medical-warning',
        hover: 'hover:bg-medical-warning'
    },
    success: {
        border: 'border-medical-success',
        bg: 'bg-medical-success',
        bgLight: 'bg-medical-success-light',
        text: 'text-medical-success',
        hover: 'hover:bg-medical-success'
    }
}

interface ServicesGridProps {
    showAllServicesLink?: boolean
    maxServices?: number
    customServices?: Service[]
}

export function ServicesGrid({
                                 showAllServicesLink = true,
                                 maxServices,
                                 customServices
                             }: ServicesGridProps) {
    const displayServices = customServices ||
        (maxServices ? getFeaturedServices(maxServices) : getFeaturedServices())

    return (
        <Section id="servicii" spacing="xl" containerProps={{ size: 'xl' }}>
            <div className="text-center mb-16">
                <FadeIn>
                    <Badge className="bg-medical-secondary text-white mb-4">
                        <Heart className="h-4 w-4 mr-2" />
                        Servicii Specializate
                    </Badge>
                </FadeIn>
                <SlideUp delay={0.2}>
                    <Typography variant="h2" color="medical-primary" className="mb-6">
                        Servicii de Chirurgie Plastică în Brașov
                    </Typography>
                </SlideUp>
                <SlideUp delay={0.4}>
                    <Typography variant="lead" color="medical-neutral" className="max-w-3xl mx-auto">
                        Tratamente complete de microchirurgie reconstructivă și chirurgie plastică cu tehnologii moderne
                    </Typography>
                </SlideUp>
            </div>

            <Stagger staggerDelay={0.1} delayChildren={0.6}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayServices.map((service) => {
                        const colors = colorClasses[service.color]
                        return (
                            <StaggerItem key={service.id}>
                                <HoverScale>
                                    <Card className={`group bg-white shadow-lg border-0 hover:shadow-2xl transition-all duration-500 border-t-4 ${colors.border} overflow-hidden h-full`}>
                                        <CardHeader className={colors.bgLight}>
                                            <div className={`w-16 h-16 ${colors.bg} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                                <span className="text-2xl text-white">{service.icon}</span>
                                            </div>
                                            <CardTitle className={`text-xl ${colors.text}`}>
                                                {service.title}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-6 flex flex-col h-full">
                                            <Typography variant="body" color="medical-neutral" className="mb-6 leading-relaxed">
                                                {service.shortDescription}
                                            </Typography>
                                            <div className="space-y-3 mb-6 flex-grow">
                                                {service.features.map((feature, index) => (
                                                    <div key={index} className="flex items-center text-sm">
                                                        <CheckCircle className="h-4 w-4 text-medical-success mr-3 flex-shrink-0" />
                                                        <span className="text-medical-neutral">{feature}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="space-y-3 mt-auto">
                                                <Button asChild className={`w-full ${colors.bg} ${colors.hover} text-white`}>
                                                    <Link href={service.href}>
                                                        <ArrowRight className="h-4 w-4 mr-2" />
                                                        Detalii Complete
                                                    </Link>
                                                </Button>
                                                <Button asChild variant="outline" className={`w-full ${colors.border} ${colors.text} hover:${colors.bgLight}`}>
                                                    <Link href="tel:+40723099768">
                                                        <Phone className="h-4 w-4 mr-2" />
                                                        Consultație Urgentă
                                                    </Link>
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </HoverScale>
                            </StaggerItem>
                        )
                    })}
                </div>
            </Stagger>

            {showAllServicesLink && (
                <div className="text-center mt-12">
                    <SlideUp delay={1.2}>
                        <Button asChild size="lg" variant="outline" className="border-medical-primary text-medical-primary hover:bg-medical-primary-light">
                            <Link href="/servicii">
                                Vezi Toate Serviciile
                                <ArrowRight className="h-5 w-5 ml-2" />
                            </Link>
                        </Button>
                    </SlideUp>
                </div>
            )}
        </Section>
    )
}