// src/components/sections/HeroSection/HeroSection.tsx
import Image from 'next/image'
import Link from 'next/link'
import { Phone, MapPin, Award, Heart, Clock, CheckCircle, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Typography } from '@/components/core/Typography'
import { Section } from '@/components/core/Section'
import { FadeIn, SlideUp, SlideIn, Scale, Floating, HoverScale } from '@/components/motion'
import { doctor } from '@/data/doctor'
import { getLocationById } from '@/data/locations'

interface HeroSectionProps {
    variant?: 'default' | 'minimal' | 'with-video' | 'service-focused'
    showDoctorCard?: boolean
    showQuickStats?: boolean
    showLocationInfo?: boolean
    customTitle?: string
    customSubtitle?: string
    customDescription?: string
    focusService?: string
    backgroundPattern?: boolean
    ctaVariant?: 'dual' | 'single-emergency' | 'single-appointment' | 'triple'
}

export function HeroSection({
                                variant = 'default',
                                showDoctorCard = true,
                                showQuickStats = true,
                                showLocationInfo = true,
                                customTitle,
                                customSubtitle,
                                customDescription,
                                focusService,
                                backgroundPattern = false,
                                ctaVariant = 'dual'
                            }: HeroSectionProps) {
    const primaryLocation = getLocationById('cabinet-rmn')

    // Determină conținutul pe baza variant-ului
    const getContent = () => {
        if (variant === 'service-focused' && focusService) {
            return {
                badge: "Specialist în " + focusService,
                title: customTitle || `${doctor.name} - ${focusService}`,
                subtitle: customSubtitle || `${doctor.title} Brașov`,
                description: customDescription || `Specialist în ${focusService.toLowerCase()} cu experiență de ${doctor.experience.years}+ ani în Brașov. Rezultate demonstrate și tehnologii moderne pentru recuperarea optimă.`
            }
        }

        if (variant === 'minimal') {
            return {
                badge: doctor.specializations[0],
                title: customTitle || doctor.name,
                subtitle: customSubtitle || `${doctor.title} Brașov`,
                description: customDescription || doctor.bio.short
            }
        }

        return {
            badge: doctor.specializations[0],
            title: customTitle || doctor.name,
            subtitle: customSubtitle || `${doctor.title} Brașov`,
            description: customDescription || `Specialist în ${doctor.specializations[0]} cu ${doctor.experience.years}+ ani experiență în Brașov. Microchirurgie reconstructivă de înaltă performanță pentru traumatisme, arsuri și proceduri de chirurgie plastică.`
        }
    }

    const content = getContent()

    const renderCTAButtons = () => {
        const emergencyButton = (
            <HoverScale key="emergency">
                <Button
                    asChild
                    size="lg"
                    className="bg-medical-emergency hover:bg-medical-emergency/90 text-white shadow-xl"
                >
                    <Link href={`tel:${doctor.contact.phone}`}>
                        <Phone className="h-5 w-5 mr-2" />
                        Programare Urgentă
                    </Link>
                </Button>
            </HoverScale>
        )

        const servicesButton = (
            <HoverScale key="services">
                <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white hover:text-medical-primary backdrop-blur-sm bg-white/10"
                >
                    <Link href="#servicii">
                        <Heart className="h-5 w-5 mr-2" />
                        Servicii Specializate
                    </Link>
                </Button>
            </HoverScale>
        )

        const appointmentButton = (
            <HoverScale key="appointment">
                <Button
                    asChild
                    size="lg"
                    className="bg-medical-secondary hover:bg-medical-secondary/90 text-white shadow-xl"
                >
                    <Link href="/contact">
                        <Award className="h-5 w-5 mr-2" />
                        Programare Consultație
                    </Link>
                </Button>
            </HoverScale>
        )

        switch (ctaVariant) {
            case 'single-emergency':
                return [emergencyButton]
            case 'single-appointment':
                return [appointmentButton]
            case 'triple':
                return [emergencyButton, appointmentButton, servicesButton]
            case 'dual':
            default:
                return [emergencyButton, servicesButton]
        }
    }

    return (
        <Section
            background="medical-gradient"
            spacing={variant === 'minimal' ? 'lg' : 'xl'}
            className="relative overflow-hidden"
            containerProps={{ size: 'xl' }}
            pattern={backgroundPattern}
        >
            <div className="absolute inset-0 bg-black/10"></div>

            <div className={`relative grid grid-cols-1 ${showDoctorCard ? 'lg:grid-cols-2' : ''} gap-12 items-center`}>
                {/* Content Side */}
                <div className={`space-y-8 ${!showDoctorCard ? 'max-w-4xl mx-auto text-center' : ''}`}>
                    <FadeIn delay={0.2}>
                        <div className="space-y-4">
                            <Badge className="bg-medical-secondary text-white hover:bg-medical-secondary-dark">
                                <Award className="h-4 w-4 mr-2" />
                                {content.badge}
                            </Badge>
                            <Typography
                                variant="h1"
                                color="white"
                                className={`leading-tight ${!showDoctorCard ? 'text-center' : ''}`}
                            >
                                {content.title}
                            </Typography>
                            <Typography
                                variant="h2"
                                className={`text-medical-primary-light font-medium ${!showDoctorCard ? 'text-center' : ''}`}
                            >
                                {content.subtitle}
                            </Typography>
                        </div>
                    </FadeIn>

                    <SlideUp delay={0.4}>
                        <Typography
                            variant="lead"
                            color="white"
                            className={`leading-relaxed ${!showDoctorCard ? 'text-center max-w-3xl mx-auto' : ''}`}
                        >
                            {content.description}
                        </Typography>
                    </SlideUp>

                    {/* Trust Indicators */}
                    <SlideUp delay={0.5}>
                        <div className={`flex flex-wrap gap-4 ${!showDoctorCard ? 'justify-center' : ''}`}>
                            <div className="flex items-center gap-2 text-white/90 text-sm">
                                <CheckCircle className="h-4 w-4 text-medical-secondary" />
                                <span>{doctor.experience.patientsHelped}+ Pacienți Tratați</span>
                            </div>
                            <div className="flex items-center gap-2 text-white/90 text-sm">
                                <Star className="h-4 w-4 text-medical-warning" />
                                <span>{doctor.experience.successRate}% Rata de Succes</span>
                            </div>
                            <div className="flex items-center gap-2 text-white/90 text-sm">
                                <Award className="h-4 w-4 text-medical-secondary" />
                                <span>{doctor.experience.years}+ Ani Experiență</span>
                            </div>
                        </div>
                    </SlideUp>

                    <SlideUp delay={0.6}>
                        <div className={`flex flex-col sm:flex-row gap-4 ${!showDoctorCard ? 'justify-center' : ''}`}>
                            {renderCTAButtons()}
                        </div>
                    </SlideUp>

                    {showLocationInfo && primaryLocation && (
                        <SlideUp delay={0.8}>
                            <div className={`flex flex-wrap gap-6 text-sm text-white/80 ${!showDoctorCard ? 'justify-center' : ''}`}>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4" />
                                    <span>{primaryLocation.address.street}, {primaryLocation.address.city}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    <span>L-V: 08:00-18:00</span>
                                </div>
                            </div>
                        </SlideUp>
                    )}
                </div>

                {/* Doctor Card */}
                {showDoctorCard && (
                    <div className="relative">
                        <Scale delay={0.6}>
                            <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-0 overflow-hidden">
                                <CardContent className="p-8">
                                    <div className="text-center space-y-6">
                                        <Floating distance={5} duration={4}>
                                            <div className="relative w-48 h-48 mx-auto">
                                                <div className="w-full h-full rounded-full overflow-hidden bg-medical-neutral-light border-4 border-medical-primary/20 shadow-lg">
                                                    <Image
                                                        src={doctor.avatar}
                                                        alt={`${doctor.name} - ${doctor.title} Brașov`}
                                                        fill
                                                        className="object-cover"
                                                        sizes="192px"
                                                        priority
                                                    />
                                                    {/* Fallback */}
                                                    <div className="absolute inset-0 flex items-center justify-center bg-medical-primary-light text-medical-primary">
                                                        <div className="text-center">
                                                            <div className="text-6xl mb-2">👨‍⚕️</div>
                                                            <Typography variant="small" className="font-medium">
                                                                {doctor.name}
                                                            </Typography>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </Floating>

                                        <div className="space-y-3">
                                            <Typography variant="h3" color="medical-primary">
                                                {doctor.name}
                                            </Typography>
                                            <Typography variant="body" color="medical-neutral">
                                                {doctor.title}
                                            </Typography>
                                            <div className="flex justify-center gap-2">
                                                <Badge variant="secondary" className="bg-medical-secondary-light text-medical-secondary">
                                                    Microchirurgie
                                                </Badge>
                                                <Badge variant="secondary" className="bg-medical-trust-light text-medical-trust">
                                                    Reconstructivă
                                                </Badge>
                                            </div>
                                        </div>

                                        {showQuickStats && (
                                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-medical-neutral-light">
                                                <div className="text-center">
                                                    <Typography variant="h4" color="medical-primary">{doctor.experience.patientsHelped}+</Typography>
                                                    <Typography variant="small" color="medical-neutral">Pacienți</Typography>
                                                </div>
                                                <div className="text-center">
                                                    <Typography variant="h4" color="medical-primary">{doctor.experience.years}+</Typography>
                                                    <Typography variant="small" color="medical-neutral">Ani Exp.</Typography>
                                                </div>
                                            </div>
                                        )}

                                        {/* Mission Quote */}
                                        <div className="pt-4 border-t border-medical-neutral-light">
                                            <Typography variant="small" color="medical-neutral" className="italic text-center">
                                                &#34;{doctor.bio.mission}&#34;
                                            </Typography>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </Scale>
                    </div>
                )}
            </div>

            {/* Additional Trust Signals for minimal variant */}
            {variant === 'minimal' && (
                <div className="relative mt-16">
                    <SlideIn direction="bottom" delay={1.0}>
                        <div className="flex flex-wrap justify-center items-center gap-8 text-white/60 text-sm">
                            <div className="flex items-center gap-2">
                                <Award className="h-5 w-5" />
                                <span>Membru Societatea Română de Chirurgie Plastică</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="h-5 w-5" />
                                <span>Certificat Microchirurgie Reconstructivă</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Star className="h-5 w-5" />
                                <span>Rating 5.0 din {doctor.experience.patientsHelped}+ reviews</span>
                            </div>
                        </div>
                    </SlideIn>
                </div>
            )}
        </Section>
    )
}

// Componente specializate pentru diferite use case-uri

// Homepage Hero - versiunea completă
export function HomepageHero() {
    return (
        <HeroSection
            variant="default"
            showDoctorCard={true}
            showQuickStats={true}
            showLocationInfo={true}
            ctaVariant="dual"
            backgroundPattern={false}
        />
    )
}

// Service Page Hero - focusat pe un serviciu
interface ServiceHeroProps {
    serviceName: string
    serviceDescription: string
}

export function ServiceHero({ serviceName, serviceDescription }: ServiceHeroProps) {
    return (
        <HeroSection
            variant="service-focused"
            showDoctorCard={false}
            showQuickStats={false}
            showLocationInfo={true}
            customTitle={`${serviceName} în Brașov`}
            customSubtitle="Cu Dr. Claudiu Corâiu"
            customDescription={serviceDescription}
            focusService={serviceName}
            ctaVariant="triple"
            backgroundPattern={true}
        />
    )
}

// About Page Hero - minimal și elegant
export function AboutHero() {
    return (
        <HeroSection
            variant="minimal"
            showDoctorCard={true}
            showQuickStats={true}
            showLocationInfo={false}
            customDescription={doctor.bio.full}
            ctaVariant="single-appointment"
        />
    )
}

// Contact Page Hero - focus pe programare
export function ContactHero() {
    return (
        <HeroSection
            variant="minimal"
            showDoctorCard={false}
            showQuickStats={false}
            showLocationInfo={true}
            customTitle="Programează o Consultație"
            customSubtitle="Dr. Claudiu Corâiu - Chirurg Plastician Brașov"
            customDescription="Contactează-ne pentru o consultație specializată în chirurgie plastică și reconstructivă. Două locații în Brașov pentru confortul tău."
            ctaVariant="dual"
        />
    )
}

// Export default
export default HeroSection