// src/data/services.ts
export interface Service {
    id: string
    title: string
    slug: string
    description: string
    shortDescription: string
    icon: string
    features: string[]
    benefits: string[]
    href: string
    color: 'primary' | 'secondary' | 'trust' | 'warning' | 'success'
    category: string
    priority: number
    seoKeywords: string[]
    metaDescription: string
}

export const services: Service[] = [
    {
        id: 'reconstructia-mainii',
        title: 'Reconstructia Mâinii și Antebrațului',
        slug: 'reconstructia-mainii',
        description: 'Microchirurgie reconstructivă specializată pentru traumatisme severe ale mâinii, accidente cu circular, amputații digitale și leziuni ale antebrațului. Utilizăm tehnici avansate de microchirurgie pentru a restabili funcționalitatea și aspectul estetic al mâinii.',
        shortDescription: 'Microchirurgie reconstructivă specializată pentru traumatisme severe ale mâinii, accidente cu circular, amputații digitale și leziuni ale antebrațului.',
        icon: '🖐️',
        features: [
            'Reconstructie după accidente de muncă',
            'Microchirurgie pentru reimplantare degete',
            'Chirurgia tendonilor și nervilor',
            'Reconstrucție cu lambou muscular',
            'Recuperare funcțională optimă'
        ],
        benefits: [
            'Recuperarea mobilității mâinii',
            'Reducerea durerii cronice',
            'Îmbunătățirea aspectului estetic',
            'Reintegrarea profesională',
            'Creșterea calității vieții'
        ],
        href: '/reconstructia-mainii',
        color: 'primary',
        category: 'Microchirurgie',
        priority: 1,
        seoKeywords: [
            'reconstructia mainii Brasov',
            'microchirurgie mana',
            'accident mana chirurg',
            'reimplantare degete',
            'chirurgie tendoane nervi'
        ],
        metaDescription: 'Reconstructia mâinii prin microchirurgie în Brașov. Dr. Claudiu Corâiu specialist în traumatisme mână, reimplantare degete, chirurgia tendonilor și nervilor.'
    },
    {
        id: 'tratament-arsuri',
        title: 'Tratament Specializat Arsuri',
        slug: 'tratament-arsuri',
        description: 'Tratament complet pentru arsuri de grad 1, 2 și 3 cu aplicarea de grefe de piele și vindecare secundară dirijată. Abordare personalizată pentru fiecare tip de arsură.',
        shortDescription: 'Tratament complet pentru arsuri de grad 1, 2 și 3 cu aplicarea de grefe de piele și vindecare secundară dirijată.',
        icon: '🔥',
        features: [
            'Arsuri termice și chimice',
            'Grefe de piele cu anestezic local',
            'Tratament ambulatoriu și spitalicesc',
            'Minimizarea cicatricilor',
            'Monitorizare completă recuperare'
        ],
        benefits: [
            'Vindecarea rapidă a arsurilor',
            'Minimizarea cicatricilor',
            'Prevenirea infecțiilor',
            'Reducerea durerii',
            'Recuperarea funcționalității'
        ],
        href: '/tratament-arsuri',
        color: 'secondary',
        category: 'Tratament Urgențe',
        priority: 2,
        seoKeywords: [
            'tratament arsuri Brasov',
            'grefe piele arsuri',
            'vindecare arsuri',
            'cicatrici arsuri',
            'chirurg arsuri'
        ],
        metaDescription: 'Tratament specializat arsuri în Brașov cu grefe de piele. Dr. Claudiu Corâiu - expert în tratarea arsurilor termice și chimice cu minimizarea cicatricilor.'
    },
    {
        id: 'chirurgie-tumori-cutanate',
        title: 'Chirurgia Tumorilor Cutanate',
        slug: 'chirurgie-tumori-cutanate',
        description: 'Excizia tumorilor cutanate, epiteliom bazocelular, veruce și alte formațiuni cu reconstrucție plastică imediată pentru rezultate estetice optime.',
        shortDescription: 'Excizia tumorilor cutanate, epiteliom bazocelular, veruce și alte formațiuni cu reconstrucție plastică imediată.',
        icon: '🔬',
        features: [
            'Diagnostic și excizie completă',
            'Biopsie pentru confirmare histologică',
            'Suturi estetice invizibile',
            'Reconstrucție cu lambou bilobat',
            'Monitorizare post-operatorie'
        ],
        benefits: [
            'Eliminarea completă a tumorii',
            'Confirmare histologică',
            'Rezultat estetic optim',
            'Prevenirea recidivelor',
            'Monitorizare pe termen lung'
        ],
        href: '/chirurgie-tumori-cutanate',
        color: 'trust',
        category: 'Chirurgie Oncologică',
        priority: 3,
        seoKeywords: [
            'chirurgie tumori cutanate Brasov',
            'epiteliom bazocelular',
            'excizie tumori piele',
            'biopsie tumori',
            'reconstrucție plastică'
        ],
        metaDescription: 'Chirurgia tumorilor cutanate în Brașov. Dr. Claudiu Corâiu - excizie tumori piele, epiteliom bazocelular cu reconstrucție plastică și biopsie.'
    },
    {
        id: 'microchirurgie',
        title: 'Microchirurgie Reconstructivă',
        slug: 'microchirurgie',
        description: 'Microchirurgie de înaltă precizie pentru reconstrucția structurilor fine ale mâinii și antebrațului cu microscop chirurgical.',
        shortDescription: 'Microchirurgie de înaltă precizie pentru reconstrucția structurilor fine ale mâinii și antebrațului.',
        icon: '🔬',
        features: [
            'Chirurgie cu microscop',
            'Reconstrucție nervi și vase',
            'Transferuri de țesuturi',
            'Implantare digitală',
            'Tehnici avansate de sutură'
        ],
        benefits: [
            'Precizie maximă',
            'Recuperare funcțională superioară',
            'Rezultate pe termen lung',
            'Minimal tissue damage',
            'Cicatrizare optimă'
        ],
        href: '/microchirurgie',
        color: 'warning',
        category: 'Microchirurgie',
        priority: 4,
        seoKeywords: [
            'microchirurgie Brasov',
            'microchirurgie reconstructiva',
            'chirurgie microscop',
            'reconstrucție nervi',
            'microchirurg Brasov'
        ],
        metaDescription: 'Microchirurgie reconstructivă în Brașov cu Dr. Claudiu Corâiu. Chirurgie de precizie cu microscop pentru reconstrucția nervilor și vaselor.'
    }
]

// Funcții helper pentru servicii
export const getServiceById = (id: string): Service | undefined => {
    return services.find(service => service.id === id)
}

export const getServiceBySlug = (slug: string): Service | undefined => {
    return services.find(service => service.slug === slug)
}

export const getServicesByCategory = (category: string): Service[] => {
    return services.filter(service => service.category === category)
}

export const getFeaturedServices = (limit: number = 3): Service[] => {
    return services
        .sort((a, b) => a.priority - b.priority)
        .slice(0, limit)
}