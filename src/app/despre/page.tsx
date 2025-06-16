// app/despre/page.tsx - Pagina Despre Dr. Coraiu Claudiu
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
    Phone, MapPin, Award, Heart, Clock, Users, Star,
    Calendar, Shield, CheckCircle, BookOpen, Target,
    Stethoscope, GraduationCap, Building2
} from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Typography } from '@/components/core/Typography'
import { Section } from '@/components/core/Section'
import { Layout } from '@/components/layout'

export const metadata: Metadata = {
    title: 'Despre Dr. Claudiu Corâiu - Chirurg Plastician Brașov | Experiență și Formare',
    description: 'Află mai multe despre Dr. Claudiu Corâiu, specialist în chirurgie plastică și reconstructivă în Brașov. Experiență de 10+ ani în microchirurgie reconstructivă, tratament arsuri și chirurgia mâinii.',
    keywords: [
        'Dr Claudiu Corâiu',
        'chirurg plastician Brașov',
        'experiență chirurgie plastică',
        'microchirurgie reconstructivă',
        'chirurgia mâinii Brașov',
        'formare medicală',
        'specialist reconstructivă'
    ],
}

export default function DesprePage() {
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
                <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <Badge className="bg-medical-secondary text-white">
                                <Users className="h-4 w-4 mr-2" />
                                Experiență și Profesionalism
                            </Badge>
                            <Typography variant="h1" color="white" className="leading-tight">
                                Dr. Claudiu Corâiu
                            </Typography>
                            <Typography variant="h2" className="text-medical-primary-light font-medium">
                                Chirurg Plastician și Reconstructiv
                            </Typography>
                        </div>

                        <Typography variant="lead" color="white" className="leading-relaxed">
                            Specialist în <strong>microchirurgia reconstructivă a mâinii și antebrațului</strong>
                            cu o pasiune profundă pentru vindecarea și reconstrucția funcțională optimă.
                        </Typography>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                asChild
                                size="lg"
                                className="bg-medical-emergency hover:bg-medical-emergency/90 text-white shadow-xl"
                            >
                                <Link href="tel:+40723099768">
                                    <Phone className="h-5 w-5 mr-2" />
                                    Programare Consultație
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                size="lg"
                                className="border-white text-white hover:bg-white hover:text-medical-primary backdrop-blur-sm bg-white/10"
                            >
                                <Link href="/servicii">
                                    <Heart className="h-5 w-5 mr-2" />
                                    Vezi Serviciile
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Doctor Image */}
                    <div className="relative">
                        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-0 overflow-hidden">
                            <CardContent className="p-8">
                                <div className="text-center space-y-6">
                                    <div className="relative w-64 h-64 mx-auto">
                                        <div className="w-full h-full rounded-full overflow-hidden bg-medical-neutral-light border-4 border-medical-primary/20 shadow-lg">
                                            <Image
                                                src="/doctor-claudiu-coraiu.jpg"
                                                alt="Dr. Claudiu Corâiu - Chirurg Plastician Brașov"
                                                fill
                                                className="object-cover"
                                                sizes="256px"
                                                priority
                                            />
                                            {/* Fallback */}
                                            <div className="absolute inset-0 flex items-center justify-center bg-medical-primary-light text-medical-primary">
                                                <div className="text-center">
                                                    <div className="text-8xl mb-4">👨‍⚕️</div>
                                                    <Typography variant="body" weight="medium">
                                                        Dr. Claudiu Corâiu
                                                    </Typography>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <Typography variant="h3" color="medical-primary">
                                            Dr. Claudiu Corâiu
                                        </Typography>
                                        <Typography variant="body" color="medical-neutral">
                                            Specialist în Chirurgie Plastică, Reconstructivă și Estetică
                                        </Typography>
                                        <div className="flex justify-center gap-2 flex-wrap">
                                            <Badge variant="secondary" className="bg-medical-secondary-light text-medical-secondary">
                                                Microchirurgie
                                            </Badge>
                                            <Badge variant="secondary" className="bg-medical-trust-light text-medical-trust">
                                                Reconstructivă
                                            </Badge>
                                            <Badge variant="secondary" className="bg-medical-primary-light text-medical-primary">
                                                Chirurgia Mâinii
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* Povestea și Motivația */}
            <Section spacing="xl" containerProps={{ size: 'xl' }}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div className="space-y-6">
                        <div className="space-y-4">
                            <Badge className="bg-medical-trust text-white">
                                <BookOpen className="h-4 w-4 mr-2" />
                                Povestea Mea
                            </Badge>
                            <Typography variant="h2" color="medical-primary" className="leading-tight">
                                O Pasiune Născută din Copilărie
                            </Typography>
                        </div>

                        <div className="space-y-6">
                            <Typography variant="body" color="medical-neutral" className="text-lg leading-relaxed">
                                <strong className="text-medical-primary">Încă de mic copil îmi doream să urmez Medicina</strong>.
                                În acea perioadă fiind intens mediatizat cazul Michael Jackson și operațiile suferite de acesta,
                                le spuneam părinților că și eu doresc să ajung chirurg plastician și să fac astfel de intervenții.
                            </Typography>

                            <Typography variant="body" color="medical-neutral" className="text-lg leading-relaxed">
                                Ulterior, pe parcursul <strong className="text-medical-secondary">Facultății și al Rezidențiatului</strong>,
                                mi-am menținut poziția și dorința către chirurgia plastică, specializându-mă în
                                <strong className="text-medical-secondary"> microchirurgia reconstructivă</strong> și
                                <strong className="text-medical-secondary"> chirurgia mâinii</strong>.
                            </Typography>

                            <Card className="bg-medical-primary-light border-l-4 border-medical-primary">
                                <CardContent className="p-6">
                                    <Typography variant="body" color="medical-primary" className="italic text-lg leading-relaxed">
                                        "Tot ceea ce am învățat, voi transforma într-o activitate complet devotată dumneavoastră,
                                        pacienților, astfel încât voi asculta atent și deschis problema pentru care vă adresați,
                                        adoptând cu promptitudine și corectitudine tratamentul de care aveți nevoie."
                                    </Typography>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Filosofia de Tratament */}
                    <div className="space-y-6">
                        <Card className="bg-medical-trust-light border-medical-trust/20">
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-medical-trust rounded-full flex items-center justify-center">
                                        <Target className="h-6 w-6 text-white" />
                                    </div>
                                    <Typography variant="h4" color="medical-trust">
                                        Filosofia de Tratament
                                    </Typography>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Typography variant="body" color="medical-neutral" className="leading-relaxed">
                                    <strong className="text-medical-trust">Profesionalismul, seriozitatea, răbdarea ascultării
                                        și explicarea problemei</strong> vor ghida și vor menține pacientul pe drumul vindecării optime,
                                    al satisfacției, iar zâmbetele vor ajuta psihicul celui aflat în suferință.
                                </Typography>
                            </CardContent>
                        </Card>

                        {/* Valori Fundamentale */}
                        <div className="grid grid-cols-1 gap-4">
                            {[
                                {
                                    icon: Heart,
                                    title: "Empatie și Înțelegere",
                                    description: "Fiecare pacient este tratat cu respect și demnitate"
                                },
                                {
                                    icon: Shield,
                                    title: "Siguranță și Precauție",
                                    description: "Protocoale medicale riguroase pentru rezultate optime"
                                },
                                {
                                    icon: CheckCircle,
                                    title: "Rezultate Demonstrabile",
                                    description: "Focus pe recuperarea funcțională și estetică"
                                }
                            ].map((value, index) => (
                                <Card key={index} className="bg-white border-medical-neutral/20 hover:shadow-md transition-shadow">
                                    <CardContent className="p-4">
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 bg-medical-secondary-light rounded-lg flex items-center justify-center flex-shrink-0">
                                                <value.icon className="h-5 w-5 text-medical-secondary" />
                                            </div>
                                            <div>
                                                <Typography variant="h6" color="medical-primary" className="mb-1">
                                                    {value.title}
                                                </Typography>
                                                <Typography variant="small" color="medical-neutral">
                                                    {value.description}
                                                </Typography>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>

            {/* Experiență și Formare */}
            <Section background="medical-neutral" spacing="xl" containerProps={{ size: 'xl' }}>
                <div className="text-center mb-12">
                    <Typography variant="h2" color="medical-trust" className="mb-4" weight="bold">
                        Experiență și Formare Profesională
                    </Typography>
                    <Typography variant="lead" color="medical-neutral" className="max-w-3xl mx-auto">
                        O carieră dedicată excelenței în chirurgia plastică și reconstructivă
                    </Typography>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Experiența Actuală */}
                    <Card className="bg-white shadow-lg border-0">
                        <CardHeader className="bg-medical-primary-light">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-medical-primary rounded-full flex items-center justify-center">
                                    <Building2 className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <Typography variant="h4" color="medical-primary">
                                        Activitatea Actuală
                                    </Typography>
                                    <Typography variant="small" color="medical-neutral">
                                        Experiență Clinică Activă
                                    </Typography>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                            <div className="space-y-4">
                                <div>
                                    <Typography variant="h5" color="medical-trust" className="mb-2">
                                        Spitalul Clinic Județean de Urgență Brașov
                                    </Typography>
                                    <Typography variant="body" color="medical-neutral" className="mb-2">
                                        <strong>Secția de Chirurgie Plastică, Etajul 2</strong>
                                    </Typography>
                                    <Typography variant="small" color="medical-neutral">
                                        • Intervenții de urgență 24/7<br />
                                        • Chirurgie reconstructivă complexă<br />
                                        • Tratament specializat al arsurilor<br />
                                        • Microchirurgie reconstructivă
                                    </Typography>
                                </div>

                                <div className="border-t border-medical-neutral-light pt-4">
                                    <Typography variant="h5" color="medical-trust" className="mb-2">
                                        Cabinet Privat - RMN Diagnostica
                                    </Typography>
                                    <Typography variant="body" color="medical-neutral" className="mb-2">
                                        <strong>str. Hermann Oberth nr 8, Brașov</strong>
                                    </Typography>
                                    <Typography variant="small" color="medical-neutral">
                                        • Consultații specializate<br />
                                        • Intervenții ambulatorii<br />
                                        • Tratament personalizat<br />
                                        • Program flexibil L-V: 08:00-18:00
                                    </Typography>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Specializări și Competențe */}
                    <Card className="bg-white shadow-lg border-0">
                        <CardHeader className="bg-medical-secondary-light">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-medical-secondary rounded-full flex items-center justify-center">
                                    <GraduationCap className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <Typography variant="h4" color="medical-secondary">
                                        Specializări
                                    </Typography>
                                    <Typography variant="small" color="medical-neutral">
                                        Competențe Medicale
                                    </Typography>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="space-y-4">
                                {[
                                    {
                                        title: "Microchirurgia Reconstructivă",
                                        description: "Reconstrucția structurilor fine folosind microscopul chirurgical"
                                    },
                                    {
                                        title: "Chirurgia Mâinii și Antebrațului",
                                        description: "Tratament specializat al traumatismelor și malformațiilor"
                                    },
                                    {
                                        title: "Tratamentul Arsurilor",
                                        description: "Grefe de piele și tehnici avansate de vindecare"
                                    },
                                    {
                                        title: "Chirurgia Tumorilor Cutanate",
                                        description: "Excizie și reconstrucție cu rezultate estetice optime"
                                    },
                                    {
                                        title: "Chirurgia Reconstructivă Post-Traumatică",
                                        description: "Reconstrucția după accidente și traumatisme severe"
                                    }
                                ].map((spec, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-medical-success mt-1 flex-shrink-0" />
                                        <div>
                                            <Typography variant="body" color="medical-primary" weight="medium">
                                                {spec.title}
                                            </Typography>
                                            <Typography variant="small" color="medical-neutral">
                                                {spec.description}
                                            </Typography>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </Section>

            {/* Statistici și Realizări */}
            <Section spacing="xl" containerProps={{ size: 'xl' }}>
                <div className="text-center mb-12">
                    <Typography variant="h2" color="medical-trust" className="mb-4" weight="bold">
                        Rezultate în Cifre
                    </Typography>
                    <Typography variant="lead" color="medical-neutral" className="max-w-3xl mx-auto">
                        Experiența și rezultatele demonstrabile în chirurgia plastică
                    </Typography>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        {
                            icon: Users,
                            number: "500+",
                            label: "Pacienți Tratați",
                            description: "Cu recuperare completă și rezultate excelente",
                            color: "medical-primary"
                        },
                        {
                            icon: Award,
                            number: "10+",
                            label: "Ani Experiență",
                            description: "În chirurgie plastică și reconstructivă",
                            color: "medical-secondary"
                        },
                        {
                            icon: Heart,
                            number: "95%",
                            label: "Rata de Succes",
                            description: "Intervenții cu rezultat optim",
                            color: "medical-success"
                        },
                        {
                            icon: Clock,
                            number: "24/7",
                            label: "Disponibilitate",
                            description: "Pentru urgențe medicale la spital",
                            color: "medical-warning"
                        }
                    ].map((stat, index) => (
                        <Card key={index} className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 group text-center">
                            <CardContent className="p-6">
                                <div className={`w-16 h-16 bg-${stat.color}-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                    <stat.icon className={`h-8 w-8 text-${stat.color}`} />
                                </div>
                                <Typography variant="h2" className={`text-${stat.color} mb-2`}>
                                    {stat.number}
                                </Typography>
                                <Typography variant="h5" color="medical-neutral" weight="medium" className="mb-2">
                                    {stat.label}
                                </Typography>
                                <Typography variant="small" color="medical-neutral" className="leading-relaxed">
                                    {stat.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Call to Action */}
            <Section background="medical-primary" spacing="lg" className="text-center">
                <Typography variant="h2" color="white" className="mb-4" weight="bold">
                    Programați o Consultație
                </Typography>
                <Typography variant="lead" color="white" className="mb-8 max-w-2xl mx-auto opacity-90">
                    Beneficiați de experiența și dedicarea Dr. Claudiu Corâiu pentru un tratament personalizat și rezultate optime.
                </Typography>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        asChild
                        size="lg"
                        className="bg-medical-emergency hover:bg-medical-emergency/90 text-white"
                    >
                        <Link href="tel:+40723099768">
                            <Phone className="h-5 w-5 mr-2" />
                            Sună Acum: 0723.099.768
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="border-white text-white hover:bg-white hover:text-medical-primary"
                    >
                        <Link href="/contact">
                            <Calendar className="h-5 w-5 mr-2" />
                            Programare Online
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
                        "@type": "Person",
                        "name": "Dr. Claudiu Corâiu",
                        "jobTitle": "Chirurg Plastician și Reconstructiv",
                        "description": "Specialist în microchirurgia reconstructivă a mâinii și antebrațului în Brașov",
                        "url": "https://doctorcoraiu.ro/despre",
                        "sameAs": [
                            "https://doctorcoraiu.ro"
                        ],
                        "worksFor": {
                            "@type": "MedicalOrganization",
                            "name": "Spitalul Clinic Județean de Urgență Brașov"
                        },
                        "hasOccupation": {
                            "@type": "Occupation",
                            "name": "Chirurg Plastician",
                            "occupationLocation": {
                                "@type": "City",
                                "name": "Brașov, România"
                            }
                        },
                        "alumniOf": {
                            "@type": "EducationalOrganization",
                            "name": "Facultatea de Medicină"
                        },
                        "medicalSpecialty": [
                            "Chirurgie Plastică",
                            "Chirurgie Reconstructivă",
                            "Microchirurgie",
                            "Chirurgia Mâinii"
                        ]
                    })
                }}
            />
        </Layout>
    )
}