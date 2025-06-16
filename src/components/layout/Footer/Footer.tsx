// src/components/layout/Footer/Footer.tsx
import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Star, Shield, Award } from 'lucide-react'
import { Typography } from '@/components/core/Typography'
import { Container } from '@/components/core/Container'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const services = [
    { name: 'Reconstructia Mâinii', href: '/reconstructia-mainii' },
    { name: 'Reconstructia Antebrațului', href: '/reconstructia-antebratului' },
    { name: 'Tratament Arsuri', href: '/tratament-arsuri' },
    { name: 'Microchirurgie', href: '/microchirurgie' },
    { name: 'Chirurgie Tumori Cutanate', href: '/chirurgie-tumori-cutanate' },
    { name: 'Urgențe Chirurgicale', href: '/urgente-chirurgicale' },
]

const quickLinks = [
    { name: 'Despre Dr. Corâiu', href: '/despre' },
    { name: 'Toate Serviciile', href: '/servicii' },
    { name: 'Mărturii Pacienți', href: '/marturii' },
    { name: 'Programări', href: '/contact' },
    { name: 'Prețuri', href: '/preturi' },
    { name: 'Blog Medical', href: '/blog' },
]

export function Footer() {
    return (
        <footer className="bg-medical-neutral-dark text-white">
            {/* Main Footer */}
            <Container size="xl" padding="md" className="py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* About Section */}
                    <div className="space-y-6">
                        <div>
                            <Typography variant="h4" className="text-white mb-4">
                                Dr. Claudiu Corâiu
                            </Typography>
                            <Typography variant="body" className="text-gray-300 leading-relaxed">
                                Chirurg plastician specialist în microchirurgie reconstructivă și
                                chirurgia mâinii în Brașov. Experiență de peste 10 ani în tratarea
                                traumatismelor complexe.
                            </Typography>
                        </div>

                        {/* Credentials */}
                        <div className="flex flex-wrap gap-2">
                            <Badge className="bg-medical-trust text-white">
                                <Award className="h-3 w-3 mr-1" />
                                Specialist
                            </Badge>
                            <Badge className="bg-medical-secondary text-white">
                                <Shield className="h-3 w-3 mr-1" />
                                10+ Ani
                            </Badge>
                            <Badge className="bg-medical-warning text-medical-neutral-dark">
                                <Star className="h-3 w-3 mr-1" />
                                500+ Cazuri
                            </Badge>
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <Typography variant="h5" className="text-white mb-4">
                            Servicii Specializate
                        </Typography>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li key={service.name}>
                                    <Link
                                        href={service.href}
                                        className="text-gray-300 hover:text-medical-secondary transition-colors text-sm leading-relaxed"
                                    >
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <Typography variant="h5" className="text-white mb-4">
                            Navigare Rapidă
                        </Typography>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 hover:text-medical-secondary transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <Typography variant="h5" className="text-white mb-4">
                            Contact și Programări
                        </Typography>

                        <div className="space-y-4">
                            {/* Phone */}
                            <div className="flex items-start gap-3">
                                <Phone className="h-5 w-5 text-medical-secondary mt-0.5 flex-shrink-0" />
                                <div>
                                    <Typography variant="body" className="text-white font-medium">
                                        Programări și Urgențe
                                    </Typography>
                                    <Link
                                        href="tel:+40723099768"
                                        className="text-medical-secondary hover:text-medical-secondary-light text-sm transition-colors"
                                    >
                                        0723.099.768
                                    </Link>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start gap-3">
                                <Mail className="h-5 w-5 text-medical-secondary mt-0.5 flex-shrink-0" />
                                <div>
                                    <Typography variant="body" className="text-white font-medium">
                                        Email
                                    </Typography>
                                    <Link
                                        href="mailto:contact@doctorcoraiu.ro"
                                        className="text-medical-secondary hover:text-medical-secondary-light text-sm transition-colors"
                                    >
                                        contact@doctorcoraiu.ro
                                    </Link>
                                </div>
                            </div>

                            {/* Locations */}
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <MapPin className="h-5 w-5 text-medical-secondary mt-0.5 flex-shrink-0" />
                                    <div>
                                        <Typography variant="body" className="text-white font-medium">
                                            Cabinet Privat
                                        </Typography>
                                        <Typography variant="small" className="text-gray-300">
                                            RMN Diagnostica<br />
                                            str. Hermann Oberth nr 8, Brașov
                                        </Typography>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <MapPin className="h-5 w-5 text-medical-emergency mt-0.5 flex-shrink-0" />
                                    <div>
                                        <Typography variant="body" className="text-white font-medium">
                                            Spital Județean Brașov
                                        </Typography>
                                        <Typography variant="small" className="text-gray-300">
                                            Chirurgie Plastică, Etajul 2<br />
                                            Urgențe: 24/7
                                        </Typography>
                                    </div>
                                </div>
                            </div>

                            {/* Schedule */}
                            <div className="flex items-start gap-3">
                                <Clock className="h-5 w-5 text-medical-warning mt-0.5 flex-shrink-0" />
                                <div>
                                    <Typography variant="body" className="text-white font-medium">
                                        Program Cabinet
                                    </Typography>
                                    <Typography variant="small" className="text-gray-300">
                                        Luni - Vineri: 08:00 - 18:00<br />
                                        Sâmbătă: Pe programare
                                    </Typography>
                                </div>
                            </div>
                        </div>

                        {/* Emergency CTA */}
                        <Button
                            asChild
                            className="w-full bg-medical-emergency hover:bg-medical-emergency/90 text-white"
                        >
                            <Link href="tel:+40723099768">
                                <Phone className="h-4 w-4 mr-2" />
                                Urgență Medicală
                            </Link>
                        </Button>
                    </div>
                </div>
            </Container>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700">
                <Container size="xl" padding="md" className="py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-400">
                            <Typography variant="small" className="text-gray-400">
                                © 2025 Dr. Claudiu Corâiu - Chirurg Plastician Brașov
                            </Typography>
                            <div className="flex gap-4">
                                <Link href="/privacy" className="hover:text-white transition-colors">
                                    Politica de Confidențialitate
                                </Link>
                                <Link href="/terms" className="hover:text-white transition-colors">
                                    Termeni și Condiții
                                </Link>
                            </div>
                        </div>
                        <Typography variant="small" className="text-gray-500">
                            Website optimizat SEO pentru chirurgie plastică în Brașov
                        </Typography>
                    </div>
                </Container>
            </div>
        </footer>
    )
}