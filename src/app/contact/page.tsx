// app/contact/page.tsx - Pagina Contact Dr. Coraiu Claudiu
import type { Metadata } from 'next'
import Link from 'next/link'
import {
    Phone, MapPin, Mail, Clock, Calendar, Send, User,
    MessageSquare, Shield, Award, Navigation,
    CheckCircle, AlertCircle, Car
} from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Typography } from '@/components/core/Typography'
import { Section } from '@/components/core/Section'
import { Layout } from '@/components/layout'

export const metadata: Metadata = {
    title: 'Contact Dr. Claudiu Corâiu - Programări Chirurgie Plastică Brașov | Cabinet și Spital',
    description: 'Contactează Dr. Claudiu Corâiu pentru programări în chirurgie plastică și reconstructivă în Brașov. Cabinet privat RMN Diagnostica și Spitalul Județean. Telefon: 0723.099.768',
    keywords: [
        'contact Dr Claudiu Corâiu',
        'programare chirurgie plastică Brașov',
        'cabinet medical Brașov',
        'RMN Diagnostica contact',
        'spital județean chirurgie plastică',
        'telefon doctor Brașov'
    ],
}

export default function ContactPage() {
    const contactInfo = {
        phone: {
            primary: "0723.099.768",
            display: "+40 723 099 768",
            href: "tel:+40723099768"
        },
        email: {
            primary: "contact@doctorcoraiu.ro",
            href: "mailto:contact@doctorcoraiu.ro"
        },
        locations: [
            {
                id: "cabinet",
                name: "Cabinet Privat",
                type: "Consultații și Intervenții Ambulatorii",
                icon: "🏥",
                address: {
                    street: "str. Hermann Oberth nr 8",
                    city: "Brașov",
                    county: "Brașov",
                    country: "România"
                },
                schedule: {
                    weekdays: "Luni - Vineri: 08:00 - 18:00",
                    weekend: "Sâmbătă: Pe programare",
                    note: "Duminică: Închis"
                },
                features: [
                    "Consultații specializate",
                    "Intervenții ambulatorii",
                    "Parcare gratuită",
                    "Acces persoane cu dizabilități",
                    "Condiții moderne de igienă"
                ],
                color: "medical-primary",
                mapUrl: "https://maps.google.com/?q=Hermann Oberth 8, Brașov"
            },
            {
                id: "spital",
                name: "Spitalul Clinic Județean de Urgență Brașov",
                type: "Urgențe și Internări",
                icon: "🚑",
                address: {
                    street: "Calea București",
                    details: "Chirurgie Plastică, Etajul 2",
                    city: "Brașov",
                    county: "Brașov",
                    country: "România"
                },
                schedule: {
                    emergency: "24/7 pentru urgențe medicale",
                    consultations: "Program variabil",
                    note: "Internări și intervenții complexe"
                },
                features: [
                    "Urgențe 24/7",
                    "Bloc operator modern",
                    "ATI specializat",
                    "Echipă multidisciplinară",
                    "Cazare pentru însoțitori"
                ],
                color: "medical-emergency",
                mapUrl: "https://maps.google.com/?q=Spitalul Județean Brașov"
            }
        ]
    };

    const urgencyTypes = [
        {
            type: "Urgențe Severe",
            description: "Amputații, traumatisme grave ale mâinii, arsuri extinse",
            action: "Prezentați-vă direct la Spitalul Județean - Urgențe",
            icon: Shield,
            color: "medical-emergency"
        },
        {
            type: "Consultații Planificate",
            description: "Evaluări, planificare intervenții, controale post-operatorii",
            action: "Programare la Cabinet Privat - RMN Diagnostica",
            icon: Calendar,
            color: "medical-primary"
        },
        {
            type: "Consiliere Medicală",
            description: "Întrebări despre tratamente, second opinion, informații",
            action: "Apel telefonic sau email pentru programare",
            icon: MessageSquare,
            color: "medical-secondary"
        }
    ];

    return (
        <Layout>
            {/* Hero Section */}
            <Section
                background="medical-gradient"
                spacing="xl"
                className="relative overflow-hidden"
                containerProps={{ size: 'xl' }}
            >
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative text-center">
                    <Badge className="bg-medical-secondary text-white mb-4">
                        <Phone className="h-4 w-4 mr-2" />
                        Contact și Programări
                    </Badge>
                    <Typography variant="h1" color="white" className="mb-4" weight="bold">
                        Contactează Dr. Claudiu Corâiu
                    </Typography>
                    <Typography variant="lead" color="white" className="mb-8 max-w-3xl mx-auto opacity-90">
                        Programează o consultație pentru chirurgie plastică și reconstructivă în Brașov.
                        Două locații pentru confortul și nevoile tale.
                    </Typography>

                    {/* Quick Contact Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                        <Button
                            asChild
                            size="lg"
                            className="bg-medical-emergency hover:bg-medical-emergency/90 text-white text-lg px-8 py-4 shadow-xl"
                        >
                            <Link href={contactInfo.phone.href}>
                                <Phone className="h-6 w-6 mr-2" />
                                Urgență: {contactInfo.phone.primary}
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-white text-white hover:bg-white hover:text-medical-primary backdrop-blur-sm bg-white/10"
                        >
                            <Link href={contactInfo.email.href}>
                                <Mail className="h-6 w-6 mr-2" />
                                Email: {contactInfo.email.primary}
                            </Link>
                        </Button>
                    </div>

                    {/* Quick Info */}
                    <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
                        <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>L-V: 08:00-18:00</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            <span>Urgențe: 24/7</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>2 Locații în Brașov</span>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Tipuri de Contact */}
            <Section background="medical-neutral" spacing="lg" containerProps={{ size: 'xl' }}>
                <div className="text-center mb-12">
                    <Typography variant="h3" color="medical-trust" className="mb-4" weight="bold">
                        Alege Tipul de Contact Potrivit
                    </Typography>
                    <Typography variant="body" color="medical-neutral" className="max-w-2xl mx-auto">
                        În funcție de urgența și tipul problemei, contactează-ne prin cea mai potrivită metodă
                    </Typography>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {urgencyTypes.map((urgency, index) => (
                        <Card key={index} className={`border-2 border-${urgency.color}/20 hover:border-${urgency.color} transition-all duration-300 group`}>
                            <CardHeader className="text-center pb-4">
                                <div className={`w-16 h-16 bg-${urgency.color}-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                    <urgency.icon className={`h-8 w-8 text-${urgency.color}`} />
                                </div>
                                <Typography variant="h5" className={`text-${urgency.color} mb-2`} weight="semibold">
                                    {urgency.type}
                                </Typography>
                            </CardHeader>
                            <CardContent className="text-center space-y-4">
                                <Typography variant="body" color="medical-neutral" className="leading-relaxed">
                                    {urgency.description}
                                </Typography>
                                <Card className={`bg-${urgency.color}-light p-3`}>
                                    <Typography variant="small" className={`text-${urgency.color} font-medium`}>
                                        📋 {urgency.action}
                                    </Typography>
                                </Card>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Locații Detaliate */}
            <Section spacing="xl" containerProps={{ size: 'xl' }}>
                <div className="text-center mb-12">
                    <Typography variant="h2" color="medical-trust" className="mb-4" weight="bold">
                        Locații și Programări
                    </Typography>
                    <Typography variant="lead" color="medical-neutral" className="max-w-3xl mx-auto">
                        Două locații în Brașov pentru a-ți oferi servicii medicale complete și accesibile
                    </Typography>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {contactInfo.locations.map((location) => (
                        <Card key={location.id} className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                            {/* Header */}
                            <div className={`bg-${location.color} text-white p-6 text-center`}>
                                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-4xl">{location.icon}</span>
                                </div>
                                <Typography variant="h3" color="white" className="mb-2">
                                    {location.name}
                                </Typography>
                                <Typography variant="body" color="white" className="opacity-90">
                                    {location.type}
                                </Typography>
                            </div>

                            {/* Content */}
                            <CardContent className="p-6 space-y-6">
                                {/* Adresa */}
                                <div className="flex items-start gap-3">
                                    <MapPin className={`h-5 w-5 text-${location.color} mt-1 flex-shrink-0`} />
                                    <div className="flex-1">
                                        <Typography variant="body" color="medical-neutral" weight="medium" className="mb-1">
                                            Adresa Completă
                                        </Typography>
                                        <Typography variant="small" color="medical-neutral" className="leading-relaxed">
                                            {location.address.street}<br />
                                            {location.address.details && <>{location.address.details}<br /></>}
                                            {location.address.city}, {location.address.county}<br />
                                            {location.address.country}
                                        </Typography>
                                        <Button asChild size="sm" variant="outline" className="mt-3">
                                            <Link href={location.mapUrl} target="_blank">
                                                <Navigation className="h-3 w-3 mr-1" />
                                                Deschide în Maps
                                            </Link>
                                        </Button>
                                    </div>
                                </div>

                                {/* Contact */}
                                <div className="flex items-start gap-3">
                                    <Phone className={`h-5 w-5 text-${location.color} mt-1 flex-shrink-0`} />
                                    <div className="flex-1">
                                        <Typography variant="body" color="medical-neutral" weight="medium" className="mb-1">
                                            Contact Direct
                                        </Typography>
                                        <div className="space-y-1">
                                            <Link
                                                href={contactInfo.phone.href}
                                                className={`text-${location.color} hover:opacity-80 text-sm transition-colors block font-medium`}
                                            >
                                                📞 {contactInfo.phone.primary}
                                            </Link>
                                            <Link
                                                href={contactInfo.email.href}
                                                className={`text-${location.color} hover:opacity-80 text-sm transition-colors block`}
                                            >
                                                ✉️ {contactInfo.email.primary}
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                {/* Program */}
                                <div className="flex items-start gap-3">
                                    <Clock className={`h-5 w-5 text-${location.color} mt-1 flex-shrink-0`} />
                                    <div className="flex-1">
                                        <Typography variant="body" color="medical-neutral" weight="medium" className="mb-1">
                                            Program și Disponibilitate
                                        </Typography>
                                        <div className="space-y-1">
                                            {location.schedule.weekdays && (
                                                <Typography variant="small" color="medical-neutral">
                                                    📅 {location.schedule.weekdays}
                                                </Typography>
                                            )}
                                            {location.schedule.weekend && (
                                                <Typography variant="small" color="medical-neutral">
                                                    📅 {location.schedule.weekend}
                                                </Typography>
                                            )}
                                            {location.schedule.emergency && (
                                                <Typography variant="small" className={`text-${location.color} font-medium`}>
                                                    🚨 {location.schedule.emergency}
                                                </Typography>
                                            )}
                                            {location.schedule.note && (
                                                <Typography variant="small" color="medical-neutral" className="italic">
                                                    ℹ️ {location.schedule.note}
                                                </Typography>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Facilități */}
                                <div className="pt-4 border-t border-medical-neutral-light">
                                    <Typography variant="body" color="medical-neutral" weight="medium" className="mb-3">
                                        🏥 Facilități și Servicii:
                                    </Typography>
                                    <div className="grid grid-cols-1 gap-2">
                                        {location.features.map((feature, index) => (
                                            <div key={index} className="flex items-center gap-2 text-sm">
                                                <CheckCircle className="h-4 w-4 text-medical-success flex-shrink-0" />
                                                <span className="text-medical-neutral">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* CTA */}
                                <div className="pt-4 border-t border-medical-neutral-light">
                                    <Button
                                        asChild
                                        className={`w-full bg-${location.color} hover:bg-${location.color}/90 text-white`}
                                    >
                                        <Link href={contactInfo.phone.href}>
                                            {location.id === 'spital' ? (
                                                <>
                                                    <Phone className="h-4 w-4 mr-2" />
                                                    Urgență Medicală
                                                </>
                                            ) : (
                                                <>
                                                    <Calendar className="h-4 w-4 mr-2" />
                                                    Programare Cabinet
                                                </>
                                            )}
                                        </Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Formular de Contact */}
            <Section background="medical-neutral" spacing="xl" containerProps={{ size: 'lg' }}>
                <div className="text-center mb-12">
                    <Typography variant="h2" color="medical-trust" className="mb-4" weight="bold">
                        Trimite un Mesaj
                    </Typography>
                    <Typography variant="lead" color="medical-neutral" className="max-w-2xl mx-auto">
                        Completează formularul de mai jos și îți vom răspunde în cel mai scurt timp posibil
                    </Typography>
                </div>

                <Card className="bg-white shadow-xl border-0 max-w-2xl mx-auto">
                    <CardHeader className="bg-medical-primary-light text-center">
                        <Typography variant="h4" color="medical-primary" weight="semibold">
                            📝 Formular de Contact
                        </Typography>
                        <Typography variant="small" color="medical-neutral">
                            Toate câmpurile marcate cu * sunt obligatorii
                        </Typography>
                    </CardHeader>

                    <CardContent className="p-8">
                        <form className="space-y-6" action="#" method="POST">
                            {/* Nume */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="nume" className="text-medical-neutral font-medium">
                                        Nume *
                                    </Label>
                                    <Input
                                        id="nume"
                                        name="nume"
                                        type="text"
                                        required
                                        className="mt-1 border-medical-neutral/30 focus:border-medical-primary"
                                        placeholder="Numele tău"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="prenume" className="text-medical-neutral font-medium">
                                        Prenume *
                                    </Label>
                                    <Input
                                        id="prenume"
                                        name="prenume"
                                        type="text"
                                        required
                                        className="mt-1 border-medical-neutral/30 focus:border-medical-primary"
                                        placeholder="Prenumele tău"
                                    />
                                </div>
                            </div>

                            {/* Contact */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="telefon" className="text-medical-neutral font-medium">
                                        Telefon *
                                    </Label>
                                    <Input
                                        id="telefon"
                                        name="telefon"
                                        type="tel"
                                        required
                                        className="mt-1 border-medical-neutral/30 focus:border-medical-primary"
                                        placeholder="0723 123 456"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="email" className="text-medical-neutral font-medium">
                                        Email *
                                    </Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        className="mt-1 border-medical-neutral/30 focus:border-medical-primary"
                                        placeholder="exemplu@email.com"
                                    />
                                </div>
                            </div>

                            {/* Subiect */}
                            <div>
                                <Label htmlFor="subiect" className="text-medical-neutral font-medium">
                                    Subiectul mesajului *
                                </Label>
                                <select
                                    id="subiect"
                                    name="subiect"
                                    required
                                    className="mt-1 w-full rounded-md border border-medical-neutral/30 bg-white px-3 py-2 text-medical-neutral focus:border-medical-primary focus:outline-none focus:ring-1 focus:ring-medical-primary"
                                >
                                    <option value="">Selectează subiectul...</option>
                                    <option value="programare">Programare Consultație</option>
                                    <option value="reconstructia-mainii">Reconstructia Mâinii</option>
                                    <option value="tratament-arsuri">Tratament Arsuri</option>
                                    <option value="chirurgie-tumori">Chirurgie Tumori Cutanate</option>
                                    <option value="urgenta">Urgență Medicală</option>
                                    <option value="second-opinion">Second Opinion</option>
                                    <option value="informatii">Informații Generale</option>
                                    <option value="altele">Altele</option>
                                </select>
                            </div>

                            {/* Mesaj */}
                            <div>
                                <Label htmlFor="mesaj" className="text-medical-neutral font-medium">
                                    Mesajul tău *
                                </Label>
                                <Textarea
                                    id="mesaj"
                                    name="mesaj"
                                    rows={5}
                                    required
                                    className="mt-1 border-medical-neutral/30 focus:border-medical-primary resize-none"
                                    placeholder="Descrie problema ta medicală, întrebările pe care le ai sau detaliile pentru programare..."
                                />
                                <Typography variant="small" color="medical-neutral" className="mt-1">
                                    Minimum 10 caractere. Pentru urgențe, te rugăm să suni direct.
                                </Typography>
                            </div>

                            {/* Acorduri */}
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <input
                                        id="gdpr"
                                        name="gdpr"
                                        type="checkbox"
                                        required
                                        className="mt-1 h-4 w-4 rounded border-medical-neutral/30 text-medical-primary focus:ring-medical-primary"
                                    />
                                    <Label htmlFor="gdpr" className="text-sm text-medical-neutral leading-relaxed">
                                        Sunt de acord cu prelucrarea datelor personale în conformitate cu{' '}
                                        <Link href="/privacy" className="text-medical-primary hover:underline">
                                            Politica de Confidențialitate
                                        </Link>{' '}
                                        și{' '}
                                        <Link href="/gdpr" className="text-medical-primary hover:underline">
                                            Regulamentul GDPR
                                        </Link>
                                        . *
                                    </Label>
                                </div>

                                <div className="flex items-start gap-3">
                                    <input
                                        id="newsletter"
                                        name="newsletter"
                                        type="checkbox"
                                        className="mt-1 h-4 w-4 rounded border-medical-neutral/30 text-medical-primary focus:ring-medical-primary"
                                    />
                                    <Label htmlFor="newsletter" className="text-sm text-medical-neutral leading-relaxed">
                                        Doresc să primesc informații despre servicii medicale și sfaturi de sănătate (opțional)
                                    </Label>
                                </div>
                            </div>

                            {/* Informații Importante */}
                            <Card className="bg-medical-warning-light border-medical-warning/20 p-4">
                                <div className="flex items-start gap-3">
                                    <AlertCircle className="h-5 w-5 text-medical-warning flex-shrink-0 mt-0.5" />
                                    <div>
                                        <Typography variant="small" color="medical-warning" weight="medium" className="mb-1">
                                            ⚠️ Informații importante:
                                        </Typography>
                                        <Typography variant="small" color="medical-neutral" className="leading-relaxed">
                                            • Pentru <strong>urgențe medicale</strong>, contactează direct: <strong>{contactInfo.phone.primary}</strong><br />
                                            • Răspunsul la email se acordă în <strong>24-48 ore</strong> în zilele lucrătoare<br />
                                            • Formularul NU înlocuiește consultația medicală directă
                                        </Typography>
                                    </div>
                                </div>
                            </Card>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                size="lg"
                                className="w-full bg-medical-primary hover:bg-medical-primary-dark text-white"
                            >
                                <Send className="h-5 w-5 mr-2" />
                                Trimite Mesajul
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </Section>

            {/* Informații Utile */}
            <Section spacing="lg" containerProps={{ size: 'xl' }}>
                <div className="text-center mb-12">
                    <Typography variant="h3" color="medical-trust" className="mb-4" weight="bold">
                        Informații Utile pentru Vizita Ta
                    </Typography>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        {
                            icon: User,
                            title: "Ce să Aduci",
                            items: [
                                "Act de identitate valabil",
                                "Analize medicale anterioare",
                                "Imagistică (RMN, CT, Ecografie)",
                                "Lista medicamentelor curente",
                                "Trimitere medicală (dacă ai)"
                            ]
                        },
                        {
                            icon: Clock,
                            title: "Programarea",
                            items: [
                                "Sună cu 1-2 zile înainte",
                                "Confirmă cu 1 zi înainte",
                                "Ajunge cu 15 min mai devreme",
                                "Anulează cu 24h înainte",
                                "Pentru urgențe: direct la spital"
                            ]
                        },
                        {
                            icon: Car,
                            title: "Transport & Parcare",
                            items: [
                                "Parcare gratuită la cabinet",
                                "Transport public: autobuz 4, 6",
                                "Taxi: disponibil în zonă",
                                "Acces persoane cu dizabilități",
                                "Intrare separată pentru urgențe"
                            ]
                        },
                        {
                            icon: Shield,
                            title: "Măsuri de Siguranță",
                            items: [
                                "Dezinfectare obligatorie",
                                "Echipament de protecție disponibil",
                                "Distanțare socială respectată",
                                "Sterilizare instrumentar medical",
                                "Personal medical vaccinat"
                            ]
                        }
                    ].map((info, index) => (
                        <Card key={index} className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
                            <CardHeader className="text-center pb-4">
                                <div className="w-12 h-12 bg-medical-secondary-light rounded-full flex items-center justify-center mx-auto mb-3">
                                    <info.icon className="h-6 w-6 text-medical-secondary" />
                                </div>
                                <Typography variant="h5" color="medical-trust" weight="semibold">
                                    {info.title}
                                </Typography>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                    {info.items.map((item, itemIndex) => (
                                        <li key={itemIndex} className="flex items-start gap-2 text-sm">
                                            <CheckCircle className="h-4 w-4 text-medical-success flex-shrink-0 mt-0.5" />
                                            <span className="text-medical-neutral">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Final CTA */}
            <Section background="medical-primary" spacing="lg" className="text-center">
                <Typography variant="h2" color="white" className="mb-4" weight="bold">
                    Gata să Începem Procesul de Vindecare?
                </Typography>
                <Typography variant="lead" color="white" className="mb-8 max-w-2xl mx-auto opacity-90">
                    Contactează-ne astăzi pentru o consultație personalizată și un plan de tratament adaptat nevoilor tale.
                </Typography>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        asChild
                        size="lg"
                        className="bg-medical-emergency hover:bg-medical-emergency/90 text-white"
                    >
                        <Link href={contactInfo.phone.href}>
                            <Phone className="h-5 w-5 mr-2" />
                            Sună Acum: {contactInfo.phone.primary}
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="border-white text-white hover:bg-white hover:text-medical-primary"
                    >
                        <Link href="/servicii">
                            <Award className="h-5 w-5 mr-2" />
                            Explorează Serviciile
                        </Link>
                    </Button>
                </div>
            </Section>

            {/* Structured Data for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "ContactPage",
                        "mainEntity": {
                            "@type": "MedicalBusiness",
                            "name": "Cabinet Medical Dr. Claudiu Corâiu",
                            "telephone": contactInfo.phone.display,
                            "email": contactInfo.email.primary,
                            "url": "https://doctorcoraiu.ro/contact",
                            "address": [
                                {
                                    "@type": "PostalAddress",
                                    "streetAddress": "str. Hermann Oberth nr 8",
                                    "addressLocality": "Brașov",
                                    "addressRegion": "Brașov",
                                    "addressCountry": "RO",
                                    "name": "Cabinet Privat RMN Diagnostica"
                                },
                                {
                                    "@type": "PostalAddress",
                                    "streetAddress": "Calea București",
                                    "addressLocality": "Brașov",
                                    "addressRegion": "Brașov",
                                    "addressCountry": "RO",
                                    "name": "Spitalul Clinic Județean de Urgență Brașov"
                                }
                            ],
                            "openingHours": [
                                "Mo-Fr 08:00-18:00"
                            ],
                            "medicalSpecialty": [
                                "Chirurgie Plastică",
                                "Chirurgie Reconstructivă",
                                "Microchirurgie",
                                "Chirurgia Mâinii"
                            ],
                            "physician": {
                                "@type": "Physician",
                                "name": "Dr. Claudiu Corâiu",
                                "medicalSpecialty": ["Chirurgie Plastică", "Microchirurgie Reconstructivă"]
                            }
                        }
                    })
                }}
            />
        </Layout>
    )
}