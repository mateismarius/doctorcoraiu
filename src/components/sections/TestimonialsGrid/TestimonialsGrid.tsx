// src/components/sections/TestimonialsGrid/TestimonialsGrid.tsx
import Link from 'next/link'
import { Star, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Typography } from '@/components/core/Typography'
import { Section } from '@/components/core/Section'
import { FadeIn, SlideUp, Stagger, StaggerItem, HoverScale } from '@/components/motion'
import { getFeaturedTestimonials, getTestimonialsByService, type Testimonial } from '@/data/testimonials'

interface TestimonialsGridProps {
    showAllTestimonialsLink?: boolean
    maxTestimonials?: number
    customTestimonials?: Testimonial[]
    serviceId?: string
    title?: string
    subtitle?: string
    backgroundColor?: 'default' | 'medical-neutral' | 'muted'
}

export function TestimonialsGrid({
                                     showAllTestimonialsLink = true,
                                     maxTestimonials,
                                     customTestimonials,
                                     serviceId,
                                     title = "Reconstructia Mâinii în Brașov - Experiențe Reale",
                                     subtitle = "Experiențele pacienților confirmă calitatea serviciilor oferite",
                                     backgroundColor = 'medical-neutral'
                                 }: TestimonialsGridProps) {
    let displayTestimonials = customTestimonials

    if (!displayTestimonials) {
        if (serviceId) {
            displayTestimonials = getTestimonialsByService(serviceId)
            if (maxTestimonials) {
                displayTestimonials = displayTestimonials.slice(0, maxTestimonials)
            }
        } else {
            displayTestimonials = maxTestimonials
                ? getFeaturedTestimonials(maxTestimonials)
                : getFeaturedTestimonials()
        }
    }

    // Funcție pentru a determina numărul de coloane pe baza numărului de testimonials
    const getGridCols = (count: number) => {
        if (count === 1) return 'grid-cols-1 max-w-2xl mx-auto'
        if (count === 2) return 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
        if (count === 3) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
    }

    return (
        <Section
            background={backgroundColor}
            spacing="xl"
            containerProps={{ size: 'xl' }}
        >
            <div className="text-center mb-16">
                <FadeIn>
                    <Badge className="bg-medical-trust text-white mb-4">
                        <Star className="h-4 w-4 mr-2" />
                        Mărturii Pacienți
                    </Badge>
                </FadeIn>
                <SlideUp delay={0.2}>
                    <Typography variant="h2" color="medical-primary" className="mb-6">
                        {title}
                    </Typography>
                </SlideUp>
                <SlideUp delay={0.4}>
                    <Typography variant="lead" color="medical-neutral" className="max-w-3xl mx-auto">
                        {subtitle}
                    </Typography>
                </SlideUp>
            </div>

            {displayTestimonials.length > 0 ? (
                <>
                    <Stagger staggerDelay={0.1} delayChildren={0.6}>
                        <div className={`grid ${getGridCols(displayTestimonials.length)} gap-6`}>
                            {displayTestimonials.map((testimonial) => (
                                <StaggerItem key={testimonial.id}>
                                    <HoverScale>
                                        <Card className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 group h-full">
                                            <CardContent className="p-6 flex flex-col h-full">
                                                {/* Rating Stars */}
                                                <div className="flex text-medical-warning mb-4">
                                                    {[...Array(testimonial.rating)].map((_, i) => (
                                                        <Star key={i} className="h-4 w-4 fill-current" />
                                                    ))}
                                                </div>

                                                {/* Testimonial Text */}
                                                <Typography
                                                    variant="body"
                                                    color="medical-neutral"
                                                    className="mb-6 italic leading-relaxed group-hover:text-medical-neutral-dark transition-colors flex-grow"
                                                >
                                                    &#34;{testimonial.text}&#34;
                                                </Typography>

                                                {/* Author Info */}
                                                <div className="space-y-3 mt-auto">
                                                    <div>
                                                        <Typography variant="small" color="medical-primary" className="font-semibold">
                                                            {testimonial.author}
                                                        </Typography>
                                                        {testimonial.location && (
                                                            <Typography variant="small" color="medical-neutral" className="block">
                                                                {testimonial.location}
                                                            </Typography>
                                                        )}
                                                        {testimonial.date && (
                                                            <Typography variant="small" color="medical-neutral" className="block opacity-75">
                                                                {new Date(testimonial.date).toLocaleDateString('ro-RO', {
                                                                    year: 'numeric',
                                                                    month: 'long'
                                                                })}
                                                            </Typography>
                                                        )}
                                                    </div>

                                                    {/* Badges */}
                                                    <div className="flex flex-wrap gap-2">
                                                        <Badge variant="outline" className="text-xs border-medical-secondary text-medical-secondary">
                                                            {testimonial.case}
                                                        </Badge>
                                                        {testimonial.verified && (
                                                            <Badge variant="outline" className="text-xs border-medical-success text-medical-success">
                                                                ✓ Verificat
                                                            </Badge>
                                                        )}
                                                        {testimonial.featured && (
                                                            <Badge variant="outline" className="text-xs border-medical-trust text-medical-trust">
                                                                ⭐ Recomandat
                                                            </Badge>
                                                        )}
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </HoverScale>
                                </StaggerItem>
                            ))}
                        </div>
                    </Stagger>

                    {showAllTestimonialsLink && (
                        <div className="text-center mt-12">
                            <SlideUp delay={1.0}>
                                <Button asChild variant="outline" className="border-medical-trust text-medical-trust hover:bg-medical-trust-light">
                                    <Link href="/marturii">
                                        Vezi Toate Mărturiile
                                        <ArrowRight className="h-5 w-5 ml-2" />
                                    </Link>
                                </Button>
                            </SlideUp>
                        </div>
                    )}
                </>
            ) : (
                // Empty State
                <div className="text-center py-12">
                    <div className="w-24 h-24 mx-auto mb-6 bg-medical-neutral-light rounded-full flex items-center justify-center">
                        <Star className="h-12 w-12 text-medical-neutral" />
                    </div>
                    <Typography variant="h3" color="medical-neutral" className="mb-4">
                        Nu există mărturii disponibile
                    </Typography>
                    <Typography variant="body" color="medical-neutral" className="max-w-md mx-auto">
                        {serviceId
                            ? "Nu avem încă mărturii pentru acest serviciu, dar vă invităm să deveniți primul nostru pacient mulțumit."
                            : "Mărturiile pacienților vor fi afișate aici în curând."
                        }
                    </Typography>
                    <div className="mt-6">
                        <Button asChild className="bg-medical-primary hover:bg-medical-primary-dark text-white">
                            <Link href="/contact">
                                <ArrowRight className="h-4 w-4 mr-2" />
                                Programează o Consultație
                            </Link>
                        </Button>
                    </div>
                </div>
            )}
        </Section>
    )
}

// Componente specializate pentru diferite use case-uri

// Pentru homepage - doar testimonials featured
export function FeaturedTestimonials() {
    return (
        <TestimonialsGrid
            maxTestimonials={4}
            title="Mărturii Pacienți - Experiențe Reale"
            subtitle="Experiențele pacienților confirmă calitatea serviciilor oferite"
        />
    )
}

// Pentru pagina unui serviciu specific
interface ServiceTestimonialsProps {
    serviceId: string
    serviceName: string
    maxTestimonials?: number
}

export function ServiceTestimonials({ serviceId, serviceName, maxTestimonials }: ServiceTestimonialsProps) {
    return (
        <TestimonialsGrid
            serviceId={serviceId}
            maxTestimonials={maxTestimonials}
            title={`Mărturii ${serviceName} - Rezultate Reale`}
            subtitle={`Experiențele pacienților care au beneficiat de ${serviceName.toLowerCase()}`}
            showAllTestimonialsLink={false}
            backgroundColor="muted"
        />
    )
}

// Pentru pagina dedicată tuturor mărturiilor
export function AllTestimonials() {
    return (
        <TestimonialsGrid
            showAllTestimonialsLink={false}
            title="Toate Mărturiile Pacienților"
            subtitle="Experiențele complete ale pacienților tratați de Dr. Claudiu Corâiu"
            backgroundColor="default"
        />
    )
}

// Export default
export default TestimonialsGrid