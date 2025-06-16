// src/components/sections/ContactLocations/ContactLocations.tsx
import Link from 'next/link'
import { MapPin, Phone, Clock, Calendar, Shield, Mail, Navigation, Users, Wifi, Car } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Typography } from '@/components/core/Typography'
import { Section } from '@/components/core/Section'
import { FadeIn, SlideUp, Stagger, StaggerItem, HoverScale } from '@/components/motion'
import { locations, isLocationOpen, getLocationsByType, type Location } from '@/data/locations'

const colorClasses = {
    primary: {
        bg: 'bg-medical-primary',
        bgLight: 'bg-medical-primary-light',
        text: 'text-medical-primary',
        hover: 'hover:bg-medical-primary-dark'
    },
    emergency: {
        bg: 'bg-medical-emergency',
        bgLight: 'bg-medical-emergency-light',
        text: 'text-medical-emergency',
        hover: 'hover:bg-medical-emergency/90'
    },
    secondary: {
        bg: 'bg-medical-secondary',
        bgLight: 'bg-medical-secondary-light',
        text: 'text-medical-secondary',
        hover: 'hover:bg-medical-secondary/90'
    }
}

// Feature icons mapping
const featureIcons: Record<string, React.ReactNode> = {
    'Parcare gratuită': <Car className="h-4 w-4" />,
    'Acces persoane cu dizabilități': <Users className="h-4 w-4" />,
    'WiFi gratuit': <Wifi className="h-4 w-4" />,
    'Urgențe 24/7': <Shield className="h-4 w-4" />,
    'Bloc operator modern': <Shield className="h-4 w-4" />,
    'ATI specialized': <Shield className="h-4 w-4" />,
    'Condiții de igienă superioare': <Shield className="h-4 w-4" />,
    'Echipamente moderne': <Shield className="h-4 w-4" />,
    'Program flexibil': <Clock className="h-4 w-4" />,
    'Echipă multidisciplinară': <Users className="h-4 w-4" />
}

interface ContactLocationsProps {
    variant?: 'default' | 'compact' | 'detailed' | 'emergency-focus'
    showTitle?: boolean
    showMap?: boolean
    showServices?: boolean
    showFeatures?: boolean
    maxLocations?: number
    customLocations?: Location[]
    filterByType?: 'cabinet-privat' | 'spital' | 'clinica'
    emergencyOnly?: boolean
    layout?: 'grid' | 'list' | 'cards'
}

export function ContactLocations({
                                     variant = 'default',
                                     showTitle = true,
                                     showMap = false,
                                     showServices = true,
                                     showFeatures = true,
                                     maxLocations,
                                     customLocations,
                                     filterByType,
                                     emergencyOnly = false,
                                     layout = 'grid'
                                 }: ContactLocationsProps) {

    // Determină locațiile de afișat
    let displayLocations = customLocations || locations

    if (emergencyOnly) {
        displayLocations = displayLocations.filter(loc => loc.emergency)
    }

    if (filterByType) {
        displayLocations = getLocationsByType(filterByType)
    }

    if (maxLocations) {
        displayLocations = displayLocations.slice(0, maxLocations)
    }

    const formatSchedule = (location: Location) => {
        if (location.emergency) {
            return "24/7 pentru urgențe medicale"
        }

        const schedule = location.schedule
        const weekdays = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri']
        const weekdaySchedule = schedule[weekdays[0]]

        if (weekdaySchedule && !weekdaySchedule.closed) {
            const saturday = schedule['Sâmbătă']
            if (saturday && !saturday.closed) {
                return `L-V: ${weekdaySchedule.open}-${weekdaySchedule.close}, S: ${saturday.open}-${saturday.close}`
            }
            return `Luni - Vineri: ${weekdaySchedule.open} - ${weekdaySchedule.close}`
        }

        return "Consultați programul"
    }

    const getOpenStatus = (location: Location) => {
        const isOpen = isLocationOpen(location.id)
        if (isOpen === undefined) return null

        return isOpen ? {
            text: 'Deschis acum',
            className: 'bg-medical-success text-white'
        } : {
            text: 'Închis acum',
            className: 'bg-red-500 text-white'
        }
    }

    const renderLocationCard = (location: Location) => {
        const colors = colorClasses[location.color]
        const openStatus = getOpenStatus(location)

        if (variant === 'compact') {
            return (
                <Card key={location.id} className="bg-white shadow-md border-0 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                            <div className={`w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center flex-shrink-0`}>
                                <span className="text-white text-lg">{location.icon}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <Typography variant="h6" color="medical-primary" className="mb-1 truncate">
                                    {location.name.split(' ').slice(-2).join(' ')}
                                </Typography>
                                <Typography variant="small" color="medical-neutral" className="mb-2">
                                    {location.address.street}, {location.address.city}
                                </Typography>
                                <div className="flex gap-2">
                                    <Button asChild size="sm" className={`${colors.bg} ${colors.hover} text-white`}>
                                        <Link href={`tel:${location.contact.phone}`}>
                                            <Phone className="h-3 w-3 mr-1" />
                                            Sună
                                        </Link>
                                    </Button>
                                    {showMap && (
                                        <Button asChild size="sm" variant="outline">
                                            <Link href={`https://maps.google.com/?q=${location.address.street}, ${location.address.city}`} target="_blank">
                                                <Navigation className="h-3 w-3 mr-1" />
                                                Rută
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )
        }

        if (variant === 'detailed') {
            return (
                <Card key={location.id} className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                    <CardHeader className={`${colors.bg} text-white p-6`}>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">{location.icon}</span>
                            </div>
                            <Typography variant="h3" color="white" className="mb-2">
                                {location.name}
                            </Typography>
                            <Typography variant="body" color="white" className="opacity-90">
                                {location.type === 'cabinet-privat' ? 'Consultații Private' :
                                    location.type === 'spital' ? 'Urgențe 24/7' : 'Clinică Specializată'}
                            </Typography>
                            {openStatus && (
                                <Badge className={`mt-2 ${openStatus.className}`}>
                                    {openStatus.text}
                                </Badge>
                            )}
                        </div>
                    </CardHeader>

                    <CardContent className="p-6">
                        <div className="space-y-5">
                            {/* Adresa */}
                            <div className="flex items-start gap-3">
                                <MapPin className={`h-5 w-5 ${colors.text} mt-1 flex-shrink-0`} />
                                <div className="flex-1">
                                    <Typography variant="body" color="medical-neutral" className="font-medium">
                                        Adresa Completă
                                    </Typography>
                                    <Typography variant="small" color="medical-neutral">
                                        {location.address.street}<br />
                                        {location.address.city}, {location.address.county} {location.address.postalCode}
                                    </Typography>
                                    {showMap && (
                                        <Button asChild size="sm" variant="outline" className="mt-2">
                                            <Link href={`https://maps.google.com/?q=${location.address.street}, ${location.address.city}`} target="_blank">
                                                <Navigation className="h-3 w-3 mr-1" />
                                                Deschide în Maps
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </div>

                            {/* Contact */}
                            <div className="flex items-start gap-3">
                                <Phone className={`h-5 w-5 ${colors.text} mt-1 flex-shrink-0`} />
                                <div className="flex-1">
                                    <Typography variant="body" color="medical-neutral" className="font-medium">
                                        {location.emergency ? 'Urgențe și Programări' : 'Programări'}
                                    </Typography>
                                    <div className="space-y-1">
                                        <Link
                                            href={`tel:${location.contact.phone}`}
                                            className={`${colors.text} hover:opacity-80 text-sm transition-colors block font-medium`}
                                        >
                                            {location.contact.phone.replace('+40', '0')}
                                        </Link>
                                        {location.contact.email && (
                                            <Link
                                                href={`mailto:${location.contact.email}`}
                                                className={`${colors.text} hover:opacity-80 text-sm transition-colors block`}
                                            >
                                                {location.contact.email}
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Program */}
                            <div className="flex items-start gap-3">
                                {location.emergency ? (
                                    <Shield className="h-5 w-5 text-medical-emergency mt-1 flex-shrink-0" />
                                ) : (
                                    <Clock className={`h-5 w-5 ${colors.text} mt-1 flex-shrink-0`} />
                                )}
                                <div className="flex-1">
                                    <Typography variant="body" color="medical-neutral" className="font-medium">
                                        {location.emergency ? 'Disponibilitate' : 'Program'}
                                    </Typography>
                                    <Typography variant="small" color="medical-neutral">
                                        {formatSchedule(location)}
                                    </Typography>
                                </div>
                            </div>

                            {/* Servicii */}
                            {showServices && location.services.length > 0 && (
                                <div className="pt-2 border-t border-medical-neutral-light">
                                    <Typography variant="body" color="medical-neutral" className="font-medium mb-3">
                                        Servicii Disponibile:
                                    </Typography>
                                    <div className="grid grid-cols-1 gap-2">
                                        {location.services.map((service, index) => (
                                            <div key={index} className="flex items-center gap-2 text-sm">
                                                <div className={`w-1.5 h-1.5 ${colors.bg} rounded-full flex-shrink-0`} />
                                                <span className="text-medical-neutral">{service}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Features */}
                            {showFeatures && location.features.length > 0 && (
                                <div className="pt-2 border-t border-medical-neutral-light">
                                    <Typography variant="body" color="medical-neutral" className="font-medium mb-3">
                                        Facilități:
                                    </Typography>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {location.features.map((feature, index) => (
                                            <div key={index} className="flex items-center gap-2 text-sm">
                                                <div className={`${colors.text} flex-shrink-0`}>
                                                    {featureIcons[feature] || <Shield className="h-4 w-4" />}
                                                </div>
                                                <span className="text-medical-neutral">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* CTA Buttons */}
                        <div className="mt-6 pt-6 border-t border-medical-neutral-light space-y-3">
                            <Button
                                asChild
                                className={`w-full ${colors.bg} ${colors.hover}`}
                            >
                                <Link href={location.emergency ? `tel:${location.contact.phone}` : '/contact'}>
                                    {location.emergency ? (
                                        <>
                                            <Phone className="h-4 w-4 mr-2" />
                                            Urgență Medicală
                                        </>
                                    ) : (
                                        <>
                                            <Calendar className="h-4 w-4 mr-2" />
                                            Programare
                                        </>
                                    )}
                                </Link>
                            </Button>

                            {location.contact.email && (
                                <Button asChild variant="outline" className="w-full">
                                    <Link href={`mailto:${location.contact.email}`}>
                                        <Mail className="h-4 w-4 mr-2" />
                                        Trimite Email
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )
        }

        // Default card style
        return (
            <Card key={location.id} className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className={`${colors.bg} text-white p-6 text-center`}>
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl">{location.icon}</span>
                    </div>
                    <Typography variant="h3" color="white" className="mb-2">
                        {location.name.split(' ').slice(-2).join(' ')}
                    </Typography>
                    <Typography variant="body" color="white" className="opacity-90">
                        {location.type === 'cabinet-privat' ? 'Consultații Private' :
                            location.type === 'spital' ? 'Urgențe 24/7' : 'Clinică Specializată'}
                    </Typography>
                    {openStatus && (
                        <Badge className={`mt-2 ${openStatus.className}`}>
                            {openStatus.text}
                        </Badge>
                    )}
                </div>
                <CardContent className="p-6">
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <MapPin className={`h-5 w-5 ${colors.text} mt-1 flex-shrink-0`} />
                            <div>
                                <Typography variant="body" color="medical-neutral" className="font-medium">
                                    Adresa
                                </Typography>
                                <Typography variant="small" color="medical-neutral">
                                    {location.address.street}<br />
                                    {location.address.city}, {location.address.county}
                                </Typography>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <Phone className={`h-5 w-5 ${colors.text} mt-1 flex-shrink-0`} />
                            <div>
                                <Typography variant="body" color="medical-neutral" className="font-medium">
                                    {location.emergency ? 'Urgențe' : 'Programări'}
                                </Typography>
                                <Link
                                    href={`tel:${location.contact.phone}`}
                                    className={`${colors.text} hover:opacity-80 text-sm transition-colors`}
                                >
                                    {location.contact.phone.replace('+40', '0')}
                                </Link>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            {location.emergency ? (
                                <Shield className="h-5 w-5 text-medical-emergency mt-1 flex-shrink-0" />
                            ) : (
                                <Clock className={`h-5 w-5 ${colors.text} mt-1 flex-shrink-0`} />
                            )}
                            <div>
                                <Typography variant="body" color="medical-neutral" className="font-medium">
                                    {location.emergency ? 'Disponibilitate' : 'Program'}
                                </Typography>
                                <Typography variant="small" color="medical-neutral">
                                    {formatSchedule(location)}
                                </Typography>
                            </div>
                        </div>

                        {showFeatures && location.features.length > 0 && (
                            <div className="pt-2">
                                <Typography variant="small" color="medical-neutral" className="font-medium mb-2">
                                    Facilități:
                                </Typography>
                                <div className="flex flex-wrap gap-1">
                                    {location.features.slice(0, 3).map((feature, index) => (
                                        <Badge key={index} variant="outline" className="text-xs">
                                            {feature}
                                        </Badge>
                                    ))}
                                    {location.features.length > 3 && (
                                        <Badge variant="outline" className="text-xs">
                                            +{location.features.length - 3} mai multe
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="mt-6 pt-6 border-t border-medical-neutral-light">
                        <Button
                            asChild
                            className={`w-full ${colors.bg} ${colors.hover}`}
                        >
                            <Link href={location.emergency ? `tel:${location.contact.phone}` : '/contact'}>
                                {location.emergency ? (
                                    <>
                                        <Phone className="h-4 w-4 mr-2" />
                                        Urgență Medicală
                                    </>
                                ) : (
                                    <>
                                        <Calendar className="h-4 w-4 mr-2" />
                                        Programare
                                    </>
                                )}
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        )
    }

    // Determină layout-ul grid-ului
    const getGridLayout = () => {
        if (layout === 'list') return 'grid-cols-1 gap-4'
        if (layout === 'cards' && displayLocations.length === 1) return 'grid-cols-1 max-w-2xl mx-auto'
        if (displayLocations.length === 1) return 'grid-cols-1 max-w-3xl mx-auto'
        if (displayLocations.length === 2) return 'grid-cols-1 md:grid-cols-2'
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
    }

    return (
        <Section spacing="xl" containerProps={{ size: 'xl' }}>
            {showTitle && (
                <div className="text-center mb-16">
                    <FadeIn>
                        <Badge className="bg-medical-primary text-white mb-4">
                            <MapPin className="h-4 w-4 mr-2" />
                            {emergencyOnly ? 'Urgențe Medicale' : 'Locații și Contact'}
                        </Badge>
                    </FadeIn>
                    <SlideUp delay={0.2}>
                        <Typography variant="h2" color="medical-primary" className="mb-6">
                            {emergencyOnly
                                ? 'Contacte de Urgență în Brașov'
                                : 'Programări și Consultații în Brașov'
                            }
                        </Typography>
                    </SlideUp>
                    <SlideUp delay={0.4}>
                        <Typography variant="lead" color="medical-neutral" className="max-w-3xl mx-auto">
                            {displayLocations.length > 1
                                ? `${displayLocations.length} locații pentru consultații și intervenții chirurgicale`
                                : 'Locația noastră pentru consultații și intervenții chirurgicale'
                            }
                        </Typography>
                    </SlideUp>
                </div>
            )}

            {displayLocations.length > 0 ? (
                <Stagger staggerDelay={0.2} delayChildren={0.6}>
                    <div className={`grid ${getGridLayout()} gap-8`}>
                        {displayLocations.map((location) => (
                            <StaggerItem key={location.id}>
                                <HoverScale>
                                    {renderLocationCard(location)}
                                </HoverScale>
                            </StaggerItem>
                        ))}
                    </div>
                </Stagger>
            ) : (
                <div className="text-center py-12">
                    <div className="w-24 h-24 mx-auto mb-6 bg-medical-neutral-light rounded-full flex items-center justify-center">
                        <MapPin className="h-12 w-12 text-medical-neutral" />
                    </div>
                    <Typography variant="h3" color="medical-neutral" className="mb-4">
                        Nu există locații disponibile
                    </Typography>
                    <Typography variant="body" color="medical-neutral">
                        Locațiile vor fi afișate aici în curând.
                    </Typography>
                </div>
            )}
        </Section>
    )
}

// Componente specializate pentru diferite use case-uri

// Homepage - ambele locații
export function HomepageLocations() {
    return (
        <ContactLocations
            variant="default"
            showFeatures={true}
            showServices={false}
        />
    )
}

// Emergency contact - doar urgențe
export function EmergencyContacts() {
    return (
        <ContactLocations
            variant="detailed"
            emergencyOnly={true}
            showTitle={true}
            showFeatures={true}
            showServices={true}
        />
    )
}

// Contact page - detailed view
export function ContactPageLocations() {
    return (
        <ContactLocations
            variant="detailed"
            showMap={true}
            showServices={true}
            showFeatures={true}
            layout="cards"
        />
    )
}

// Sidebar/Footer - compact version
export function CompactLocations() {
    return (
        <ContactLocations
            variant="compact"
            showTitle={false}
            showFeatures={false}
            showServices={false}
            layout="list"
        />
    )
}

// Private cabinet only
export function CabinetLocation() {
    return (
        <ContactLocations
            variant="detailed"
            filterByType="cabinet-privat"
            showMap={true}
            showServices={true}
            showFeatures={true}
        />
    )
}

// Export default
export default ContactLocations