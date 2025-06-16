// src/components/sections/ProcessSection/ProcessSection.tsx
'use client'

import { useState } from 'react'
import { Phone, Calendar, Stethoscope, FileText, Scissors, Heart, CheckCircle, Clock} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader} from '@/components/ui/card'
import { Typography } from '@/components/core/Typography'
import { Section } from '@/components/core/Section'
import { FadeIn, SlideUp, Stagger, StaggerItem, HoverScale } from '@/components/motion'
import { getServiceById } from '@/data/services'

interface ProcessStep {
    id: string
    number: number
    title: string
    subtitle: string
    description: string
    details: string[]
    duration: string
    icon: React.ReactNode
    color: 'primary' | 'secondary' | 'trust' | 'success' | 'warning'
    isInteractive?: boolean
    tips?: string[]
    whatToExpect?: string[]
}

// Proces general pentru toate serviciile
const defaultProcess: ProcessStep[] = [
    {
        id: 'consultation',
        number: 1,
        title: 'Consultația Inițială',
        subtitle: 'Evaluare completă și diagnostic',
        description: 'Examinare detaliată a problemei, istoricul medical și evaluarea opțiunilor de tratament disponibile.',
        details: [
            'Examinare clinică detaliată',
            'Analiză istoric medical complet',
            'Evaluare imagistică dacă este necesar',
            'Discuție despre așteptări și obiective'
        ],
        duration: '45-60 minute',
        icon: <Stethoscope className="h-8 w-8" />,
        color: 'primary',
        isInteractive: true,
        tips: [
            'Aduceți toate analizele medicale anterioare',
            'Pregătiți o listă cu întrebări',
            'Menționați medicamentele pe care le luați'
        ],
        whatToExpect: [
            'Discuție deschisă despre problemă',
            'Examinare fără durere',
            'Plan de tratament personalizat',
            'Răspunsuri la toate întrebările'
        ]
    },
    {
        id: 'diagnosis',
        number: 2,
        title: 'Diagnosticul și Planificarea',
        subtitle: 'Plan de tratament personalizat',
        description: 'Stabilirea diagnosticului exact și elaborarea unui plan de tratament adaptat nevoilor dumneavoastră.',
        details: [
            'Analiza rezultatelor investigațiilor',
            'Stabilirea diagnosticului precis',
            'Alegerea tehnicii chirurgicale optime',
            'Planificarea etapelor de tratament'
        ],
        duration: '30-45 minute',
        icon: <FileText className="h-8 w-8" />,
        color: 'secondary',
        tips: [
            'Puneți întrebări despre toate opțiunile',
            'Înțelegeți beneficiile și riscurile',
            'Discutați despre perioada de recuperare'
        ],
        whatToExpect: [
            'Diagnostic clar și explicat',
            'Plan pas cu pas',
            'Timeline realist',
            'Opțiuni alternative dacă există'
        ]
    },
    {
        id: 'preparation',
        number: 3,
        title: 'Pregătirea pentru Intervenție',
        subtitle: 'Instrucțiuni pre-operatorii',
        description: 'Pregătirea fizică și psihică pentru intervenție, cu instrucțiuni clare pentru ziua operației.',
        details: [
            'Analize pre-operatorii necesare',
            'Instrucțiuni despre alimentație și medicație',
            'Programarea datei intervenției',
            'Pregătirea psihologică și informațională'
        ],
        duration: '1-2 săptămâni',
        icon: <Calendar className="h-8 w-8" />,
        color: 'trust',
        tips: [
            'Respectați toate instrucțiunile medicale',
            'Evitați fumatul cu 2 săptămâni înainte',
            'Organizați ajutor pentru perioada de recuperare'
        ],
        whatToExpect: [
            'Analize simple și rapide',
            'Instrucțiuni clare și detaliate',
            'Suport pentru orice întrebare',
            'Flexibilitate în programare'
        ]
    },
    {
        id: 'surgery',
        number: 4,
        title: 'Intervenția Chirurgicală',
        subtitle: 'Procedura medicală specializată',
        description: 'Realizarea intervenției cu tehnici moderne de microchirurgie într-un mediu steril și controlat.',
        details: [
            'Anestezie adaptată tipului de intervenție',
            'Utilizarea tehnicilor de microchirurgie',
            'Monitorizare continuă a parametrilor vitali',
            'Aplicarea celor mai noi protocoale medicale'
        ],
        duration: 'Variabil (1-4 ore)',
        icon: <Scissors className="h-8 w-8" />,
        color: 'warning',
        tips: [
            'Prezentați-vă la ora stabilită',
            'Veniți însoțit de o persoană apropiată',
            'Respectați recomandările de post'
        ],
        whatToExpect: [
            'Echipă medicală experimentată',
            'Echipamente de ultimă generație',
            'Monitorizare profesională',
            'Mediu steril și sigur'
        ]
    },
    {
        id: 'recovery',
        number: 5,
        title: 'Recuperarea și Monitorizarea',
        subtitle: 'Urmărirea rezultatelor pe termen lung',
        description: 'Program structurat de recuperare cu controale regulate pentru optimizarea rezultatelor.',
        details: [
            'Monitorizare post-operatorie imediată',
            'Program de kinetoterapie personalizat',
            'Controale regulate pentru evaluarea progresului',
            'Ajustări ale tratamentului după necesitate'
        ],
        duration: '2-6 luni',
        icon: <Heart className="h-8 w-8" />,
        color: 'success',
        tips: [
            'Respectați programul de controale',
            'Urmați exercițiile de recuperare',
            'Contactați medicul la orice întrebare'
        ],
        whatToExpect: [
            'Îmbunătățire progresivă',
            'Suport continuu medical',
            'Monitorizare atentă',
            'Rezultate pe termen lung'
        ]
    }
]

// Procese specifice pentru diferite servicii
const serviceProcesses: Record<string, Partial<ProcessStep>[]> = {
    'reconstructia-mainii': [
        {
            title: 'Evaluarea Traumatismului',
            description: 'Evaluare completă a leziunilor mâinii și planificarea reconstrucției.',
            details: [
                'Imagistică specializată (RMN, CT)',
                'Evaluarea funcționalității rămase',
                'Analiza posibilităților de reconstrucție',
                'Discuția despre așteptările funcționale'
            ]
        },
        {
            title: 'Microchirurgia Reconstructivă',
            description: 'Reconstrucția structurilor afectate folosind tehnici de microchirurgie.',
            details: [
                'Reconstrucția nervilor și vaselor',
                'Transferuri de țesuturi dacă este necesar',
                'Fixarea osoasă și reconstrucția articulațiilor',
                'Utilizarea microscopului chirurgical'
            ]
        }
    ],
    'tratament-arsuri': [
        {
            title: 'Evaluarea Arsurilor',
            description: 'Evaluarea gradului și extinderii arsurilor pentru planificarea tratamentului.',
            details: [
                'Clasificarea gradului arsurilor',
                'Evaluarea suprafeței afectate',
                'Analiza riscului de infecție',
                'Planificarea grefării dacă este necesar'
            ]
        },
        {
            title: 'Tratamentul Arsurilor',
            description: 'Aplicarea tratamentului specific cu grefe de piele dacă este necesar.',
            details: [
                'Curățarea și dezbridarea țesuturilor',
                'Aplicarea grefelor de piele',
                'Utilizarea materialelor moderne de pansament',
                'Prevenirea infecțiilor și cicatricilor'
            ]
        }
    ]
}

const colorClasses = {
    primary: {
        bg: 'bg-medical-primary',
        bgLight: 'bg-medical-primary-light',
        text: 'text-medical-primary',
        border: 'border-medical-primary'
    },
    secondary: {
        bg: 'bg-medical-secondary',
        bgLight: 'bg-medical-secondary-light',
        text: 'text-medical-secondary',
        border: 'border-medical-secondary'
    },
    trust: {
        bg: 'bg-medical-trust',
        bgLight: 'bg-medical-trust-light',
        text: 'text-medical-trust',
        border: 'border-medical-trust'
    },
    success: {
        bg: 'bg-medical-success',
        bgLight: 'bg-medical-success-light',
        text: 'text-medical-success',
        border: 'border-medical-success'
    },
    warning: {
        bg: 'bg-medical-warning',
        bgLight: 'bg-medical-warning-light',
        text: 'text-medical-warning',
        border: 'border-medical-warning'
    }
}

interface ProcessCardProps {
    step: ProcessStep
    variant: 'default' | 'timeline' | 'compact' | 'detailed'
    isActive?: boolean
    onClick?: () => void
}

function ProcessCard({ step, variant, isActive = false, onClick }: ProcessCardProps) {
    const colors = colorClasses[step.color]

    if (variant === 'compact') {
        return (
            <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center text-white flex-shrink-0`}>
                    <span className="text-lg font-bold">{step.number}</span>
                </div>
                <div className="flex-1">
                    <Typography variant="h6" color="medical-primary" className="mb-1">
                        {step.title}
                    </Typography>
                    <Typography variant="small" color="medical-neutral">
                        {step.subtitle}
                    </Typography>
                </div>
            </div>
        )
    }

    if (variant === 'timeline') {
        return (
            <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-20 w-0.5 h-full bg-medical-neutral-light -z-10" />

                <div className={`flex items-start gap-6 ${isActive ? 'opacity-100' : 'opacity-70'} transition-opacity`}>
                    {/* Step number */}
                    <div className={`w-16 h-16 ${isActive ? colors.bg : 'bg-medical-neutral'} rounded-full flex items-center justify-center text-white flex-shrink-0 relative z-10`}>
                        {isActive ? step.icon : <span className="text-xl font-bold">{step.number}</span>}
                    </div>

                    {/* Content */}
                    <Card className={`flex-1 ${isActive ? 'shadow-lg border-l-4 ' + colors.border : 'shadow-sm'} transition-all duration-300 cursor-pointer`} onClick={onClick}>
                        <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <Typography variant="h5" color="medical-primary" className="mb-2">
                                        {step.title}
                                    </Typography>
                                    <Typography variant="body" color="medical-neutral" className="mb-3">
                                        {step.description}
                                    </Typography>
                                </div>
                                <Badge variant="outline" className={`ml-4 ${colors.text} ${colors.border}`}>
                                    {step.duration}
                                </Badge>
                            </div>

                            {isActive && (
                                <div className="space-y-4">
                                    <div>
                                        <Typography variant="body" color="medical-neutral" className="font-medium mb-2">
                                            Ce include:
                                        </Typography>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                            {step.details.map((detail, index) => (
                                                <div key={index} className="flex items-center gap-2 text-sm">
                                                    <CheckCircle className="h-4 w-4 text-medical-success flex-shrink-0" />
                                                    <span className="text-medical-neutral">{detail}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {step.tips && (
                                        <div className={`${colors.bgLight} rounded-lg p-4`}>
                                            <Typography variant="body" className={`${colors.text} font-medium mb-2`}>
                                                💡 Sfaturi utile:
                                            </Typography>
                                            <ul className="space-y-1">
                                                {step.tips.map((tip, index) => (
                                                    <li key={index} className="text-sm text-medical-neutral">
                                                        • {tip}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        )
    }

    return (
        <HoverScale>
            <Card className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-0 overflow-hidden group h-full">
                <CardHeader className={`${colors.bgLight} p-6`}>
                    <div className="flex items-center gap-4">
                        <div className={`w-16 h-16 ${colors.bg} rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
                            {step.icon}
                        </div>
                        <div className="flex-1">
                            <Typography variant="h5" color="medical-primary" className="mb-1">
                                {step.title}
                            </Typography>
                            <Typography variant="small" color="medical-neutral">
                                {step.subtitle}
                            </Typography>
                        </div>
                        <Badge variant="outline" className={`${colors.text} ${colors.border}`}>
                            {step.duration}
                        </Badge>
                    </div>
                </CardHeader>

                <CardContent className="p-6">
                    <Typography variant="body" color="medical-neutral" className="mb-4 leading-relaxed">
                        {step.description}
                    </Typography>

                    <div className="space-y-4">
                        <div>
                            <Typography variant="body" color="medical-neutral" className="font-medium mb-3">
                                Ce include această etapă:
                            </Typography>
                            <div className="space-y-2">
                                {step.details.map((detail, index) => (
                                    <div key={index} className="flex items-start gap-2 text-sm">
                                        <CheckCircle className="h-4 w-4 text-medical-success mt-0.5 flex-shrink-0" />
                                        <span className="text-medical-neutral">{detail}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {step.tips && (
                            <div className={`${colors.bgLight} rounded-lg p-4`}>
                                <Typography variant="body" className={`${colors.text} font-medium mb-2`}>
                                    💡 Sfaturi pentru această etapă:
                                </Typography>
                                <ul className="space-y-1">
                                    {step.tips.map((tip, index) => (
                                        <li key={index} className="text-sm text-medical-neutral">
                                            • {tip}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </HoverScale>
    )
}

interface ProcessSectionProps {
    variant?: 'default' | 'timeline' | 'compact' | 'detailed' | 'interactive'
    serviceId?: string
    showTitle?: boolean
    title?: string
    subtitle?: string
    background?: 'default' | 'medical-neutral' | 'muted'
    customProcess?: ProcessStep[]
    showCTA?: boolean
    ctaText?: string
    ctaLink?: string
}

export function ProcessSection({
                                   variant = 'default',
                                   serviceId,
                                   showTitle = true,
                                   title,
                                   subtitle,
                                   background = 'medical-neutral',
                                   customProcess,
                                   showCTA = true,
                                   ctaText = "Începe Procesul de Tratament",
                                   ctaLink = "/contact"
                               }: ProcessSectionProps) {
    const [activeStep, setActiveStep] = useState(0)

    // Determină procesul de afișat
    let process = customProcess || defaultProcess

    if (serviceId && serviceProcesses[serviceId]) {
        // Merge specific service process cu default process
        const serviceSpecific = serviceProcesses[serviceId]
        process = defaultProcess.map((step, index) => ({
            ...step,
            ...(serviceSpecific[index] || {})
        }))
    }

    // Determină titlurile pe baza serviceId
    const getTitle = () => {
        if (title) return title
        if (serviceId) {
            const service = getServiceById(serviceId)
            return `Procesul de ${service?.title || 'Tratament'}`
        }
        return "Procesul de Tratament Pas cu Pas"
    }

    const getSubtitle = () => {
        if (subtitle) return subtitle
        if (serviceId) {
            return "De la consultația inițială până la recuperarea completă"
        }
        return "Fiecare pacient beneficiază de un protocol medical structurat și personalizat"
    }

    if (variant === 'interactive' || variant === 'timeline') {
        return (
            <Section background={background} spacing="xl" containerProps={{ size: 'xl' }}>
                {showTitle && (
                    <div className="text-center mb-16">
                        <FadeIn>
                            <Badge className="bg-medical-trust text-white mb-4">
                                <Clock className="h-4 w-4 mr-2" />
                                Proces Structurat
                            </Badge>
                        </FadeIn>
                        <SlideUp delay={0.2}>
                            <Typography variant="h2" color="medical-primary" className="mb-6">
                                {getTitle()}
                            </Typography>
                        </SlideUp>
                        <SlideUp delay={0.4}>
                            <Typography variant="lead" color="medical-neutral" className="max-w-3xl mx-auto">
                                {getSubtitle()}
                            </Typography>
                        </SlideUp>
                    </div>
                )}

                <div className="max-w-4xl mx-auto">
                    <div className="space-y-8">
                        {process.map((step, index) => (
                            <FadeIn key={step.id} delay={0.1 * index}>
                                <ProcessCard
                                    step={step}
                                    variant="timeline"
                                    isActive={variant === 'interactive' ? activeStep === index : true}
                                    onClick={() => variant === 'interactive' && setActiveStep(index)}
                                />
                            </FadeIn>
                        ))}
                    </div>
                </div>

                {showCTA && (
                    <div className="text-center mt-16">
                        <SlideUp delay={0.8}>
                            <div className="space-y-4">
                                <Typography variant="h4" color="medical-primary" className="mb-4">
                                    Gata să începi procesul de vindecare?
                                </Typography>
                                <Button asChild size="lg" className="bg-medical-primary hover:bg-medical-primary-dark text-white">
                                    <a href={ctaLink}>
                                        <Calendar className="h-5 w-5 mr-2" />
                                        {ctaText}
                                    </a>
                                </Button>
                            </div>
                        </SlideUp>
                    </div>
                )}
            </Section>
        )
    }

    return (
        <Section background={background} spacing="xl" containerProps={{ size: 'xl' }}>
            {showTitle && (
                <div className="text-center mb-16">
                    <FadeIn>
                        <Badge className="bg-medical-trust text-white mb-4">
                            <Clock className="h-4 w-4 mr-2" />
                            Proces Structurat
                        </Badge>
                    </FadeIn>
                    <SlideUp delay={0.2}>
                        <Typography variant="h2" color="medical-primary" className="mb-6">
                            {getTitle()}
                        </Typography>
                    </SlideUp>
                    <SlideUp delay={0.4}>
                        <Typography variant="lead" color="medical-neutral" className="max-w-3xl mx-auto">
                            {getSubtitle()}
                        </Typography>
                    </SlideUp>
                </div>
            )}

            <Stagger staggerDelay={0.1} delayChildren={0.6}>
                <div className={`grid ${variant === 'compact' ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'}`}>
                    {process.map((step) => (
                        <StaggerItem key={step.id}>
                            <ProcessCard step={step} variant={variant} />
                        </StaggerItem>
                    ))}
                </div>
            </Stagger>

            {showCTA && (
                <div className="text-center mt-16">
                    <SlideUp delay={1.0}>
                        <div className="space-y-4">
                            <Typography variant="h4" color="medical-primary" className="mb-4">
                                Ai întrebări despre proces?
                            </Typography>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button asChild size="lg" className="bg-medical-primary hover:bg-medical-primary-dark text-white">
                                    <a href={ctaLink}>
                                        <Calendar className="h-5 w-5 mr-2" />
                                        {ctaText}
                                    </a>
                                </Button>
                                <Button asChild size="lg" variant="outline" className="border-medical-primary text-medical-primary hover:bg-medical-primary-light">
                                    <a href="tel:+40723099768">
                                        <Phone className="h-5 w-5 mr-2" />
                                        Sună pentru Detalii
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </SlideUp>
                </div>
            )}
        </Section>
    )
}

// Componente specializate pentru diferite use case-uri

// Homepage - proces general
export function HomepageProcess() {
    return (
        <ProcessSection
            variant="default"
            title="Cum Funcționează Tratamentul"
            subtitle="Proces structurat și transparent pentru fiecare pacient"
            showCTA={true}
        />
    )
}

// Service page - proces specific
interface ServiceProcessProps {
    serviceId: string
    serviceName: string
}

export function ServiceProcess({ serviceId, serviceName }: ServiceProcessProps) {
    return (
        <ProcessSection
            variant="timeline"
            serviceId={serviceId}
            background="default"
            title={`Procesul de ${serviceName}`}
            subtitle="Fiecare etapă explicată în detaliu pentru transparență completă"
        />
    )
}

// About page - procesul interactiv
export function InteractiveProcess() {
    return (
        <ProcessSection
            variant="interactive"
            title="Metodologia Dr. Claudiu Corâiu"
            subtitle="Click pe fiecare etapă pentru detalii complete"
            background="muted"
        />
    )
}

// Sidebar/Footer - versiune compactă
export function CompactProcess() {
    return (
        <ProcessSection
            variant="compact"
            showTitle={false}
            showCTA={false}
            background="default"
        />
    )
}

// Export default
export default ProcessSection